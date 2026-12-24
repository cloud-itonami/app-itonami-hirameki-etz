(ns itonami.app.corpus
  "The identity of a corpus: SHA-256 over one canonical text of its rows (AWAI-4185).
  An analysis names the corpus it read, and runs only when the rows given are the
  rows that were named. Whitespace, comments and key order do not change the id."
  (:require [clojure.string :as str]
            [goog.crypt :as crypt])
  (:import [goog.crypt Sha256]))

(defn- canonical [x]
  (cond
    (map? x) (str "{" (str/join "," (sort (map (fn [[k v]] (str (canonical k) " " (canonical v))) x))) "}")
    (set? x) (str "#{" (str/join "," (sort (map canonical x))) "}")
    (sequential? x) (str "[" (str/join "," (map canonical x)) "]")
    :else (pr-str x)))

(defn sha256
  "Hex SHA-256 of the :fields and :patents rows."
  [{:keys [fields patents]}]
  (let [digest (doto (Sha256.)
                 (.update (crypt/stringToUtf8ByteArray (canonical {:fields fields :patents patents}))))]
    (crypt/byteArrayToHex (.digest digest))))

(defn- refuse [message] (throw (js/Error. message)))

(defn check-rows!
  "The rows an id can be made for: at least one field or patent, each list a vector of maps."
  [{:keys [fields patents] :as input}]
  (when-not (and (map? input)
                 (every? #(or (nil? %) (and (vector? %) (every? map? %))) [fields patents])
                 (or (seq fields) (seq patents)))
    (refuse "コーパスがありません。:fields か :patents に 1 件以上の行を入れてください。"))
  input)

(defn verified
  "The record of the corpus for the output. Throws when the id is missing, malformed or not the id of these rows."
  [input]
  (check-rows! input)
  (let [given (get-in input [:corpus :sha256])]
    (when (nil? given)
      (refuse "コーパスの識別子がありません。「コーパスの識別子を作る」の結果を :corpus に入れてください。"))
    (when-not (and (string? given) (re-matches #"[0-9a-f]{64}" given))
      (refuse "コーパスの識別子の形が正しくありません。:corpus {:sha256 \"64 桁の小文字 16 進数\"} の形で入れてください。"))
    (when-not (= given (sha256 input))
      (refuse "コーパスが識別子と一致しません。行が変わっています。元の行に戻すか、識別子を作り直してください。"))
    {"sha256" given "fields" (count (:fields input)) "patents" (count (:patents input))}))

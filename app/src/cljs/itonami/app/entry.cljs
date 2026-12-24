(ns itonami.app.entry
  "Hirameki (etz) on the device (AWAI-3502). Calls hirameki.methods.analyze
  unchanged. Patent harvest (network), dataset materialization and the CID
  helpers are not used. Every result names the corpus it was computed from
  (itonami.app.corpus). The example fields and assignees are fictional."
  (:require [cljs.reader :as reader]
            [hirameki.methods.analyze :as a]
            [itonami.app.corpus :as corpus]
            [itonami.app.run :as run]))

(def ^:private rows
  "{:fields
 [{:id \"F01\" :name \"Example field: power semiconductors\" :cpc-section :H :cpc-subclass \"H01L\"
   :assignees [[:assignee-a 38] [:assignee-b 22] [:assignee-c 6] [:other 34]]
   :essentiality 0.8 :expired-share 0.2 :expiring-soon-share 0.15 :open-license-share 0.05}
  {:id \"F02\" :name \"Example field: soil sensors\" :cpc-section :G :cpc-subclass \"G01N\"
   :assignees [[:assignee-d 9] [:assignee-e 7] [:other 84]]
   :essentiality 0.2 :expired-share 0.55 :expiring-soon-share 0.2 :open-license-share 0.3}]
 :patents
 [{:id \"P1\" :title \"Example patent\" :jurisdiction :jp :field \"F01\" :assignee :assignee-a
   :status :granted :filing-year 2009 :term-years 20}]
 :ref-year 2026}")

(def ^:private example
  (str "{:corpus {:sha256 \"" (corpus/sha256 (reader/read-string rows)) "\"}\n " (subs rows 1)))

(run/register!
 {:name "identify" :label "コーパスの識別子を作る"
  :help "行（:fields と :patents）の SHA-256 を計算します。分析と報告は、この識別子が行と一致するときだけ動き、結果に識別子を残します。空白や書く順番（マップのキー）が違っても同じ値です。"
  :example rows
  :run (fn [input] {:corpus {:sha256 (corpus/sha256 (corpus/check-rows! input))}})})

(run/register!
 {:name "analyze" :label "分野を分析する"
  :help "分野ごとに最大の出願人の占有率・HHI・チョークポイントの危険度・解放の進み具合・排他の負荷を計算し、de-monopolization / release / open-license / monitor のどれに回すかを示します。特許は満了までの年数を数えます。"
  :example example
  :run (fn [{:keys [fields patents ref-year] :as input}]
         (let [source (corpus/verified input)]
           (assoc (a/analyze {:fields fields :patents patents} (or ref-year 2026)) "corpus" source)))})

(run/register!
 {:name "report" :label "報告を作る"
  :help "同じ分析から Markdown の報告と、CPC の部ごとの網羅状況を作ります。"
  :example example
  :run (fn [{:keys [fields patents ref-year] :as input}]
         (let [source (corpus/verified input)
               an (a/analyze {:fields fields :patents patents} (or ref-year 2026))]
           (str (a/render-report an (a/coverage an))
                "- Corpus id: sha256:" (get source "sha256") "\n")))})

# Hirameki (etz) — Tauri v3 app（AWAI-3502）

閃き — 特許の集中と解放を、この端末で観察します。分野ごとの出願人の占有率から、集中度（HHI）・チョークポイントの危険度・満了や開放ライセンスによる解放の進み具合を計算し、迂回・解放・監視のどれに回すかを示します。外部へは何も送信しません。

この `app/` は、repo の `.cljk` ドメインコードを ClojureScript でそのまま端末内で動かす Tauri v3 アプリです。

## 仕組み

- `scripts/build.mts` が、repo の `.cljk`（`package.json` の `itonami.cljsSources`）を `.cljc` として写し、`src/cljs/itonami/app/entry.cljs`（この app の操作の定義）と固定した `kotoba.lang.text` と一緒に ClojureScript（1.12.145、advanced）で `dist/domain.js` にまとめます。コンパイラの警告が 1 つでもあれば build は失敗します。
- 画面（`src/ui/`）は操作ごとに EDN の入力欄と例を出し、結果を EDN で表示します。実行の記録は端末の localStorage にだけ残ります。
- 分析と報告は、入力の `:corpus {:sha256 …}` が行（`:fields` と `:patents`）の SHA-256 と一致するときだけ動き、結果に同じ識別子を残します。ない・形が違う・一致しない場合は拒否します。識別子は「コーパスの識別子を作る」で作ります。
- 外部への通信はありません。descriptor の `operations` は空、CSP は `connect-src ipc: http://ipc.localhost` だけ、Tauri の権限は読み取り専用の `awai_host_info` だけです。Android の manifest に `INTERNET` 権限はありません。
- 入れていないもの（daemon・送受信・遠隔推論・公開など）は `entry.cljs` の冒頭に書いています。

## 使い方

```bash
pnpm install --frozen-lockfile
pnpm --dir app run test           # build + 8 checks (descriptor, no network API, CSP, capabilities, release pins, host-info, corpus id, every example runs)
pnpm --dir app run build:android  # Android debug APK, package network.itonami.hiramekietz
```

`pnpm --dir app run build` には Clojure CLI（JVM）が要ります。Android には SDK・NDK 27・JDK 21・Rust の `aarch64-linux-android` が要ります。

Store への掲載は network-awai/awai-os の `android/local-apps.json` と `build.py --local-apps-dir` で行います。実機・署名済みの配布は未確認です。

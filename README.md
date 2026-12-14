# 詐欺注意喚起ページ

URLを開くと「引っかかりました」と表示し、開いただけで相手に見える情報を表で見せる1ページHP。
サーバー処理・保存は一切なく、情報はすべて閲覧者のブラウザ内だけで表示します。

- `public/index.html` / `style.css` / `app.js` … 画面
- `public/_headers` … CSP等のセキュリティヘッダ

## 公開手順（Cloudflare Workers 静的アセット）
Git接続し、Deploy command は `npx wrangler deploy`（設定は `wrangler.jsonc`）。
Web Analytics は有効にしない。

ローカル確認: `npx wrangler dev`

## 設計条件（変更しないこと）
- 取得した情報は、訪問者本人の画面に表示するだけ。保存しない・外部へ送らない
- アクセス解析（Cloudflare Web Analytics、Google Analytics等）は入れない。ログ機能（Workers Logs等）も有効にしない
- 表示は `textContent` のみ。外部スクリプト・外部画像・外部フォントは使わない（CSPで禁止）
- 表の情報を大げさに書かない（氏名・電話番号・住所は、開いただけでは分からない）
- 「お金は戻らない」と言い切らない（振り込め詐欺救済法で一部戻る場合がある）

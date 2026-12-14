# 詐欺注意喚起ページ

URLを開くと「引っかかりました」と表示し、開いただけで相手に見える情報を表で見せる1ページHP。
サーバー処理・保存は一切なく、情報はすべて閲覧者のブラウザ内だけで表示します。

- `public/index.html` / `style.css` / `app.js` … 画面
- `public/_headers` … CSP等のセキュリティヘッダ

## 公開手順（Cloudflare Workers 静的アセット）
Git接続し、Deploy command は `npx wrangler deploy`（設定は `wrangler.jsonc`）。
Web Analytics は有効にしない。

ローカル確認: `npx wrangler dev`

# 詐欺注意喚起ページ

URLを開くと「引っかかりました」と表示し、開いただけで相手に見える情報を表で見せる1ページHP。

- `index.html` / `style.css` / `app.js` … 画面
- `functions/api/info.js` … IP・おおよその地域・回線会社を返す（Cloudflare Pages Functions。保存なし）
- `_headers` … CSP等のセキュリティヘッダ

## 公開手順（Cloudflare Pages）
1. Cloudflare ダッシュボード → Workers & Pages → Create → Pages → Git接続でこのリポジトリを選ぶ
2. Build command は空、Output directory は `/`（ルート）
3. 公開後、Web Analytics は有効にしない（来訪者情報を集めない方針のため）

ローカル確認: `npx wrangler pages dev .`

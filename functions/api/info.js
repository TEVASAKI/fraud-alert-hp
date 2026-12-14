// 訪問者本人のブラウザに「相手に見えている情報」を返すだけ。保存・ログ出力はしない。
export async function onRequestGet({ request }) {
  const cf = request.cf || {};
  const body = {
    ip: request.headers.get("CF-Connecting-IP") || "",
    country: cf.country || "",
    region: cf.region || "",
    city: cf.city || "",
    isp: cf.asOrganization || "",
  };
  return new Response(JSON.stringify(body), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
    },
  });
}

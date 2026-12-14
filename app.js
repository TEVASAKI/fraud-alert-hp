(function () {
  "use strict";
  var PREF = {Hokkaido:"北海道",Aomori:"青森県",Iwate:"岩手県",Miyagi:"宮城県",Akita:"秋田県",Yamagata:"山形県",Fukushima:"福島県",Ibaraki:"茨城県",Tochigi:"栃木県",Gunma:"群馬県",Saitama:"埼玉県",Chiba:"千葉県",Tokyo:"東京都",Kanagawa:"神奈川県",Niigata:"新潟県",Toyama:"富山県",Ishikawa:"石川県",Fukui:"福井県",Yamanashi:"山梨県",Nagano:"長野県",Gifu:"岐阜県",Shizuoka:"静岡県",Aichi:"愛知県",Mie:"三重県",Shiga:"滋賀県",Kyoto:"京都府",Osaka:"大阪府",Hyogo:"兵庫県",Nara:"奈良県",Wakayama:"和歌山県",Tottori:"鳥取県",Shimane:"島根県",Okayama:"岡山県",Hiroshima:"広島県",Yamaguchi:"山口県",Tokushima:"徳島県",Kagawa:"香川県",Ehime:"愛媛県",Kochi:"高知県",Fukuoka:"福岡県",Saga:"佐賀県",Nagasaki:"長崎県",Kumamoto:"熊本県",Oita:"大分県",Miyazaki:"宮崎県",Kagoshima:"鹿児島県",Okinawa:"沖縄県"};

  function set(k, v) {
    var el = document.querySelector('[data-k="' + k + '"]');
    if (el) el.textContent = v; // textContent only: never innerHTML
  }

  function device() {
    var ua = navigator.userAgent || "";
    var os = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad"
      : /Android/.test(ua) ? "Androidスマホ／タブレット"
      : /Windows/.test(ua) ? "Windowsパソコン"
      : /Macintosh/.test(ua) ? "Macパソコン" : "不明";
    var br = /Line\//.test(ua) ? "LINEの中" : /Edg\//.test(ua) ? "Edge"
      : /(Chrome|CriOS)\//.test(ua) ? "Chrome" : /(Safari)\//.test(ua) ? "Safari"
      : /Firefox\//.test(ua) ? "Firefox" : "";
    return br ? os + "（" + br + "）" : os;
  }

  function country(code) {
    try { return new Intl.DisplayNames(["ja"], {type: "region"}).of(code); }
    catch (e) { return code; }
  }

  set("device", device());
  set("screen", screen.width + " × " + screen.height);
  set("lang", (navigator.language || "不明") + (/^ja/.test(navigator.language || "") ? "（日本語）" : ""));
  set("time", new Date().toLocaleString("ja-JP") + "（" + (Intl.DateTimeFormat().resolvedOptions().timeZone || "") + "）");
  set("ref", document.referrer ? "別のページから来ました" : "直接開きました");

  fetch("/api/info", {cache: "no-store", credentials: "omit"})
    .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
    .then(function (d) {
      var place = [d.country ? country(d.country) : "", PREF[d.region] || d.region || "", d.city || ""]
        .filter(Boolean).join(" ");
      set("place", place ? "だいたい " + place : "不明");
      set("ip", d.ip || "不明");
      set("isp", d.isp || "不明");
    })
    .catch(function () {
      ["place", "ip", "isp"].forEach(function (k) { set(k, "（このページの公開後に表示されます）"); });
    });
})();

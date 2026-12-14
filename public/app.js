(function () {
  "use strict";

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

  set("device", device());
  set("screen", screen.width + " × " + screen.height);
  set("lang", (navigator.language || "不明") + (/^ja/.test(navigator.language || "") ? "（日本語）" : ""));
  set("time", new Date().toLocaleString("ja-JP") + "（" + (Intl.DateTimeFormat().resolvedOptions().timeZone || "") + "）");
  set("ref", document.referrer ? "別のページから来ました" : "直接開きました");
})();

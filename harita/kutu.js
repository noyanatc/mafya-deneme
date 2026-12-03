// 03.12 m9: okunur hata kutusu + WebGL2 on denetimi (Godot'un Ingilizce "features missing" yazisinin yerine).
// Kisa kod + "Bu ekranin goruntusunu Noyan'a at". Oyun verisi gondermez, hicbir yere bir sey yollamaz.
(function () {
  function kod(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) | 0; }
    return "H" + (h >>> 0).toString(36).toUpperCase().slice(0, 4);
  }
  function goster(baslik, ayr, k) {
    if (document.getElementById("mdkutu")) { return; }
    var d = document.createElement("div");
    d.id = "mdkutu";
    d.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(10,12,16,.95);color:#eee;font:17px/1.45 system-ui,sans-serif;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto";
    var ic = document.createElement("div");
    ic.style.cssText = "max-width:30rem;border:2px solid #c9a227;border-radius:14px;padding:18px;background:#171a21";
    var b = document.createElement("div");
    b.style.cssText = "color:#c9a227;font-size:22px;font-weight:700";
    b.textContent = baslik;
    var p = document.createElement("p");
    p.textContent = ayr;
    var kk = document.createElement("p");
    kk.style.cssText = "font-size:28px;font-weight:800;letter-spacing:2px;color:#c9a227;margin:.4rem 0";
    kk.textContent = "Kod: " + k;
    var n = document.createElement("p");
    n.innerHTML = "<b>Bu ekranın görüntüsünü Noyan’a at.</b>";
    var ua = document.createElement("p");
    ua.style.cssText = "font-size:12px;color:#999;word-break:break-all";
    ua.textContent = navigator.userAgent;
    var a = document.createElement("a");
    a.href = location.href;
    a.style.color = "#c9a227";
    a.textContent = "↻ Yeniden dene";
    ic.appendChild(b); ic.appendChild(p); ic.appendChild(kk); ic.appendChild(n); ic.appendChild(ua); ic.appendChild(a);
    d.appendChild(ic);
    (document.body || document.documentElement).appendChild(d);
  }
  window.mdKutu = goster;
  var gl2 = false;
  try { gl2 = !!document.createElement("canvas").getContext("webgl2"); } catch (e) { gl2 = false; }
  if (!gl2) {
    window.addEventListener("DOMContentLoaded", function () {
      goster("Bu tarayıcıda oyun açılamaz",
        "Ekran kartı desteği (WebGL2) yok. WhatsApp / Telegram içinden açtıysan: sağ üstteki ⋮ (iPhone’da ··· ya da Paylaş) → Chrome’da / Safari’de aç. Olmazsa tarayıcını güncelle.",
        "W2");
    });
  }
  function yut(m) { return /ResizeObserver|NotAllowedError|AbortError|The play\(\) request/.test(m); }
  window.addEventListener("error", function (e) {
    var m = String((e && e.message) || "hata");
    if (!yut(m)) { goster("Oyun durdu", m.slice(0, 180), kod(m)); }
  });
  window.addEventListener("unhandledrejection", function (e) {
    var r = e && e.reason;
    var m = String((r && (r.message || r)) || "hata");
    if (!yut(m)) { goster("Oyun durdu", m.slice(0, 180), kod(m)); }
  });
})();

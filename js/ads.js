const ADSENSE_CLIENT = "ca-pub-XXXXXXXXXXXXXXXX";

function initAdSlot(el) {
  const slot = el.dataset.slot;
  el.classList.add("ad-slot");

  const label = document.createElement("span");
  label.className = "ad-label";
  label.textContent = "Publicidad";

  const ins = document.createElement("ins");
  ins.className = "adsbygoogle";
  ins.style.display = "block";
  ins.dataset.adClient = ADSENSE_CLIENT;
  ins.dataset.adSlot = slot;
  ins.dataset.adFormat = "auto";
  ins.dataset.fullWidthResponsive = "true";

  el.append(label, ins);

  try {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  } catch (e) {
    /* AdSense script no disponible (bloqueado, offline o sin aprobación aún) */
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".ad-placeholder").forEach(initAdSlot);
});

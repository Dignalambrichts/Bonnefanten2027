/* Scales the fixed 1920x1080 design canvas to the window, letterboxed.
   On the real 3840x2160 panel this resolves to exactly 2.0. Add ?grid for a
   10 mm ruler overlay, ?debug for a size readout. */
(function () {
  const W = 1920, H = 1080;
  const stage = document.getElementById("stage");
  const q = new URLSearchParams(location.search);
  if (q.has("grid")) document.body.classList.add("show-grid");
  /* ?motion=off kills every transition, for troubleshooting on the panel. */
  if (q.get("motion") === "off") document.documentElement.setAttribute("data-motion", "off");
  let tag = null;
  if (q.has("debug")) {
    tag = document.createElement("div");
    tag.style.cssText = "position:fixed;left:6px;bottom:6px;z-index:9999;font:12px monospace;color:#0f0;background:#000a;padding:4px 8px";
    document.body.appendChild(tag);
  }
  function fit() {
    const s = Math.min(window.innerWidth / W, window.innerHeight / H);
    stage.style.transform = `scale(${s}) translate(-50%, -50%)`;
    stage.style.transformOrigin = "0 0";
    // translate(-50%,-50%) must use the unscaled box, so offset manually:
    stage.style.transform = `translate(${-W * s / 2}px, ${-H * s / 2}px) scale(${s})`;
    if (tag) tag.textContent = `window ${window.innerWidth}x${window.innerHeight}  scale ${s.toFixed(3)}  = ${(W*s).toFixed(0)}x${(H*s).toFixed(0)}`;
  }
  window.addEventListener("resize", fit);
  fit();
  window.BF = window.BF || {};
  window.BF.stage = { W, H, fit, get scale() { return Math.min(window.innerWidth / W, window.innerHeight / H); } };
})();

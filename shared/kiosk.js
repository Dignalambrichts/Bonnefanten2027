/* Idle handling for unattended kiosks.
   Fires "bf:idle" after --bf-idle-ms without touch, "bf:active" on the next one.
   Each installation decides what its automatic mode does. */

(function () {
  let timer = null;
  let idle = false;

  function ms() {
    const v = getComputedStyle(document.documentElement).getPropertyValue("--bf-idle-ms");
    const n = parseInt(v, 10);
    return Number.isFinite(n) && n > 0 ? n : 45000;
  }

  function goIdle() {
    if (idle) return;
    idle = true;
    document.body.classList.add("idle");
    document.dispatchEvent(new CustomEvent("bf:idle"));
  }

  function wake() {
    clearTimeout(timer);
    if (idle) {
      idle = false;
      document.body.classList.remove("idle");
      document.dispatchEvent(new CustomEvent("bf:active"));
    }
    timer = setTimeout(goIdle, ms());
  }

  ["pointerdown", "keydown", "wheel", "touchstart"].forEach((ev) =>
    window.addEventListener(ev, wake, { passive: true })
  );

  window.BF = window.BF || {};
  window.BF.kiosk = {
    start() { wake(); },
    wake,
    goIdle,
    get isIdle() { return idle; }
  };
})();

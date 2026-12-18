
(() => {
  "use strict";

  // WORKSページだけで実行
  if (!document.body.classList.contains("works-page")) return;

  const header = document.querySelector(".site-header");
  const ornament = document.querySelector(".header-ornament");

  if (!header || !ornament) return;

  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateHeader() {
    const currentY = window.scrollY;

    if (currentY <= 40) {
      header.classList.remove("is-hidden");
      ornament.classList.remove("is-hidden");

    } else if (currentY > lastScrollY + 4) {
      // 下スクロール：隠す
      header.classList.add("is-hidden");
      ornament.classList.add("is-hidden");

    } else if (currentY < lastScrollY - 4) {
      // 上スクロール：表示
      header.classList.remove("is-hidden");
      ornament.classList.remove("is-hidden");
    }

    lastScrollY = currentY;
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });

})();

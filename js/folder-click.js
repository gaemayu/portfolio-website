(() => {
  "use strict";

  const folders = [
    ...document.querySelectorAll(".folder[data-folder]")
  ];

  if (!folders.length) return;

  // 1枚だけ開く
  function openFolder(key) {
    folders.forEach((folder) => {
      folder.classList.toggle(
        "is-open",
        folder.dataset.folder === key
      );
    });
  }

  // フォルダー自体をクリック
  folders.forEach((folder) => {
    folder.addEventListener("click", (event) => {

      // フォルダー内のリンクやボタンは除外
      if (event.target.closest("a, button, input")) return;

      const isOpen = folder.classList.contains("is-open");

      folders.forEach((item) => {
        item.classList.remove("is-open");
      });

      if (!isOpen) {
        folder.classList.add("is-open");
      }
    });
  });

  // ナビゲーションとフォルダーを連動
  const navMap = {
    "#about": "blue",
    "#work": "zebra",
    "#gallery": "green"
  };

  document.querySelectorAll(".global-nav a").forEach((link) => {
    const key = navMap[link.getAttribute("href")];

    if (!key) return;

    link.addEventListener("click", (event) => {
      event.preventDefault();
      openFolder(key);
    });
  });

})();
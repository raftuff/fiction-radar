/* =========================================================
   FICTION RADAR 共通：ヘッダーのハンバーガーメニュー（全ページで読み込む）
   - #menu-toggle で #main-nav を開閉。aria-expanded / aria-label を更新
   - メニュー内のリンク、Escape、メニュー外のクリック、PC幅への切り替えで閉じる
   ※ メニューの開閉処理はこのファイルだけに置く（各ページ・script.js に重複して書かない）
   ========================================================= */
(function () {
  function init() {
    var btn = document.getElementById("menu-toggle");
    var nav = document.getElementById("main-nav");
    if (!btn || !nav || btn.getAttribute("data-menu-ready")) return;
    btn.setAttribute("data-menu-ready", "1");
    btn.setAttribute("aria-controls", "main-nav");

    function isOpen() { return nav.classList.contains("is-open"); }
    function setOpen(open, focusBtn) {
      nav.classList.toggle("is-open", open);
      btn.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
      if (!open && focusBtn) btn.focus();
    }
    setOpen(false);

    btn.addEventListener("click", function () { setOpen(!isOpen()); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) setOpen(false, true);
    });
    document.addEventListener("click", function (e) {
      if (isOpen() && !nav.contains(e.target) && !btn.contains(e.target)) setOpen(false);
    });
    // メニューボタンが出ない幅（PC）に戻ったら閉じる
    var mq = window.matchMedia("(max-width: 1024px)");
    var onChange = function () { if (!mq.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener("change", onChange); else mq.addListener(onChange);
  }

  /* TOP（.header--float）：ヒーロー直下のナビ（#hero-nav）が画面上端に届いたら、共通ヘッダーを追従表示。
     ヘッダーは position: fixed なので、出し入れでコンテンツの位置はずれない。隠れている間は操作対象から外す */
  function initFloat() {
    var head = document.querySelector(".header--float");
    var anchor = document.getElementById("hero-nav");
    if (!head || !anchor) return;
    var shown = null;
    function update() {
      var s = anchor.getBoundingClientRect().top <= 0;
      if (s === shown) return;
      shown = s;
      head.classList.toggle("is-shown", s);
      if ("inert" in head) head.inert = !s;
      if (!s) {  // 隠すときはメニューも閉じる
        var nav = document.getElementById("main-nav"), btn = document.getElementById("menu-toggle");
        if (nav && nav.classList.contains("is-open") && btn) btn.click();
      }
    }
    window.addEventListener("scroll", update, { passive: true });  // 位置を1回測るだけの軽い処理
    window.addEventListener("resize", update);
    update();
  }

  function start() { init(); initFloat(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

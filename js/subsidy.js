/* ========================================
   IT導入補助金LP固有JavaScript
   タブ切替・FAQアコーディオン
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- タブ切替（業種別活用イメージ） ---
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  if (tabBtns.length > 0) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');

        // 全タブ非アクティブ化
        tabBtns.forEach(b => b.classList.remove('is-active'));
        tabPanels.forEach(p => p.classList.remove('is-active'));

        // 対象タブをアクティブ化
        btn.classList.add('is-active');
        const targetPanel = document.getElementById(targetTab);
        if (targetPanel) {
          targetPanel.classList.add('is-active');
        }
      });
    });
  }

  // --- FAQアコーディオン ---
  const faqQuestions = document.querySelectorAll('.faq-question');

  if (faqQuestions.length > 0) {
    faqQuestions.forEach(question => {
      question.addEventListener('click', () => {
        const faqItem = question.closest('.faq-item');
        const isOpen = faqItem.classList.contains('is-open');

        // 他のFAQを全て閉じる（1つだけ開く方式）
        document.querySelectorAll('.faq-item.is-open').forEach(item => {
          item.classList.remove('is-open');
        });

        // クリックされたFAQをトグル
        if (!isOpen) {
          faqItem.classList.add('is-open');
        }
      });
    });
  }
});

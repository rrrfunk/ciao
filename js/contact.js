/* ========================================
   お問い合わせフォーム バリデーション
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // 既存のエラー表示をリセット
    form.querySelectorAll('.form-group').forEach(group => {
      group.classList.remove('has-error');
    });

    // 必須フィールドのバリデーション
    const requiredFields = form.querySelectorAll('[required]');
    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        isValid = false;
        const group = field.closest('.form-group');
        if (group) group.classList.add('has-error');
      }
    });

    // メールアドレスの形式チェック
    const emailField = form.querySelector('#email');
    if (emailField && emailField.value.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailField.value.trim())) {
        isValid = false;
        const group = emailField.closest('.form-group');
        if (group) group.classList.add('has-error');
      }
    }

    if (isValid) {
      // フォーム送信成功のUI表示（実際のバックエンド連携時に変更）
      const submitBtn = form.querySelector('.btn--cta');
      if (submitBtn) {
        submitBtn.textContent = '送信しました！';
        submitBtn.style.background = '#10B981';
        submitBtn.disabled = true;
      }

      // 3秒後にリセット
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.textContent = '送信する →';
          submitBtn.style.background = '';
          submitBtn.disabled = false;
        }
        form.reset();
      }, 3000);
    }
  });
});

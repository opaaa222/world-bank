document.addEventListener('DOMContentLoaded', () => {
  const chatToggleBtn = document.getElementById('chatToggleBtn');
  const chatWindow = document.getElementById('chatWindow');
  const chatCloseBtn = document.getElementById('chatCloseBtn');

  // ჩატის გახსნა
  chatToggleBtn.addEventListener('click', () => {
    chatWindow.classList.remove('hidden');
  });

  chatCloseBtn.addEventListener('click', () => {
    chatWindow.classList.add('hidden');
  });
});
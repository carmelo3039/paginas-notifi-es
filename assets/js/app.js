/**
 * Página de Notificações - Frontend Mentor
 * Funcionalidade: Marcar todas as notificações como lidas
 */

document.addEventListener('DOMContentLoaded', () => {
  const markAllReadBtn = document.getElementById('markAllRead');
  const unreadBadge = document.getElementById('unreadCount');

  function updateUnreadCount() {
    const unreadItems = document.querySelectorAll('.notification-item.unread');
    const count = unreadItems.length;

    unreadBadge.textContent = count;
    if (count === 0) {
      unreadBadge.classList.add('zero');
    } else {
      unreadBadge.classList.remove('zero');
    }
  }

  function markAllAsRead() {
    const unreadItems = document.querySelectorAll('.notification-item.unread');
    unreadItems.forEach((item) => item.classList.remove('unread'));
    updateUnreadCount();
  }

  markAllReadBtn.addEventListener('click', markAllAsRead);

  // Suporte a teclado
  markAllReadBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      markAllAsRead();
    }
  });
});

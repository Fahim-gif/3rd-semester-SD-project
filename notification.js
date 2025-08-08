// Sample notifications (you can load from API or database)
const notifications = [
    { message: "upcoming exam alart 🔔", isRecent: true },
    { message: "New comment on your post.", isRecent: true },
    { message: "Password changed successfully.", isRecent: false },
    { message: "You have a new follower.", isRecent: false },
    { message: "upcoming events ", isRecent: false },
    { message: "someone sent you a messege", isRecent: false },
    { message: "You have a new follower.", isRecent: true },
    { message: "You have a new follower.", isRecent: false },
    { message: "You have a new follower.", isRecent: true },
    { message: "You have a new follower.", isRecent: false}
  ];
  
  const list = document.getElementById('notification-list');
  
  notifications.forEach(notification => {
    const li = document.createElement('li');
    li.className = `notification ${notification.isRecent ? 'recent' : 'old'}`;
    li.textContent = notification.message;
    list.appendChild(li);
  });
  
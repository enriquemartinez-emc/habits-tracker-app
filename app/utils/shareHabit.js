export function shareHabit(habit) {
  const message = `💪 I'm making progress on "${habit.name}"! 
${habit.completed}/${habit.goal} ${habit.unit} done.`;

  if (navigator.share) {
    navigator
      .share({
        title: "My Habit Progress",
        text: message,
        url: window.location.href, // optional: link back to your app
      })
      .catch((err) => console.error("Share failed:", err));
  } else {
    alert("Sharing not supported on this browser");
  }
}

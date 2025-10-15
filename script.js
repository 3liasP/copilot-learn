let currentMode = "balanced";

function showScreen(screenNum) {
  // Hide all screens
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.remove("active");
  });

  // Remove active class from all buttons
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  // Show selected screen
  document.getElementById("screen" + screenNum).classList.add("active");

  // Add active class to clicked button
  document.querySelectorAll(".nav-btn")[screenNum - 1].classList.add("active");
}

function showTooltip(event) {
  const tooltip = document.getElementById("tooltip");
  const target = event.target;
  const rect = target.getBoundingClientRect();

  tooltip.style.top = rect.bottom + 10 + "px";
  tooltip.style.left = rect.left + "px";
  tooltip.classList.add("show");
}

function hideTooltip() {
  setTimeout(() => {
    const tooltip = document.getElementById("tooltip");
    if (!tooltip.matches(":hover")) {
      tooltip.classList.remove("show");
    }
  }, 200);
}

document.getElementById("tooltip")?.addEventListener("mouseleave", function () {
  this.classList.remove("show");
});

function remindLater() {
  showNotification("Will remind you about this pattern later");
  hideTooltip();
}

function dismissLearning() {
  showNotification("Learning suggestion dismissed");
  hideTooltip();
}

function showPractice() {
  showNotification("Practice mode would open here with interactive exercises");
}

function startQuiz() {
  showNotification("Quiz would start here to test your knowledge");
}

function selectMode(card, mode) {
  document.querySelectorAll(".mode-card").forEach((c) => {
    c.classList.remove("selected");
  });
  card.classList.add("selected");
  currentMode = mode;
}

function toggleSwitch(toggle) {
  toggle.classList.toggle("active");
}

function toggleCheckbox(checkbox) {
  if (checkbox.classList.contains("checked")) {
    checkbox.classList.remove("checked");
    checkbox.textContent = "";
  } else {
    checkbox.classList.add("checked");
    checkbox.textContent = "✓";
  }
}

function saveSettings() {
  showNotification("Your learning preferences have been saved!");
}

function showNotification(message) {
  const notification = document.getElementById("notification");
  const notificationText = document.getElementById("notificationText");

  notificationText.textContent = message;
  notification.classList.add("show");

  setTimeout(() => {
    notification.classList.remove("show");
  }, 3000);
}

// Initialize progress bar animations on dashboard load
document.addEventListener("DOMContentLoaded", function () {
  const progressBars = document.querySelectorAll(".progress-fill");
  progressBars.forEach((bar) => {
    const width = bar.style.width;
    bar.style.width = "0";
    setTimeout(() => {
      bar.style.width = width;
    }, 100);
  });
});

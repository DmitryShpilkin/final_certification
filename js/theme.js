const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");


// Функция для применения темы
function applyTheme(theme) {
  document.body.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  // меняем иконку
  if (theme === "dark") {
    themeIcon.src = "Image/Icons/sun.svg";
    themeIcon.alt = "Светлая тема";
    
  } else {
    themeIcon.src = "Image/Icons/moon.svg";
    themeIcon.alt = "Тёмная тема";
  
  }
}

// При загрузке проверяем сохранённую тему
const savedTheme = localStorage.getItem("theme") || "white";
applyTheme(savedTheme);

// Слушатель на кнопку
themeToggle.addEventListener("click", () => {
  const currentTheme = document.body.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "white" : "dark";
  applyTheme(newTheme);
});


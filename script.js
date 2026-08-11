const toggle = document.getElementById("theme-toggle");
const icon = toggle.querySelector("i");

const savedTheme = localStorage.getItem("theme");


// Apply saved theme
if (savedTheme === "dark") {

  document.body.classList.add("dark");

  icon.classList.remove("fa-moon");
  icon.classList.add("fa-sun");

}


// Toggle theme
toggle.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  const isDark =
    document.body.classList.contains("dark");


  if (isDark) {

    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");

    localStorage.setItem(
      "theme",
      "dark"
    );

  } else {

    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");

    localStorage.setItem(
      "theme",
      "light"
    );

  }

});
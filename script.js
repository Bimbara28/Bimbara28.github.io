// -----------------------------------------------------
// ENABLE JAVASCRIPT-ENHANCED STYLES
// -----------------------------------------------------

document.documentElement.classList.add("js");



// -----------------------------------------------------
// DARK / LIGHT THEME
// -----------------------------------------------------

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



// -----------------------------------------------------
// SCROLL REVEAL
// -----------------------------------------------------

const revealElements =
  document.querySelectorAll(".reveal");


const revealObserver =
  new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.08
    }
  );


revealElements.forEach((element) => {

  revealObserver.observe(element);

});



// -----------------------------------------------------
// ACTIVE NAVIGATION LINK
// -----------------------------------------------------

const sections =
  document.querySelectorAll(
    "main section[id]"
  );


const navLinks =
  document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );


const sectionObserver =
  new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (!entry.isIntersecting) {
          return;
        }


        const currentId =
          entry.target.getAttribute("id");


        navLinks.forEach((link) => {

          const targetId =
            link
              .getAttribute("href")
              .replace("#", "");


          link.classList.toggle(
            "active",
            targetId === currentId
          );

        });

      });

    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0
    }
  );


sections.forEach((section) => {

  sectionObserver.observe(section);

});
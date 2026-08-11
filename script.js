// =====================================================
// ENABLE JAVASCRIPT FEATURES
// =====================================================

document.documentElement.classList.add("js");



// =====================================================
// DARK / LIGHT THEME
// =====================================================

const themeToggle =
  document.getElementById("theme-toggle");

const themeIcon =
  themeToggle.querySelector("i");

const savedTheme =
  localStorage.getItem("theme");



if (savedTheme === "dark") {

  document.body.classList.add("dark");

  themeIcon.classList.remove(
    "fa-moon"
  );

  themeIcon.classList.add(
    "fa-sun"
  );

}



themeToggle.addEventListener(
  "click",
  () => {

    document.body.classList.toggle(
      "dark"
    );


    const isDark =
      document.body.classList.contains(
        "dark"
      );


    if (isDark) {

      themeIcon.classList.remove(
        "fa-moon"
      );

      themeIcon.classList.add(
        "fa-sun"
      );


      localStorage.setItem(
        "theme",
        "dark"
      );

    } else {

      themeIcon.classList.remove(
        "fa-sun"
      );

      themeIcon.classList.add(
        "fa-moon"
      );


      localStorage.setItem(
        "theme",
        "light"
      );

    }

  }
);



// =====================================================
// MOBILE MENU
// =====================================================

const menuToggle =
  document.getElementById("menu-toggle");

const navLinksContainer =
  document.getElementById("nav-links");

const menuIcon =
  menuToggle.querySelector("i");



menuToggle.addEventListener(
  "click",
  () => {

    navLinksContainer.classList.toggle(
      "open"
    );


    const menuOpen =
      navLinksContainer.classList.contains(
        "open"
      );


    menuIcon.classList.toggle(
      "fa-bars",
      !menuOpen
    );


    menuIcon.classList.toggle(
      "fa-xmark",
      menuOpen
    );

  }
);



document
  .querySelectorAll(".nav-links a")
  .forEach((link) => {

    link.addEventListener(
      "click",
      () => {

        navLinksContainer.classList.remove(
          "open"
        );


        menuIcon.classList.add(
          "fa-bars"
        );


        menuIcon.classList.remove(
          "fa-xmark"
        );

      }
    );

  });



// =====================================================
// SCROLL REVEAL
// =====================================================

const revealElements =
  document.querySelectorAll(
    ".reveal"
  );


const revealObserver =
  new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(
        (entry) => {

          if (
            entry.isIntersecting
          ) {

            entry.target
              .classList
              .add(
                "is-visible"
              );


            observer.unobserve(
              entry.target
            );

          }

        }
      );

    },
    {
      threshold: 0.08
    }
  );



revealElements.forEach(
  (element) => {

    revealObserver.observe(
      element
    );

  }
);



// =====================================================
// ACTIVE NAVIGATION LINK
// =====================================================

const sections =
  document.querySelectorAll(
    "main section[id]"
  );


const navigationLinks =
  document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );


const sectionObserver =
  new IntersectionObserver(
    (entries) => {

      entries.forEach(
        (entry) => {

          if (
            !entry.isIntersecting
          ) {
            return;
          }


          const currentId =
            entry.target.id;


          navigationLinks.forEach(
            (link) => {

              const targetId =
                link
                  .getAttribute(
                    "href"
                  )
                  .replace(
                    "#",
                    ""
                  );


              link.classList.toggle(
                "active",
                targetId ===
                  currentId
              );

            }
          );

        }
      );

    },
    {
      rootMargin:
        "-34% 0px -56% 0px",

      threshold: 0
    }
  );



sections.forEach(
  (section) => {

    sectionObserver.observe(
      section
    );

  }
);
(function () {
  "use strict";

  var header = document.querySelector(".top");
  var toggle = header && header.querySelector(".nav-toggle");
  var mainNav = header && header.querySelector("nav");
  var desktop = window.matchMedia("(min-width: 700px)");

  if (header && toggle && mainNav) {
    header.classList.add("nav-ready");

    var setOpen = function (open) {
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };

    toggle.addEventListener("click", function () {
      setOpen(!header.classList.contains("is-open"));
    });
    mainNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    var onWiden = function () {
      if (desktop.matches) {
        setOpen(false);
      }
    };
    if (typeof desktop.addEventListener === "function") {
      desktop.addEventListener("change", onWiden);
    } else if (typeof desktop.addListener === "function") {
      desktop.addListener(onWiden);
    }
  }

  var carousels = document.querySelectorAll("[data-carousel]");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  Array.prototype.forEach.call(carousels, function (carousel) {
    var slides = carousel.querySelectorAll(".slide");
    var dots = carousel.querySelector(".dots");
    var previous = carousel.querySelector(".previous");
    var next = carousel.querySelector(".next");
    var count = carousel.querySelector(".carousel-count");
    var current = 0;
    var timer = null;
    var touchStartX = 0;
    var touchStartY = 0;

    if (!slides.length) {
      return;
    }

    carousel.classList.add("is-ready");

    Array.prototype.forEach.call(slides, function (slide, index) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot" + (index === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", "Show photo " + (index + 1));
      dot.addEventListener("click", function () {
        show(index);
        restart();
      });
      dots.appendChild(dot);
      slide.setAttribute("aria-hidden", index === 0 ? "false" : "true");
    });

    function show(index) {
      current = (index + slides.length) % slides.length;
      Array.prototype.forEach.call(slides, function (slide, slideIndex) {
        var active = slideIndex === current;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
      });
      Array.prototype.forEach.call(dots.children, function (dot, dotIndex) {
        dot.classList.toggle("is-active", dotIndex === current);
      });
      updateCount();
    }

    function updateCount() {
      if (count) {
        count.textContent = "Photo " + (current + 1) + " of " + slides.length;
      }
    }

    function stop() {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      stop();
      if (!reduceMotion.matches && slides.length > 1 && !document.hidden) {
        timer = window.setInterval(function () {
          show(current + 1);
        }, 3000);
      }
    }

    function restart() {
      start();
    }

    previous.addEventListener("click", function () {
      show(current - 1);
      restart();
    });
    next.addEventListener("click", function () {
      show(current + 1);
      restart();
    });
    updateCount();
    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", start);
    carousel.addEventListener("touchstart", function (event) {
      touchStartX = event.changedTouches[0].screenX;
      touchStartY = event.changedTouches[0].screenY;
      stop();
    }, { passive: true });
    carousel.addEventListener("touchend", function (event) {
      var deltaX = event.changedTouches[0].screenX - touchStartX;
      var deltaY = event.changedTouches[0].screenY - touchStartY;
      if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
        show(current + (deltaX < 0 ? 1 : -1));
      }
      start();
    }, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });
    if (typeof reduceMotion.addEventListener === "function") {
      reduceMotion.addEventListener("change", start);
    } else if (typeof reduceMotion.addListener === "function") {
      reduceMotion.addListener(start);
    }
    start();
  });

  function isMenuDataValid(menu) {
    var categoryIds = {};
    var itemIds = {};

    if (!Array.isArray(menu)) {
      return false;
    }
    return menu.every(function (category) {
      if (!category || typeof category.id !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(category.id) ||
          typeof category.name !== "string" || !category.name.trim() ||
          !Array.isArray(category.items) || categoryIds[category.id]) {
        return false;
      }
      categoryIds[category.id] = true;
      return category.items.every(function (item) {
        if (!item || typeof item.id !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(item.id) || itemIds[item.id] ||
            typeof item.name !== "string" || !item.name.trim() ||
            typeof item.description !== "string" || typeof item.price !== "string" || !item.price.trim()) {
          return false;
        }
        itemIds[item.id] = true;
        return true;
      });
    });
  }

  function renderMenuData(menu) {
    var menuRoot = document.getElementById("menu");
    var categoryNav = menuRoot && menuRoot.querySelector(".category-jump");
    if (!menuRoot || !categoryNav) {
      return;
    }

    while (categoryNav.firstChild) {
      categoryNav.removeChild(categoryNav.firstChild);
    }
    Array.prototype.forEach.call(menuRoot.querySelectorAll(".cat"), function (section) {
      section.parentNode.removeChild(section);
    });

    menu.forEach(function (category) {
      var link = document.createElement("a");
      link.href = "#" + category.id;
      link.textContent = category.name;
      categoryNav.appendChild(link);

      var section = document.createElement("section");
      var heading = document.createElement("h3");
      var list = document.createElement("ul");
      section.className = "cat";
      section.id = category.id;
      heading.textContent = category.name;
      list.className = "items";
      category.items.forEach(function (item) {
        var row = document.createElement("li");
        var info = document.createElement("div");
        var name = document.createElement("strong");
        var description = document.createElement("span");
        var price = document.createElement("span");

        info.className = "info";
        name.textContent = item.name;
        description.className = "desc";
        description.textContent = item.description;
        price.className = "price";
        price.textContent = item.price;
        info.appendChild(name);
        if (item.description) {
          info.appendChild(description);
        }
        row.appendChild(info);
        row.appendChild(price);
        list.appendChild(row);
      });
      section.appendChild(heading);
      section.appendChild(list);
      menuRoot.appendChild(section);
    });
  }

  if (window.location.protocol !== "file:") {
    if (typeof window.fetch !== "function") {
      console.error("Menu data could not be loaded: this browser does not support fetch.");
    } else {
      window.fetch("menu-data.json").then(function (response) {
        if (!response.ok) {
          throw new Error("menu-data.json returned HTTP " + response.status);
        }
        return response.json();
      }).then(function (menu) {
        if (!isMenuDataValid(menu)) {
          throw new Error("menu-data.json has an invalid format");
        }
        renderMenuData(menu);
      }).catch(function (error) {
        console.error("Could not load menu-data.json; the built-in menu is still shown.", error);
      });
    }
  }

}());

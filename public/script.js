const menuButton = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("is-open", !isExpanded);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navLinks.classList.remove("is-open");
    }
  });
}

const galleryFilters = document.querySelectorAll(".filter-button");
const galleryItems = document.querySelectorAll(".gallery-item");
const galleryCount = document.querySelector("#gallery-count");

if (galleryFilters.length && galleryItems.length && galleryCount) {
  galleryFilters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let visibleCount = 0;

      galleryFilters.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      galleryItems.forEach((item) => {
        const isVisible = filter === "all" || item.dataset.category === filter;
        item.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      galleryCount.textContent = `${visibleCount} ${visibleCount === 1 ? "piece" : "pieces"}`;
    });
  });
}

const projectArtworks = document.querySelectorAll(".project-art[data-slides]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

projectArtworks.forEach((artwork) => {
  const slideSources = artwork.dataset.slides.split("|").filter(Boolean);
  const projectName = artwork.closest(".project-card")?.querySelector("h3")?.textContent
    || artwork.closest("main")?.querySelector("h1")?.textContent
    || "Project";
  const slideshow = document.createElement("div");
  slideshow.className = "project-slideshow";
  slideshow.setAttribute("aria-hidden", "true");

  const slides = slideSources.map((source) => {
    const image = document.createElement("img");
    image.className = "project-slide";
    image.src = source;
    const imageName = source.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ") || "project preview";
    image.alt = `${projectName}: ${imageName}`;
    image.setAttribute("aria-hidden", "true");
    image.addEventListener("error", () => {
      console.error(`Unable to load project slideshow image: ${source}`);
      image.remove();
    });
    slideshow.append(image);
    return image;
  });

  const controls = document.createElement("div");
  controls.className = "project-slideshow-controls";
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", `${projectName} image slideshow controls`);
  controls.setAttribute("aria-hidden", "true");
  controls.innerHTML = `
    <button type="button" data-action="previous" aria-label="Previous image">Prev</button>
    <span class="project-slide-count" aria-live="off"></span>
    <button type="button" data-action="next" aria-label="Next image">Next</button>
    <button type="button" data-action="toggle" aria-label="Play slideshow">Play</button>
  `;
  slideshow.append(controls);
  artwork.append(slideshow);

  let activeIndex = 0;
  let timer;
  let isManuallyPaused = prefersReducedMotion.matches;
  let isHovered = false;
  let isFocused = false;
  let playWhileFocused = false;
  const count = controls.querySelector(".project-slide-count");
  const toggleButton = controls.querySelector('[data-action="toggle"]');

  const updateSlides = () => {
    const availableSlides = slides.filter((slide) => slide.isConnected);
    if (!availableSlides.length) return;
    activeIndex = (activeIndex + availableSlides.length) % availableSlides.length;
    availableSlides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === activeIndex);
      slide.setAttribute("aria-hidden", String(index !== activeIndex));
    });
    count.textContent = `${activeIndex + 1} / ${availableSlides.length}`;
  };

  const stopTimer = () => {
    window.clearInterval(timer);
    timer = undefined;
  };

  const syncPlayback = () => {
    stopTimer();
    const isPlaying = !isManuallyPaused && !isHovered && (!isFocused || playWhileFocused);
    toggleButton.textContent = isManuallyPaused ? "Play" : "Pause";
    toggleButton.setAttribute("aria-label", isManuallyPaused ? "Play slideshow" : "Pause slideshow");
    if (isPlaying && slides.length > 1) {
      timer = window.setInterval(() => {
        activeIndex += 1;
        updateSlides();
      }, 4000);
    }
  };

  const showSlide = (direction) => {
    activeIndex += direction;
    updateSlides();
  };

  controls.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.action === "previous") showSlide(-1);
    if (button.dataset.action === "next") showSlide(1);
    if (button.dataset.action === "toggle") {
      isManuallyPaused = !isManuallyPaused;
      playWhileFocused = !isManuallyPaused && isFocused;
      syncPlayback();
    }
  });

  artwork.addEventListener("mouseenter", () => {
    isHovered = true;
    syncPlayback();
  });
  artwork.addEventListener("mouseleave", () => {
    isHovered = false;
    syncPlayback();
  });
  artwork.addEventListener("focusin", () => {
    isFocused = true;
    playWhileFocused = false;
    syncPlayback();
  });
  artwork.addEventListener("focusout", (event) => {
    if (!(event.relatedTarget instanceof Node) || !artwork.contains(event.relatedTarget)) {
      isFocused = false;
      playWhileFocused = false;
      syncPlayback();
    }
  });

  const imagesReady = slides.map((slide) => new Promise((resolve) => {
    if (slide.complete) {
      resolve(slide.naturalWidth > 0);
    } else {
      slide.addEventListener("load", () => resolve(true), { once: true });
      slide.addEventListener("error", () => resolve(false), { once: true });
    }
  }));

  Promise.all(imagesReady).then((results) => {
    if (!results.some(Boolean)) {
      slideshow.remove();
      return;
    }
    artwork.classList.add("has-slideshow");
    slideshow.removeAttribute("aria-hidden");
    controls.removeAttribute("aria-hidden");
    updateSlides();
    syncPlayback();
  });
});

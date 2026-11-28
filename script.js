// Small interaction: close the mobile navigation after choosing a section
    // and update the document title when the page is ready.
    document.addEventListener("DOMContentLoaded", () => {
      document.title = "Naveen V — Graphic & UI/UX Designer";
      const page = document.querySelector(".page");
      let ticking = false;
      window.addEventListener("scroll", () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const offset = Math.min(window.scrollY * 0.08, 28);
          if (page) page.style.backgroundPosition = `center ${50 + offset / 10}%`;
          ticking = false;
        });
      }, { passive: true });

      document.querySelectorAll(".nav a").forEach((link) => {
        link.addEventListener("click", () => {
          document.querySelectorAll(".nav a").forEach((item) => item.removeAttribute("aria-current"));
          link.setAttribute("aria-current", "page");
        });
      });
    });



/* ABOUT SECTION SCROLL REVEAL */

const aboutRevealElements = document.querySelectorAll(".reveal-about");

if ("IntersectionObserver" in window) {

  const aboutObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  aboutRevealElements.forEach((element) => {
    aboutObserver.observe(element);
  });

} else {

  aboutRevealElements.forEach((element) => {
    element.classList.add("visible");
  });

}

/* ABOUT SECTION SCROLL REVEAL */



/* ==========================================
   PROJECT GRID REVEAL ANIMATION
========================================== */

const projectRevealElements = document.querySelectorAll(".reveal-project");

if ("IntersectionObserver" in window) {

  const projectObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }
  );


  projectRevealElements.forEach((element, index) => {

    // Stagger the entrance for each project
    element.style.transitionDelay = `${(index % 4) * 100}ms`;

    projectObserver.observe(element);

  });

} else {

  projectRevealElements.forEach((element) => {
    element.classList.add("visible");
  });

}


/* ==========================================
   RESET DELAY AFTER REVEAL
========================================== */

projectRevealElements.forEach((element) => {

  element.addEventListener("transitionend", () => {

    element.style.transitionDelay = "0ms";

  });

});

/* ==========================================
   PROJECT GRID REVEAL ANIMATION
========================================== */


/* ==========================================
   SKILLS SECTION REVEAL
========================================== */

const skillRevealElements = document.querySelectorAll(".skill-reveal");

if ("IntersectionObserver" in window) {

  const skillObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -25px 0px"
    }
  );


  skillRevealElements.forEach((element, index) => {

    element.style.transitionDelay = `${(index % 6) * 80}ms`;

    skillObserver.observe(element);

  });

} else {

  skillRevealElements.forEach((element) => {
    element.classList.add("visible");
  });

}

/* ==========================================
   SKILLS SECTION REVEAL
========================================== */



/* ==========================================
   CREATIVE TOOLS REVEAL
========================================== */

const toolsRevealElements = document.querySelectorAll(".tools-reveal");

if ("IntersectionObserver" in window) {

  const toolsObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -30px 0px"
    }
  );


  toolsRevealElements.forEach((element, index) => {

    element.style.transitionDelay = `${index * 150}ms`;

    toolsObserver.observe(element);

  });

} else {

  toolsRevealElements.forEach((element) => {
    element.classList.add("visible");
  });

}
/* ==========================================
   CREATIVE TOOLS REVEAL
========================================== */


/* ==========================================
   DRONE SECTION REVEAL
========================================== */

const droneRevealElements = document.querySelectorAll(
  ".drone-heading, .drone-media, .drone-footer"
);

droneRevealElements.forEach((element) => {
  element.classList.add("drone-reveal");
});


if ("IntersectionObserver" in window) {

  const droneObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );


  droneRevealElements.forEach((element, index) => {

    element.style.transitionDelay = `${index * 120}ms`;

    droneObserver.observe(element);

  });

} else {

  droneRevealElements.forEach((element) => {
    element.classList.add("visible");
  });

}


/* =========================================
   FOOTER YEAR
========================================= */

const cfYear = document.getElementById("cf-year");

if (cfYear) {
  cfYear.textContent = new Date().getFullYear();
}


/* =========================================
   FOOTER SCROLL REVEAL
========================================= */

const creativeFooter = document.querySelector(".creative-footer");

if (creativeFooter && "IntersectionObserver" in window) {

  const cfObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {
          creativeFooter.classList.add("cf-visible");
          cfObserver.unobserve(creativeFooter);
        }

      });

    },
    {
      threshold: 0.12
    }
  );

  cfObserver.observe(creativeFooter);

} else if (creativeFooter) {

  creativeFooter.classList.add("cf-visible");

}



/* branding page 
========================================== */


/* =================================
   LOAD 24 LOCAL IMAGES
================================= */

const gallery = document.getElementById("brandingGallery");

if (gallery) {

  for (let i = 1; i <= 24; i++) {

    const box = document.createElement("div");
    box.className = "branding-image-box";

    const img = document.createElement("img");

    // Change extension if your images are PNG
    img.src = `images/mumtaz/${i}.png`;

    img.alt = `Mumtaz branding design ${i}`;
    img.loading = "lazy";
    img.decoding = "async";

    box.appendChild(img);
    gallery.appendChild(box);

  }

}


/* =================================
   SCROLL REVEAL
================================= */

const boxes = document.querySelectorAll(".branding-image-box");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");
        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.1
  });

  boxes.forEach((box) => observer.observe(box));

} else {

  boxes.forEach((box) => box.classList.add("visible"));

}


/* =================================
   FOOTER YEAR
================================= */

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}



/* =================================
   STICKY HEADER ANIMATION
================================= */

const brandingHeader = document.querySelector(".branding-header");

window.addEventListener("scroll", () => {

  if (brandingHeader) {
    brandingHeader.classList.toggle("scrolled", window.scrollY > 50);
  }

}, { passive: true });


 
/* =================================
   BACK TO TOP + SCROLL PROGRESS
================================= */

const backToTop = document.getElementById("backToTop");

function updateScrollProgress() {

  const scrollTop = window.scrollY;

  const scrollHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollHeight > 0
    ? (scrollTop / scrollHeight) * 100
    : 0;

  if (backToTop) {

    backToTop.style.setProperty(
      "--scroll-progress",
      `${progress}%`
    );

    backToTop.classList.toggle("show", scrollTop > 400);

  }

}

window.addEventListener("scroll", updateScrollProgress, {
  passive: true
});

window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();


/* Smooth back to top */

if (backToTop) {

  backToTop.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}



document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".topbar");

  if (!header) return;

  const originalParent = header.parentNode;

  const placeholder = document.createElement("div");
  placeholder.style.height = header.offsetHeight + "px";
  placeholder.style.display = "none";

  originalParent.insertBefore(placeholder, header);

  // Move header outside containers that may have overflow:hidden
  document.body.appendChild(header);

  header.classList.add("sticky-header");

  function updateHeader() {
    if (window.scrollY > 100) {
      header.classList.add("header-visible");
      placeholder.style.display = "block";
    } else {
      header.classList.remove("header-visible");
      placeholder.style.display = "none";
    }
  }

  window.addEventListener("scroll", updateHeader, { passive: true });

  updateHeader();
});


document.addEventListener("DOMContentLoaded", () => {

  const gallery = document.getElementById("agricultureGrid");

  if (!gallery) return;

  const totalImages = 24;

  // Create 24 image items
  for (let i = 1; i <= totalImages; i++) {

    const item = document.createElement("div");
    item.className = "agriculture-item";

    const img = document.createElement("img");

    img.src = `images/Agriculture-posters/${i}.png`;
    img.alt = `Agriculture poster ${i}`;
    img.loading = "lazy";

    item.appendChild(img);
    gallery.appendChild(item);

  }

  // Scroll reveal animation
  const items = document.querySelectorAll(".agriculture-item");

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("revealed");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.15
  });

  items.forEach(item => observer.observe(item));

});

document.addEventListener("DOMContentLoaded", () => {

  const gallery = document.getElementById("creativeGrid");

  if (!gallery) return;

  const totalImages = 16;

  // Load images
  for (let i = 1; i <= totalImages; i++) {

    const item = document.createElement("div");
    item.className = "creative-item";

    const img = document.createElement("img");

    img.src = `images/Creative-posters/${i}.png`;
    img.alt = `Creative poster ${i}`;
    img.loading = "lazy";

    item.appendChild(img);
    gallery.appendChild(item);

  }

  // Scroll reveal
  const items = document.querySelectorAll(".creative-item");

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("revealed");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.15
  });

  items.forEach(item => observer.observe(item));

});


document.addEventListener("DOMContentLoaded", () => {

  const gallery = document.getElementById("logoGrid");

  if (!gallery) return;

  const totalLogos = 22;

  // Generate logo cards
  for (let i = 1; i <= totalLogos; i++) {

    const card = document.createElement("div");
    card.className = "logo-card";

    const img = document.createElement("img");

    img.src = `images/logo-Design/${i}.png`;
    img.alt = `Logo design ${i}`;
    img.loading = "lazy";

    card.appendChild(img);
    gallery.appendChild(card);

  }

  // Reveal animation
  const cards = document.querySelectorAll(".logo-card");

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("revealed");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.15
  });

  cards.forEach(card => observer.observe(card));

});

document.addEventListener("DOMContentLoaded", () => {

  const gallery = document.getElementById("marketingGrid");

  if (!gallery) return;

  // Support different file extensions
  const images = [
    "1.png",
    "2.png",
    "3.png",
    "4.png",
    "5.jpg",
    "6.jpg",
    "7.png",
    "8.png",
    "9.png",
    "10.jpg",
    "11.jpg",
    "12.jpg",
    "13.jpg",
    "14.jpg",
    "15.jpg",
    "16.jpg",
    "17.jpg",
    "18.jpg",
    "19.png",
    "20.jpg",
    "21.png",
    "22.jpg",
    "23.png",
    "24.jpg",
    "25.jpg",
    "26.jpg",
    "27.png",
    "28.png",
    "29.png",
    "30.jpg",
    "31.png",
    "32.png"
  ];

  images.forEach((filename, index) => {

    const item = document.createElement("div");
    item.className = "marketing-item";

    const img = document.createElement("img");

    img.src = `images/Marketing-posters/${filename}`;
    img.alt = `Marketing poster ${index + 1}`;
    img.loading = "lazy";

    item.appendChild(img);
    gallery.appendChild(item);

  });

  // Scroll reveal
  const items = document.querySelectorAll(".marketing-item");

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("revealed");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.15
  });

  items.forEach(item => observer.observe(item));

});
document.addEventListener("DOMContentLoaded", () => {

  const gallery = document.getElementById("queuefreeGrid");

  if (!gallery) return;

  const totalLogos = 12;

  for (let i = 1; i <= totalLogos; i++) {

    const card = document.createElement("div");
    card.className = "queuefree-item";

    const img = document.createElement("img");

    img.src = `images/Queue free-case study/${i}.png`;
    img.alt = `Queue Free case study screen ${i}`;
    img.loading = "lazy";

    img.onerror = () => {
      console.error("Image failed to load:", img.src);
    };

    card.appendChild(img);
    gallery.appendChild(card);

  }

  const cards = document.querySelectorAll(".queuefree-item");

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.15
  });

  cards.forEach(card => observer.observe(card));

});

document.addEventListener("DOMContentLoaded", () => {

  const gallery = document.getElementById("petoGrid");

  if (!gallery) return;

  const imageHeights = [
    493, 1251, 1518, 1562, 2534, 2274, 1586, 808,
    2492, 1550, 2150, 1768, 1205, 2088, 2221, 1434,
    2867, 2138, 1052, 2175, 577, 484
  ];

  imageHeights.forEach((height, index) => {

    const card = document.createElement("div");
    card.className = "peto-item";

    const img = document.createElement("img");

    img.src = `images/Peto care case study/${index + 1}.png`;
    img.alt = `Peto Care case study screen ${index + 1}`;
    img.width = 954;
    img.height = height;
    img.loading = "lazy";

    img.onerror = () => {
      console.error("Image not found:", img.src);
    };

    card.appendChild(img);
    gallery.appendChild(card);

  });

  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.1
  });

  document.querySelectorAll(".peto-item").forEach(item => {
    observer.observe(item);
  });

});


document.addEventListener("DOMContentLoaded", () => {

  const iframe = document.getElementById("figmaPrototype");
  const nextButton = document.getElementById("nextDesign");
  const prevButton = document.getElementById("prevDesign");

  const designTitle = document.getElementById("designTitle");
  const designNumber = document.getElementById("designNumber");
  const designCounter = document.getElementById("designCounter");
  const designProgress = document.getElementById("designProgress");

  if (!iframe || !nextButton || !prevButton) return;


  // Figma prototype links

  const designs = [

    {
      title: "Website Concept 01",
      url: "https://embed.figma.com/proto/sgAEe0nAFLpCIs6fpvXBUo/navin?node-id=830-271&viewport=-286%2C607%2C0.04&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=295%3A3005&page-id=0%3A1&embed-host=share"
    },

    {
      title: "Website Concept 02",
      url: "https://embed.figma.com/proto/sgAEe0nAFLpCIs6fpvXBUo/navin?node-id=830-710&viewport=-49%2C507%2C0.02&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=295%3A3005&page-id=0%3A1&embed-host=share"
    },

    {
      title: "Website Concept 03",
      url: "https://embed.figma.com/proto/sgAEe0nAFLpCIs6fpvXBUo/navin?node-id=333-10307&viewport=-49%2C507%2C0.02&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=295%3A3005&page-id=0%3A1&embed-host=share"
    },

    {
      title: "Website Concept 04",
      url: "https://embed.figma.com/proto/sgAEe0nAFLpCIs6fpvXBUo/navin?node-id=831-1193&viewport=-49%2C507%2C0.02&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=295%3A3005&page-id=0%3A1&embed-host=share"
    },

    {
      title: "Website Concept 05",
      url: "https://embed.figma.com/proto/sgAEe0nAFLpCIs6fpvXBUo/navin?node-id=831-1770&viewport=-49%2C507%2C0.02&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=295%3A3005&page-id=0%3A1&embed-host=share"
    }

  ];


  let currentIndex = 0;


  function updateDesign(index) {

    currentIndex = index;

    iframe.src = designs[currentIndex].url;

    designTitle.textContent = designs[currentIndex].title;

    const currentNumber = String(currentIndex + 1).padStart(2, "0");
    const totalNumber = String(designs.length).padStart(2, "0");

    designNumber.textContent = `DESIGN ${currentNumber} / ${totalNumber}`;

    designCounter.textContent = `${currentNumber} — ${totalNumber}`;

    designProgress.style.width =
      `${((currentIndex + 1) / designs.length) * 100}%`;

    prevButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === designs.length - 1;

  }


  nextButton.addEventListener("click", () => {

    if (currentIndex < designs.length - 1) {

      updateDesign(currentIndex + 1);

    }

  });


  prevButton.addEventListener("click", () => {

    if (currentIndex > 0) {

      updateDesign(currentIndex - 1);

    }

  });


  updateDesign(0);

});

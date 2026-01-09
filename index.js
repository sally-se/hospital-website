//nav links
const menuicon = document.querySelector(".menu-icon");
const navlinks = document.querySelector(".nav-links");

if (menuicon && navlinks) {
  menuicon.addEventListener("click", () => {
    navlinks.classList.toggle("active");
  });
}

// Select counters by their class and prepare a guarded incrementer
const counters = document.querySelectorAll(".counter");
let countersStarted = false;

const startCounters = () => {
  counters.forEach((counter) => {
    // Start from 0 (no '+' while counting to avoid parse issues)
    counter.innerText = "0";
    const target = +counter.getAttribute("data-target");
    const increment = Math.ceil(target / 100);

    const updateCounter = () => {
      const count =
        parseInt(String(counter.innerText).replace(/\D/g, ""), 10) || 0;
      const next = Math.min(count + increment, target);

      // Append '+' only when we've reached the final value
      counter.innerText = next + (next === target ? "+" : "");

      if (next < target) {
        setTimeout(updateCounter, 20);
      }
    };

    updateCounter();
  });
};

window.addEventListener("scroll", () => {
  const countersection = document.querySelector(".counter-section");
  const sectiontop = countersection.offsetTop;

  if (!countersStarted && window.scrollY + window.innerHeight >= sectiontop) {
    startCounters();
    countersStarted = true;
  }
});

//accordion click

const headers = document.querySelectorAll(".accordion-header");

headers.forEach((header) => {
  // Find icons and content relative to the current header
  const plusIcon = header.querySelector(".plus-icon");
  const minusIcon = header.querySelector(".minus-icon");
  const accordionContent = header.nextElementSibling;

  // Ensure ARIA state exists
  if (!header.hasAttribute("aria-expanded")) {
    header.setAttribute("aria-expanded", "false");
  }

  // Optional: hide minus icon initially
  if (minusIcon) {
    minusIcon.style.display = "none";
  }

  header.addEventListener("click", () => {
    // Toggle header state
    const isExpanded = header.classList.toggle("active");

    // Toggle content visibility if present
    if (accordionContent) {
      if (isExpanded) {
        accordionContent.style.display = "block";
        accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
      } else {
        accordionContent.style.maxHeight = null;
        setTimeout(() => {
          accordionContent.style.display = "none";
        }, 300); // Match transition time
      }
    }

    // Swap icons: show minus when expanded, show plus when collapsed
    if (plusIcon) {
      plusIcon.style.display = isExpanded ? "none" : "block";
    }
    if (minusIcon) {
      minusIcon.style.display = isExpanded ? "block" : "none";
    }

    // Update ARIA
    header.setAttribute("aria-expanded", String(isExpanded));
  });
});

//floating arrow
const scrollToTop = document.querySelector(".floating-arrow");

if (scrollToTop) {
  scrollToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("scroll", () => {
    const scrollTop =
      document.body.scrollTop || document.documentElement.scrollTop;

    if (window.scrollY > 100) {
      scrollToTop.style.display = "block";
    } else {
      scrollToTop.style.display = "none";
    }
  });
}
window.addEventListener("scroll", () => {
  const nav = document.getElementById("main-nav");

  if (window.scrollY > 100) {
    header.classList.add("fixed");
  } else {
    header.classList.remove("fixed");
  }
});
/*
  // Show/hide arrow based on scroll position
  window.addEventListener("scroll", () => {
    const scrollTop =
      document.body.scrollTop || document.documentElement.scrollTop;
    if (scrollTop > 100) {
      scrollToTop.style.display = "block";
    } else {
      scrollToTop.style.display = "none";
    }
  });
}

window.addEventListener("scroll", () => {
  const header = document.getElementById("mainheader");

  if (window.scrollY > 100) {
    header.classList.add("fixed");
  } else {
    header.classList.remove("fixed");
  }
});*/

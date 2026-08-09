const revealItems = document.querySelectorAll(".reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08 }
  );
  revealItems.forEach((item) => revealObserver.observe(item));
}

document.querySelectorAll(".play-toggle").forEach((button) => {
  const card = button.closest(".demo-card");
  const video = card.querySelector("video");

  button.addEventListener("click", async () => {
    if (video.paused) {
      document.querySelectorAll(".demo-card video").forEach((otherVideo) => {
        if (otherVideo !== video) otherVideo.pause();
      });
      await video.play();
      button.textContent = "Pause demo";
    } else {
      video.pause();
      button.textContent = "Play demo";
    }
  });

  video.addEventListener("pause", () => {
    button.textContent = "Play demo";
  });
});

const copyButton = document.querySelector("#copy-bibtex");
copyButton?.addEventListener("click", async () => {
  const bibtex = document.querySelector("#bibtex").textContent;
  try {
    await navigator.clipboard.writeText(bibtex);
    copyButton.textContent = "Copied";
  } catch {
    copyButton.textContent = "Select text";
  }
  window.setTimeout(() => {
    copyButton.textContent = "Copy";
  }, 1600);
});

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-links a")];

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
      });
    },
    { rootMargin: "-20% 0px -65%", threshold: [0.01, 0.2, 0.5] }
  );
  sections.forEach((section) => sectionObserver.observe(section));
}

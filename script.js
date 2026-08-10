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

const liberoRoot = document.querySelector(".libero-pair-player");
let pauseLiberoPair = () => {};

if (liberoRoot) {
  const leftVideo = document.querySelector("#libero-left");
  const rightVideo = document.querySelector("#libero-right");
  const pairLabel = liberoRoot.querySelector(".libero-pair-label");
  const pairButton = document.querySelector(".libero-pair-toggle");
  const pairs = [
    ["01", "02"],
    ["03", "04"],
    ["05", "06"],
    ["07", "08"],
    ["09", "10"],
  ];

  let pairIndex = 0;
  let pairIsPlaying = false;
  let endedVideos = new Set();

  const assetPath = (kind, task) =>
    `assets/${kind}/libero-task-${task}${kind === "images" ? "-poster.webp" : ".mp4"}`;

  const loadPair = (index) => {
    pairIndex = index;
    endedVideos = new Set();
    const [leftTask, rightTask] = pairs[pairIndex];

    leftVideo.src = assetPath("videos", leftTask);
    rightVideo.src = assetPath("videos", rightTask);
    leftVideo.poster = assetPath("images", leftTask);
    rightVideo.poster = assetPath("images", rightTask);
    leftVideo.setAttribute("aria-label", `Libero10 task ${leftTask} demonstration`);
    rightVideo.setAttribute("aria-label", `Libero10 task ${rightTask} demonstration`);
    pairLabel.textContent = `Tasks ${leftTask} + ${rightTask}`;
    liberoRoot.dataset.pair = String(pairIndex);
    leftVideo.load();
    rightVideo.load();
  };

  const playCurrentPair = async () => {
    document.querySelectorAll(".featured-demo video, .demo-card > video").forEach((video) => video.pause());
    pairIsPlaying = true;
    pairButton.textContent = "Pause demos";

    const plays = [];
    if (!leftVideo.ended) plays.push(leftVideo.play());
    if (!rightVideo.ended) plays.push(rightVideo.play());
    await Promise.allSettled(plays);
  };

  pauseLiberoPair = () => {
    pairIsPlaying = false;
    leftVideo.pause();
    rightVideo.pause();
    pairButton.textContent = "Play demos";
  };

  const handleEnded = (side) => {
    endedVideos.add(side);
    if (endedVideos.size !== 2 || !pairIsPlaying) return;

    loadPair((pairIndex + 1) % pairs.length);
    playCurrentPair();
  };

  leftVideo.addEventListener("ended", () => handleEnded("left"));
  rightVideo.addEventListener("ended", () => handleEnded("right"));

  pairButton.addEventListener("click", () => {
    if (pairIsPlaying) {
      pauseLiberoPair();
      return;
    }

    if (leftVideo.ended && rightVideo.ended) loadPair((pairIndex + 1) % pairs.length);
    playCurrentPair();
  });
}

document.querySelectorAll(".play-toggle").forEach((button) => {
  const card = button.closest(".demo-card");
  const video = card.querySelector("video");

  button.addEventListener("click", async () => {
    if (video.paused) {
      pauseLiberoPair();
      document.querySelectorAll(".demo-card > video").forEach((otherVideo) => {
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

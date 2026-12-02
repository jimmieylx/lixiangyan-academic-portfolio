const header = document.querySelector(".site-header");

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

let activeDemo = null;
document.querySelectorAll(".demo-play").forEach((link) => {
  link.addEventListener("click", (event) => {
    const videoId = link.dataset.youtubeId;
    event.preventDefault();
    if (activeDemo) activeDemo.frame.replaceWith(activeDemo.link);

    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
    frame.title = link.getAttribute("aria-label");
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.allowFullscreen = true;
    link.replaceWith(frame);
    activeDemo = { link, frame };
    frame.focus();
  });
});

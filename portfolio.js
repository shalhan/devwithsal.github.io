const portfolio = document.querySelector(".portfolio");
const slides = Array.from(portfolio.querySelectorAll(".portfolio-slide"));
const stage = portfolio.querySelector(".portfolio-stage");
const arrows = portfolio.querySelectorAll(".portfolio-arrow");
const caption = portfolio.querySelector(".portfolio-caption");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const positions = ["before", "left", "center", "right", "after"];
let activeIndex = 0;
let hovering = false;
let timer;

function scheduleSlide() {
  clearTimeout(timer);
  const paused = reducedMotion.matches || hovering || stage.matches(":focus-within") || document.hidden;
  caption.setAttribute("aria-live", paused ? "polite" : "off");
  if (!paused) timer = setTimeout(() => showSlide(activeIndex + 1), 3000);
}

function showSlide(index) {
  const previousIndex = activeIndex;
  const keepFocus = document.activeElement === slides[previousIndex].querySelector(".portfolio-link");
  activeIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    let distance = slideIndex - activeIndex;
    if (distance > slides.length / 2) distance -= slides.length;
    if (distance < -slides.length / 2) distance += slides.length;
    slide.dataset.position = positions[Math.max(-2, Math.min(2, distance)) + 2];
    slide.setAttribute("aria-hidden", String(distance !== 0));
    slide.querySelector(".portfolio-link").tabIndex = distance === 0 ? 0 : -1;
  });
  const { project, view } = slides[activeIndex].dataset;
  caption.querySelector("strong").textContent = project;
  caption.querySelector("span").textContent = view;
  if (keepFocus && activeIndex !== previousIndex) {
    slides[activeIndex].querySelector(".portfolio-link").focus({ preventScroll: true });
  }
  scheduleSlide();
}

stage.addEventListener("click", event => {
  const arrow = event.target.closest(".portfolio-arrow");
  const side = event.target.closest(".portfolio-slide")?.dataset.position;
  if (arrow) showSlide(activeIndex + Number(arrow.dataset.step));
  else if (side === "left" || side === "right") {
    event.preventDefault();
    showSlide(activeIndex + (side === "left" ? -1 : 1));
  }
});

stage.addEventListener("keydown", event => {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!step) return;
  event.preventDefault();
  showSlide(activeIndex + step);
});

stage.addEventListener("pointerenter", event => {
  if (event.pointerType !== "mouse") return;
  hovering = true;
  scheduleSlide();
});
stage.addEventListener("pointerleave", () => {
  hovering = false;
  scheduleSlide();
});
stage.addEventListener("focusin", scheduleSlide);
stage.addEventListener("focusout", () => queueMicrotask(scheduleSlide));
document.addEventListener("visibilitychange", scheduleSlide);
reducedMotion.addEventListener("change", scheduleSlide);

showSlide(0);
slides.forEach(slide => { slide.hidden = false; });
arrows.forEach(arrow => { arrow.hidden = false; });
stage.classList.add("is-enhanced");

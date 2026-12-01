"use strict";

const navWrap = document.querySelector(".nav-wrap");
const menuButton = navWrap.querySelector(".menu-toggle");
const nav = navWrap.querySelector(".nav-pill");
const phoneWidth = window.matchMedia("(max-width: 680px)");

function setMenu(open, returnFocus = false) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  if (returnFocus) menuButton.focus();
}

function syncMenu() {
  navWrap.classList.toggle("mobile-nav", phoneWidth.matches);
  menuButton.hidden = !phoneWidth.matches;
  setMenu(false);
}

syncMenu();
phoneWidth.addEventListener("change", syncMenu);
menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) setMenu(false, true);
});
document.addEventListener("click", (event) => {
  if (!navWrap.contains(event.target) || event.target.closest(".nav-pill a")) setMenu(false);
});
navWrap.addEventListener("focusout", (event) => {
  if (!navWrap.contains(event.relatedTarget)) setMenu(false);
});

const photoButton = document.querySelector("#cycle-photos");
if (photoButton) {
  const photos = [...document.querySelectorAll(".stack-photo")];
  const caption = document.querySelector(".stack-caption");
  let front = 0;
  photoButton.hidden = photos.length < 2;

  photoButton.addEventListener("click", () => {
    front = (front + 1) % photos.length;
    photos.forEach((photo, index) => {
      const depth = (index - front + photos.length) % photos.length;
      photo.dataset.stackDepth = String(depth);
      photo.setAttribute("aria-hidden", String(depth !== 0));
    });
    caption.textContent = photos[front].dataset.caption;
  });
}

const footer = document.querySelector(".site-footer");
const pauseButton = footer.querySelector(".motion-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function syncMotion() {
  pauseButton.hidden = reducedMotion.matches;
}
syncMotion();
reducedMotion.addEventListener("change", syncMotion);
pauseButton.addEventListener("click", () => {
  const paused = footer.classList.toggle("paused");
  pauseButton.setAttribute("aria-label", paused ? "Play footer animation" : "Pause footer animation");
  pauseButton.firstElementChild.textContent = paused ? "▶" : "Ⅱ";
});

const preview = document.querySelector(".vehicle");
const choices = document.querySelector(".choices");
const photo = preview.querySelector("img");
const vehicleName = preview.querySelector("h2");
const spec = preview.querySelector("p");
const price = preview.querySelector("strong");

choices.hidden = false;
choices.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const car = button.dataset;
  choices.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
  button.setAttribute("aria-pressed", "true");
  photo.src = "portfolio/rona-motor/next-chapter/assets/" + car.id + ".jpg";
  photo.alt = car.name;
  vehicleName.textContent = car.name;
  spec.textContent = car.spec;
  price.textContent = car.price;
  preview.search = "?id=" + car.id;
});

const chatDock = document.querySelector(".chat-dock");
const hero = document.querySelector(".hero");
const contact = document.querySelector("#kontak");

function updateFloating() {
  const pastHero = hero.getBoundingClientRect().bottom <= 0;
  const atContact = contact.getBoundingClientRect().top < window.innerHeight;
  chatDock.inert = !pastHero || atContact;
}

window.addEventListener("scroll", updateFloating, { passive: true });
window.addEventListener("resize", updateFloating);
window.addEventListener("pageshow", updateFloating);
new ResizeObserver(updateFloating).observe(document.querySelector("main"));
updateFloating();

const catalog = document.querySelector(".catalog");
window.addEventListener("message", event => {
  if (event.source !== catalog.contentWindow) return;
  if (location.protocol !== "file:" && event.origin !== location.origin) return;
  if (event.data?.type === "rona-height" && Number.isFinite(event.data.height)) {
    catalog.style.height = event.data.height + "px";
  }
});

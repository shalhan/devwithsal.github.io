const top_ = document.querySelector(".top");
const tabs = [...document.querySelectorAll('[role="tab"]')];

function show(name, focus) {
  for (const tab of tabs) {
    const on = tab.id === "t-" + name;
    tab.setAttribute("aria-selected", on);
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
    if (on && focus) tab.focus();
  }
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => show(tab.id.slice(2)));
  tab.addEventListener("keydown", event => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    show(tabs[(i + step + tabs.length) % tabs.length].id.slice(2), true);
  });
});
document.querySelector("[data-go]").addEventListener("click", () => show("booking", true));

// Katalog
const press = (group, chosen) => group.forEach(el => el.setAttribute("aria-pressed", el === chosen));
const chips = [...document.querySelectorAll(".chips button")];
const products = [...document.querySelectorAll(".prod")];
function pick(product) {
  press(products, product);
  document.getElementById("picked").textContent = product.dataset.name;
}
products.forEach(product => product.addEventListener("click", () => pick(product)));
chips.forEach(chip => chip.addEventListener("click", () => {
  press(chips, chip);
  products.forEach(p => { p.hidden = Boolean(chip.dataset.f) && p.dataset.kind !== chip.dataset.f; });
  const chosen = products.find(p => p.getAttribute("aria-pressed") === "true");
  if (chosen.hidden) pick(products.find(p => !p.hidden));
}));

// Booking: enam hari ke depan, sebagian jam sudah terisi
const names = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const hours = ["10.00", "13.00", "16.00"];
const booked = new Set(["0-13.00", "2-10.00", "3-16.00"]);
const daysBox = document.getElementById("days");
const timesBox = document.getElementById("times");
const form = document.querySelector(".book");

function option(box, name, value, text, state = {}, sub) {
  const label = document.createElement("label");
  const input = Object.assign(document.createElement("input"), { type: "radio", name, value, required: true, ...state });
  const span = document.createElement("span");
  span.textContent = text;
  if (sub) span.append(Object.assign(document.createElement("small"), { textContent: sub }));
  label.append(input, span);
  box.append(label);
}
const days = Array.from({ length: 6 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() + i + 1);
  return { day: names[date.getDay()], date: date.getDate() + " " + months[date.getMonth()] };
});
days.forEach((d, i) => option(daysBox, "hari", i, d.day, { checked: i === 0 }, d.date));
function drawTimes() {
  timesBox.replaceChildren();
  const free = hours.filter(h => !booked.has(form.hari.value + "-" + h));
  hours.forEach(h => option(timesBox, "jam", h, h, { disabled: !free.includes(h), checked: h === free[0] }));
  form.querySelector("[type=submit]").disabled = !free.length;
}
daysBox.addEventListener("change", drawTimes);
drawTimes();
form.addEventListener("submit", event => {
  event.preventDefault();
  const day = days[form.hari.value];
  const time = form.jam.value;
  const rows = document.getElementById("rows");
  rows.querySelector(".new")?.remove();
  const row = document.createElement("li");
  row.className = "new";
  const who = document.createElement("b");
  who.textContent = "Anda";
  const when = document.createElement("span");
  when.textContent = `${day.day} ${day.date}, ${time}`;
  row.append(who, when);
  rows.prepend(row);
  document.getElementById("hint").textContent = "Booking masuk. Ini hanya contoh, tidak ada data yang dikirim.";
});

// Tombol WhatsApp mengambang muncul setelah hero, hilang di bagian kontak
const dock = document.querySelector(".dock");
const contact = document.getElementById("kontak");
function updateDock() {
  dock.inert = top_.getBoundingClientRect().bottom > 0 || contact.getBoundingClientRect().top < innerHeight;
}
addEventListener("scroll", updateDock, { passive: true });
addEventListener("resize", updateDock);
addEventListener("pageshow", updateDock);
updateDock();

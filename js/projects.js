const filterButtons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll("#projects .card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const category = btn.dataset.filter;

    cards.forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  });
});

document.querySelectorAll("#projects .flip-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card");
    const flipped = card.classList.toggle("flipped");
    card.querySelector(".card-front").inert = flipped;
    card.querySelector(".card-back").inert = !flipped;
  });
});

const ghBase = ["https:", "", "github.com", "WadeeMuh"].join("/");

document.querySelectorAll("[data-repo]").forEach((link) => {
  link.href = ghBase + "/" + link.dataset.repo;
});

document.querySelectorAll("[data-site]").forEach((link) => {
  link.href = ["https:", "", link.dataset.site].join("/");
});

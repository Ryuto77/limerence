const filters = document.querySelectorAll(".gallery-filter");
const images = document.querySelectorAll(".gallery-img");

const setFilter = (selection) => {
  images.forEach((img) => {
    const category = img.dataset.category;
    img.style.display = selection === "all" || selection === category ? "block" : "none";
  });
};

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((button) => button.classList.remove("active"));
    filter.classList.add("active");
    setFilter(filter.dataset.filter);
  });
});

setFilter("all");

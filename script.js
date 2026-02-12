const pages = document.querySelectorAll(".page");

pages.forEach((page) => {
  page.addEventListener("click", () => {
    if (!page.classList.contains("flipped")) {
      page.classList.add("flipped");
    }
  });
});

(function () {
  var reader = document.querySelector(".portfolio-reader");
  var image = document.getElementById("portfolio-image");
  var previousButton = document.querySelector(".portfolio-control--prev");
  var nextButton = document.querySelector(".portfolio-control--next");
  if (!reader || !image || !previousButton || !nextButton) return;

  var totalPages = Number(reader.getAttribute("data-total-pages")) || 1;
  var currentPage = 1;

  function pagePath(page) {
    return "assets/portfolio-pages/page-" + String(page).padStart(2, "0") + ".jpg";
  }

  function showPage(page) {
    var nextPage = Math.max(1, Math.min(totalPages, page));
    if (nextPage === currentPage && image.complete) return;
    var direction = nextPage > currentPage ? 1 : -1;
    currentPage = nextPage;
    previousButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages;
    image.classList.remove("turning-left", "turning-right");
    image.classList.add(direction > 0 ? "turning-right" : "turning-left");
    image.addEventListener("load", function settle() {
      image.classList.remove("turning-left", "turning-right");
      image.removeEventListener("load", settle);
    });
    image.src = pagePath(currentPage);
    image.alt = "Yin Zhang architectural portfolio, page " + currentPage + " of " + totalPages;

    if (currentPage < totalPages) {
      var preload = new Image();
      preload.src = pagePath(currentPage + 1);
    }
  }

  previousButton.addEventListener("click", function () { showPage(currentPage - 1); });
  nextButton.addEventListener("click", function () { showPage(currentPage + 1); });
  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") showPage(currentPage - 1);
    if (event.key === "ArrowRight") showPage(currentPage + 1);
  });

  previousButton.disabled = true;
})();

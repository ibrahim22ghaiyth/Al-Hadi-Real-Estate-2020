document.addEventListener("DOMContentLoaded", function () {
  var buttons = document.querySelectorAll("button");
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      alert("Thank you. This static 2020 demo form is ready for backend integration.");
    });
  });

  var header = document.querySelector(".client-header");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 80) {
      header.style.boxShadow = "0 8px 24px rgba(0,0,0,.18)";
    } else {
      header.style.boxShadow = "none";
    }
  });
});

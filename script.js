function showMessage() {
  document.getElementById("text").innerHTML = "أهلاً بك في موقع مدينة الأحساء 🌴";
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".mobile-menu");

  button.addEventListener("click", () => {
    menu.classList.toggle("show");
  });
});

window.addEventListener("load", () => {
  alert("مرحباً بك في موقع مدينة الأحساء 🌸");
});

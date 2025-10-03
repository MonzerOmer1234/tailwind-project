let burgerIcon = document.getElementById("burger-icon");

let menu = document.getElementById("menu");

burgerIcon.addEventListener("click", () => {

  menu.classList.toggle("show");
});

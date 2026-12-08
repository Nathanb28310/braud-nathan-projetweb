const menu_deroulant = document.querySelector("#menu-deroulant");
const menu = document.querySelector("#menu");
const bouton_theme = document.querySelector("#theme");


menu_deroulant.addEventListener("click", () => menu.classList.toggle("ouverte"));
bouton_theme.addEventListener("click", () => document.body.classList.toggle("light"));
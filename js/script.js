const menu_deroulant = document.querySelector("#menu-deroulant");
const menu = document.querySelector("#menu");
const bouton_theme = document.querySelector("#theme");

const photo = document.querySelector("#photo-monstre");
const images = ["img/monstres&boss/gobelin.jpeg", 
    "img/monstres&boss/ogre.jpeg", 
    "img/monstres&boss/spider.jpeg",
    "img/monstres&boss/skull.jpeg",
    "img/monstres&boss/witch.jpeg",
    "img/monstres&boss/golem.jpeg",
    "img/monstres&boss/roi-vampire.jpeg",
    "img/monstres&boss/liche.jpeg",
    "img/monstres&boss/golem-adamantium.jpeg",
    "img/monstres&boss/titik.png",
    "img/monstres&boss/salopard.jpeg",
    "img/monstres&boss/Nathan-Paul.jpeg"];
const description = ["Image d'un gobelin", 
                    "Image d'un ogre", 
                    "Image d'une araignée",
                    "Image d'un squelette",
                    "Image d'une sorcière",
                    "Image d'un golem",
                    "Image du Roi vampire",
                    "Image de la Liche",
                    "Image du Golem en adamantium",
                    "Image de Titik l'enfant rapide",
                    "Image du Salopard",
                    "Image de Nathan et Paul"];


const description_images = document.querySelector("#description-image-monstres");

let index = 0;

const prevbtn = document.querySelector("#precedent");
const nextbtn = document.querySelector("#suivant");


menu_deroulant.addEventListener("click", () => menu.classList.toggle("ouverte"));
bouton_theme.addEventListener("click", () => document.body.classList.toggle("light"));

if (document.querySelector(".monstres")) {
    prevbtn.addEventListener("click", () => {
        index = (index - 1) < 0 ? (images.length - 1) : index - 1;
        UpdateImage(index);
    });
    nextbtn.addEventListener("click", () => {
        index = (index + 1) === images.length ? 0 : index + 1;
        UpdateImage(index);
    });

    function UpdateImage(index) {
        photo.src = images[index];
        photo.alt = description[index];
        description_images.textContent = photo.alt
    }
}



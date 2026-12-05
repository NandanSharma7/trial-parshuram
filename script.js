// 1. Mobile menu: show or hide the links when Menu is clicked
let menubutton = document.getElementById("menubutton");
let navlinks = document.getElementById("navlinks");

menubutton.addEventListener("click", function () {
    navlinks.classList.toggle("open");
});

// 2. Home page hero slider: change the picture every 3.5 seconds
let heroimage = document.getElementById("heroimage");
let slidefiles = ["images/shopfront.webp", "images/shelves.webp", "images/garage.webp"];
let slidetext = ["Parshuram Automobiles shop front", "Shelves full of spare parts", "Mechanic repairing a vehicle"];
let index = 0;

if (heroimage !== null) {
    setInterval(function () {
        index = (index + 1) % slidefiles.length; // goes back to 0 after the last picture
        heroimage.setAttribute("src", slidefiles[index]);
        heroimage.setAttribute("alt", slidetext[index]);
    }, 3500);
}

// 3. Gallery: click a small photo to show it in the big box
let gallery = document.getElementById("gallery");
let bigimage = document.getElementById("bigimage");

if (gallery !== null) {
    gallery.addEventListener("click", function (e) {
        if (e.target.classList.contains("thumb")) {
            bigimage.setAttribute("src", e.target.getAttribute("src"));
            bigimage.setAttribute("alt", e.target.getAttribute("alt"));
        }
    });
}

// 4. Parts page: show only the parts of the chosen vehicle
let filterbuttons = document.querySelectorAll(".filter");
let partcards = document.querySelectorAll(".partcard");

for (let button of filterbuttons) {
    button.addEventListener("click", function (e) {
        let chosen = e.currentTarget.id; // the button id matches a class on the cards

        for (let other of filterbuttons) {
            other.classList.remove("active");
        }
        e.currentTarget.classList.add("active");

        for (let card of partcards) {
            if (chosen === "all" || card.classList.contains(chosen)) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        }
    });
}

const toggle = document.getElementById("toggle");
const menu = document.getElementById("menu");

toggle.addEventListener("click", () => {

    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {

        toggle.innerHTML = `<i class="ri-close-line"></i>`;

    } else {

        toggle.innerHTML = `<i class="ri-menu-line"></i>`;

    }

});
const consult = document.querySelector(".hero .button");

consult.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Thank you! We'll contact you soon.");
});
const cards = document.querySelectorAll(".review .card");

let index = 0;

setInterval(() => {

    cards.forEach((card) => {
        card.classList.remove("active");
    });

    cards[index].classList.add("active");

    index++;

    if (index === cards.length) {
        index = 0;
    }

}, 2000);
const plans = document.querySelectorAll(".pricing .button");

plans.forEach((button) => {

    button.addEventListener("click", (event) => {

        event.preventDefault();

        alert("Thank you for choosing this plan! Our team will contact you shortly.");

    });

});
const form = document.getElementById("form");

const name = document.getElementById("name");

const email = document.getElementById("email");

const message = document.getElementById("message");

form.addEventListener("submit", (event) => {

    event.preventDefault();

    // Name Validation

    if (name.value.trim() === "") {

        alert("Please enter your name.");

        name.focus();

        return;

    }

    // Email Validation

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!pattern.test(email.value)) {

        alert("Please enter a valid email.");

        email.focus();

        return;

    }

    // Message Validation

    if (message.value.trim() === "") {

        alert("Please enter your message.");

        message.focus();

        return;

    }

    alert("Message sent successfully!");

    form.reset();

});
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();
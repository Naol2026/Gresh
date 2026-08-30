/* =========================================
   GRESH SALON JAVASCRIPT
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const header = document.getElementById("header");

const menuToggle = document.getElementById("menuToggle");

const navbar = document.getElementById("navbar");

const navLinks = document.querySelectorAll(".nav-link");

const bookingForm = document.getElementById("bookingForm");

const dateInput = document.getElementById("date");

const toast = document.getElementById("toast");

const year = document.getElementById("year");

const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxClose = document.getElementById("lightboxClose");


/* =========================================
   CURRENT YEAR
========================================= */

year.textContent = new Date().getFullYear();


/* =========================================
   HEADER SCROLL EFFECT
========================================= */

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* =========================================
   MOBILE NAVIGATION
========================================= */

menuToggle.addEventListener("click", () => {

    menuToggle.classList.toggle("active");

    navbar.classList.toggle("active");

});


/* Close mobile menu after clicking a link */

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        menuToggle.classList.remove("active");

        navbar.classList.remove("active");

    });

});


/* Close menu when clicking outside */

document.addEventListener("click", (event) => {

    const clickedInsideNav =
        navbar.contains(event.target);

    const clickedMenu =
        menuToggle.contains(event.target);


    if (
        !clickedInsideNav &&
        !clickedMenu &&
        navbar.classList.contains("active")
    ) {

        navbar.classList.remove("active");

        menuToggle.classList.remove("active");

    }

});


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("section[id]");


window.addEventListener("scroll", () => {

    let current = "";


    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 130;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${current}`
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================================
   DATE PICKER
========================================= */

const today = new Date();

const yearValue = today.getFullYear();

const monthValue =
    String(today.getMonth() + 1).padStart(2, "0");

const dayValue =
    String(today.getDate()).padStart(2, "0");


dateInput.min =
    `${yearValue}-${monthValue}-${dayValue}`;


/* =========================================
   BOOKING FORM
========================================= */

bookingForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const service =
        document.getElementById("service").value;

    const date =
        document.getElementById("date").value;

    const time =
        document.getElementById("time").value;

    const message =
        document.getElementById("message").value.trim();


    if (
        !name ||
        !phone ||
        !service ||
        !date
    ) {

        showToast(
            "Please complete the required fields."
        );

        return;

    }


    /*
        This currently prepares the appointment request
        on the front end.

        Replace this section later with:
        - Google Sheets
        - Firebase
        - Supabase
        - PHP
        - Node.js
        - Formspree
        - Your own backend
    */


    const formattedDate =
        new Date(date + "T00:00:00")
            .toLocaleDateString(
                "en-US",
                {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                }
            );


    const bookingMessage = `

Hello Gresh Salon,

I would like to request an appointment.

Name: ${name}

Phone: ${phone}

Service: ${service}

Date: ${formattedDate}

Preferred Time: ${time || "Not specified"}

Additional Request:
${message || "None"}

Thank you.
    `;


    /*
       WhatsApp number.

       IMPORTANT:
       This uses the first phone number visible
       in the provided salon images.

       If the salon confirms another WhatsApp
       number, replace it here.
    */

    const whatsappNumber = "25191119940";


    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=` +
        encodeURIComponent(bookingMessage);


    window.open(
        whatsappURL,
        "_blank"
    );


    showToast(
        "Your booking request has been prepared."
    );


    bookingForm.reset();

});


/* =========================================
   TOAST
========================================= */

let toastTimeout;


function showToast(message) {

    const toastText =
        toast.querySelector("span");


    toastText.textContent = message;

    toast.classList.add("show");


    clearTimeout(toastTimeout);


    toastTimeout = setTimeout(() => {

        toast.classList.remove("show");

    }, 4500);

}


/* =========================================
   GALLERY LIGHTBOX
========================================= */

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const image =
            item.getAttribute("data-image");


        lightboxImage.src = image;

        lightbox.classList.add("show");

        document.body.style.overflow = "hidden";

    });

});


/* Close lightbox */

function closeLightbox() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "";

}


lightboxClose.addEventListener(
    "click",
    closeLightbox
);


/* Close when clicking background */

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/* Close with Escape */

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        lightbox.classList.contains("show")
    ) {

        closeLightbox();

    }

});


/* =========================================
   SMOOTH SCROLL FOR INTERNAL LINKS
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const targetID =
            this.getAttribute("href");


        if (
            targetID === "#" ||
            targetID === ""
        ) {

            return;

        }


        const target =
            document.querySelector(targetID);


        if (!target) {

            return;

        }


        event.preventDefault();


        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});
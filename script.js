/* =========================
   NEXORA DIGITAL AGENCY
   JAVASCRIPT
========================= */

// MOBILE NAVIGATION

const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});

// CLOSE MOBILE MENU

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});

// REDUCED MOTION PREFERENCE

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// SCROLL REVEAL ANIMATION

if (!reducedMotion && "IntersectionObserver" in window) {

    const revealElements = document.querySelectorAll(
        ".service-card, .project-card, .section-heading, .about"
    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.1
    });

    revealElements.forEach(element => {

        element.style.opacity = "0";
        element.style.transform = "translateY(40px)";
        element.style.transition = "0.7s ease";

        observer.observe(element);

    });

}

// INTERACTIVE 3D CARDS

const cards = document.querySelectorAll(
    ".service-card, .project-card"
);

if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {

    cards.forEach(card => {

        card.addEventListener("mousemove", event => {

            if (card.style.opacity === "0") return;

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateX = (rect.height / 2 - y) / 18;
            const rotateY = (x - rect.width / 2) / 18;

            card.style.transition = "transform 0.1s ease";

            card.style.transform =
                `perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-8px)`;

        });

        card.addEventListener("mouseleave", () => {

            if (card.style.opacity === "0") return;

            card.style.transition = "0.4s ease";

            card.style.transform =
                "perspective(1000px) rotateX(0deg) rotateY(0deg)";

        });

    });

}

// ACTIVE NAVIGATION

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

function updateNavigation() {

    let current = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        if (link.getAttribute("href") === "#" + current) {

            link.style.color = "#c084fc";

        } else {

            link.style.color = "";

        }

    });

}

let ticking = false;

window.addEventListener("scroll", () => {

    if (!ticking) {

        window.requestAnimationFrame(() => {

            updateNavigation();
            ticking = false;

        });

        ticking = true;

    }

}, { passive: true });

updateNavigation();

// FACEBOOK AND INSTAGRAM

const facebookURL = "https://www.facebook.com/profile.php?id=61596814996365";
const instagramURL = "https://www.instagram.com/nexora_digitallk/";

const facebookLink =
    document.getElementById("facebook-link");

const instagramLink =
    document.getElementById("instagram-link");

function setupSocialLink(element, url) {

    if (url) {

        element.href = url;
        element.target = "_blank";
        element.rel = "noopener noreferrer";

    } else {

        element.removeAttribute("href");
        element.setAttribute("aria-disabled", "true");
        element.title = "Coming soon";
        element.style.cursor = "default";

    }

}

setupSocialLink(facebookLink, facebookURL);
setupSocialLink(instagramLink, instagramURL);

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

console.log("Nexora Digital Agency loaded successfully.");
/* =========================
   NEXORA CUSTOMER INQUIRY
========================= */

const quoteForm = document.getElementById("quote-form");

const budgetCurrency =
    document.getElementById("budget-currency");

const customerBudget =
    document.getElementById("customer-budget");

// BUDGET OPTIONS

const nexoraBudgets = {

    LKR: [
        "Below LKR 25,000",
        "LKR 25,000 - 50,000",
        "LKR 50,000 - 100,000",
        "LKR 100,000 - 250,000",
        "LKR 250,000 - 500,000",
        "Above LKR 500,000",
        "Let's Discuss"
    ],

    USD: [
        "Below USD 100",
        "USD 100 - 250",
        "USD 250 - 500",
        "USD 500 - 1,000",
        "USD 1,000 - 2,500",
        "Above USD 2,500",
        "Let's Discuss"
    ]

};

// UPDATE BUDGET OPTIONS

function updateBudgetOptions() {

    const currency = budgetCurrency.value;

    customerBudget.innerHTML =
        '<option value="">Select your budget</option>';

    nexoraBudgets[currency].forEach(budget => {

        const option = document.createElement("option");

        option.value = budget;
        option.textContent = budget;

        customerBudget.appendChild(option);

    });

}

budgetCurrency.addEventListener(
    "change",
    updateBudgetOptions
);

updateBudgetOptions();

// SEND CUSTOMER INQUIRY TO WHATSAPP

quoteForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("customer-name").value.trim();

    const business =
        document.getElementById("business-name").value.trim();

    const email =
        document.getElementById("customer-email").value.trim();

    const phone =
        document.getElementById("customer-phone").value.trim();

    const service =
        document.getElementById("customer-service").value;

    const currency = budgetCurrency.value;

    const budget = customerBudget.value;

    const details =
        document.getElementById("project-details").value.trim();

    if (!name || !email || !phone || !service || !budget || !details) {
        alert("Please complete all required fields.");
        return;
    }

    const message = `*NEW NEXORA PROJECT INQUIRY*

Hello Nexora Digital Agency!

I would like to request a quotation.

*CUSTOMER INFORMATION*

Name: ${name}
Business: ${business || "Not provided"}
Email: ${email}
Phone: ${phone}

*PROJECT INFORMATION*

Service: ${service}
Currency: ${currency}
Budget: ${budget}

*PROJECT DETAILS*

${details}

Thank you!
I look forward to hearing from Nexora.`;

    const whatsappNumber = "94716517659";

    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );

});
/* =========================
   NEXORA SOCIAL MEDIA LINKS
========================= */

document.querySelectorAll("#facebook-link").forEach(link => {

    link.href = facebookURL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

});

document.querySelectorAll("#instagram-link").forEach(link => {

    link.href = instagramURL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

});
/* =========================
   NEXORA PRICING SYSTEM
========================= */

(() => {

    const currencyButtons =
        document.querySelectorAll(".currency-btn");

    const packagePrices =
        document.querySelectorAll(".package-price");

    const packageButtons =
        document.querySelectorAll(".package-btn");

    let selectedCurrency = "LKR";

    // CHANGE CURRENCY

    currencyButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedCurrency = button.dataset.currency;

            currencyButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            packagePrices.forEach(price => {

                if (selectedCurrency === "LKR") {

                    price.textContent =
                        "Rs. " +
                        Number(price.dataset.lkr)
                        .toLocaleString("en-US");

                } else {

                    price.textContent =
                        "$" +
                        Number(price.dataset.usd)
                        .toLocaleString("en-US");

                }

            });

        });

    });

    // SEND PACKAGE INQUIRY

    packageButtons.forEach(button => {

        button.addEventListener("click", () => {

            const packageName = button.dataset.package;

            const card = button.closest(".pricing-card");

            const packagePrice =
                card.querySelector(".package-price").textContent;

            const message = `*NEXORA PACKAGE INQUIRY*

Hello Nexora Digital Agency!

I am interested in your website development package.

*Selected Package:* ${packageName}

*Currency:* ${selectedCurrency}

*Starting Price:* ${packagePrice}

I would like to discuss my project requirements and receive a final quotation.

Thank you!`;

            const whatsappURL =
                "https://wa.me/94716517659?text=" +
                encodeURIComponent(message);

            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

        });

    });

})();
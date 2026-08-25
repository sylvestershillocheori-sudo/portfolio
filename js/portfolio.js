prompt("Hi! how are you?")


// ================= MOBILE MENU =================

const menuToggle = document.querySelector('.menu-toggle');
const menuItems = document.querySelector('.menu-items');

menuToggle.addEventListener('click', () => {

    menuItems.classList.toggle('active');

    if (menuItems.classList.contains('active')) {
        menuToggle.textContent = '✕';
    } else {
        menuToggle.textContent = '☰';
    }

});


// ================= CLOSE MOBILE MENU =================

const menuLinks = document.querySelectorAll('.menu-items a');

menuLinks.forEach((link) => {

    link.addEventListener('click', () => {

        menuItems.classList.remove('active');

        menuToggle.textContent = '☰';

    });

});


// ================= SCROLL REVEAL =================

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add('show');

            } else {

                entry.target.classList.remove('show');

            }

        });

    },
    {
        threshold: 0.2
    }
);


revealElements.forEach((element) => {
    revealObserver.observe(element);
});


// ================= BACK TO TOP =================

const backToTop = document.querySelector('#backToTop');

window.addEventListener('scroll', () => {

    if (window.scrollY > 400) {

        backToTop.classList.add('show');

    } else {

        backToTop.classList.remove('show');

    }

});


backToTop.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});

// ================= Contact =================

const form = document.getElementById("contactForm");
const result = document.getElementById("result");
const sendBtn = document.getElementById("sendBtn");
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";
    result.textContent = "";

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: new FormData(form)
        });

        const data = await response.json();

        console.log(data);

        if (response.ok && data.success) {
            result.style.color = "green";
            alert("Message sent successfully!");
            result.textContent = "";
            form.reset();
        } else {
            result.style.color = "red";
            result.textContent = data.message || "Submission failed.";
        }

    } catch (err) {
        console.error(err);
        result.style.color = "red";
        result.textContent = err.message;
    }

    sendBtn.disabled = false;
    sendBtn.textContent = "Send Message";
});

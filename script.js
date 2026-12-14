// Keep fragment targets below the sticky header, including when it wraps.
const header = document.querySelector("header");
function updateHeaderHeight() {
    document.documentElement.style.setProperty("--header-height", `${header.offsetHeight}px`);
}
updateHeaderHeight();
new ResizeObserver(updateHeaderHeight).observe(header);

const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

contactForm.addEventListener("input", () => {
    contactStatus.textContent = "";
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const { name, email, message } = contactForm.elements;
    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        contactStatus.textContent = "Please fill in all fields.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        contactStatus.textContent = "Please enter a valid email address.";
        return;
    }

    contactStatus.textContent = "Form checked. This demo did not send a message.";
});

contactForm.querySelector("button").disabled = false;

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.about-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Console greeting
console.log('Welcome to our simple website! 🎉');

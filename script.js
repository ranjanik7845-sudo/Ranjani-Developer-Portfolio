const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const status = document.getElementById("form-status");

        status.textContent =
            "Thank you! Your form has been completed successfully. This is a demo; no message was sent.";

        contactForm.reset();
    });
}
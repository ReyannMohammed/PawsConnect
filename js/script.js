document.addEventListener('DOMContentLoaded', function () {
    setActiveNav();
    attachFormValidation();
});

function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach((link) => {
        if (link.getAttribute('href') === currentPage || (currentPage === '' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        } else {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
        }
    });
}

function attachFormValidation() {
    const membershipForm = document.getElementById('membership-form');
    const contactForm = document.getElementById('contact-form');

    if (membershipForm) {
        membershipForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const valid = validateMembershipForm(membershipForm);
            if (valid) {
                showFormFeedback('form-feedback', 'Thank you! Your registration request has been received.', true);
                membershipForm.reset();
            }
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const valid = validateContactForm(contactForm);
            if (valid) {
                showFormFeedback('contact-feedback', 'Thank you for contacting us. We will reply within 24 hours.', true);
                contactForm.reset();
            }
        });
    }
}

function validateMembershipForm(form) {
    let isValid = true;
    clearFormErrors(form);

    const fullName = form.fullName;
    const email = form.email;
    const phone = form.phone;
    const petType = form.petType;
    const plan = form.querySelector('input[name="plan"]:checked');
    const terms = form.terms;

    if (!fullName.value.trim()) {
        setError(fullName, 'Please enter your full name.');
        isValid = false;
    }

    if (!validateEmail(email.value)) {
        setError(email, 'Please enter a valid email address.');
        isValid = false;
    }

    if (!phone.value.trim() || !/^[0-9+\s-]{7,20}$/.test(phone.value)) {
        setError(phone, 'Please enter a valid phone number.');
        isValid = false;
    }

    if (!petType.value) {
        setError(petType, 'Please choose a pet type.');
        isValid = false;
    }

    if (!plan) {
        const fieldset = form.querySelector('fieldset');
        setError(fieldset, 'Please select a membership plan.');
        isValid = false;
    }

    if (!terms.checked) {
        setError(terms, 'You must agree to receive updates.');
        isValid = false;
    }

    return isValid;
}

function validateContactForm(form) {
    let isValid = true;
    clearFormErrors(form);

    const nameField = form.contactName;
    const emailField = form.contactEmail;
    const messageField = form.message;

    if (!nameField.value.trim()) {
        setError(nameField, 'Please enter your name.');
        isValid = false;
    }

    if (!validateEmail(emailField.value)) {
        setError(emailField, 'Please enter a valid email address.');
        isValid = false;
    }

    if (!messageField.value.trim()) {
        setError(messageField, 'Please enter a message so we can help you.');
        isValid = false;
    }

    return isValid;
}

function setError(field, message) {
    const container = field.closest('.form-group') || field.closest('fieldset');
    if (!container) return;
    const errorMessage = container.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.textContent = message;
    }
    field.setAttribute('aria-invalid', 'true');
}

function clearFormErrors(form) {
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach((message) => {
        message.textContent = '';
    });
    const invalidFields = form.querySelectorAll('[aria-invalid="true"]');
    invalidFields.forEach((field) => {
        field.removeAttribute('aria-invalid');
    });
    const feedback = form.querySelector('.form-feedback');
    if (feedback) {
        feedback.textContent = '';
        feedback.classList.remove('success-message', 'error-message');
    }
}

function showFormFeedback(elementId, message, success) {
    const feedback = document.getElementById(elementId);
    if (!feedback) return;
    feedback.textContent = message;
    feedback.classList.toggle('success-message', success);
    feedback.classList.toggle('error-message', !success);
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

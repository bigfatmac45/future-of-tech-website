/*
Author: Dhiren
File: form.js (Feedback page)

1. Shows the slider's value live as it moves.
2. Validates every field on submit, shows an error under each invalid one,
   and shows a success message once everything is valid.
*/

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("userForm");
    const slider = document.getElementById("rating");
    const ratingValue = document.getElementById("ratingValue");
    const successMessage = document.getElementById("successMessage");

    // ---- Rating slider ----
    ratingValue.textContent = slider.value;
    slider.addEventListener("input", function () {
        ratingValue.textContent = slider.value;
    });

    // ---- Validation helpers ----
    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // something@something.something

    function setValid(input, isValid) {
        input.classList.toggle("is-invalid", !isValid);
        return isValid;
    }

    // Clear a field's error as soon as the user starts fixing it
    form.querySelectorAll("input, select, textarea").forEach(function (input) {
        input.addEventListener("input", function () {
            input.classList.remove("is-invalid");
        });
    });

    // ---- Submit ----
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        successMessage.classList.add("d-none");

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const country = document.getElementById("country");
        const feedback = document.getElementById("feedback");
        const agree = document.getElementById("agree");
        const genderInputs = form.querySelectorAll('input[name="gender"]');
        const genderFeedback = document.getElementById("genderFeedback");

        // Check every field so all errors show at once
        const checks = [
            setValid(name, name.value.trim().length >= 2),
            setValid(email, EMAIL_PATTERN.test(email.value.trim())),
            setValid(country, country.value !== ""),
            setValid(feedback, feedback.value.trim().length >= 10),
            setValid(agree, agree.checked),
        ];

        // Radios: the message isn't a direct sibling of the inputs,
        // so Bootstrap can't show it automatically; toggle it here
        const genderSelected = Array.from(genderInputs).some(function (input) {
            return input.checked;
        });
        genderInputs.forEach(function (input) {
            input.classList.toggle("is-invalid", !genderSelected);
        });
        genderFeedback.classList.toggle("d-block", !genderSelected);
        checks.push(genderSelected);

        if (checks.every(Boolean)) {
            form.reset();
            ratingValue.textContent = slider.value;
            genderFeedback.classList.remove("d-block");
            successMessage.classList.remove("d-none");
        }
    });

    // Hide the gender message once an option is picked
    form.querySelectorAll('input[name="gender"]').forEach(function (input) {
        input.addEventListener("change", function () {
            document.getElementById("genderFeedback").classList.remove("d-block");
            form.querySelectorAll('input[name="gender"]').forEach(function (r) {
                r.classList.remove("is-invalid");
            });
        });
    });
});

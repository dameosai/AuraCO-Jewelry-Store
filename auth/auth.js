document.addEventListener("DOMContentLoaded", () => {
    const formMessages = {
        "login-form": "Sign-in is a visual preview only. Authentication is not enabled.",
        "register-form": "Account creation is a visual preview only. No account data was saved.",
        "forgot-form": "Password recovery is a visual preview only. No email was sent."
    };

    Object.entries(formMessages).forEach(([formId, message]) => {
        const form = document.getElementById(formId);
        const feedback = document.getElementById("auth-demo-message");
        if (!form || !feedback) return;

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            feedback.textContent = message;
            feedback.hidden = false;
        });
    });
});

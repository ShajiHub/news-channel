// signup.js: checks the sign-up form (module 3, days 13 and 15).

const form = document.getElementById("formSettings");
const errorBox = document.getElementById("errorMsgs");
const pwdInput = document.getElementById("u_pwd");

// One function per rule. Each returns an error message, or "" when the value is fine.
function checkName(value, label) {
    return value.trim() === "" ? `${label} is required.` : "";
}

function checkEmail(value) {
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return emailPattern.test(value) ? "" : "Enter a valid email.";
}

function checkPassword(value) {
    const problems = [];
    if (value.length < 8) problems.push("at least 8 characters");
    if (!/[A-Z]/.test(value)) problems.push("one uppercase letter");
    if (!/[a-z]/.test(value)) problems.push("one lowercase letter");
    if (!/[0-9]/.test(value)) problems.push("one number");
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) problems.push("one special character");
    return problems.length === 0 ? "" : `Password needs ${problems.join(", ")}.`;
}

// which rule checks which input
const rules = {
    u_fname: (v) => checkName(v, "First name"),
    u_lname: (v) => checkName(v, "Last name"),
    u_email: checkEmail,
    u_pwd: checkPassword
};

function showErrors(messages) {
    errorBox.innerHTML = messages.join("<br>");
    errorBox.style.display = messages.length ? "block" : "none";
}

// Check one input: give it a red or green border and return its error ("" if fine).
function checkInput(id) {
    const input = document.getElementById(id);
    const error = rules[id](input.value);
    input.classList.toggle("is-invalid", error !== "");
    input.classList.toggle("is-valid", error === "");
    return error;
}

// Check every input and return the list of errors.
function checkAll() {
    const messages = [];
    for (const id in rules) {
        const error = checkInput(id);
        if (error) messages.push(error);
    }
    return messages;
}

// Live checking: when you leave a box, it turns red or green.
// If the error list is already showing, it updates too.
for (const id in rules) {
    document.getElementById(id).addEventListener("blur", () => {
        if (errorBox.style.display === "block") {
            showErrors(checkAll());
        } else {
            checkInput(id);
        }
    });
}

// On submit: check everything and stop the form if anything is wrong.
form.addEventListener("submit", (event) => {
    const messages = checkAll();
    showErrors(messages);
    if (messages.length > 0) {
        event.preventDefault();
    }
});

// Show / hide password with the eye button.
document.getElementById("togglePwd").addEventListener("click", (event) => {
    const button = event.currentTarget;
    const hidden = pwdInput.type === "password";
    pwdInput.type = hidden ? "text" : "password";
    button.innerHTML = hidden ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
    button.setAttribute("aria-label", hidden ? "Hide password" : "Show password");
});

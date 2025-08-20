(function () {
    emailjs.init({
        publicKey: "oOD7iCAffLhwBJ7Za",
    });
})();



let names = ""
let email = ""
let subject = ""
let message = ""

const nameInput = document.getElementById('name')
const emailInput = document.getElementById('email')
const subjectInput = document.getElementById('subject')
const messgaeInput = document.getElementById('message')
const form = document.getElementById("form")

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const subjectError = document.getElementById("subjectError");
const messageError = document.getElementById("messageError");

nameInput.addEventListener("input", (e) => {
    names = e.target.value
    const hasNumbers = /\d/;
    if (names.trim().length < 3) {
        nameError.textContent = "Please enter at least 3 characters.";
        valid = false;
    } else if (/\d/.test(names) || hasNumbers.test(nameInput)) {
        nameError.textContent = "Name must mot contain numbers.";
    } else {
        nameError.textContent = "";
    }
})

const emailPattern = /^[^\s@]+@[^\s@]+\.com$/;
emailInput.addEventListener("input", (e) => {
    email = e.target.value
    if (!emailPattern.test(email.trim())) {
        emailError.textContent = "Enter a valid .com email address.";
        valid = false;
    } else {
        emailError.textContent = "";
    }
})

subjectInput.addEventListener("input", (e) => {
    subject = e.target.value
    if (subject.trim().length < 2) {
        subjectError.textContent = "Please enter at least 2 characters.";
        valid = false;
        } else {
        subjectError.textContent = "";
    }
})

messgaeInput.addEventListener("input", (e) => {
    message = e.target.value
    if (message.trim().length < 5) {
        messageError.textContent = "Message should be at least 5 characters.";
        valid = false;
    } else {
        messageError.textContent = "";
    }
})

function validateForm() {
    let valid = true;

    if (names.trim().length < 3) {
        nameError.textContent = "Please enter at least 3 characters.";
        valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.com$/;
    if (!emailPattern.test(email.trim())) {
        emailError.textContent = "Enter a valid .com email address.";
        valid = false;
    }

    if (subject.trim().length < 2) {
        subjectError.textContent = "Please enter at least 2 characters.";
        valid = false;
    }

    if (message.trim().length < 5) {
        messageError.textContent = "Message should be at least 5 characters.";
        valid = false;
    }

    return valid;
}

form.addEventListener("submit", (e) => {
    e.preventDefault()

    if (!validateForm()) {
        return;
    }

    const templateParams = {
        name: names,
        message: message,
        title: subject,
        time: email,
        email: email,
    }

    emailjs.send("service_2cxtaub", "template_zbs571c", templateParams)
        .then(() => {
            alert("Message sent successfully!");
            form.reset();
            names = email = subject = message = "";
        })

        .catch((err) => {
            alert("Failed to send message. Please try again.");
            console.error(err);
        });

})

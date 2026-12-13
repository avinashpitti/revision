const form = document.getElementById("registerForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("message");

    if (name === "") {
        message.textContent = "Name is required";
        message.style.color = "red";
    }
    else if (email === "") {
        message.textContent = "Email is required";
        message.style.color = "red";
    }
    else if (password.length < 8) {
        message.textContent = "Password must contain at least 8 characters";
        message.style.color = "red";
    }
    else {
        message.textContent = "Registration successful!";
        message.style.color = "green";
    }

});
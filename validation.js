let loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", (event) => {
    event.preventDefault();
    let form = document.forms["loginForm"];
    let nameValue = form.name.value;
    let passwordValue = form.password.value;

    let isNameValid = validateName(nameValue);
    let isPasswordValid = validatePassword(passwordValue);

    if (isNameValid && isPasswordValid) {
        window.location.href = "2nd.html";
    }
});

function validateName(nameValue) {
    if (!nameValue) {
        document.getElementById("reqUsername").style.display = "block";
        return false;
    }
    document.getElementById("reqUsername").style.display = "none";
    return true;
}

function validatePassword(passwordValue) {
    if (!passwordValue) {
        document.getElementById("reqPassword").style.display = "block";
        document.getElementById("invalidPassword").style.display = "none";
        return false;
    }

    const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/;
    if (!strongPassword.test(passwordValue)) {
        document.getElementById("reqPassword").style.display = "none";
        document.getElementById("invalidPassword").style.display = "block";
        return false;
    }

    document.getElementById("reqPassword").style.display = "none";
    document.getElementById("invalidPassword").style.display = "none";
    return true;
}


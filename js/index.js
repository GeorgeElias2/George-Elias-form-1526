let submitBtn = document.getElementById("submit-button");
let fullname = document.getElementById("fullname");
let email = document.getElementById("email");
let message = document.getElementById("message");

let emailPattern = /\S+@\S+\.\S+/;


function validateForm() {
    let data = {};
    let errors = [];


if (fullname.value !== "") {
    data.fullname = fullname.value;

} else {
    errors.push("Your full name is missing.")

}


if (email.value !== "") {
    if (emailPattern.test(email.value)) {
        data.email = email.value;

    } else {
        errors.push("Your email is invalid.");

    }

    } else {
        errors.push("Your email is missing.")

}


if (message.value !== "") {
    data.message = message.value;

    } else {
        errors.push("Your message is missing.")
}


if (errors.length > 0) {
    console.log("Errors", errors);

    } else {
        console.log("Collected data", data);

        fullname.value = "";
        email.value = "";
        message.value = "";
}
}

submitBtn.addEventListener("click", validateForm);

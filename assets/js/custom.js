const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();
     /*Display it the consle */

    const data = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        rating1: document.getElementById("rating1").value,
        rating2: document.getElementById("rating2").value,
        rating3: document.getElementById("rating3").value
    };

    console.log(data);
     const average = (Number(data.rating1) +
                 Number(data.rating2) +
                 Number(data.rating3)) / 3;
    
    /* Display the form data in the website */

    document.getElementById("result").innerText =
    "First name: " + data.firstName + "\n" +
    "Last name: " + data.lastName + "\n" +
    "Email: " + data.email + "\n" +
    "Phone number: " + data.phone + "\n" +
    "Address: " + data.address + "\n" +
    "Rating 1: " + data.rating1 + "\n" +
    "Rating 2: " + data.rating2 + "\n" +
    "Rating 3: " + data.rating3 + "\n\n" +
    data.firstName + " " + data.lastName + ": " + average.toFixed(2);


});

const submitBtn = document.getElementById("submitBtn");

form.addEventListener("input", function() {
    submitBtn.disabled = !form.checkValidity();
});

const inputs = form.querySelectorAll("input");

inputs.forEach(function(input) {
    input.addEventListener("input", function() {
        if (input.checkValidity()) {
            input.style.borderColor = "";
        } else {
            input.style.borderColor = "red";
        }
    });
});

const phone = document.getElementById("phone");

phone.addEventListener("input", function() {
    let digits = phone.value.replace(/\D/g, "");

    if (digits.startsWith("370")) {
        digits = digits.slice(3);
    }

    digits = digits.slice(0, 8);

    if (digits.length === 0) {
        phone.value = "";
    } else if (digits.length <= 3) {
        phone.value = "+370 " + digits;
    } else {
        phone.value = "+370 " + digits.slice(0, 3) + " " + digits.slice(3);
    }

    phone.style.borderColor = phone.checkValidity() ? "" : "red";
});

const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", function() {
    form.reset();

    document.getElementById("result").innerText = "";

    inputs.forEach(function(input) {
        input.style.borderColor = "";
    });

    submitBtn.disabled = true;
});
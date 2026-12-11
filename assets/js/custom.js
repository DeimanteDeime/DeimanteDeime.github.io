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

/*lab 12*/

let skills = [
    { name: "Deep Learning", status: "Planned", xp: 70 },
    { name: "Computer Vision", status: "Planned", xp: 60 },
    { name: "Machine Learning", status: "In Progress", xp: 80 },
    { name: "C++", status: "In Progress", xp: 50 },
    { name: "Python", status: "Completed", xp: 70 },
    { name: "HTML & CSS", status: "Completed", xp: 50 }
];

const savedSkills = localStorage.getItem("skills");

if (savedSkills !== null) {
    skills = JSON.parse(savedSkills);
}

function renderSkills() {
    document.getElementById("planned").innerHTML = "";
    document.getElementById("inProgress").innerHTML = "";
    document.getElementById("completed").innerHTML = "";

    skills.forEach(function(skill) {
        const card = document.createElement("div");

        card.className = "skill-card";

        card.innerHTML =
    "<h4>" + skill.name + "</h4>" +
    "<p>" + skill.xp + " XP</p>" +
    '<select>' +
        '<option>Planned</option>' +
        '<option>In Progress</option>' +
        '<option>Completed</option>' +
    '</select>';

    const select = card.querySelector("select");

select.value = skill.status;

select.addEventListener("change", function() {
    skill.status = select.value;
    renderSkills();
    updateProgress();
    updateProgressBar();
    updateStatistics();
    saveSkills();
});

        if (skill.status === "Planned") {
            document.getElementById("planned").appendChild(card);
        } else if (skill.status === "In Progress") {
            document.getElementById("inProgress").appendChild(card);
        } else {
            document.getElementById("completed").appendChild(card);
        }
    });
}

renderSkills();

function calculateXP() {
    let totalXP = 0;

    skills.forEach(function(skill) {
        if (skill.status === "Completed") {
            totalXP = totalXP + skill.xp;
        }
    });

    return totalXP;
}


function updateProgress() {
    const totalXP = calculateXP();

    let level;
    let rank;

    if (totalXP >= 300) {
        level = 4;
        rank = "Professional";
    } else if (totalXP >= 150) {
        level = 3;
        rank = "Specialist";
    } else if (totalXP >= 50) {
        level = 2;
        rank = "Trainee";
    } else {
        level = 1;
        rank = "Beginner";
    }

    document.getElementById("totalXP").innerText = totalXP + " XP";
    document.getElementById("level").innerText = level;
    document.getElementById("rank").innerText = rank;
}

updateProgress();

function updateProgressBar() {
    const totalXP = calculateXP();

    let progress;
    let nextXP;
    let nextLevel;

    if (totalXP >= 300) {
        progress = 100;
        nextXP = 300;
        nextLevel = 4;
    } else if (totalXP >= 150) {
        progress = (totalXP - 150) / 150 * 100;
        nextXP = 300;
        nextLevel = 4;
    } else if (totalXP >= 50) {
        progress = (totalXP - 50) / 100 * 100;
        nextXP = 150;
        nextLevel = 3;
    } else {
        progress = totalXP / 50 * 100;
        nextXP = 50;
        nextLevel = 2;
    }

    document.getElementById("progressBar").style.width = progress + "%";
    document.getElementById("progressText").innerText = totalXP + " / " + nextXP + " XP";

    if (totalXP >= 300) {
        document.getElementById("progressTitle").innerText = "Maximum Level Reached";
    } else {
        document.getElementById("progressTitle").innerText = "Progress to Level " + nextLevel;
    }
}

updateProgressBar();

function updateStatistics() {
    const total = skills.length;
    let completed = 0;

    skills.forEach(function(skill) {
        if (skill.status === "Completed") {
            completed++;
        }
    });

    const percentage = completed / total * 100;

    document.getElementById("totalSkills").innerText = total;
    document.getElementById("completedSkills").innerText = completed;
    document.getElementById("completionRate").innerText = percentage.toFixed(1) + "%";
}

updateStatistics();

function saveSkills() {
    localStorage.setItem("skills", JSON.stringify(skills));
}
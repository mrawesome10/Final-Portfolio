const text = "IT Student | Lifelong Learner";
let index = 0;

function typeWriter() {

    if (index < text.length) {

        document.getElementById("typing-text").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter, 100);
    }

}

typeWriter();

function showGreeting() {

    let hour = new Date().getHours();

    if (hour < 12) {

        alert("Good Morning! Welcome to my portfolio.");

    }

    else if (hour < 18) {

        alert("Good Afternoon! Welcome to my portfolio.");

    }

    else {

        alert("Good Evening! Welcome to my portfolio.");

    }

}

function displaySkills() {

    let skills = [

        "System Analysis & Design",
        "English-Arabic Interpretation",
        "Vibe Coding",
        "Network Design & Implementation",
        "Web Design"

    ];

    let output = "<h3>My Skills</h3><ul>";

    for (let i = 0; i < skills.length; i++) {

        output += "<li>" + skills[i] + "</li>";

    }

    output += "</ul>";

    document.getElementById("skills-output").innerHTML = output;

}

function toggleTheme() {

    document.body.classList.toggle("light-mode");

}

window.onscroll = function () {

    let topButton = document.getElementById("topBtn");

    if (document.body.scrollTop > 300 ||
        document.documentElement.scrollTop > 300) {

        topButton.style.display = "block";

    }

    else {

        topButton.style.display = "none";

    }

};

function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

const sections = document.querySelectorAll(".fade-section");

function showSections() {

    sections.forEach(function (section) {

        let position = section.getBoundingClientRect().top;

        let screenPosition = window.innerHeight * 0.8;

        if (position < screenPosition) {

            section.classList.add("show");

        }

    });

}

window.addEventListener("scroll", showSections);

showSections();

document.getElementById("year").innerHTML =
new Date().getFullYear();
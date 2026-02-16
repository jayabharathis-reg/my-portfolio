document.addEventListener("DOMContentLoaded", () => {

/* ================= PRELOADER ================= */
window.addEventListener("load", () => {
    const loader = document.querySelector(".preloader");
    if(loader){
        setTimeout(() => {
            loader.style.opacity = "0";
            setTimeout(() => {
                loader.style.display = "none";
            }, 800);
        }, 1200);
    }
});


/* ================= TYPING EFFECT ================= */
const typingElement = document.querySelector(".typing");
if(typingElement){
    const text = "MCA Student | Aspiring Full Stack Developer";
    let i = 0;

    function typing() {
        if (i < text.length) {
            typingElement.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, 60);
        }
    }
    typing();
}


/* ================= SECTION FADE IN ================= */
const sections = document.querySelectorAll(".section");

function revealSections() {
    const trigger = window.innerHeight * 0.85;

    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < trigger) {
            section.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealSections);
revealSections();


/* ================= SCROLL PROGRESS BAR ================= */
window.addEventListener("scroll", () => {
    const progressBar = document.getElementById("progressBar");
    if(progressBar){
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = progress + "%";
    }
});


/* ================= DARK MODE ================= */
const toggle = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

if(toggle){
    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        localStorage.setItem("theme",
            document.body.classList.contains("dark") ? "dark" : "light"
        );
    });
}


/* ================= MOBILE MENU ================= */
const menuToggle = document.querySelector(".menu-toggle");
const navLinksContainer = document.querySelector(".nav-links");

if(menuToggle){
    menuToggle.addEventListener("click", () => {
        navLinksContainer.classList.toggle("active");
    });
}


/* ================= ACTIVE NAV LINK ================= */
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let fromTop = window.scrollY;

    navLinks.forEach(link => {
        let section = document.querySelector(link.getAttribute("href"));
        if(section){
            if (
                section.offsetTop <= fromTop + 120 &&
                section.offsetTop + section.offsetHeight > fromTop + 120
            ) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        }
    });
});


/* ================= SKILL BAR ANIMATION ================= */
function animateSkills() {
    document.querySelectorAll(".skill-progress").forEach(bar => {
        const width = bar.getAttribute("data-width");
        bar.style.width = width;
    });
}

window.addEventListener("scroll", () => {
    const skillsSection = document.querySelector("#skills");
    if(skillsSection){
        const position = skillsSection.getBoundingClientRect().top;
        if (position < window.innerHeight - 100) {
            animateSkills();
        }
    }
});


/* ================= PARTICLES ================= */
if(typeof tsParticles !== "undefined"){
    tsParticles.load("particles-js", {
        background: { color: "transparent" },
        particles: {
            number: { value: 50 },
            color: { value: "#00f5ff" },
            links: {
                enable: true,
                color: "#00f5ff",
                opacity: 0.3
            },
            move: {
                enable: true,
                speed: 1
            },
            size: { value: 2 }
        }
    });
}


/* ================= CHATBOT ================= */
const chatInput = document.getElementById("chatInput");
const chatBody = document.getElementById("chatBody");
const sendBtn = document.getElementById("sendBtn");

function sendMessage() {
    let msg = chatInput.value.trim();
    if (msg === "") return;

    let lowerMsg = msg.toLowerCase();
    let response = "";

    if (lowerMsg.includes("hi")) {
        response = "Hello! I'm Jayabharathi 👋";
    }
    else if (lowerMsg.includes("skill")) {
        response = "My skills include Python, HTML, CSS, JavaScript, MySQL and Django.";
    }
    else if (lowerMsg.includes("project")) {
        response = "I developed Student Management System and ML based projects.";
    }
    else if (lowerMsg.includes("contact") || lowerMsg.includes("email")) {
        response = "Contact me at jayabharathis2612@gmail.com.";
    }
    else {
        response = "Ask me about my skills or projects 😊";
    }

    chatBody.innerHTML += `
        <div style="text-align:right; margin-bottom:8px;">
            <span style="background:var(--primary); padding:6px 10px; border-radius:10px; color:black;">
                ${msg}
            </span>
        </div>
        <div style="text-align:left; margin-bottom:8px;">
            <span style="background:#222; padding:6px 10px; border-radius:10px;">
                ${response}
            </span>
        </div>
    `;

    chatInput.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;
}

if(sendBtn){
    sendBtn.addEventListener("click", sendMessage);
}

if(chatInput){
    chatInput.addEventListener("keydown", function(e){
        if(e.key === "Enter"){
            sendMessage();
        }
    });
}

});


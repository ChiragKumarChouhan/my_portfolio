/* =====================================================
   CHIRAG.DEV
   COMPLETE SCRIPT
===================================================== */

/* =====================================================
   1. INTERACTIVE PARTICLE BACKGROUND
===================================================== */

const canvas = document.getElementById("backgroundCanvas");

const ctx = canvas.getContext("2d");

let particles = [];

/* =====================================================
   CANVAS SIZE
===================================================== */

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

/* =====================================================
   MOUSE
===================================================== */

const mouse = {
  x: null,
  y: null,

  /* Area affected by mouse */

  radius: 220,
};

/* Mouse movement */

window.addEventListener("mousemove", (event) => {
  mouse.x = event.clientX;
  mouse.y = event.clientY;
});

/* Mouse leaves browser */

window.addEventListener("mouseout", (event) => {
  if (event.relatedTarget === null) {
    mouse.x = null;
    mouse.y = null;
  }
});

/* =====================================================
   PARTICLE CLASS
===================================================== */

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;

    this.y = Math.random() * canvas.height;

    /* Natural movement */

    this.speedX = (Math.random() - 0.5) * 0.25;

    this.speedY = (Math.random() - 0.5) * 0.25;

    /* Particle size */

    this.size = Math.random() * 1.5 + 0.5;
  }

  /* =================================================
       UPDATE PARTICLE
    ================================================= */

  update() {
    /* Natural movement */

    this.x += this.speedX;
    this.y += this.speedY;

    /* =============================================
           MOUSE INTERACTION
        ============================================= */

    if (mouse.x !== null && mouse.y !== null) {
      const dx = this.x - mouse.x;

      const dy = this.y - mouse.y;

      const distance = Math.sqrt(dx * dx + dy * dy);

      /*
                React only when mouse
                is close to particle
            */

      if (distance < mouse.radius) {
        /* Direction away from mouse */

        const angle = Math.atan2(dy, dx);

        /*
                    Stronger effect when
                    particle is closer
                */

        const force = (mouse.radius - distance) / mouse.radius;

        const push = force * 3;

        this.x += Math.cos(angle) * push;

        this.y += Math.sin(angle) * push;
      }
    }

    /* =============================================
           SCREEN WRAP
        ============================================= */

    if (this.x < 0) {
      this.x = canvas.width;
    }

    if (this.x > canvas.width) {
      this.x = 0;
    }

    if (this.y < 0) {
      this.y = canvas.height;
    }

    if (this.y > canvas.height) {
      this.y = 0;
    }
  }

  /* =================================================
       DRAW PARTICLE
    ================================================= */

  draw() {
    ctx.beginPath();

    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

    ctx.fillStyle = "rgba(156,255,0,0.7)";

    ctx.fill();
  }
}

/* =====================================================
   CREATE PARTICLES
===================================================== */

function createParticles() {
  particles = [];

  /*
        Maximum 130 particles
        depending on screen width
    */

  const amount = Math.min(130, Math.floor(window.innerWidth / 10));

  for (let i = 0; i < amount; i++) {
    particles.push(new Particle());
  }
}

createParticles();

window.addEventListener("resize", createParticles);

/* =====================================================
   CONNECT PARTICLES
===================================================== */

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;

      const dy = particles[i].y - particles[j].y;

      const distance = Math.sqrt(dx * dx + dy * dy);

      /*
                Connect particles that
                are close to each other
            */

      if (distance < 130) {
        ctx.beginPath();

        ctx.moveTo(particles[i].x, particles[i].y);

        ctx.lineTo(particles[j].x, particles[j].y);

        let opacity = 0.12 - distance / 1300;

        /*
                    Make connections brighter
                    near mouse
                */

        if (mouse.x !== null && mouse.y !== null) {
          const distanceToMouse1 = Math.hypot(
            particles[i].x - mouse.x,

            particles[i].y - mouse.y,
          );

          const distanceToMouse2 = Math.hypot(
            particles[j].x - mouse.x,

            particles[j].y - mouse.y,
          );

          if (distanceToMouse1 < 220 || distanceToMouse2 < 220) {
            opacity += 0.12;
          }
        }

        ctx.strokeStyle = `rgba(156,255,0,${opacity})`;

        ctx.lineWidth = 0.6;

        ctx.stroke();
      }
    }
  }
}

/* =====================================================
   MOUSE → PARTICLE CONNECTIONS
===================================================== */

function drawMouseConnections() {
  /*
        Do nothing if mouse isn't
        inside the browser
    */

  if (mouse.x === null || mouse.y === null) {
    return;
  }

  particles.forEach((particle) => {
    const distance = Math.hypot(
      particle.x - mouse.x,

      particle.y - mouse.y,
    );

    /*
                Connect mouse with
                nearby particles
            */

    if (distance < 180) {
      ctx.beginPath();

      ctx.moveTo(mouse.x, mouse.y);

      ctx.lineTo(particle.x, particle.y);

      const opacity = (1 - distance / 180) * 0.35;

      ctx.strokeStyle = `rgba(156,255,0,${opacity})`;

      ctx.lineWidth = 0.7;

      ctx.stroke();
    }
  });
}

/* =====================================================
   BACKGROUND ANIMATION LOOP
===================================================== */

function animateBackground() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  /* Update and draw particles */

  particles.forEach((particle) => {
    particle.update();

    particle.draw();
  });

  /* Normal connections */

  drawConnections();

  /* Mouse connections */

  drawMouseConnections();

  requestAnimationFrame(animateBackground);
}

animateBackground();

/* =====================================================
   2. SCROLL REVEAL
===================================================== */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

revealElements.forEach((element) => {
  observer.observe(element);
});

/* =====================================================
   3. ANIMATED SKILL BARS
===================================================== */

const skillBars = document.querySelectorAll(".progress");

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const width = entry.target.dataset.width;

        entry.target.style.width = width + "%";

        skillObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.5,
  },
);

skillBars.forEach((bar) => {
  skillObserver.observe(bar);
});

/* =====================================================
   4. 3D PROJECT CARD HOVER
===================================================== */

const projectCards = document.querySelectorAll(".project");

projectCards.forEach((card) => {
  /* =============================================
           MOUSE MOVE
        ============================================= */

  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;

    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;

    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4;

    const rotateY = ((x - centerX) / centerX) * 4;

    card.style.transform = `
                    perspective(900px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-8px)
                    `;
  });

  /* =============================================
           MOUSE LEAVE
        ============================================= */

  card.addEventListener("mouseleave", () => {
    card.style.transform = `
                    perspective(900px)
                    rotateX(0deg)
                    rotateY(0deg)
                    translateY(0)
                    `;
  });
});

/* =====================================================
   5. MOUSE GLOW
===================================================== */

const mouseGlow = document.createElement("div");

mouseGlow.classList.add("mouse-glow");

document.body.appendChild(mouseGlow);

document.addEventListener("mousemove", (event) => {
  mouseGlow.style.left = event.clientX + "px";

  mouseGlow.style.top = event.clientY + "px";
});

/* =====================================================
   6. BUTTON RIPPLE
===================================================== */

const buttons = document.querySelectorAll(".btn");

buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const ripple = document.createElement("span");

    ripple.classList.add("ripple");

    const rect = button.getBoundingClientRect();

    ripple.style.left = event.clientX - rect.left + "px";

    ripple.style.top = event.clientY - rect.top + "px";

    button.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

/* =====================================================
   7. CONSOLE MESSAGE
===================================================== */

console.log(
  "%c CHIRAG.DEV ",
  "background:#9cff00;color:#000;font-size:20px;font-weight:bold;padding:8px;",
);

console.log("Welcome to my portfolio 🚀");
/* =====================================================
   ASK CHIRAG AI
===================================================== */

const aiInput = document.getElementById("aiInput");

const aiAskBtn = document.getElementById("aiAskBtn");

const answerText = document.getElementById("answerText");

const aiAnswer = document.getElementById("aiAnswer");

const suggestions = document.querySelectorAll(".suggestion");

/* =====================================================
   CHIRAG KNOWLEDGE BASE
===================================================== */

const chiragKnowledge = {
  name: "Chirag Kumar is a BTech Computer Science student and developer who enjoys building websites, applications and AI-powered experiences.",

  education:
    "Chirag is pursuing BTech in Computer Science and Engineering,from ABES Engineering College",

  skills:
    "Chirag works with C++, Python, HTML, CSS, JavaScript, React, Tailwind CSS, Node.js, Git and GitHub. He is also exploring AI and Generative AI.",

  cpp: "Chirag uses C++ mainly for DSA and problem solving. He practices algorithms and data structures regularly.",

  python:
    "Chirag uses Python and is exploring it for AI, automation and application development.",

  javascript:
    "Chirag uses JavaScript for interactive web applications and frontend development.",

  react:
    "Chirag is learning and building projects with React, Vite and modern frontend technologies.",

  tailwind:
    "Chirag uses Tailwind CSS for creating modern and responsive user interfaces.",

  projects:
    "Chirag has worked on projects including Sarthi AI, DSA Lab, React projects and Resume AI.",

  sarthi:
    "Sarthi AI is a multilingual college assistant designed to help students quickly access important college information.",

  dsa: "DSA Lab is Chirag's collection of algorithm implementations, problem-solving experiments and competitive programming practice.",

  resume:
    "Resume AI is an AI-powered resume assistant concept designed to analyze resumes, suggest improvements and help users create stronger job applications.",

  github:
    "Chirag uses Git and GitHub for version control, storing projects and collaborating with code.",
  portfolio: "This is the portfolio of chirag kumar .",
  frontend:
    "Chirag is interested in frontend development and works with HTML, CSS, JavaScript, React and Tailwind CSS.",

  ai: "Chirag is exploring Artificial Intelligence and Generative AI and is interested in building AI-powered applications.",

  goals:
    "Chirag's current direction is to improve his development skills, DSA and AI knowledge while building practical projects.",
};

/* =====================================================
   FIND ANSWER
===================================================== */

function findAnswer(question) {
  const q = question.toLowerCase().trim();

  if (!q) {
    return "Ask me something about Chirag.";
  }

  /* -----------------------------------------------
       NAME
    ----------------------------------------------- */

  if (
    q.includes("who is chirag") ||
    q.includes("who are you") ||
    q.includes("about chirag") ||
    q.includes("tell me about chirag")
  ) {
    return chiragKnowledge.name;
  }

  /* -----------------------------------------------
       EDUCATION
    ----------------------------------------------- */

  if (
    q.includes("education") ||
    q.includes("college") ||
    q.includes("degree") ||
    q.includes("study") ||
    q.includes("studying") ||
    q.includes("btech")
  ) {
    return chiragKnowledge.education;
  }

  /* -----------------------------------------------
       SKILLS
    ----------------------------------------------- */

  if (
    q.includes("skills") ||
    q.includes("technologies") ||
    q.includes("tech stack") ||
    q.includes("know")
  ) {
    return chiragKnowledge.skills;
  }

  /* -----------------------------------------------
       C++
    ----------------------------------------------- */

  if (q.includes("c++") || q.includes("cpp") || q.includes("dsa language")) {
    return chiragKnowledge.cpp;
  }

  /* -----------------------------------------------
       PYTHON
    ----------------------------------------------- */

  if (q.includes("python")) {
    return chiragKnowledge.python;
  }

  /* -----------------------------------------------
       JAVASCRIPT
    ----------------------------------------------- */

  if (q.includes("javascript") || q.includes("js")) {
    return chiragKnowledge.javascript;
  }

  /* -----------------------------------------------
       REACT
    ----------------------------------------------- */

  if (q.includes("react")) {
    return chiragKnowledge.react;
  }

  /* -----------------------------------------------
       TAILWIND
    ----------------------------------------------- */

  if (q.includes("tailwind")) {
    return chiragKnowledge.tailwind;
  }

  /* -----------------------------------------------
       PROJECTS
    ----------------------------------------------- */

  if (
    q.includes("projects") ||
    q.includes("project") ||
    q.includes("built") ||
    q.includes("build")
  ) {
    return chiragKnowledge.projects;
  }

  /* -----------------------------------------------
       SARTHI
    ----------------------------------------------- */

  if (q.includes("sarthi")) {
    return chiragKnowledge.sarthi;
  }

  /* -----------------------------------------------
       DSA
    ----------------------------------------------- */

  if (
    q.includes("dsa") ||
    q.includes("leetcode") ||
    q.includes("algorithm") ||
    q.includes("data structure")
  ) {
    return chiragKnowledge.dsa;
  }

  /* -----------------------------------------------
       RESUME AI
    ----------------------------------------------- */

  if (
    q.includes("resume ai") ||
    q.includes("resume project") ||
    q.includes("resume")
  ) {
    return chiragKnowledge.resume;
  }

  /* -----------------------------------------------
       GITHUB
    ----------------------------------------------- */

  if (q.includes("github") || q.includes("git")) {
    return chiragKnowledge.github;
  }

  /* -----------------------------------------------
       FRONTEND
    ----------------------------------------------- */

  if (
    q.includes("frontend") ||
    q.includes("web development") ||
    q.includes("web developer")
  ) {
    return chiragKnowledge.frontend;
  }

  /* -----------------------------------------------
       AI
    ----------------------------------------------- */

  if (
    q.includes("ai") ||
    q.includes("artificial intelligence") ||
    q.includes("generative ai") ||
    q.includes("genai")
  ) {
    return chiragKnowledge.ai;
  }

  /* -----------------------------------------------
       GOALS
    ----------------------------------------------- */

  if (q.includes("goal") || q.includes("future") || q.includes("career")) {
    return chiragKnowledge.goals;
  }

  /* -----------------------------------------------
       DEFAULT
    ----------------------------------------------- */

  return "I can only answer questions about Chirag, his education, skills, technologies, projects and developer journey.";
}

/* =====================================================
   TYPE ANSWER
===================================================== */

function typeAnswer(text) {
  answerText.innerText = "";

  answerText.classList.add("typing");

  aiAnswer.classList.add("show");

  let index = 0;

  const speed = 15;

  function type() {
    if (index < text.length) {
      answerText.innerText += text.charAt(index);

      index++;

      setTimeout(type, speed);
    } else {
      answerText.classList.remove("typing");
    }
  }

  type();
}

/* =====================================================
   ASK FUNCTION
===================================================== */

function askAI() {
  const question = aiInput.value.trim();

  if (!question) {
    typeAnswer("Ask me something about Chirag.");

    return;
  }

  const answer = findAnswer(question);

  typeAnswer(answer);
}

/* =====================================================
   ASK BUTTON
===================================================== */

aiAskBtn.addEventListener("click", askAI);

/* =====================================================
   ENTER KEY
===================================================== */

aiInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    askAI();
  }
});

/* =====================================================
   SUGGESTION BUTTONS
===================================================== */

suggestions.forEach((button) => {
  button.addEventListener("click", () => {
    aiInput.value = button.innerText;

    askAI();
  });
});

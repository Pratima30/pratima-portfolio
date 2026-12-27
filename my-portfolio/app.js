// 1. Lightweight Animated Water Caustics Background
const canvas = document.getElementById("caustics");
const ctx = canvas.getContext("2d");
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function resize() {
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = canvas.parentElement.clientHeight;
}
window.addEventListener("resize", resize);
resize();

let t = 0;
function drawCaustics() {
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
  ctx.lineWidth = 2;

  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 28) {
      const y =
        h * (0.18 + i * 0.14) +
        Math.sin(x * 0.008 + t + i * 1.4) * 28 +
        Math.cos(x * 0.004 - t * 0.7 + i) * 18;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  if (!prefersReduced) {
    t += 0.012;
    requestAnimationFrame(drawCaustics);
  }
}
drawCaustics();

// 2. Window Content Data
const content = {
  en: {
    heroTitle: "Hi, I'm Pratima.",
    heroSubtitle: "I am b.tech 1st year IT student at Banasthali Vidyapith",
    apps: {
      about: {
        title: "About",
        html: `
          <p>Hello! I'm an enthusiastic and ambitious B.Tech student specializing in Information Technology, with a strong interest in technology, programming, and creative problem-solving.</p>
          <p>I'm currently in my first year of engineering, building a strong foundation in computer science and exploring the fascinating world of web development and software technology.</p>
          <p>I believe in continuous learning, experimenting with new ideas, and turning concepts into practical projects. I'm always excited to explore new technologies, develop my skills, and challenge myself with new opportunities.</p>
          <h3>Education</h3>
          <ul>
            <li><strong>Degree:</strong> Bachelor of Technology (B.Tech)</li>
            <li><strong>Specialization:</strong> Information Technology</li>
            <li><strong>Current Year:</strong> First Year</li>
          </ul>
          <h3>My Interests</h3>
          <ul>
            <li>Web Development</li>
            <li>Programming &amp; Coding</li>
            <li>Artificial Intelligence</li>
            <li>Software Development</li>
            <li>UI/UX Design</li>
            <li>Exploring New Technologies</li>
          </ul>
          <h3>My Vision</h3>
          <p>My goal is to become a skilled technology professional, build meaningful digital solutions, and continuously grow as a developer.</p>
          <p><em>"Learning today, building tomorrow."</em></p>
        `
      },
      skills: {
        title: "Skills & Expertise",
        html: `
          <p>I believe in learning step by step and building my technical knowledge through practice and exploration. As a first-year B.Tech IT student, I'm developing my programming fundamentals and exploring different areas of technology.</p>
          <h3>1. Programming &amp; Development</h3>
          <ul>
            <li>HTML – Basic Web Page Structure</li>
            <li>JavaScript – Basic Programming Concepts</li>
            <li>Python – Programming Fundamentals</li>
          </ul>
          <h3>2. Technical Skills</h3>
          <ul>
            <li>Frontend Development (Beginner)</li>
            <li>AutoCAD</li>
            <li>Basic Computer Knowledge</li>
          </ul>
          <h3>3. Tools &amp; Technologies</h3>
          <ul>
            <li>Visual Studio Code</li>
            <li>Git &amp; GitHub</li>
            <li>Microsoft Office</li>
          </ul>
          <h3>4. Soft Skills</h3>
          <ul>
            <li>Problem-Solving</li>
            <li>Creative Thinking</li>
            <li>Communication</li>
            <li>Time Management</li>
            <li>Adaptability</li>
            <li>Teamwork</li>
            <li>Self-Learning</li>
          </ul>
          <h3>5. Currently Exploring</h3>
          <ul>
            <li>UI/UX Design</li>
            <li>React.js</li>
            <li>Backend Development</li>
            <li>Database Management</li>
            <li>Artificial Intelligence</li>
          </ul>
        `
      },
      projects: {
        title: "Projects",
        html: `
          <p>I believe that practical experience is an important part of learning. Through projects and creative exploration, I aim to apply my knowledge and develop useful solutions.</p>
          <h3>1. Arogya Plus – Application Project</h3>
          <p><strong>Project Type:</strong> Application Development</p>
          <p>Worked on the Arogya Plus application, gaining practical exposure to application development and understanding how technology can be used to create solutions in the healthcare domain.</p>
          <p><strong>Key Highlights:</strong></p>
          <ul>
            <li>Worked on the Arogya Plus application.</li>
            <li>Explored the role of technology in healthcare.</li>
            <li>Gained practical project experience.</li>
            <li>Improved my understanding of application-based solutions.</li>
          </ul>
          <h3>2. Personal Portfolio Website</h3>
          <p><strong>Project Type:</strong> Web Development</p>
          <p>Developed a personal portfolio website to showcase my introduction, technical skills, projects, and learning journey.</p>
          <p><strong>Technologies Used:</strong></p>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
          </ul>
          <h3>Achievements &amp; Certifications</h3>
          <ul>
            <li>Currently building my technical knowledge through academic and personal projects.</li>
            <li>Exploring new technologies and development tools.</li>
            <li>Continuously working towards improving my technical skills.</li>
          </ul>
        `
      },
      connect: {
        title: "Connect with Me",
        html: `
          <h3>Contact Information</h3>
          <p><strong>Phone:</strong> <a href="tel:+916005225903">+91 6005225903</a></p>
          <p><strong>Email:</strong> <a href="mailto:p441485@gmail.com">p441485@gmail.com</a></p>
          <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/pratima-kuntal-82b791424" target="_blank" rel="noopener noreferrer">https://www.linkedin.com/in/pratima-kuntal-82b791424</a></p>
          <p><strong>GitHub:</strong> <a href="https://github.com/Pratima30" target="_blank" rel="noopener noreferrer">https://github.com/Pratima30</a></p>
        `
      }
    }
  }
};

let currentLang = "en";
let activeAppKey = null;

// 3. Open / Close Modals + Draggable Icons (Desktop)
const stage = document.getElementById("stage");
const backdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModal");
const heroTitle = document.querySelector(".hero h1");
const heroSubtitle = document.querySelector(".hero p");

function renderModalContent() {
  if (!activeAppKey) return;
  const data = content[currentLang].apps[activeAppKey];
  if (!data) return;
  modalTitle.textContent = data.title;
  modalBody.innerHTML = data.html;
}

function openApp(key) {
  if (!content[currentLang].apps[key]) return;
  activeAppKey = key;
  renderModalContent();
  backdrop.classList.add("open");
}

function closeApp() {
  backdrop.classList.remove("open");
  activeAppKey = null;
}

closeModalBtn.addEventListener("click", closeApp);
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) closeApp();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeApp();
});

// Make icons draggable while still firing click cleanly
document.querySelectorAll(".app-icon").forEach((icon) => {
  let dragging = false;
  let moved = false;
  let startX = 0;
  let startY = 0;
  let origX = 0;
  let origY = 0;

  icon.addEventListener("pointerdown", (e) => {
    if (window.innerWidth <= 640) return; // dock mode on mobile
    dragging = true;
    moved = false;
    const rect = icon.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    startX = e.clientX;
    startY = e.clientY;
    origX = rect.left - stageRect.left;
    origY = rect.top - stageRect.top;
    icon.setPointerCapture(e.pointerId);
  });

  icon.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.hypot(dx, dy) > 5) moved = true;
    const maxX = stage.clientWidth - icon.offsetWidth;
    const maxY = stage.clientHeight - icon.offsetHeight;
    icon.style.left = `${Math.max(8, Math.min(maxX - 8, origX + dx))}px`;
    icon.style.top = `${Math.max(64, Math.min(maxY - 8, origY + dy))}px`;
  });

  icon.addEventListener("pointerup", () => {
    if (dragging && !moved) openApp(icon.dataset.key);
    dragging = false;
  });

  icon.addEventListener("click", (e) => {
    if (window.innerWidth <= 640) openApp(icon.dataset.key);
    else e.preventDefault();
  });
});

// 4. Language Toggle (kept ready for English)
const langToggle = document.getElementById("langToggle");

function applyLanguage(lang) {
  if (!content[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;
  langToggle.textContent = lang.toUpperCase();
  heroTitle.textContent = content[lang].heroTitle;
  heroSubtitle.textContent = content[lang].heroSubtitle;
  renderModalContent();
}

langToggle.addEventListener("click", () => {
  applyLanguage("en");
});
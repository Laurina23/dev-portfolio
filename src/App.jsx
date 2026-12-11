
import React, { useEffect, useState } from "react";
import homeMarkup from "./homeMarkup";
import footerMarkup from "./footerMarkup";
import "./styles-part1.css";
import "./styles-part2.css";

const projects = {
  resume2role: {
    n: "01",
    t: "Resume2Role",
    k: "AI-powered mock interview platform",
    d: "A full-stack platform enabling resume uploads, AI-driven interview generation and personalized performance reports.",
    st: "Java, Spring Boot, Spring Security, JWT, React, TypeScript, MongoDB, Gemini API, WebRTC, Web Speech API",
    im: [
      "Resume parsing",
      "Gemini-powered question generation",
      "Interview session management",
      "Answer evaluation",
      "JWT authentication",
      "Role-based access control",
      "Interactive interview experience"
    ],
    repo: "https://github.com/Laurina23/resume2role-backend",
    ph: ["Interview room screenshot", "Report screenshot", "System architecture diagram"]
  },
  devsecops: {
    n: "02",
    t: "Cloud Infrastructure & DevSecOps Automation",
    k: "CI/CD and infrastructure automation",
    d: "CI/CD automation and cloud infrastructure built with Terraform and AWS.",
    st: "AWS, Terraform, GitHub Actions, Docker, Kubernetes, Trivy, Kubeseal",
    im: [
      "Terraform modules for AWS infrastructure provisioning: VPC, EC2, IAM and S3",
      "AWS CodeBuild and CodePipeline",
      "Automated React deployment using SSM",
      "GitHub Actions workflows"
    ],
    ph: ["Pipeline architecture diagram", "Workflow run screenshot", "Infrastructure diagram"]
  },
  orbitx: {
    n: "03",
    t: "OrbitX",
    k: "Android social media application",
    d: "An Android social media application developed in a team of five.",
    st: "Kotlin, Jetpack Compose, MVVM, Firebase Firestore, Firebase Storage, Firebase Authentication",
    im: [
      "Image sharing",
      "Personalized feeds",
      "Search",
      "Real-time messaging",
      "Firebase authentication and storage"
    ],
    ph: ["Feed screen", "Messaging screen", "App architecture diagram"]
  }
};

function placeholder(label) {
  return `<div class="ph"><span>Placeholder · ${label}</span></div>`;
}

function CaseStudy({ projectKey, onBack }) {
  const project = projects[projectKey];
  const keys = Object.keys(projects);
  const nextKey = keys[(keys.indexOf(projectKey) + 1) % keys.length];

  const gallery = projectKey === "orbitx"
    ? `<div class="pgm"><img src="/images/orbitx.jpg" alt="OrbitX home feed screen" width="480" height="925">${placeholder("add screenshot")}${placeholder("add screenshot")}</div>`
    : `<div class="pg">${placeholder(project.ph[0])}${placeholder(project.ph[1])}</div>`;

  return (
    <div className="w">
      <div className="ch">
        <a className="lk" href="#work" onClick={onBack}>Back to selected work</a>
        <h1 className="s">{project.t}</h1>
        <div className="cm m u">
          <div>Project<b>{project.n} / 03</b></div>
          <div>Type<b>{project.k}</b></div>
          <div>Duration<b>To be added</b></div>
        </div>
      </div>

      <div className="cs">
        <h2 className="s">Overview</h2>
        <p>{project.d}</p>
      </div>

      <div className="case-gallery" dangerouslySetInnerHTML={{ __html: gallery }} />

      <div className="cs">
        <h2 className="s">Implementation</h2>
        <ol>
          {project.im.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ol>
      </div>

      <div className="cs">
        <h2 className="s">Technology</h2>
        <p>{project.st}</p>
      </div>

      {projectKey !== "orbitx" && (
        <div
          className="case-gallery"
          dangerouslySetInnerHTML={{ __html: placeholder(project.ph[2]) }}
        />
      )}

      <div className="cs">
        <h2 className="s">Source</h2>
        <p>
          {project.repo
            ? <a className="lk" href={project.repo} target="_blank" rel="noopener noreferrer">View on GitHub</a>
            : <span className="m">Repository link to be added</span>}
        </p>
      </div>

      <a className="nx" href={`#${nextKey}`}>
        <span className="m u">Next project</span>
        <span className="s">{projects[nextKey].t}</span>
      </a>
    </div>
  );
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash.slice(1));
  const projectKey = projects[hash] ? hash : null;

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash.slice(1));

    window.addEventListener("hashchange", handleHashChange);

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    document.title = projectKey
      ? `${projects[projectKey].t} — Laurina Patnaik`
      : "Laurina Patnaik | Portfolio";

    window.scrollTo(0, 0);
  }, [projectKey]);

  useEffect(() => {
    const root = document.documentElement;
    const navList = document.getElementById("nl");
    const menu = document.getElementById("menu");
    const themeButton = document.getElementById("theme");

    const savedTheme = localStorage.getItem("theme");

    // Dark mode by default; respect the user's saved choice.
    root.setAttribute("data-theme", savedTheme || "dark");

    const toggleMenu = () => {
      const isOpen = navList?.classList.toggle("open");
      menu?.setAttribute("aria-expanded", String(Boolean(isOpen)));
    };

    const toggleTheme = () => {
      const current = root.getAttribute("data-theme") ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

      const next = current === "dark" ? "light" : "dark";

      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    };

    menu?.addEventListener("click", toggleMenu);
    themeButton?.addEventListener("click", toggleTheme);

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("on");
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08 })
      : null;

    document.querySelectorAll(".rv").forEach((element) => {
      if (observer) observer.observe(element);
      else element.classList.add("on");
    });

    // HERO CONSOLE TYPEWRITER
    const consoleLines = document.querySelectorAll(".console-line");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let typingTimeout;

    if (reducedMotion) {
      consoleLines.forEach((line) => {
        const text = line.querySelector(".console-text");
        text.textContent = text.dataset.text;
      });
    } else {
      let lineIndex = 0;
      let charIndex = 0;

      const typeNext = () => {
        if (lineIndex >= consoleLines.length) return;

        const currentLine = consoleLines[lineIndex];
        const text = currentLine.querySelector(".console-text");
        const content = text.dataset.text;

        currentLine.classList.add("typing");

        if (charIndex < content.length) {
          text.textContent += content.charAt(charIndex);
          charIndex++;

          typingTimeout = setTimeout(typeNext, 60);
        } else {
          currentLine.classList.remove("typing");
          lineIndex++;
          charIndex = 0;

          typingTimeout = setTimeout(typeNext, 600);
        }
      };

      typingTimeout = setTimeout(typeNext, 700);
    }

    // RESUME2ROLE — CONTINUOUS MARQUEE CAROUSEL
    const carousel = document.querySelector(".r2r-carousel");

    const originalSlides = carousel
      ? Array.from(carousel.querySelectorAll(".r2r-slide"))
      : [];

    let track = null;

    if (carousel && originalSlides.length > 1 && !reducedMotion) {
      const firstSlide = originalSlides[0];
      const originalParent = firstSlide.parentNode;
      const lastSlide = originalSlides[originalSlides.length - 1];
      const originalNextSibling = lastSlide.nextSibling;

      track = document.createElement("div");
      track.className = "r2r-track";

      const firstGroup = document.createElement("div");
      firstGroup.className = "r2r-group";

      const secondGroup = document.createElement("div");
      secondGroup.className = "r2r-group";
      secondGroup.setAttribute("aria-hidden", "true");

      originalSlides.forEach((slide) => {
        firstGroup.appendChild(slide);
      });

      originalSlides.forEach((slide) => {
        const clone = slide.cloneNode(true);

        clone.removeAttribute("id");
        clone.classList.add("r2r-clone");

        clone.querySelectorAll("[id]").forEach((element) => {
          element.removeAttribute("id");
        });

        secondGroup.appendChild(clone);
      });

      track.append(firstGroup, secondGroup);
      originalParent.insertBefore(track, originalNextSibling);
      
      const restoreSlides = () => {
        originalSlides.forEach((slide) => {
          originalParent.insertBefore(slide, track);
        });

        track.remove();
      };

      track._restoreSlides = restoreSlides;
    }

    return () => {
      menu?.removeEventListener("click", toggleMenu);
      themeButton?.removeEventListener("click", toggleTheme);
      observer?.disconnect();
      clearTimeout(typingTimeout);

      track?._restoreSlides?.();
    };
  }, [projectKey]);

  return (
    <div className={projectKey ? "case-on" : ""}>
      <div id="home" dangerouslySetInnerHTML={{ __html: homeMarkup }} />

      {projectKey && (
        <main id="case">
          <CaseStudy projectKey={projectKey} />
        </main>
      )}

      <div dangerouslySetInnerHTML={{ __html: footerMarkup }} />
    </div>
  );
}
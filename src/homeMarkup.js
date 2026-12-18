const homeMarkup = String.raw`<header><div class="w"><nav aria-label="Primary">
<a class="brand" href="#top">Devfolio</a>
<ul id="nl">
<li><a href="#about">About</a></li>
<li><a href="#work">Featured Work</a></li>
<li><a href="#expertise">Technical Stack</a></li>
<li><a href="#contact">Contact</a></li>
<li><button class="ib" id="theme" aria-label="Switch between light and dark theme">Light / Dark</button></li>
</ul>
<button class="ib" id="menu" aria-expanded="false" aria-controls="nl">Menu</button>
</nav></div></header>

<div id="home">

<!-- HERO SECTION -->
<div class="grp hero-grp">
<section class="hero" id="top">
<div class="w hero2">

<div class="hl">
<h1 class="s">Laurina Patnaik</h1>
<div class="profile-console" aria-label="Developing backend services. Working with data, APIs and application architecture. Implementing cloud infrastructure and deployment workflows.">
<div class="console-heading">
<div class="console-controls" aria-hidden="true">
<span class="console-dot close"></span>
<span class="console-dot minimize"></span>
<span class="console-dot expand"></span>
</div>

<div class="console-title">
<span class="console-icon">⌘</span>
<span>profile — zsh</span>
</div>

<span class="console-spacer"></span>
</div>

<div class="console-lines" aria-hidden="true">
<div class="console-line">
<span class="console-prompt">›</span>
<span class="console-text" data-text="Developing backend services"></span>
<span class="console-cursor"></span>
</div>

<div class="console-line">
<span class="console-prompt">›</span>
<span class="console-text" data-text="Working with data, APIs and application architecture"></span>
<span class="console-cursor"></span>
</div>

<div class="console-line">
<span class="console-prompt">›</span>
<span class="console-text" data-text="Implementing cloud infrastructure and deployment workflows"></span>
<span class="console-cursor"></span>
</div>
<div class="console-line">
<span class="console-prompt">›</span>
<span class="console-text" data-text="Creating end-to-end product experiences"></span>
<span class="console-cursor"></span>
</div>
</div>
</div>

<div class="btns">
<a class="btn f browse-work-btn" href="#work">
Browse my work
<span aria-hidden="true">↗</span>
</a>
</div>

<!-- STRUCTURED HERO METADATA -->
<div class="hm m u" style="display:grid;gap:14px;margin-top:30px;">
<div style="display:flex;flex-wrap:wrap;gap:8px 30px;">
<span>SOFTWARE ENGINEER</span>
</div>

<div style="display:flex;flex-wrap:wrap;gap:8px 30px;">
<span class="live">JAVA FULL-STACK DEVELOPMENT</span>
<span class="live">CLOUD &amp; DEVOPS</span>
</div>

<div>
<span>AVAILABLE FOR OPPORTUNITIES</span>
</div>
</div>
</div>

<!-- PROFILE IMAGE: ORIGINAL IMAGE PRESERVED -->
<figure class="portrait">
<img src="/images/portrait.jpg" alt="Portrait of Laurina" />
</figure>

</div>
</section>

<!-- EXISTING HERO SVG TEXTURE -->
<svg class="bgl" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
<defs>
<pattern id="g1" width="48" height="48" patternUnits="userSpaceOnUse">
<path d="M48 0H0V48" fill="none"/>
</pattern>
</defs>

<rect width="1200" height="760" fill="url(#g1)" stroke="none" class="gr"/>

<g>
<circle cx="1260" cy="-40" r="160"/>
<circle cx="1260" cy="-40" r="200"/>
<circle cx="1260" cy="-40" r="240"/>
<circle cx="1260" cy="-40" r="280"/>
<circle cx="1260" cy="-40" r="320"/>
<circle cx="1260" cy="-40" r="360"/>
<circle cx="1260" cy="-40" r="400"/>
<circle cx="1260" cy="-40" r="440"/>
<circle cx="1260" cy="-40" r="480"/>
<circle cx="1260" cy="-40" r="520"/>

<circle cx="-60" cy="760" r="120"/>
<circle cx="-60" cy="760" r="160"/>
<circle cx="-60" cy="760" r="200"/>
<circle cx="-60" cy="760" r="240"/>
<circle cx="-60" cy="760" r="280"/>
<circle cx="-60" cy="760" r="320"/>
<circle cx="-60" cy="760" r="360"/>
<circle cx="-60" cy="760" r="400"/>

<path d="M620 0L1200 480M800 0L1200 340M0 520L240 760M0 400L400 760"/>

<path d="M-80 640C220 520 420 740 700 620S1100 520 1280 600"/>
<path d="M-80 662C220 542 420 762 700 642S1100 542 1280 622"/>
<path d="M-80 684C220 564 420 784 700 664S1100 564 1280 644"/>
<path d="M-80 706C220 586 420 806 700 686S1100 586 1280 666"/>
</g>
</svg>
</div>

<!-- SELECTED WORK -->
<section id="work">
<div class="w">

<h2 class="s">Featured Work</h2>

<!-- RESUME2ROLE -->
<article class="feat rv">

<div class="fb">

<div>
<h3 class="s">Resume2Role</h3>
<p>An AI-powered mock interview platform: resume uploads, AI-driven interview generation and personalized performance reports.</p>

<p class="m">Java, Spring Boot, Spring Security, JWT, React, TypeScript, MongoDB, Gemini API, WebRTC, Web Speech API</p>

<p style="margin-top:20px">

<a class="lk" href="https://resume2role-ai.vercel.app/" target="_blank" rel="noopener"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:6px"><path d="M7 17 17 7M7 7h10v10"/></svg>View Live Demo</a><br>
<a class="lk" href="https://github.com/Laurina23/resume2role-backend" target="_blank" rel="noopener"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:6px"><path d="M7 17 17 7M7 7h10v10"/></svg>GitHub</a>
</p>
</div>

<div>
<span class="m u">Key engineering contributions</span>
<ul class="ctr">
<li>Resume parsing</li>
<li>Gemini-powered interview question generation</li>
<li>Interview session management and answer evaluation</li>
<li>JWT authentication and role-based access control</li>
<li>Camera, microphone and speech-recognition interview experience</li>
</ul>
</div>

</div>

<!-- RESUME2ROLE SCREENSHOT CAROUSEL -->
<div class="r2r-carousel">

<figure class="r2r-slide" id="r2r-slide-1">
<div class="ph">
<img src="/images/landing.jpg" alt="Resume2Role landing page" />
</div>
<figcaption>Landing Page</figcaption>
<div class="r2r-controls">
<span>01 / 04</span>
<a href="#r2r-slide-2" aria-label="Next screenshot">→</a>
</div>
</figure>

<figure class="r2r-slide" id="r2r-slide-2">
<div class="ph">
<img src="/images/dashboard.jpg" alt="Resume2Role candidate dashboard" />
</div>
<figcaption>Candidate Dashboard</figcaption>
<div class="r2r-controls">
<a href="#r2r-slide-1" aria-label="Previous screenshot">←</a>
<span>02 / 04</span>
<a href="#r2r-slide-3" aria-label="Next screenshot">→</a>
</div>
</figure>

<figure class="r2r-slide" id="r2r-slide-3">
<div class="ph">
<img src="/images/interviewSetup.jpg" alt="Resume2Role interview setup screen" />
</div>
<figcaption>Interview Setup</figcaption>
<div class="r2r-controls">
<a href="#r2r-slide-2" aria-label="Previous screenshot">←</a>
<span>03 / 04</span>
<a href="#r2r-slide-4" aria-label="Next screenshot">→</a>
</div>
</figure>

<figure class="r2r-slide" id="r2r-slide-4">
<div class="ph">
<img src="/images/eval.jpg" alt="Resume2Role AI interview evaluation report" />
</div>
<figcaption>AI Evaluation Report</figcaption>
<div class="r2r-controls">
<a href="#r2r-slide-3" aria-label="Previous screenshot">←</a>
<span>04 / 04</span>
<a href="#r2r-slide-1" aria-label="Back to first screenshot">↻</a>
</div>
</figure>

</div>
</article>

<!-- DEVSECOPS: TEXT-ONLY PROJECT SECTION -->
<article class="sec rv">

<div class="fb">

<div class="p">
<h3 class="s">Cloud Infrastructure &amp; DevSecOps Automation</h3>

<p>Automated cloud infrastructure provisioning and CI/CD deployment using Terraform and AWS, with container orchestration on Amazon EKS.</p>

<p class="m">AWS, Terraform, GitHub Actions, Docker, Kubernetes, Trivy, Kubeseal</p>

<p style="margin-top:20px">
<a class="lk" href="https://drive.google.com/file/d/1S98BIIkmrx3vWdPp98_2KGr4ELqzlU8r/view?usp=drive_link" target="_blank" rel="noopener noreferrer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:6px"><path d="M7 17 17 7M7 7h10v10"/></svg>View Project Documentation</a>
</p>
</div>

<div>
<span class="m u">Key engineering contributions</span>
<ul class="ctr">
<li>Infrastructure provisioning using reusable Terraform modules</li>
<li>CI/CD workflow automation with GitHub Actions</li>
<li>Containerization with Docker and deployment on Amazon EKS</li>
<li>Container image security scanning using Trivy</li>
<li>Kubernetes secret management with Kubeseal</li>
</ul>
</div>

</div>
</article>

<!-- ORBITX -->
<article class="sec r rv">

<a class="phones" aria-label="OrbitX Android application">
<img src="/images/orbitx.jpg"
alt="OrbitX Android application home feed"
width="480"
height="925">
</a>

<div class="p">
<h3 class="s">OrbitX</h3>

<p>An Android social media application where users can share images, explore personalized content feeds, discover posts through search, and connect through real-time messaging.</p>

<p class="m">Kotlin, Jetpack Compose, MVVM, Firebase Firestore, Firebase Storage, Firebase Authentication</p>

<p>
<a class="lk" href="https://github.com/alokrajcse/OrbitX/tree/master" target="_blank" rel="noopener"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:6px"><path d="M7 17 17 7M7 7h10v10"/></svg>GitHub</a>
</p>
</div>
</article>

</div>
</section>

<!-- TECHNICAL STACK -->
<section id="expertise">
<div class="w">

<h2 class="s">Technical Stack</h2>

<div class="arch rv">

<div class="lyr">
<span class="m u ly">Client</span>
<div class="nds">

<div class="nd">
<h3>Frontend Development</h3>
<ul class="tc">
<li>React</li><li>TypeScript</li><li>JavaScript</li><li>HTML</li><li>CSS</li><li>Tailwind CSS</li>
</ul>
</div>

<div class="nd">
<h3>Android Development</h3>
<ul class="tc">
<li>Kotlin</li><li>Jetpack Compose</li><li>MVVM</li><li>Retrofit</li>
</ul>
</div>

</div>
</div>

<i class="cn"></i>

<div class="lyr">
<span class="m u ly">Service</span>
<div class="nds">
<div class="nd">
<h3>Backend Engineering</h3>
<ul class="tc">
<li>Java</li><li>Spring Boot</li><li>Spring Security</li><li>JWT</li><li>REST APIs</li>
</ul>
</div>
</div>
</div>

<i class="cn"></i>

<div class="lyr">
<span class="m u ly">Data</span>
<div class="nds">
<div class="nd">
<h3>Databases</h3>
<ul class="tc">
<li>MongoDB</li><li>MySQL</li><li>Oracle database</li>
</ul>
</div>
</div>
</div>

<i class="cn"></i>

<div class="lyr">
<span class="m u ly">Platform</span>
<div class="nds">
<div class="nd">
<h3>Cloud &amp; DevOps</h3>
<ul class="tc">
<li>AWS</li><li>Docker</li><li>Kubernetes</li><li>Terraform</li><li>Helm</li><li>GitHub Actions</li><li>Trivy</li><li>DevSecOps</li>
</ul>
</div>
</div>
</div>

<i class="cn"></i>

<div class="lyr base">
<span class="m u ly">Foundation</span>
<div class="nds">
<div class="nd">
<h3>Programming Languages</h3>
<ul class="tc">
<li>Java</li><li>JavaScript</li><li>Kotlin</li>
</ul>
</div>
</div>
</div>

</div>
</div>
</section>

<!-- RECRUITMENT & SELECTION -->
<div class="grp recruitment-grp">

<section id="recruitment">
<div class="w">

<h2 class="s">Recruitment &amp; Selection</h2>

<div class="ed rv">
<div>
<span class="m u">Campus Recruitment</span>
<p class="campus-desc">Selected through the on-campus recruitment process for the Systems Engineer Trainee role at Infosys.</p>
</div>
</div>

</div>
</section>
</div>

<!-- EXPERIENCE AND BEYOND ENGINEERING -->
<div class="grp">

<section id="foundation">
<div class="w">

<h2 class="s">Experience &amp; Education</h2>

<div class="ed rv">

<div>
<span class="m u">Education</span>
<h3 class="s">B.Tech, Computer Science and Engineering</h3>
<p>Silicon University, Bhubaneswar, Odisha</p>
<p class="m" style="font-size:12px">CGPA 9.07</p>
</div>

<div>
<span class="m u">Certifications</span>
<ul class="ctr" style="margin-top:12px">
<li>
<a class="lk" href="https://drive.google.com/file/d/1NbEDZc2VaCvAv8uTBiF7sw2bA1kb3Jur/view?usp=drive_link" target="_blank" rel="noopener noreferrer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:6px"><path d="M7 17 17 7M7 7h10v10"/></svg>Android Industrial Training Certification</a>
</li>
<li>
<a class="lk" href="https://drive.google.com/file/d/1DPma3Bi3vabO4UsNo_5H2jMqHBYLYeIz/view?usp=drive_link" target="_blank" rel="noopener noreferrer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:6px"><path d="M7 17 17 7M7 7h10v10"/></svg>DevOps Industrial Training Certification</a>
</li>
</ul>
</div>

</div>
</div>
</section>

<section id="beyond" class="dk">
<div class="w bw">

<h2 class="s">Beyond Engineering</h2>

<div class="rv">
<p class="bl">There is more to building than writing code. Outside of engineering I have a soft spot for literature, art and psychology. Books offer new perspectives, psychology offers plenty to ponder, and writing gives me a way to make sense of the thoughts that stay with me. You can read a few of my pieces on Medium.</p>
<a class="lk" href="https://medium.com/@laurinapatnaik20_77284" target="_blank" rel="noopener"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:6px"><path d="M7 17 17 7M7 7h10v10"/></svg>Medium</a>
</div>

</div>
</section>

<!-- EXISTING EXPERIENCE/BEYOND SVG -->
<svg class="bgl" viewBox="0 0 1200 1100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
<defs>
<pattern id="g2" width="48" height="48" patternUnits="userSpaceOnUse">
<path d="M48 0H0V48" fill="none"/>
</pattern>
</defs>

<rect width="1200" height="1100" fill="url(#g2)" stroke="none" class="gr"/>

<g>
<circle cx="1260" cy="-40" r="160"/><circle cx="1260" cy="-40" r="200"/><circle cx="1260" cy="-40" r="240"/><circle cx="1260" cy="-40" r="280"/><circle cx="1260" cy="-40" r="320"/><circle cx="1260" cy="-40" r="360"/><circle cx="1260" cy="-40" r="400"/><circle cx="1260" cy="-40" r="440"/><circle cx="1260" cy="-40" r="480"/><circle cx="1260" cy="-40" r="520"/>

<circle cx="-60" cy="640" r="120"/><circle cx="-60" cy="640" r="160"/><circle cx="-60" cy="640" r="200"/><circle cx="-60" cy="640" r="240"/><circle cx="-60" cy="640" r="280"/><circle cx="-60" cy="640" r="320"/><circle cx="-60" cy="640" r="360"/>

<circle cx="1000" cy="1150" r="230"/><circle cx="1000" cy="1150" r="275"/><circle cx="1000" cy="1150" r="320"/><circle cx="1000" cy="1150" r="365"/><circle cx="1000" cy="1150" r="410"/><circle cx="1000" cy="1150" r="455"/><circle cx="1000" cy="1150" r="500"/><circle cx="1000" cy="1150" r="545"/><circle cx="1000" cy="1150" r="590"/><circle cx="1000" cy="1150" r="635"/><circle cx="1000" cy="1150" r="680"/>

<path d="M620 0L1200 470M780 0L1200 340M0 240L340 640M0 120L470 640"/>

<path d="M-80 760C220 640 420 860 700 740S1100 640 1280 720"/>
<path d="M-80 782C220 662 420 882 700 762S1100 662 1280 742"/>
<path d="M-80 804C220 684 420 904 700 784S1100 684 1280 764"/>
<path d="M-80 826C220 706 420 926 700 806S1100 706 1280 786"/>
<path d="M-80 848C220 728 420 948 700 828S1100 728 1280 808"/>
</g>
</svg>
</div>

<!-- CONTACT -->
<section id="contact" class="ct dk">

<svg class="bgl" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
<defs>
<pattern id="gc" width="48" height="48" patternUnits="userSpaceOnUse">
<path d="M48 0H0V48" fill="none"/>
</pattern>
</defs>

<rect width="1200" height="600" fill="url(#gc)" stroke="none" class="gr"/>

<g>
<circle cx="1260" cy="-40" r="160"/><circle cx="1260" cy="-40" r="200"/><circle cx="1260" cy="-40" r="240"/><circle cx="1260" cy="-40" r="280"/><circle cx="1260" cy="-40" r="320"/><circle cx="1260" cy="-40" r="360"/><circle cx="1260" cy="-40" r="400"/><circle cx="1260" cy="-40" r="440"/><circle cx="1260" cy="-40" r="480"/>

<circle cx="-60" cy="640" r="120"/><circle cx="-60" cy="640" r="160"/><circle cx="-60" cy="640" r="200"/><circle cx="-60" cy="640" r="240"/><circle cx="-60" cy="640" r="280"/><circle cx="-60" cy="640" r="320"/><circle cx="-60" cy="640" r="360"/><circle cx="-60" cy="640" r="400"/>

<path d="M700 0L1200 400M880 0L1200 260M0 300L320 600"/>

<path d="M-80 430C220 310 420 530 700 410S1100 310 1280 390"/>
<path d="M-80 452C220 332 420 552 700 432S1100 332 1280 412"/>
<path d="M-80 474C220 354 420 574 700 454S1100 354 1280 434"/>
<path d="M-80 496C220 376 420 596 700 476S1100 376 1280 456"/>
</g>
</svg>

<div class="w">

<h2 class="s">Let's Connect</h2>

<p style="max-width:46ch;margin:-20px 0 36px;color:var(--tx);font-size:19px">
Have an interesting problem? Let’s build something.
</p>

<div class="rows">
<div>
<span class="m u">GitHub</span>
<a class="lk" href="https://github.com/Laurina23" target="_blank" rel="noopener">github.com/Laurina23</a>
</div>

<div>
<span class="m u">LinkedIn</span>
<a class="lk" href="https://www.linkedin.com/in/laurinapatnaik/" target="_blank" rel="noopener">linkedin.com/in/laurinapatnaik</a>
</div>

<div>
<span class="m u">Resume</span>
<a class="lk" href="https://drive.google.com/file/d/1RFS7H_pThxdt1pe6dpwwQcBcjG4TRXl7/view?usp=drive_link" target="_blank" rel="noopener">View Resume (PDF)</a>
</div></div>

</div>
</section>

</div>`;

export default homeMarkup;
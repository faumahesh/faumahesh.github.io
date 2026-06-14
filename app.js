document.addEventListener("DOMContentLoaded", () => {
  // Check localStorage for preferred theme
  initTheme();
  
  // Render all dynamic elements
  renderPersonalInfo();
  renderAboutAndEducation();
  renderResearchInterests();
  renderPublications();
  renderProjects();
  renderGrants();
  renderNews();
  
  // Setup theme switcher click handler
  document.getElementById("theme-toggle-btn").addEventListener("click", toggleTheme);
  
  // Setup navigation scroll spy
  initScrollSpy();
});

// Icon mapping (returns SVG paths for icons used)
function getSvgIcon(iconName) {
  const icons = {
    shield: `<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM12 4.1l6 2.25v5.6c0 4.15-5.02 7.66-6 8.35-.98-.69-6-4.2-6-8.35V6.35l6-2.25z"/></svg>`,
    brain: `<svg viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.17 19.58 10.53 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm1-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/></svg>`,
    activity: `<svg viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    eye: `<svg viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>`,
    external: `<svg viewBox="0 0 24 24"><path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>`,
    github: `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>`,
    code: `<svg viewBox="0 0 24 24"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>`
  };
  return icons[iconName] || "";
}

// 1. Theme initialization & toggle logic
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
}

// 2. Render Personal Information & Social Links
function renderPersonalInfo() {
  const info = RESEARCH_DATA.personalInfo;
  
  // Update name, title, department, advisor
  document.querySelectorAll(".meta-name").forEach(el => el.textContent = info.name);
  document.getElementById("hero-title-name").textContent = info.name;
  document.getElementById("hero-role-title").textContent = info.title;
  document.getElementById("hero-institution-info").textContent = `${info.department}, ${info.institution}`;
  document.getElementById("hero-advisor-info").innerHTML = `Advised by <span style="font-weight: 600; color: var(--accent);">${info.advisor}</span>`;
  
  // Office info
  document.getElementById("footer-office").textContent = info.office;
  document.getElementById("footer-email").textContent = info.email;
  document.getElementById("footer-email-link").href = `mailto:${info.email}`;
  
  // Set avatar
  const avatarImg = document.getElementById("profile-avatar-img");
  avatarImg.src = info.avatar;
  avatarImg.alt = info.name;
  avatarImg.onerror = () => {
    // Fallback if image doesn't load
    avatarImg.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400";
  };
  
  // Update Social Links in Hero
  const heroSocials = document.getElementById("hero-socials");
  heroSocials.innerHTML = "";

  // Build dynamic buttons for socials
  const socialIcons = {
    scholar: `<svg viewBox="0 0 24 24"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 13.09L5.82 12.7 3.3 14.07 12 18.82l8.7-4.75-2.52-1.37L12 16.09z"/></svg>`,
    githubPersona: getSvgIcon("github"),
    githubSchool: getSvgIcon("github"),
    linkedin: `<svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
    orcid: `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-3.32 14.6h-1.6v-7.3h1.6v7.3zm-.8-8.12a.96.96 0 1 1 0-1.92.96.96 0 0 1 0 1.92zm6.65 8.12h-1.62v-7.3h1.49v1.1c.32-.47.78-.85 1.37-1.12.59-.27 1.25-.4 1.98-.4.99 0 1.83.25 2.52.74.69.49 1.21 1.2 1.56 2.13s.52 2.05.52 3.36c0 1.32-.17 2.44-.52 3.37s-.87 1.64-1.56 2.13c-.69.49-1.53.74-2.52.74-.73 0-1.39-.13-1.98-.4-.59-.27-1.05-.65-1.37-1.12l.13-.57v.57z"/></svg>`,
    email: `<svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>`
  };
  
  for (const [key, url] of Object.entries(info.socials)) {
    if (url && socialIcons[key]) {
      const btn = document.createElement("a");
      btn.href = url;
      btn.target = "_blank";
      btn.className = "social-btn";
      
      let label = key;
      if (key === "githubPersona") label = "GitHub (Personal)";
      if (key === "githubSchool") label = "GitHub (School)";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      
      btn.innerHTML = socialIcons[key];
      heroSocials.appendChild(btn);
    }
  }
}

// 3. Render About & Education
function renderAboutAndEducation() {
  const about = RESEARCH_DATA.about;
  const edu = RESEARCH_DATA.education;
  
  document.getElementById("about-bio-text").textContent = about.bio;
  document.getElementById("about-research-summary").textContent = about.researchSummary;
  
  const timeline = document.getElementById("education-timeline");
  timeline.innerHTML = "";
  
  edu.forEach(item => {
    const timelineItem = document.createElement("div");
    timelineItem.className = "timeline-item";
    timelineItem.innerHTML = `
      <div class="timeline-period">${item.period}</div>
      <div class="timeline-degree">${item.degree}</div>
      <div class="timeline-inst">${item.institution}</div>
      <div class="timeline-details">${item.details}</div>
    `;
    timeline.appendChild(timelineItem);
  });
}

// 4. Render Research Interests
function renderResearchInterests() {
  const interests = RESEARCH_DATA.researchInterests;
  const grid = document.getElementById("interests-grid");
  grid.innerHTML = "";
  
  interests.forEach(item => {
    const card = document.createElement("div");
    card.className = "interest-card";
    card.innerHTML = `
      <div class="interest-icon-box">
        ${getSvgIcon(item.icon)}
      </div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    `;
    grid.appendChild(card);
  });
}

// 5. Render Publications with filtering & interactive citation elements
function renderPublications(filterType = "all") {
  const pubs = RESEARCH_DATA.publications;
  const list = document.getElementById("publications-list");
  list.innerHTML = "";
  
  // Apply filtering
  const filteredPubs = filterType === "all" 
    ? pubs 
    : pubs.filter(p => p.type === filterType);
    
  if (filteredPubs.length === 0) {
    list.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 2rem;">No publications listed in this category yet.</p>`;
    return;
  }
  
  // Sort by year descending
  filteredPubs.sort((a, b) => b.year - a.year);
  
  filteredPubs.forEach(pub => {
    const item = document.createElement("div");
    item.className = "pub-item";
    
    // Check if authors have bold style for self
    const authorHtml = pub.authors
      .split(", ")
      .map(author => {
        if (author.trim().includes("Mahesh Neelakanta")) {
          return `<span class="author-self">${author}</span>`;
        }
        return author;
      })
      .join(", ");
      
    // Set tag label
    let tagLabel = pub.type;
    
    item.innerHTML = `
      <span class="pub-tag ${pub.type}">${tagLabel}</span>
      <div class="pub-title">${pub.title}</div>
      <div class="pub-authors">${authorHtml}</div>
      <div class="pub-venue">${pub.venue}, ${pub.year}</div>
      
      <div class="pub-links">
        ${pub.abstract ? `<button class="pub-abstract-toggle" data-pub-id="${pub.id}-abstract">
          <svg style="width:0.95rem; height:0.95rem; fill:currentColor; vertical-align:middle; margin-right:2px;" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>Abstract
        </button>` : ""}
        
        ${pub.bibtex ? `<button class="pub-abstract-toggle" data-pub-id="${pub.id}-bibtex">
          <svg style="width:0.95rem; height:0.95rem; fill:currentColor; vertical-align:middle; margin-right:2px;" viewBox="0 0 24 24"><path d="M14 17h4v2h-4v-2zm-4-4h8v2h-8v-2zm4-4h4v2h-4V9zm-8 8h2v2H6v-2zm0-4h2v2H6v-2zm0-4h2v2H6V9zm0-4h2v2H6V5zm4 0h8v2h-8V5zM2 3h2v18H2V3zm18 0h2v18h-2V3z"/></svg>Cite / BibTeX
        </button>` : ""}
        
        ${pub.paperUrl ? `<a href="${pub.paperUrl}" target="_blank" class="pub-link">
          ${getSvgIcon("external")} PDF / Paper
        </a>` : ""}
        
        ${pub.codeUrl ? `<a href="${pub.codeUrl}" target="_blank" class="pub-link">
          ${getSvgIcon("code")} Code
        </a>` : ""}
      </div>
      
      ${pub.abstract ? `
        <div class="pub-abstract" id="${pub.id}-abstract">
          <p style="margin-bottom:0; font-size:0.9rem; line-height:1.5;">${pub.abstract}</p>
        </div>
      ` : ""}
      
      ${pub.bibtex ? `
        <div class="pub-bibtex-block" id="${pub.id}-bibtex">
          <button class="copy-bib-btn" data-bib-id="${pub.id}-bib-pre">Copy</button>
          <pre id="${pub.id}-bib-pre">${pub.bibtex}</pre>
        </div>
      ` : ""}
    `;
    list.appendChild(item);
  });
  
  // Attach listeners for abstract/bibtex toggles
  list.querySelectorAll(".pub-abstract-toggle").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const targetId = btn.getAttribute("data-pub-id");
      const block = document.getElementById(targetId);
      if (block) {
        block.classList.toggle("show");
        btn.classList.toggle("active");
      }
    });
  });
  
  // Attach listeners for copy bibtex buttons
  list.querySelectorAll(".copy-bib-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const preId = btn.getAttribute("data-bib-id");
      const preElement = document.getElementById(preId);
      if (preElement) {
        navigator.clipboard.writeText(preElement.textContent).then(() => {
          const originalText = btn.textContent;
          btn.textContent = "Copied!";
          btn.style.backgroundColor = "#2ec4b6";
          setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = "";
          }, 1500);
        });
      }
    });
  });
}

// Handler for filtering publications via DOM buttons
window.filterPublications = function(filterType, event) {
  // Update button active state
  document.querySelectorAll(".publications-filter .filter-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  event.currentTarget.classList.add("active");
  
  // Render list
  renderPublications(filterType);
};

// 6. Render Projects
function renderProjects() {
  const projects = RESEARCH_DATA.projects;
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = "";
  
  projects.forEach(proj => {
    const card = document.createElement("div");
    card.className = "project-card";
    
    const tagHtml = proj.tags
      .map(tag => `<span class="project-tag">${tag}</span>`)
      .join("");
      
    card.innerHTML = `
      <div class="project-img-container">
        <img class="project-img" src="${proj.image}" alt="${proj.title}" onerror="this.src='https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400'">
        <span class="project-status ${proj.status}">${proj.status}</span>
      </div>
      <div class="project-info">
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.description}</p>
        <div class="project-tags">${tagHtml}</div>
        <div class="project-links">
          ${proj.codeUrl ? `<a href="${proj.codeUrl}" target="_blank" class="project-link">${getSvgIcon("github")} Code</a>` : ""}
          ${proj.paperUrl ? `<a href="${proj.paperUrl}" target="_blank" class="project-link">${getSvgIcon("external")} Paper</a>` : ""}
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// 7. Render Grants & Awards
function renderGrants() {
  const grants = RESEARCH_DATA.grants;
  const container = document.getElementById("grants-list-container");
  container.innerHTML = "";
  
  grants.forEach(grant => {
    const card = document.createElement("div");
    card.className = "grant-card";
    card.innerHTML = `
      <div class="grant-header">
        <div class="grant-title">${grant.title}</div>
        <span class="grant-year">${grant.year}</span>
      </div>
      <div class="grant-agency">${grant.agency}</div>
      <div class="grant-amount">${grant.amount}</div>
      <div class="grant-desc">${grant.description}</div>
    `;
    container.appendChild(card);
  });
}

// 8. Render News Widget
function renderNews() {
  const news = RESEARCH_DATA.news;
  const list = document.getElementById("news-list-container");
  list.innerHTML = "";
  
  news.forEach(item => {
    const newsItem = document.createElement("div");
    newsItem.className = "news-item";
    newsItem.innerHTML = `
      <span class="news-date">${item.date}</span>
      <div class="news-content">${item.content}</div>
    `;
    list.appendChild(newsItem);
  });
}

// 9. Scrollspy functionality to highlight active navigation link
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  
  window.addEventListener("scroll", () => {
    let currentId = "";
    const scrollPosition = window.scrollY + 100; // Offset for header height
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentId = section.getAttribute("id");
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });
}

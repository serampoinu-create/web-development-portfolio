/**
 * ============================================================================
 * EDITABLE SITE CONTENT (Edit this object to update contact info & projects)
 * ============================================================================
 */
const SITE_CONFIG = {
  profile: {
    name: "Poinunganba Seram",
    title: "Web Developer",
    location: "Imphal, Manipur, India",
    intro:
      "BCA student building websites for local businesses and clients. I turn ideas into fast, clean, responsive sites.",
  },

  contact: {
    // EDIT: Replace with your real email address
    email: "serampoinu@gmail.com",
    // EDIT: Replace with your WhatsApp number including country code, digits only (e.g. "919876543210")
    whatsappNumber: "916009120058",
    // EDIT: Optional pre-filled message when a client clicks WhatsApp
    whatsappMessage: "Hi, I'd like to discuss a website project.",
    github: "https://github.com/serampoinu-create",
  },

  projects: [
    {
      title: "Cafe Website Demo",
      // EDIT: Update description, tags, or redeployed neutral URL below
      description:
        "Helps cafe visitors browse seasonal menu highlights, opening hours, and location details from any phone.",
      image: "assets/cafe-hero.svg",
      imageAlt: "Website mockup for a cafe showing a header, hero section, and menu cards",
      tags: ["HTML", "CSS", "JavaScript"], // EDIT: Confirm/update tech tags used
      liveUrl: "", // EDIT: Add your redeployed neutral demo URL here (e.g. "https://green-leaf-cafe.vercel.app")
      codeUrl: "", // EDIT: Add GitHub repository URL if public, or leave "" to hide the Code button
    },
    {
      title: "Coffee & Bakery Website Demo",
      // EDIT: Update description, tags, or redeployed neutral URL below
      description:
        "Showcases coffee and pastry offerings with an inviting layout built to turn online visitors into walk-in guests.",
      image: "assets/coffee-cafe-hero.svg",
      imageAlt: "Website mockup for a coffee shop showing a banner and three menu category cards",
      tags: ["HTML", "CSS", "JavaScript"], // EDIT: Confirm/update tech tags used
      liveUrl: "", // EDIT: Add your redeployed neutral demo URL here (e.g. "https://brew-and-bite.vercel.app")
      codeUrl: "", // EDIT: Add GitHub repository URL if public, or leave "" to hide the Code button
    },
    {
      title: "Dental Clinic Website Demo",
      // EDIT: Update description, tags, or redeployed neutral URL below
      description:
        "Presents dental treatments, clinic services, and straightforward contact options for prospective patients.",
      image: "assets/clinic-hero.svg",
      imageAlt: "Website mockup for a dental clinic showing treatment cards and an appointment button",
      tags: ["HTML", "CSS", "JavaScript"], // EDIT: Confirm/update tech tags used
      liveUrl: "", // EDIT: Add your redeployed neutral demo URL here (e.g. "https://smile-studio-clinic.vercel.app")
      codeUrl: "", // EDIT: Add GitHub repository URL if public, or leave "" to hide the Code button
    },
  ],
};

/* ============================================================================
   DOM Hydration & Interactive Behavior
   ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  applyProfileContent();
  applyContactLinks();
  renderProjects();
  updateFooterYear();
  setupMobileNavigation();
});

function applyProfileContent() {
  const { profile } = SITE_CONFIG;
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (key && profile[key]) {
      el.textContent = profile[key];
    }
  });
}

function applyContactLinks() {
  const { contact, profile } = SITE_CONFIG;
  const githubLink = document.getElementById("contact-github-link");
  const contactMeta = document.getElementById("contact-meta");

  const emailHref = contact.email ? `mailto:${contact.email}` : "";
  if (emailHref) {
    ["contact-email-btn", "mobile-email-btn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = emailHref;
    });
  }

  if (contact.whatsappNumber) {
    const cleanNumber = contact.whatsappNumber.replace(/\D/g, "");
    const message = contact.whatsappMessage
      ? `?text=${encodeURIComponent(contact.whatsappMessage)}`
      : "";
    const whatsappHref = `https://wa.me/${cleanNumber}${message}`;

    ["contact-whatsapp-btn", "mobile-whatsapp-btn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = whatsappHref;
    });
  }

  if (githubLink && contact.github) {
    githubLink.href = contact.github;
  }

  if (contactMeta) {
    contactMeta.textContent = `${contact.email} · ${profile.location}`;
  }
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const fragment = document.createDocumentFragment();

  SITE_CONFIG.projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    // Preview thumbnail
    const thumb = document.createElement("div");
    thumb.className = "project-thumb";
    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.imageAlt || `${project.title} preview`;
    img.width = 800;
    img.height = 500;
    img.loading = "lazy";
    img.decoding = "async";
    thumb.appendChild(img);

    // Body
    const body = document.createElement("div");
    body.className = "project-body";

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = project.description;

    const tagList = document.createElement("ul");
    tagList.className = "project-tags";
    tagList.setAttribute("aria-label", `${project.title} technologies`);

    (project.tags || []).forEach((tagText) => {
      const li = document.createElement("li");
      li.className = "tag";
      li.textContent = tagText;
      tagList.appendChild(li);
    });

    const actions = document.createElement("div");
    actions.className = "project-actions";

    if (project.liveUrl) {
      const liveBtn = document.createElement("a");
      liveBtn.className = "btn btn-primary btn-sm";
      liveBtn.href = project.liveUrl;
      liveBtn.target = "_blank";
      liveBtn.rel = "noopener noreferrer";
      liveBtn.textContent = "Live demo";
      actions.appendChild(liveBtn);
    }

    if (project.codeUrl) {
      const codeBtn = document.createElement("a");
      codeBtn.className = "btn btn-secondary btn-sm";
      codeBtn.href = project.codeUrl;
      codeBtn.target = "_blank";
      codeBtn.rel = "noopener noreferrer";
      codeBtn.textContent = "Code";
      actions.appendChild(codeBtn);
    }

    body.append(title, desc, tagList, actions);
    card.append(thumb, body);
    fragment.appendChild(card);
  });

  grid.replaceChildren(fragment);
}

function updateFooterYear() {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function setupMobileNavigation() {
  const header = document.querySelector(".site-header");
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!header || !toggleBtn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (nav.classList.contains("is-open") && !header.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  const desktopQuery = window.matchMedia("(min-width: 48rem)");
  desktopQuery.addEventListener("change", (event) => {
    if (event.matches && nav.classList.contains("is-open")) {
      closeMenu();
    }
  });
}

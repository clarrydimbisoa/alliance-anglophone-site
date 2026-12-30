document.addEventListener("DOMContentLoaded", function () {
  const language = document.documentElement.lang || "fr";
  const labels = {
    fr: {
      menu: "Menu",
      open: "Ouvrir le menu",
      close: "Fermer",
      skip: "Aller au contenu principal",
      whatsapp: "Contacter Alliance Anglophone sur WhatsApp",
      stickyLabel: "Cohortes dès février 2027 · En ligne et en présentiel à Toamasina",
      stickyCta: "Demander une place"
    },
    en: {
      menu: "Menu",
      open: "Open menu",
      close: "Close",
      skip: "Skip to main content",
      whatsapp: "Contact Alliance Anglophone on WhatsApp",
      stickyLabel: "Cohorts from February 2027 · Online and in-person in Toamasina",
      stickyCta: "Request a place"
    },
    mg: {
      menu: "Menu",
      open: "Sokafy ny menu",
      close: "Akatona",
      skip: "Mandehana any amin’ny votoaty lehibe",
      whatsapp: "Hifandray amin’ny Alliance Anglophone amin’ny WhatsApp",
      stickyLabel: "Cohorte manomboka amin’ny Febroary 2027 · An-tserasera sy mivantana eto Toamasina",
      stickyCta: "Hangataka toerana"
    }
  };
  const copy = labels[language] || labels.fr;

  const main = document.querySelector("main");
  if (main) {
    if (!main.id) main.id = "main-content";
    if (!document.querySelector(".skip-link")) {
      const skipLink = document.createElement("a");
      skipLink.className = "skip-link";
      skipLink.href = "#" + main.id;
      skipLink.textContent = copy.skip;
      document.body.insertBefore(skipLink, document.body.firstChild);
    }
  }

  document.querySelectorAll('a[target="_blank"]').forEach(function (link) {
    const rel = new Set((link.getAttribute("rel") || "").split(/\s+/).filter(Boolean));
    rel.add("noopener");
    rel.add("noreferrer");
    link.setAttribute("rel", Array.from(rel).join(" "));
  });

  document.querySelectorAll(".whatsapp-float").forEach(function (link) {
    if (!link.getAttribute("aria-label")) link.setAttribute("aria-label", copy.whatsapp);
  });

  document.querySelectorAll("nav a.active").forEach(function (link) {
    link.setAttribute("aria-current", "page");
  });

  if (!document.body.matches(".policy-page, .thank-you-page") && !document.querySelector(".sticky-enrollment")) {
    const sticky = document.createElement("aside");
    sticky.className = "sticky-enrollment";
    sticky.setAttribute("aria-label", copy.stickyCta);

    const label = document.createElement("span");
    label.className = "sticky-enrollment-label";
    label.textContent = copy.stickyLabel;

    const link = document.createElement("a");
    link.className = "btn btn-primary";
    const registrationPages = { en: "registration.html", fr: "inscription.html", mg: "fisoratana.html" };
    link.href = registrationPages[language] || registrationPages.fr;
    link.textContent = copy.stickyCta;

    sticky.append(label, link);
    document.body.appendChild(sticky);
    document.body.classList.add("has-sticky-enrollment");
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // About Us has long localized profiles; never hide its content behind scroll animations.
  if (!document.body.classList.contains("about-page") && !prefersReducedMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("motion-ready");
    const revealItems = document.querySelectorAll(
      "main > section:not(.hero):not(.page-hero), .program-card, .price-card, .quick-path-card, .faq-item, .transparency-section"
    );
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8%", threshold: 0.08 });

    revealItems.forEach(function (item, index) {
      item.classList.add("reveal-item");
      item.style.setProperty("--reveal-delay", `${(index % 4) * 55}ms`);
      revealObserver.observe(item);
    });
  }


  /* Privacy-safe conversion instrumentation. No form values are sent to analytics. */
  function trackConversion(action) {
    const payload = {
      event: "aa_conversion",
      action: action,
      language: language,
      path: window.location.pathname
    };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    document.dispatchEvent(new CustomEvent("aa:conversion", { detail: payload }));
  }

  document.querySelectorAll("[data-event]").forEach(function (element) {
    element.addEventListener("click", function () {
      trackConversion(element.getAttribute("data-event"));
    });
  });

  document.querySelectorAll(".program-card a").forEach(function (link) {
    if (link.hasAttribute("data-event")) return;
    link.addEventListener("click", function () { trackConversion("program_select"); });
  });

  document.querySelectorAll('a[href*="wa.me/"]').forEach(function (link) {
    if (link.hasAttribute("data-event")) return;
    link.addEventListener("click", function () { trackConversion("whatsapp_click"); });
  });

  const registrationForm = document.getElementById("registrationForm");
  if (registrationForm) {
    registrationForm.addEventListener("focusin", function () {
      trackConversion("registration_start");
    }, { once: true });
  }

  const formIntro = {
    fr: { volunteer: "Candidature bénévole", partner: "Demande de formation pour organisation" },
    en: { volunteer: "Volunteer application", partner: "Organization training request" },
    mg: { volunteer: "Candidature bénévole", partner: "Fangatahana fiofanana ho an’ny organisation" }
  };

  document.querySelectorAll("form[data-whatsapp-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const kind = form.getAttribute("data-whatsapp-form") || "request";
      const lines = [formIntro[language]?.[kind] || formIntro.fr[kind] || "Alliance Anglophone"];
      const data = new FormData(form);

      for (const [name, value] of data.entries()) {
        if (name === "consent" || !String(value).trim()) continue;
        const field = form.elements.namedItem(name);
        const id = field && field.id;
        const label = id ? form.querySelector('label[for="' + CSS.escape(id) + '"]') : null;
        const key = label ? label.textContent.trim() : name;
        lines.push(key + ": " + String(value).trim());
      }

      trackConversion(form.getAttribute("data-event-submit") || (kind === "volunteer" ? "volunteer_apply" : "partner_lead"));
      window.location.href = "https://wa.me/261349201200?text=" + encodeURIComponent(lines.join("\n"));
    });
  });

  const header = document.querySelector(".topbar");
  const nav = header ? header.querySelector("nav") : null;

  if (!header || !nav) return;

  if (!nav.id) nav.id = "site-navigation";

  const button = document.createElement("button");
  button.className = "menu-toggle";
  button.type = "button";
  button.setAttribute("aria-controls", nav.id);
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-label", copy.open);
  button.innerHTML =
    '<span class="menu-toggle-icon" aria-hidden="true">☰</span>' +
    '<span class="menu-toggle-label">' + copy.menu + "</span>";

  header.insertBefore(button, nav);

  // Surface the language selector and key links without opening the full menu.
  const languageMenu = nav.querySelector(".language-switcher");
  if (languageMenu) {
    const tools = document.createElement("div");
    tools.className = "aa-header-tools";
    const quickLinks = document.createElement("div");
    quickLinks.className = "aa-header-shortcuts";
    const keyPages = {
      en: ["programs.html", "pricing.html", "registration.html"],
      fr: ["programmes.html", "tarifs.html", "inscription.html"],
      mg: ["programa.html", "saram-piofanana.html", "fisoratana.html"]
    };
    for (const href of keyPages[language] || keyPages.fr) {
      const existing = Array.from(nav.querySelectorAll("a")).find(link => link.getAttribute("href") === href);
      if (existing) quickLinks.appendChild(existing.cloneNode(true));
    }
    const languages = document.createElement("div");
    languages.className = "aa-header-languages";
    languages.setAttribute("aria-label", languageMenu.getAttribute("aria-label") || "Languages");
    function usFlag() { const img = document.createElement("img"); img.src = "../assets/flag-us-v2.svg"; img.alt = ""; img.width = 20; img.height = 13; img.className = "aa-us-flag"; return img; }
    for (const code of ["en", "fr", "mg"]) {
      if (code === language) {
        const current = document.createElement("span");
        current.lang = code;
        current.setAttribute("aria-current", "true");
        current.textContent = code.toUpperCase();
        if (code === "en") current.prepend(usFlag());
        languages.appendChild(current);
      } else {
        const existing = languageMenu.querySelector('a[hreflang="' + code + '"]');
        if (existing) {
          const link = existing.cloneNode(true);
          link.textContent = code.toUpperCase();
          if (code === "en") link.prepend(usFlag());
          languages.appendChild(link);
        }
      }
    }
    tools.append(quickLinks, languages);
    header.insertBefore(tools, button);
    header.classList.add("aa-nav-enhanced");
  }


  function setMenu(open, restoreFocus) {
    header.classList.toggle("nav-open", open);
    document.body.classList.toggle("mobile-menu-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? copy.close : copy.open);
    button.innerHTML =
      '<span class="menu-toggle-icon" aria-hidden="true">' +
      (open ? "×" : "☰") +
      "</span>" +
      '<span class="menu-toggle-label">' +
      (open ? copy.close : copy.menu) +
      "</span>";

    if (open) {
      const firstLink = nav.querySelector("a");
      if (firstLink) firstLink.focus();
    } else if (restoreFocus) {
      button.focus();
    }
  }

  button.addEventListener("click", function () {
    setMenu(!header.classList.contains("nav-open"));
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setMenu(false); });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && header.classList.contains("nav-open")) {
      setMenu(false, true);
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1400) setMenu(false);
  });
});

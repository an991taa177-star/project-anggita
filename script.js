document.documentElement.classList.add("js-ready");

const projectsData = {
    bakso: {
        category: "CULINARY WEBSITE",
        title: "BaksoGaluh.",
        description:
            "A local culinary website designed to introduce BaksoGaluh. and its signature dishes. Includes a bold hero banner, brand story section (Tentang Kami), menu and product highlights, and contact navigation in a warm, welcoming layout.",
        tags: ["HTML", "CSS", "Bootstrap"],
        images: [
            { src: "img/b.jpeg", alt: "BaksoGaluh. homepage hero banner" },
            { src: "img/b1.jpeg", alt: "BaksoGaluh. Tentang Kami section" }
        ]
    },
    vogue: {
        category: "EDITORIAL & GALLERY WEB",
        title: "Vogue Modeling",
        description:
            "A fashion and modeling showcase website featuring a magazine-inspired gallery layout and a course overview section highlighting Basic Modeling, Runway Modeling, and Photoshoot programs.",
        tags: ["HTML", "CSS", "PHP", "MySQL"],
        images: [
            { src: "img/v.jpeg", alt: "Vogue Modeling editorial gallery page" },
            { src: "img/v1.jpeg", alt: "Vogue Modeling course showcase page" }
        ]
    },
    cineby: {
        category: "WEB APPLICATION / CRUD",
        title: "CINEBY Premiere",
        description:
            "A cinema management and ticket booking dashboard built to organize film schedules, add or edit movie listings, manage ticket orders, and review booking history (Riwayat Pesanan) in a clean sidebar dashboard.",
        tags: ["HTML", "CSS", "PHP", "MySQL"],
        images: [
            { src: "img/c.jpeg", alt: "CINEBY Premiere film list dashboard" },
            { src: "img/c1.jpeg", alt: "CINEBY Premiere booking history page" }
        ]
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // Dynamic copyright year
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    // Mobile navigation toggle
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");

    const closeNavMenu = () => {
        if (!navToggle || !navMenu) return;
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
    };

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const isOpen = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-expanded", String(!isOpen));
            navMenu.classList.toggle("is-open", !isOpen);
        });

        navMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeNavMenu);
        });

        document.addEventListener("click", (event) => {
            if (!navMenu.classList.contains("is-open")) return;
            if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
                closeNavMenu();
            }
        });
    }

    // Active nav link highlight on scroll
    const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length > 0) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = `#${entry.target.id}`;
                    navLinks.forEach((link) => {
                        link.classList.toggle("active", link.getAttribute("href") === id);
                    });
                });
            },
            {
                rootMargin: "-40% 0px -50% 0px",
                threshold: 0
            }
        );

        sections.forEach((section) => sectionObserver.observe(section));
    }

    // Scroll reveal animation
    const revealItems = Array.from(document.querySelectorAll(".reveal"));
    if ("IntersectionObserver" in window && revealItems.length > 0) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            {
                threshold: 0.14,
                rootMargin: "0px 0px -30px 0px"
            }
        );

        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    // Copy email button
    const copyEmailBtn = document.getElementById("copy-email");
    if (copyEmailBtn) {
        let resetTimer;
        copyEmailBtn.addEventListener("click", async () => {
            const email = copyEmailBtn.dataset.email || "";
            if (!email) return;

            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(email);
                } else {
                    const helper = document.createElement("textarea");
                    helper.value = email;
                    helper.setAttribute("readonly", "");
                    helper.style.position = "absolute";
                    helper.style.left = "-9999px";
                    document.body.appendChild(helper);
                    helper.select();
                    document.execCommand("copy");
                    document.body.removeChild(helper);
                }

                copyEmailBtn.textContent = "Email copied!";
                copyEmailBtn.classList.add("is-copied");
            } catch {
                copyEmailBtn.textContent = "Please copy manually";
            }

            window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => {
                copyEmailBtn.textContent = "Copy email";
                copyEmailBtn.classList.remove("is-copied");
            }, 2200);
        });
    }

    // Project preview modal
    const modal = document.getElementById("project-modal");
    const modalImage = document.getElementById("modal-image");
    const modalThumbs = document.getElementById("modal-thumbs");
    const modalCategory = document.getElementById("modal-category");
    const modalTitle = document.getElementById("modal-title");
    const modalDescription = document.getElementById("modal-description");
    const modalTags = document.getElementById("modal-tags");
    const prevBtn = document.getElementById("gallery-prev");
    const nextBtn = document.getElementById("gallery-next");

    let activeProject = null;
    let activeImageIndex = 0;
    let lastFocusedElement = null;

    const renderModalImage = (index) => {
        if (!activeProject || !modalImage || !modalThumbs) return;
        const total = activeProject.images.length;
        activeImageIndex = (index + total) % total;

        const current = activeProject.images[activeImageIndex];
        modalImage.src = current.src;
        modalImage.alt = current.alt;

        modalThumbs.querySelectorAll(".modal-thumb").forEach((btn, idx) => {
            btn.classList.toggle("is-active", idx === activeImageIndex);
        });
    };

    const openModal = (projectKey, triggerEl) => {
        const project = projectsData[projectKey];
        if (!project || !modal) return;

        activeProject = project;
        activeImageIndex = 0;
        lastFocusedElement = triggerEl || document.activeElement;

        modalCategory.textContent = project.category;
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;

        modalTags.innerHTML = "";
        project.tags.forEach((tag) => {
            const span = document.createElement("span");
            span.textContent = tag;
            modalTags.appendChild(span);
        });

        modalThumbs.innerHTML = "";
        project.images.forEach((img, idx) => {
            const thumbBtn = document.createElement("button");
            thumbBtn.type = "button";
            thumbBtn.className = "modal-thumb";
            thumbBtn.setAttribute("aria-label", `View screenshot ${idx + 1} of ${project.title}`);
            const thumbImg = document.createElement("img");
            thumbImg.src = img.src;
            thumbImg.alt = "";
            thumbBtn.appendChild(thumbImg);
            thumbBtn.addEventListener("click", () => renderModalImage(idx));
            modalThumbs.appendChild(thumbBtn);
        });

        renderModalImage(0);
        modal.hidden = false;
        document.body.classList.add("modal-open");

        const closeBtn = modal.querySelector(".modal-close");
        if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.body.classList.remove("modal-open");
        activeProject = null;
        if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
            lastFocusedElement.focus();
        }
    };

    document.querySelectorAll(".project-trigger").forEach((trigger) => {
        trigger.addEventListener("click", () => {
            openModal(trigger.dataset.project, trigger);
        });
    });

    if (prevBtn) {
        prevBtn.addEventListener("click", () => renderModalImage(activeImageIndex - 1));
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => renderModalImage(activeImageIndex + 1));
    }

    if (modal) {
        modal.querySelectorAll("[data-close-modal]").forEach((el) => {
            el.addEventListener("click", closeModal);
        });
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeNavMenu();
            closeModal();
        } else if (modal && !modal.hidden && activeProject) {
            if (event.key === "ArrowLeft") {
                renderModalImage(activeImageIndex - 1);
            } else if (event.key === "ArrowRight") {
                renderModalImage(activeImageIndex + 1);
            }
        }
    });
});

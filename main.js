
document.addEventListener("DOMContentLoaded", () => {

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // MOBILE NAVIGATION

    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav-links");

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            const open = nav.classList.toggle("open");
            toggle.setAttribute("aria-expanded", String(open));
            toggle.textContent = open ? "✕" : "☰";
        });

        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");
                toggle.textContent = "☰";
            });
        });
    }

    // MENU FILTERS

    const filters = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll(".menu-item");

    filters.forEach(button => {
        button.addEventListener("click", () => {
            filters.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const category = button.dataset.filter;

            items.forEach(item => {
                item.style.display =
                    category === "all" ||
                    item.dataset.category === category
                    ? "flex" : "none";
            });
        });
    });

    // GALLERY LIGHTBOX

    const lightbox = document.querySelector(".lightbox");
    const lightboxImage = document.querySelector(".lightbox img");
    const closeLightbox = document.querySelector(".lightbox-close");

    document.querySelectorAll(".gallery-item img").forEach(img => {
        img.addEventListener("click", () => {
            if (!lightbox || !lightboxImage) return;
            lightboxImage.src = img.src;
            lightboxImage.alt = img.alt;
            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
        });
    });

    function closeGallery() {
        if (!lightbox) return;
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
    }

    if (closeLightbox) {
        closeLightbox.addEventListener("click", closeGallery);
    }

    if (lightbox) {
        lightbox.addEventListener("click", e => {
            if (e.target === lightbox) closeGallery();
        });
    }

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeGallery();
    });

    // GSAP ANIMATION ENGINE

    function runAnimations() {

        if (!window.gsap || reduceMotion) {
            document.querySelectorAll(
                ".hero-content, .reveal, .reveal-left, .reveal-right"
            ).forEach(el => {
                el.style.opacity = "1";
                el.style.transform = "none";
            });
            return;
        }

        gsap.registerPlugin(ScrollTrigger);

        const hero = document.querySelector(".hero-content");

        if (hero) {
            const timeline = gsap.timeline();

            timeline
                .to(hero, {opacity: 1, duration: .2})
                .from(".hero-content .eyebrow", {
                    y: 25, opacity: 0, duration: .8
                })
                .from(".hero-content h1", {
                    y: 90, opacity: 0, duration: 1.1,
                    ease: "power4.out"
                }, "-=.3")
                .from(".hero-description", {
                    y: 25, opacity: 0, duration: .7
                }, "-=.4")
                .from(".hero-actions", {
                    y: 25, opacity: 0, duration: .7
                }, "-=.3");
        }

        // Reveal sections

        gsap.utils.toArray(
            ".reveal, .reveal-left, .reveal-right"
        ).forEach(element => {

            gsap.to(element, {
                opacity: 1,
                x: 0,
                y: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 88%",
                    once: true
                }
            });

        });

        // Stagger cards

        gsap.utils.toArray(
            ".product-grid, .experience-grid, .special-grid"
        ).forEach(grid => {

            gsap.from(grid.children, {
                y: 65,
                opacity: 0,
                stagger: .13,
                duration: .9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: grid,
                    start: "top 82%",
                    once: true
                }
            });

        });

        // Hero parallax

        const heroBg = document.querySelector(".hero-bg");

        if (heroBg) {
            gsap.to(heroBg, {
                yPercent: 15,
                ease: "none",
                scrollTrigger: {
                    trigger: ".hero",
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                }
            });
        }

        // Banner reveal

        const banner = document.querySelector(".banner-content");

        if (banner) {
            gsap.from(banner, {
                y: 60,
                opacity: 0,
                duration: 1.2,
                scrollTrigger: {
                    trigger: banner,
                    start: "top 85%",
                    once: true
                }
            });
        }
    }

    // PRELOADER

    function startSite() {

        const loader = document.querySelector(".preloader");

        function revealSite() {

            if (loader) {
                if (window.gsap && !reduceMotion) {
                    gsap.to(loader, {
                        opacity: 0,
                        duration: .7,
                        onComplete: () => {
                            loader.remove();
                            runAnimations();
                        }
                    });
                } else {
                    loader.remove();
                    runAnimations();
                }
            } else {
                runAnimations();
            }
        }

        revealSite();
    }

    if (document.readyState === "complete") {
        startSite();
    } else {
        window.addEventListener("load", startSite, {once:true});
    }

    // LENIS SMOOTH SCROLL

    if (window.Lenis && window.gsap && !reduceMotion) {

        const lenis = new Lenis({
            duration: 1.2,
            smoothWheel: true,
            wheelMultiplier: .9
        });

        lenis.on("scroll", () => {
            if (window.ScrollTrigger) ScrollTrigger.update();
        });

        gsap.ticker.add(time => {
            lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);
    }

    // PAGE TRANSITION

    document.querySelectorAll(
        'a[href$=".html"]'
    ).forEach(link => {

        link.addEventListener("click", e => {

            const url = link.getAttribute("href");

            if (
                !url ||
                url.startsWith("#") ||
                e.ctrlKey ||
                e.metaKey ||
                e.shiftKey
            ) return;

            if (url === window.location.pathname.split("/").pop()) return;

            if (window.gsap && !reduceMotion) {
                e.preventDefault();

                const transition =
                    document.querySelector(".page-transition");

                if (transition) {
                    gsap.to(transition, {
                        scaleY: 1,
                        duration: .45,
                        transformOrigin: "bottom",
                        onComplete: () => {
                            window.location.href = url;
                        }
                    });
                } else {
                    window.location.href = url;
                }
            }
        });
    });

});

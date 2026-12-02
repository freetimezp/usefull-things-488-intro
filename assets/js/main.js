/* =========================================================
   WINTER ARCHIVE — MAIN.JS
   Organized application entry point

   MODULE ORDER
   01. Shared utilities + font readiness
   02. Cinematic preloader
   03. Hero intro
   04. Interactive snow engine
   05. Christmas atmosphere
   06. 2027 Wish Machine

   IMPORTANT
   - Load GSAP, CustomEase and SplitText before this file.
   - Use defer on this script, or place it before </body>.
   - SplitText is only initialized after the project fonts are ready.
========================================================= */

"use strict";

/* =========================================================
   01. SHARED UTILITIES
========================================================= */

const waitForProjectFonts = async () => {
    if (!document.fonts) return;

    try {
        // Explicitly request the font families used by this experience.
        // This prevents SplitText from measuring fallback-font dimensions.
        await Promise.all([
            document.fonts.load('400 16px "Bebas Neue"'),
            document.fonts.load('400 16px "DM Sans"'),
        ]);

        await document.fonts.ready;
    } catch (error) {
        // A font network failure should not permanently block the experience.
        console.warn(
            "Winter Journey: Font loading could not be fully confirmed.",
            error,
        );
    }
};

const { gsap, CustomEase, SplitText } = window;

const signalPreloaderComplete = () => {
    window.__winterPreloaderComplete = true;
    window.dispatchEvent(new Event("winter:preloaderComplete"));
};

(async () => {
    "use strict";

    const preloader = document.querySelector(".preloader");

    if (!preloader) {
        console.warn("Winter Journey: Preloader not found.");
        signalPreloaderComplete();
    } else if (!gsap || !CustomEase || !SplitText) {
        console.error("Winter Journey: GSAP dependencies not loaded.");
        preloader.style.display = "none";
        signalPreloaderComplete();
    } else {
        await waitForProjectFonts();
        gsap.registerPlugin(CustomEase, SplitText);

        /* =====================================
       02. REDUCED MOTION
    ===================================== */

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        if (prefersReducedMotion) {
            preloader.style.display = "none";

            signalPreloaderComplete();
        } else {
            /* =====================================
           03. CUSTOM EASING
        ===================================== */

            CustomEase.create("winterReveal", "0.8, 0, 0.2, 1");

            CustomEase.create("winterSmooth", "0.9, 0, 0.1, 1");

            /* =====================================
           04. DOM ELEMENTS
        ===================================== */

            const preloaderImages = document.querySelectorAll(".preloader-img");

            const preloaderTitle = document.querySelector(
                ".preloader-header h1",
            );

            const preloaderLabel = document.querySelector(".preloader-label");

            const preloaderCounter = document.querySelector(
                ".preloader-counter p",
            );

            const preloaderFooter = document.querySelector(".preloader-footer");

            /* =====================================
           05. IMAGE ROTATIONS
        ===================================== */

            const imageRotations = [-8, 5, -4, 9, -6, 4, -9, 6, -3, 8];

            gsap.set(preloaderImages, {
                rotate: (index) =>
                    imageRotations[index % imageRotations.length],
                scale: 0,
            });

            /* =====================================
           06. SPLIT PRELOADER TITLE
        ===================================== */

            const titleSplit = SplitText.create(preloaderTitle, {
                type: "chars",
                charsClass: "char",
                mask: "chars",
            });

            gsap.set(titleSplit.chars, {
                yPercent: 110,
            });

            /* =====================================
           07. INITIAL ELEMENT STATES
        ===================================== */

            gsap.set(preloaderLabel, {
                y: 20,
                opacity: 0,
            });

            gsap.set(preloaderFooter, {
                y: 20,
                opacity: 0,
            });

            gsap.set(preloaderCounter, {
                opacity: 0,
                yPercent: 100,
            });

            /* =====================================
           08. COUNTER SETUP
        ===================================== */

            const counter = {
                value: 0,
            };

            const updateCounter = () => {
                preloaderCounter.textContent = String(
                    Math.round(counter.value),
                ).padStart(3, "0");
            };

            /* =====================================
           09. MASTER TIMELINE
        ===================================== */

            const tl = gsap.timeline({
                delay: 0.5,

                defaults: {
                    ease: "winterReveal",
                },

                onComplete: () => {
                    preloader.style.display = "none";

                    preloader.setAttribute("aria-hidden", "true");

                    titleSplit.revert();

                    signalPreloaderComplete();
                },
            });

            /* =====================================
           10. IMAGE REVEAL
        ===================================== */

            tl.to(
                preloaderImages,
                {
                    scale: 1,

                    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",

                    duration: 1.1,

                    stagger: {
                        each: 0.12,
                        from: "start",
                    },
                },
                0,
            );

            /* =====================================
           11. LABEL ENTRANCE
        ===================================== */

            tl.to(
                preloaderLabel,
                {
                    y: 0,
                    opacity: 1,

                    duration: 0.9,

                    ease: "winterSmooth",
                },
                0.35,
            );

            /* =====================================
           12. TITLE ENTRANCE
        ===================================== */

            tl.to(
                titleSplit.chars,
                {
                    yPercent: 0,

                    duration: 1.1,

                    stagger: {
                        each: 0.11,
                        from: "random",
                    },

                    ease: "winterSmooth",
                },
                0.5,
            );

            /* =====================================
           13. COUNTER ENTRANCE
        ===================================== */

            tl.to(
                preloaderCounter,
                {
                    opacity: 1,
                    yPercent: 0,

                    duration: 0.9,

                    ease: "winterSmooth",
                },
                1.05,
            );

            /* =====================================
           14. COUNTER PROGRESS
        ===================================== */

            tl.to(
                counter,
                {
                    value: 100,

                    duration: 2.2,

                    ease: "power2.inOut",

                    onUpdate: updateCounter,
                },
                1.1,
            );

            /* =====================================
           15. FOOTER ENTRANCE
        ===================================== */

            tl.to(
                preloaderFooter,
                {
                    y: 0,
                    opacity: 1,

                    duration: 0.9,

                    ease: "winterSmooth",
                },
                1.4,
            );

            /* =====================================
           16. TITLE EXIT
        ===================================== */

            tl.to(
                titleSplit.chars,
                {
                    yPercent: -110,

                    duration: 0.8,

                    stagger: {
                        each: 0.08,
                        from: "random",
                    },

                    ease: "winterSmooth",
                },
                3.7,
            );

            /* =====================================
           17. COUNTER EXIT
        ===================================== */

            tl.to(
                preloaderCounter,
                {
                    opacity: 0,
                    yPercent: -110,

                    duration: 0.7,

                    ease: "winterSmooth",
                },
                3.7,
            );

            /* =====================================
           18. LABEL AND FOOTER EXIT
        ===================================== */

            tl.to(
                [preloaderLabel, preloaderFooter],
                {
                    opacity: 0,

                    y: -15,

                    duration: 0.5,

                    ease: "power2.in",
                },
                3.65,
            );

            /* =====================================
           19. IMAGE EXIT
        ===================================== */

            tl.to(
                preloaderImages,
                {
                    scale: 0,

                    clipPath: "polygon(20% 20%, 80% 20%, 80% 80%, 20% 80%)",

                    duration: 0.85,

                    stagger: {
                        each: 0.075,
                        from: "end",
                    },

                    ease: "winterSmooth",
                },
                3.9,
            );

            /* =====================================
           20. FINAL CURTAIN REVEAL
        ===================================== */

            tl.to(
                preloader,
                {
                    clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",

                    duration: 1.2,

                    ease: "winterReveal",
                },
                5.1,
            );

            /* =====================================
           21. DEBUG
        ===================================== */

            console.log("❄ Winter Journey — Preloader initialized");
        }
    }
})();

/* =========================================
   WINTER ARCHIVE
   PART 04 — HERO INTRO ANIMATION
========================================= */

(async () => {
    "use strict";
    /* =====================================
       01. ELEMENTS
    ===================================== */

    const hero = document.querySelector(".hero");

    if (!hero || !window.gsap || !window.SplitText) {
        return;
    }

    const gsap = window.gsap;
    const SplitText = window.SplitText;

    await waitForProjectFonts();

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    /* =====================================
       02. CUSTOM EASING
    ===================================== */

    gsap.registerPlugin(SplitText);

    const splitInstances = [];

    const createSplit = (selector, type, className) => {
        const instance = SplitText.create(selector, {
            type,

            [`${type}Class`]: className,

            mask: type,
        });

        splitInstances.push(instance);

        return instance;
    };

    /* =====================================
       03. SPLIT TEXT
    ===================================== */

    const navSplit = createSplit(".nav-links a", "words", "word");

    const titleSplit = createSplit(".header h1", "chars", "char");

    const subtitleSplit = createSplit(".hero-subtitle p", "words", "word");

    const descriptionSplit = createSplit(
        ".hero-description p",
        "words",
        "word",
    );

    const eyebrow = document.querySelectorAll(".hero-eyebrow span");

    const footerLeft = document.querySelectorAll(".hero-footer-left span");

    const footerRight = document.querySelectorAll(".hero-footer-right span");

    /* =====================================
       04. INITIAL STATES
    ===================================== */

    gsap.set(".nav-logo", {
        y: -25,
        autoAlpha: 0,
    });

    gsap.set(".nav-center", {
        y: -15,
        autoAlpha: 0,
    });

    gsap.set(".nav-season", {
        y: -15,
        autoAlpha: 0,
    });

    gsap.set(navSplit.words, {
        yPercent: 110,
    });

    gsap.set(eyebrow, {
        y: 20,
        autoAlpha: 0,
    });

    gsap.set(titleSplit.chars, {
        yPercent: 110,
    });

    gsap.set(subtitleSplit.words, {
        yPercent: 110,
    });

    gsap.set(descriptionSplit.words, {
        yPercent: 110,
    });

    gsap.set(".decoration-line", {
        scaleX: 0,
        transformOrigin: "right center",
    });

    gsap.set(".decoration-text", {
        x: 20,
        autoAlpha: 0,
    });

    gsap.set([...footerLeft, ...footerRight, ".hero-footer-center"], {
        y: 20,
        autoAlpha: 0,
    });

    gsap.set(".hero-background-image", {
        scale: 1.17,
        transformOrigin: "center center",
    });

    /* =====================================
       05. MASTER TIMELINE
    ===================================== */

    const heroTimeline = gsap.timeline({
        paused: true,

        defaults: {
            ease: "power3.out",
        },

        onComplete: () => {
            // Restore original HTML after animation.

            splitInstances.forEach((instance) => {
                instance.revert();
            });

            console.log("❄ Winter Journey — Hero animation complete");
        },
    });

    /* =====================================
       06. BACKGROUND CINEMATIC ZOOM
    ===================================== */

    heroTimeline.to(
        ".hero-background-image",
        {
            scale: 1,
            duration: 3.5,
            ease: "power2.out",
        },
        0,
    );

    /* =====================================
       07. NAVIGATION
    ===================================== */

    heroTimeline.to(
        ".nav-logo",
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
        },
        0.1,
    );

    heroTimeline.to(
        ".nav-center",
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
        },
        0.2,
    );

    heroTimeline.to(
        ".nav-season",
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
        },
        0.25,
    );

    heroTimeline.to(
        navSplit.words,
        {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.075,
            ease: "power4.out",
        },
        0.35,
    );

    /* =====================================
       08. EYEBROW
    ===================================== */

    heroTimeline.to(
        eyebrow,
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.12,
        },
        0.45,
    );

    /* =====================================
       09. MAIN TITLE
    ===================================== */

    heroTimeline.to(
        titleSplit.chars,
        {
            yPercent: 0,

            duration: 1.35,

            stagger: {
                each: 0.09,
                from: "random",
            },

            ease: "power4.out",
        },
        0.65,
    );

    /* =====================================
       10. DECORATIVE ELEMENTS
    ===================================== */

    heroTimeline.to(
        ".decoration-line",
        {
            scaleX: 1,
            duration: 1.1,
            ease: "power3.inOut",
        },
        1,
    );

    heroTimeline.to(
        ".decoration-text",
        {
            x: 0,
            autoAlpha: 1,
            duration: 0.9,
        },
        1.15,
    );

    /* =====================================
       11. SUBTITLE
    ===================================== */

    heroTimeline.to(
        subtitleSplit.words,
        {
            yPercent: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: "power4.out",
        },
        1.4,
    );

    /* =====================================
       12. DESCRIPTION
    ===================================== */

    heroTimeline.to(
        descriptionSplit.words,
        {
            yPercent: 0,
            duration: 0.8,
            stagger: 0.035,
            ease: "power3.out",
        },
        1.8,
    );

    /* =====================================
       13. HERO FOOTER
    ===================================== */

    heroTimeline.to(
        [...footerLeft, ...footerRight],
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.1,
        },
        2.1,
    );

    heroTimeline.to(
        ".hero-footer-center",
        {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
        },
        2.35,
    );

    /* =====================================
       14. START AFTER PRELOADER
    ===================================== */

    const startHero = () => {
        if (heroTimeline.isActive()) return;

        heroTimeline.play();
    };

    if (
        window.__winterPreloaderComplete ||
        !document.querySelector(".preloader") ||
        document.querySelector(".preloader")?.getAttribute("aria-hidden") ===
            "true" ||
        document.querySelector(".preloader")?.style.display === "none"
    ) {
        startHero();
    } else {
        window.addEventListener("winter:preloaderComplete", startHero, {
            once: true,
        });
    }

    /* =====================================
       15. DEBUG
    ===================================== */

    console.log("❄ Winter Journey — Hero timeline prepared");
})();

/* =========================================
   WINTER ARCHIVE
   PART 03.5 — INTERACTIVE SNOW ENGINE
========================================= */

(() => {
    /* =====================================
       01. CONFIGURATION
    ===================================== */

    const CONFIG = {
        desktopSnow: 110,
        mobileSnow: 55,

        maxParticles: 240,

        minSize: 0.7,
        maxSize: 3.2,

        minSpeed: 0.35,
        maxSpeed: 1.5,

        windStrength: 0.35,

        mouseSpawnDistance: 8,

        mouseParticles: 3,

        cursorGlow: true,
    };

    /* =====================================
       02. ELEMENTS
    ===================================== */

    const container = document.querySelector(".snow-container");

    if (!container) return;

    const canvas = document.createElement("canvas");

    canvas.className = "snow-canvas";

    canvas.setAttribute("aria-hidden", "true");

    container.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    /* =====================================
       03. CURSOR GLOW
    ===================================== */

    let cursorGlow = null;

    if (CONFIG.cursorGlow) {
        cursorGlow = document.createElement("div");

        cursorGlow.className = "snow-cursor-glow";

        document.body.appendChild(cursorGlow);
    }

    /* =====================================
       04. STATE
    ===================================== */

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    );

    const isCoarsePointer = window.matchMedia("(pointer: coarse)");

    const state = {
        width: 0,
        height: 0,
        dpr: 1,

        particles: [],

        mouse: {
            x: -1000,
            y: -1000,
            lastX: -1000,
            lastY: -1000,
            active: false,
        },

        wind: 0,
        targetWind: 0,

        frame: null,
        running: false,
    };

    /* =====================================
       05. RANDOM HELPERS
    ===================================== */

    const random = (min, max) => {
        return Math.random() * (max - min) + min;
    };

    /* =====================================
       06. CREATE SNOWFLAKE
    ===================================== */

    const createSnowflake = (
        x = random(0, state.width),
        y = random(-state.height, 0),
        interactive = false,
    ) => {
        return {
            x,
            y,

            size: interactive
                ? random(0.8, 2.5)
                : random(CONFIG.minSize, CONFIG.maxSize),

            speed: interactive
                ? random(0.4, 1.8)
                : random(CONFIG.minSpeed, CONFIG.maxSpeed),

            drift: random(-0.35, 0.35),

            opacity: interactive ? random(0.45, 1) : random(0.25, 0.85),

            phase: random(0, Math.PI * 2),

            phaseSpeed: random(0.008, 0.025),

            rotation: random(0, Math.PI * 2),

            rotationSpeed: random(-0.01, 0.01),

            interactive,

            life: 1,

            decay: interactive ? random(0.012, 0.025) : 0,

            spreadX: interactive ? random(-1.8, 1.8) : 0,

            spreadY: interactive ? random(-1.5, 1.5) : 0,
        };
    };

    /* =====================================
       07. INITIAL SNOWFALL
    ===================================== */

    const initSnow = () => {
        state.particles = [];

        const count = isCoarsePointer.matches
            ? CONFIG.mobileSnow
            : CONFIG.desktopSnow;

        for (let i = 0; i < count; i++) {
            const snowflake = createSnowflake(
                random(0, state.width),
                random(0, state.height),
            );

            state.particles.push(snowflake);
        }
    };

    /* =====================================
       08. CANVAS RESIZE
    ===================================== */

    const resize = () => {
        state.width = window.innerWidth;
        state.height = window.innerHeight;

        state.dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = state.width * state.dpr;
        canvas.height = state.height * state.dpr;

        canvas.style.width = `${state.width}px`;
        canvas.style.height = `${state.height}px`;

        ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

        initSnow();
    };

    /* =====================================
       09. MOUSE INTERACTION
    ===================================== */

    const onMouseMove = (event) => {
        const mouse = state.mouse;

        mouse.x = event.clientX;
        mouse.y = event.clientY;

        mouse.active = true;

        if (cursorGlow) {
            cursorGlow.style.opacity = "1";

            cursorGlow.style.transform = `translate(${mouse.x}px, ${mouse.y}px) translate(-50%, -50%)`;
        }

        const dx = mouse.x - mouse.lastX;
        const dy = mouse.y - mouse.lastY;

        const distance = Math.hypot(dx, dy);

        if (
            distance >= CONFIG.mouseSpawnDistance &&
            !prefersReducedMotion.matches
        ) {
            const count = CONFIG.mouseParticles;

            for (let i = 0; i < count; i++) {
                if (state.particles.length >= CONFIG.maxParticles) {
                    break;
                }

                const snowflake = createSnowflake(
                    mouse.x + random(-7, 7),
                    mouse.y + random(-7, 7),
                    true,
                );

                snowflake.spreadX += dx * 0.025;
                snowflake.spreadY += dy * 0.025;

                state.particles.push(snowflake);
            }

            mouse.lastX = mouse.x;
            mouse.lastY = mouse.y;
        }
    };

    /* =====================================
       10. MOUSE LEAVE
    ===================================== */

    const onMouseLeave = () => {
        state.mouse.active = false;

        if (cursorGlow) {
            cursorGlow.style.opacity = "0";
        }
    };

    /* =====================================
       11. DRAW SNOWFLAKE
    ===================================== */

    const drawSnowflake = (particle) => {
        ctx.save();

        ctx.translate(particle.x, particle.y);

        ctx.rotate(particle.rotation);

        ctx.globalAlpha = particle.opacity * particle.life;

        ctx.fillStyle = "#f4f8ff";

        ctx.shadowBlur = particle.size > 2 ? 8 : 3;
        ctx.shadowColor = "rgba(220, 235, 255, 0.7)";

        ctx.beginPath();

        ctx.arc(0, 0, particle.size, 0, Math.PI * 2);

        ctx.fill();

        ctx.restore();
    };

    /* =====================================
       12. UPDATE PARTICLES
    ===================================== */

    const updateParticles = () => {
        state.wind += (state.targetWind - state.wind) * 0.002;

        state.targetWind = Math.sin(Date.now() * 0.00025) * CONFIG.windStrength;

        for (let i = state.particles.length - 1; i >= 0; i--) {
            const particle = state.particles[i];

            particle.phase += particle.phaseSpeed;

            particle.rotation += particle.rotationSpeed;

            particle.x +=
                particle.drift +
                Math.sin(particle.phase) * 0.35 +
                state.wind +
                particle.spreadX;

            particle.y += particle.speed + particle.spreadY;

            if (particle.interactive) {
                particle.life -= particle.decay;

                particle.spreadX *= 0.96;
                particle.spreadY *= 0.96;
            }

            if (
                particle.y > state.height + 20 ||
                particle.x < -30 ||
                particle.x > state.width + 30 ||
                particle.life <= 0
            ) {
                if (!particle.interactive) {
                    state.particles[i] = createSnowflake(
                        random(0, state.width),
                        random(-40, -10),
                    );
                } else {
                    state.particles.splice(i, 1);
                }
            }
        }
    };

    /* =====================================
       13. RENDER
    ===================================== */

    const render = () => {
        ctx.clearRect(0, 0, state.width, state.height);

        updateParticles();

        state.particles.forEach(drawSnowflake);
    };

    /* =====================================
       14. ANIMATION LOOP
    ===================================== */

    const animate = () => {
        if (!state.running) return;

        render();

        state.frame = requestAnimationFrame(animate);
    };

    /* =====================================
       15. START / STOP
    ===================================== */

    const start = () => {
        if (state.running || prefersReducedMotion.matches) {
            return;
        }

        state.running = true;

        state.frame = requestAnimationFrame(animate);
    };

    const stop = () => {
        state.running = false;

        if (state.frame !== null) {
            cancelAnimationFrame(state.frame);

            state.frame = null;
        }
    };

    /* =====================================
       16. EVENT LISTENERS
    ===================================== */

    window.addEventListener("resize", resize);

    window.addEventListener(
        "pointermove",
        (event) => {
            if (event.pointerType !== "mouse") return;

            onMouseMove(event);
        },
        { passive: true },
    );

    window.addEventListener("pointerout", (event) => {
        if (!event.relatedTarget) {
            onMouseLeave();
        }
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stop();
        } else {
            start();
        }
    });

    prefersReducedMotion.addEventListener("change", () => {
        if (prefersReducedMotion.matches) {
            stop();

            ctx.clearRect(0, 0, state.width, state.height);
        } else {
            resize();
            start();
        }
    });

    /* =====================================
       17. INITIALIZE
    ===================================== */

    resize();

    start();

    console.log("❄ Winter Journey — Snow Engine initialized");
})();

/* =========================================
   WINTER ARCHIVE — PART 05
   CHRISTMAS ATMOSPHERE ENGINE
========================================= */

(() => {
    const hero = document.querySelector(".hero");

    if (!hero) return;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;

    /* =====================================
       01. CREATE NORTH STAR
    ===================================== */

    const star = document.createElement("div");

    star.className = "winter-star";

    star.innerHTML = `
        <div class="winter-star-rays"></div>
        <div class="winter-star-core"></div>
    `;

    hero.appendChild(star);

    /* =====================================
       02. CREATE AMBIENT PARTICLES
    ===================================== */

    const atmosphere = document.createElement("div");

    atmosphere.className = "winter-atmosphere";
    atmosphere.setAttribute("aria-hidden", "true");

    hero.appendChild(atmosphere);

    const orbCount = window.innerWidth < 768 ? 8 : 18;

    for (let i = 0; i < orbCount; i++) {
        const orb = document.createElement("span");

        orb.className = "winter-orb";

        const size = Math.random() * 3 + 2;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 7 + 7;
        const delay = Math.random() * -12;
        const opacity = Math.random() * 0.35 + 0.15;

        orb.style.setProperty("--orb-size", `${size}px`);
        orb.style.setProperty("--orb-x", `${x}%`);
        orb.style.setProperty("--orb-y", `${y}%`);
        orb.style.setProperty("--orb-duration", `${duration}s`);
        orb.style.setProperty("--orb-delay", `${delay}s`);
        orb.style.setProperty("--orb-opacity", opacity);

        atmosphere.appendChild(orb);
    }

    /* =====================================
       03. GOLDEN MOUSE LIGHT
    ===================================== */

    let goldenLight = null;
    let moveGoldenLight = null;

    if (!prefersReducedMotion && window.innerWidth > 768) {
        goldenLight = document.createElement("div");

        goldenLight.className = "winter-golden-light";

        document.body.appendChild(goldenLight);

        if (window.gsap) {
            moveGoldenLight = gsap.quickTo(goldenLight, "x", {
                duration: 0.8,
                ease: "power3.out",
            });

            const moveY = gsap.quickTo(goldenLight, "y", {
                duration: 0.8,
                ease: "power3.out",
            });

            window.addEventListener(
                "pointermove",
                (event) => {
                    if (event.pointerType !== "mouse") return;

                    moveGoldenLight(event.clientX);
                    moveY(event.clientY);

                    gsap.to(goldenLight, {
                        opacity: 1,
                        duration: 0.6,
                        overwrite: true,
                    });
                },
                { passive: true },
            );

            window.addEventListener("pointerout", (event) => {
                if (!event.relatedTarget) {
                    gsap.to(goldenLight, {
                        opacity: 0,
                        duration: 0.8,
                    });
                }
            });
        }
    }

    /* =====================================
       04. STAR ANIMATION
    ===================================== */

    if (window.gsap && !prefersReducedMotion) {
        gsap.to(star, {
            opacity: 1,
            scale: 1,
            duration: 1.8,
            delay: 1,
            ease: "power3.out",
        });

        gsap.to(".winter-star-rays", {
            scale: 1.3,
            opacity: 0.3,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        gsap.to(".winter-star-core", {
            scale: 1.3,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });
    } else {
        star.style.opacity = "1";
        star.style.transform = "scale(1)";
    }

    /* =====================================
       05. DEBUG
    ===================================== */

    console.log("❄ Winter Journey — Christmas Atmosphere initialized");
})();

/* =========================================
   WINTER ARCHIVE — PART 06
   2027 WISH MACHINE ENGINE
========================================= */

(() => {
    const badge = document.querySelector(".wish-badge");
    const modal = document.querySelector(".wish-modal");

    if (!badge || !modal) return;

    const closeButton = modal.querySelector(".wish-close");
    const dismissButton = modal.querySelector(".wish-dismiss");
    const generateButton = modal.querySelector(".wish-generate");
    const resultText = modal.querySelector(".wish-result-text");
    const attemptsDisplay = modal.querySelector(".wish-attempts span");
    const backdrop = modal.querySelector(".wish-modal-backdrop");

    if (!closeButton || !dismissButton || !generateButton || !resultText)
        return;

    /* =====================================
       01. WISH COLLECTION
    ===================================== */

    const wishes = [
        "May your Wi-Fi be strong, your coffee be hot, and your responsibilities remain someone else's problem.",

        "In 2027, may your bank account grow faster than your collection of unused browser tabs.",

        "May every red flag become a green light. Except the ones in your relationships. Check those twice.",

        "May you finally discover what happens when you actually read the Terms & Conditions. Just kidding. Nobody knows.",

        "This year, may your problems be as temporary as your motivation to go to the gym.",

        "May your alarm clock become a decorative object and your mornings start whenever you feel emotionally prepared.",

        "May all your downloads reach 100%, your plans work on the first try, and your bugs fix themselves.",

        "May 2027 bring you six-pack abs, even if they're currently hidden behind a very convincing layer of holiday cookies.",

        "May your ex forget your number, your boss forget your existence, and your delivery driver remember your address.",

        "May you become so successful that your biggest problem is choosing which notification to ignore first.",

        "May your plants survive, your passwords be remembered, and your phone battery never drop below 20%.",

        "May every awkward situation end with someone else saying something even more awkward.",
    ];

    const secretWish =
        "THE SECRET WISH: May 2027 bring you the kind of happiness that makes you forget to check your phone. And enough money to never Google 'how to make money fast' again. You magnificent human. ❄";

    /* =====================================
       02. STATE
    ===================================== */

    let clickCount = 0;
    let wishPool = [];
    let previousWish = "";
    let secretUnlocked = false;
    let previousFocus = null;

    const maxRegularClicks = 10;

    /* =====================================
       03. RANDOM WISH WITHOUT
           IMMEDIATE REPETITION
    ===================================== */

    const getRandomWish = () => {
        if (wishPool.length === 0) {
            wishPool = [...wishes];

            // Fisher-Yates shuffle
            for (let i = wishPool.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));

                [wishPool[i], wishPool[j]] = [wishPool[j], wishPool[i]];
            }

            // Avoid repeating the previous wish
            if (
                wishPool.length > 1 &&
                wishPool[wishPool.length - 1] === previousWish
            ) {
                [wishPool[0], wishPool[wishPool.length - 1]] = [
                    wishPool[wishPool.length - 1],
                    wishPool[0],
                ];
            }
        }

        previousWish = wishPool.pop();

        return previousWish;
    };

    /* =====================================
       04. OPEN MODAL
    ===================================== */

    const openModal = () => {
        previousFocus = document.activeElement;

        modal.hidden = false;
        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        closeButton.focus();

        if (window.gsap) {
            gsap.fromTo(
                ".wish-modal-backdrop",
                { opacity: 0 },
                { opacity: 1, duration: 0.35 },
            );

            gsap.fromTo(
                ".wish-modal-card",
                {
                    opacity: 0,
                    y: 35,
                    scale: 0.96,
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.65,
                    ease: "power3.out",
                },
            );
        }
    };

    /* =====================================
       05. CLOSE MODAL
    ===================================== */

    const closeModal = () => {
        const finishClose = () => {
            modal.hidden = true;
            modal.setAttribute("aria-hidden", "true");

            document.body.style.overflow = "";

            if (previousFocus) {
                previousFocus.focus();
            }
        };

        if (window.gsap) {
            gsap.to(".wish-modal-card", {
                opacity: 0,
                y: 20,
                scale: 0.97,
                duration: 0.25,
                ease: "power2.in",
            });

            gsap.to(".wish-modal-backdrop", {
                opacity: 0,
                duration: 0.25,
                onComplete: finishClose,
            });
        } else {
            finishClose();
        }
    };

    /* =====================================
       06. GENERATE WISH
    ===================================== */

    const generateWish = () => {
        if (secretUnlocked) return;

        clickCount++;

        attemptsDisplay.textContent = String(clickCount).padStart(2, "0");

        if (clickCount > maxRegularClicks) {
            secretUnlocked = true;

            resultText.textContent = secretWish;

            modal.classList.add("wish-secret-unlocked");

            generateButton.innerHTML = `
                <span>Secret unlocked</span>
                <span class="wish-generate-icon">✦</span>
            `;

            generateButton.disabled = true;

            console.log("✨ Winter Journey — Secret wish unlocked!");
        } else {
            resultText.textContent = getRandomWish();
        }

        if (window.gsap) {
            gsap.fromTo(
                ".wish-result-text",
                {
                    opacity: 0,
                    y: 12,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.45,
                    ease: "power3.out",
                },
            );
        }
    };

    /* =====================================
       07. EVENT LISTENERS
    ===================================== */

    badge.addEventListener("click", openModal);

    closeButton.addEventListener("click", closeModal);
    dismissButton.addEventListener("click", closeModal);

    backdrop.addEventListener("click", closeModal);

    generateButton.addEventListener("click", generateWish);

    document.addEventListener("keydown", (event) => {
        if (modal.hidden) return;

        if (event.key === "Escape") {
            closeModal();
        }

        // Simple focus trap
        if (event.key === "Tab") {
            const focusable = modal.querySelectorAll("button:not(:disabled)");

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    console.log("❄ Winter Journey — 2027 Wish Machine initialized");
})();

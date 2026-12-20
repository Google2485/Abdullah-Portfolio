document.addEventListener('DOMContentLoaded', () => {

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    // PAGE LOADER
    const loader = document.getElementById('loader');

    function hideLoader() {
        setTimeout(() => {
            loader?.classList.add('hidden');
        }, 700);
    }

    if (document.readyState === 'complete') {
        hideLoader();
    } else {
        window.addEventListener('load', hideLoader, { once: true });
    }

    // LENIS SMOOTH SCROLL
    let lenis = null;

    if (!prefersReducedMotion && window.Lenis) {
        lenis = new Lenis({
            duration: 1.15,
            smoothWheel: true,
            wheelMultiplier: 0.9,
            touchMultiplier: 1.5,
            infinite: false
        });

        if (window.gsap && window.ScrollTrigger) {
            gsap.registerPlugin(ScrollTrigger);

            lenis.on('scroll', ScrollTrigger.update);

            gsap.ticker.add((time) => {
                lenis.raf(time * 1000);
            });

            gsap.ticker.lagSmoothing(0);
        } else {
            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }

            requestAnimationFrame(raf);
        }
    }

    // CUSTOM CURSOR
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let outlineX = mouseX;
    let outlineY = mouseY;

    if (window.matchMedia('(pointer: fine)').matches) {

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            if (cursorDot) {
                cursorDot.style.left = `${mouseX}px`;
                cursorDot.style.top = `${mouseY}px`;
            }
        });

        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;

            if (cursorOutline) {
                cursorOutline.style.left = `${outlineX}px`;
                cursorOutline.style.top = `${outlineY}px`;
            }

            requestAnimationFrame(animateCursor);
        }

        animateCursor();

        document.querySelectorAll(
            'a, button, .skill-card, .project-card'
        ).forEach(item => {
            item.addEventListener('mouseenter', () => {
                cursorOutline?.classList.add('hover');
            });

            item.addEventListener('mouseleave', () => {
                cursorOutline?.classList.remove('hover');
            });
        });
    }

    // NAVBAR SCROLL EFFECT
    const navbar = document.querySelector('.navbar');

    function updateNavbar() {
        navbar?.classList.toggle('scrolled', window.scrollY > 40);
    }

    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    // MOBILE MENU
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle?.addEventListener('click', () => {
        navLinks?.classList.toggle('open');
        menuToggle.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks?.classList.remove('open');
            menuToggle?.classList.remove('active');
        });
    });

    // SCROLL REVEAL
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -35px 0px'
        });

        revealElements.forEach((element, index) => {
            element.style.transitionDelay = `${(index % 4) * 90}ms`;
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(element => element.classList.add('visible'));
    }

    // ACTIVE NAVIGATION ON SCROLL
    const sections = document.querySelectorAll('main section[id]');
    const navItems = document.querySelectorAll('.nav-link');

    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navItems.forEach(link => {
                        link.classList.toggle(
                            'active',
                            link.getAttribute('href') === `#${entry.target.id}`
                        );
                    });
                }
            });
        }, {
            rootMargin: '-35% 0px -55% 0px'
        });

        sections.forEach(section => sectionObserver.observe(section));
    }

    // HERO MOUSE PARALLAX
    const hero = document.querySelector('.hero');
    const heroVisual = document.querySelector('.hero-visual');

    if (
        hero &&
        heroVisual &&
        window.matchMedia('(pointer: fine)').matches
    ) {
        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            heroVisual.style.marginLeft = `${x * 22}px`;
            heroVisual.style.marginTop = `${y * 18}px`;
        });

        hero.addEventListener('mouseleave', () => {
            heroVisual.style.marginLeft = '0px';
            heroVisual.style.marginTop = '0px';
        });
    }

    // MAGNETIC BUTTONS
    const magneticButtons = document.querySelectorAll(
        '.circle-link, .nav-cta'
    );

    if (window.matchMedia('(pointer: fine)').matches) {
        magneticButtons.forEach(button => {
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                button.style.transform =
                    `translate(${x * 0.18}px, ${y * 0.18}px)`;
            });

            button.addEventListener('mouseleave', () => {
                button.style.transform = '';
            });
        });
    }

    // PROJECT CARD TILT
    if (window.matchMedia('(pointer: fine)').matches) {
        document.querySelectorAll('.project-card').forEach(card => {
            const art = card.querySelector('.project-art');

            if (!art) return;

            card.addEventListener('mousemove', (e) => {
                if (window.innerWidth <= 800) return;

                const rect = art.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;

                art.style.transform =
                    `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) scale(1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                art.style.transform = '';
            });
        });
    }

    // SMOOTH ANCHOR SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');

            if (!targetId || targetId === '#') return;

            const target = document.querySelector(targetId);

            if (target) {
                e.preventDefault();

                if (lenis) {
                    lenis.scrollTo(target, {
                        offset: -70,
                        duration: 1.2
                    });
                } else {
                    target.scrollIntoView({
                        behavior: prefersReducedMotion ? 'auto' : 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // GSAP ANIMATIONS
    if (window.gsap && !prefersReducedMotion) {

        gsap.registerPlugin(ScrollTrigger);

        // HERO ENTRANCE
        const heroIntro = document.querySelector('.hero-intro');
        const heroTitle = document.querySelector('.hero-title');
        const heroDescription = document.querySelector('.hero-description');
        const heroBottom = document.querySelector('.hero-bottom');
        const heroVisualElement = document.querySelector('.hero-visual');

        const heroTimeline = gsap.timeline({
            defaults: {
                ease: 'power3.out'
            },
            delay: 0.25
        });

        if (heroIntro) {
            heroTimeline.from(heroIntro, {
                y: 25,
                opacity: 0,
                duration: 0.8
            });
        }

        if (heroTitle) {
            heroTimeline.from(heroTitle, {
                y: 75,
                opacity: 0,
                duration: 1.1
            }, '-=0.45');
        }

        if (heroDescription) {
            heroTimeline.from(heroDescription, {
                y: 25,
                opacity: 0,
                duration: 0.8
            }, '-=0.65');
        }

        if (heroBottom) {
            heroTimeline.from(heroBottom, {
                y: 25,
                opacity: 0,
                duration: 0.8
            }, '-=0.55');
        }

        if (heroVisualElement) {
            heroTimeline.from(heroVisualElement, {
                scale: 0.75,
                opacity: 0,
                rotate: -12,
                duration: 1.3
            }, '-=1');
        }

        // SECTION HEADING ANIMATIONS
        document.querySelectorAll(
            '.section-heading, .about-content, .contact-content'
        ).forEach(element => {
            gsap.from(element, {
                y: 55,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                    once: true
                }
            });
        });

        // SKILL CARDS STAGGER
        const skillCards = document.querySelectorAll('.skill-card');

        if (skillCards.length) {
            gsap.from(skillCards, {
                y: 45,
                opacity: 0,
                stagger: 0.12,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: skillCards[0].parentElement,
                    start: 'top 82%',
                    once: true
                }
            });
        }

        // PROJECT CARDS STAGGER disabled to avoid reveal conflict.

        // FLOATING HERO ORBIT
        const orbitElements = document.querySelectorAll('.orbit');

        if (orbitElements.length) {
            gsap.to(orbitElements, {
                rotation: 360,
                duration: 35,
                repeat: -1,
                ease: 'none',
                transformOrigin: 'center center'
            });
        }

        // FLOATING TAGS
        document.querySelectorAll('.floating-tag').forEach((tag, index) => {
            gsap.to(tag, {
                y: index % 2 === 0 ? -12 : 12,
                duration: 2.5 + index * 0.3,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        });

        // REFRESH SCROLL TRIGGER AFTER IMAGES LOAD
        window.addEventListener('load', () => {
            ScrollTrigger.refresh();
        }, { once: true });
    }


    // THREE.JS INTERACTIVE HERO
    const visualContainer = document.querySelector('.hero-visual');

    if (visualContainer && window.THREE) {
        try {
            const scene = new THREE.Scene();

            const camera = new THREE.PerspectiveCamera(
                45,
                1,
                0.1,
                100
            );
            camera.position.z = 5;

            const renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: true
            });

            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio, 2)
            );
            renderer.setSize(490, 490);
            renderer.setClearColor(0x000000, 0);

            renderer.domElement.className = 'three-hero-canvas';
            visualContainer.prepend(renderer.domElement);

            const sphereGroup = new THREE.Group();
            scene.add(sphereGroup);

            // MAIN PURPLE SPHERE
            const sphereGeometry = new THREE.IcosahedronGeometry(1.15, 4);

            const sphereMaterial = new THREE.MeshStandardMaterial({
                color: 0x7136c9,
                metalness: 0.65,
                roughness: 0.24,
                flatShading: false,
                emissive: 0x35105f,
                emissiveIntensity: 0.65
            });

            const sphere = new THREE.Mesh(
                sphereGeometry,
                sphereMaterial
            );
            sphereGroup.add(sphere);

            // WIREFRAME LAYER
            const wireGeometry = new THREE.IcosahedronGeometry(1.19, 2);

            const wireMaterial = new THREE.MeshBasicMaterial({
                color: 0xc59aff,
                wireframe: true,
                transparent: true,
                opacity: 0.16
            });

            const wireSphere = new THREE.Mesh(
                wireGeometry,
                wireMaterial
            );
            sphereGroup.add(wireSphere);

            // PARTICLES
            const particleCount = 450;
            const particlePositions = new Float32Array(
                particleCount * 3
            );

            for (let i = 0; i < particleCount; i++) {
                const radius = 1.65 + Math.random() * 0.9;
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.acos(
                    2 * Math.random() - 1
                );

                particlePositions[i * 3] =
                    radius * Math.sin(phi) * Math.cos(theta);

                particlePositions[i * 3 + 1] =
                    radius * Math.sin(phi) * Math.sin(theta);

                particlePositions[i * 3 + 2] =
                    radius * Math.cos(phi);
            }

            const particleGeometry = new THREE.BufferGeometry();

            particleGeometry.setAttribute(
                'position',
                new THREE.BufferAttribute(particlePositions, 3)
            );

            const particleMaterial = new THREE.PointsMaterial({
                color: 0xc9a8ff,
                size: 0.025,
                transparent: true,
                opacity: 0.8,
                sizeAttenuation: true
            });

            const particles = new THREE.Points(
                particleGeometry,
                particleMaterial
            );

            sphereGroup.add(particles);

            // LIGHTS
            scene.add(
                new THREE.AmbientLight(0x9870d8, 1.2)
            );

            const mainLight = new THREE.PointLight(
                0xd8baff,
                3,
                12
            );
            mainLight.position.set(3, 3, 4);
            scene.add(mainLight);

            const purpleLight = new THREE.PointLight(
                0x792bff,
                4,
                10
            );
            purpleLight.position.set(-3, -2, 2);
            scene.add(purpleLight);

            // MOUSE INTERACTION
            let targetRotationX = 0;
            let targetRotationY = 0;
            let currentRotationX = 0;
            let currentRotationY = 0;

            if (window.matchMedia('(pointer: fine)').matches) {
                visualContainer.addEventListener('mousemove', (event) => {
                    const rect = visualContainer.getBoundingClientRect();

                    targetRotationY =
                        ((event.clientX - rect.left) / rect.width - 0.5) * 0.8;

                    targetRotationX =
                        ((event.clientY - rect.top) / rect.height - 0.5) * 0.8;
                });

                visualContainer.addEventListener('mouseleave', () => {
                    targetRotationX = 0;
                    targetRotationY = 0;
                });
            }

            // RESPONSIVE RESIZE
            function resizeThreeScene() {
                const width = visualContainer.clientWidth;
                const height = visualContainer.clientHeight;

                if (!width || !height) return;

                camera.aspect = width / height;
                camera.updateProjectionMatrix();

                renderer.setSize(width, height);
                renderer.setPixelRatio(
                    Math.min(window.devicePixelRatio, 2)
                );
            }

            resizeThreeScene();
            window.addEventListener('resize', resizeThreeScene);

            // ANIMATION LOOP
            const clock = new THREE.Clock();

            function animateThreeScene() {
                requestAnimationFrame(animateThreeScene);

                const elapsed = clock.getElapsedTime();

                currentRotationX +=
                    (targetRotationX - currentRotationX) * 0.04;

                currentRotationY +=
                    (targetRotationY - currentRotationY) * 0.04;

                sphereGroup.rotation.x =
                    currentRotationX + Math.sin(elapsed * 0.35) * 0.08;

                sphereGroup.rotation.y =
                    currentRotationY + elapsed * 0.12;

                wireSphere.rotation.y = -elapsed * 0.08;
                wireSphere.rotation.x = elapsed * 0.05;

                particles.rotation.y = -elapsed * 0.035;
                particles.rotation.x = Math.sin(elapsed * 0.2) * 0.08;

                sphere.scale.setScalar(
                    1 + Math.sin(elapsed * 1.4) * 0.025
                );

                renderer.render(scene, camera);
            }

            visualContainer.classList.add('has-three-scene');

            if (!prefersReducedMotion) {
                animateThreeScene();
            } else {
                renderer.render(scene, camera);
            }

            console.log('Three.js hero initialized successfully.');

        } catch (error) {
            console.error('Three.js hero could not initialize:', error);
        }
    }


    // INTERACTIVE HERO PARTICLES
    const particleCanvas = document.getElementById('particleCanvas');

    if (particleCanvas) {
        const ctx = particleCanvas.getContext('2d');

        if (ctx) {
            let particles = [];
            let animationFrame;
            let canvasWidth = 0;
            let canvasHeight = 0;

            const mouse = {
                x: null,
                y: null,
                radius: 125
            };

            const particleCount = window.innerWidth < 768 ? 45 : 85;

            function resizeParticleCanvas() {
                const rect = particleCanvas.getBoundingClientRect();

                canvasWidth = rect.width;
                canvasHeight = rect.height;

                const dpr = Math.min(window.devicePixelRatio || 1, 2);

                particleCanvas.width = canvasWidth * dpr;
                particleCanvas.height = canvasHeight * dpr;

                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

                particles = Array.from(
                    { length: particleCount },
                    () => ({
                        x: Math.random() * canvasWidth,
                        y: Math.random() * canvasHeight,
                        vx: (Math.random() - 0.5) * 0.35,
                        vy: (Math.random() - 0.5) * 0.35,
                        size: Math.random() * 1.8 + 0.5,
                        alpha: Math.random() * 0.55 + 0.2
                    })
                );
            }

            function drawParticles() {
                ctx.clearRect(0, 0, canvasWidth, canvasHeight);

                particles.forEach((particle, index) => {
                    particle.x += particle.vx;
                    particle.y += particle.vy;

                    if (particle.x < 0 || particle.x > canvasWidth) {
                        particle.vx *= -1;
                    }

                    if (particle.y < 0 || particle.y > canvasHeight) {
                        particle.vy *= -1;
                    }

                    if (mouse.x !== null) {
                        const dx = particle.x - mouse.x;
                        const dy = particle.y - mouse.y;
                        const distance = Math.hypot(dx, dy);

                        if (distance < mouse.radius && distance > 0) {
                            const force = (mouse.radius - distance) / mouse.radius;

                            particle.x += (dx / distance) * force * 1.5;
                            particle.y += (dy / distance) * force * 1.5;
                        }
                    }

                    ctx.beginPath();
                    ctx.arc(
                        particle.x,
                        particle.y,
                        particle.size,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle = `rgba(190, 145, 255, ${particle.alpha})`;
                    ctx.fill();

                    for (let j = index + 1; j < particles.length; j++) {
                        const other = particles[j];
                        const dx = particle.x - other.x;
                        const dy = particle.y - other.y;
                        const distance = Math.hypot(dx, dy);

                        if (distance < 115) {
                            const opacity = (1 - distance / 115) * 0.16;

                            ctx.beginPath();
                            ctx.moveTo(particle.x, particle.y);
                            ctx.lineTo(other.x, other.y);
                            ctx.strokeStyle = `rgba(155, 92, 255, ${opacity})`;
                            ctx.lineWidth = 0.7;
                            ctx.stroke();
                        }
                    }
                });

                if (!prefersReducedMotion) {
                    animationFrame = requestAnimationFrame(drawParticles);
                }
            }

            const heroSection = particleCanvas.closest('.hero');

            heroSection?.addEventListener('mousemove', (event) => {
                const rect = particleCanvas.getBoundingClientRect();

                mouse.x = event.clientX - rect.left;
                mouse.y = event.clientY - rect.top;
            });

            heroSection?.addEventListener('mouseleave', () => {
                mouse.x = null;
                mouse.y = null;
            });

            resizeParticleCanvas();
            window.addEventListener('resize', resizeParticleCanvas);

            drawParticles();

            console.log('Interactive hero particles initialized.');
        }
    }

    
// INTERACTIVE PURPLE SPOTLIGHT
(() => {
    const spotlight = document.getElementById("spotlight-overlay");

    if (!spotlight || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
    }

    let framePending = false;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    document.addEventListener("pointermove", (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        if (framePending) return;

        framePending = true;

        requestAnimationFrame(() => {
            spotlight.style.setProperty("--spotlight-x", `${mouseX}px`);
            spotlight.style.setProperty("--spotlight-y", `${mouseY}px`);
            document.body.classList.add("spotlight-active");
            framePending = false;
        });
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
        document.body.classList.remove("spotlight-active");
    });

    console.log("Purple spotlight initialized.");
})();


// ABOUT STATISTICS COUNTER
(() => {
    const stats = document.querySelector(".about-stats");

    if (!stats) return;

    const counters = stats.querySelectorAll(".stat-number");

    const animateCounter = (element) => {
        if (element.dataset.animated) return;

        const original = element.textContent.trim();
        const match = original.match(/^(\d+)(.*)$/);

        if (!match) return;

        element.dataset.animated = "true";

        const target = Number(match[1]);
        const suffix = match[2];
        const duration = 1600;
        const startTime = performance.now();

        const update = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(target * eased);

            element.innerHTML =
                String(current).padStart(match[1].length, "0") +
                suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.innerHTML = original;
            }
        };

        requestAnimationFrame(update);
    };

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    counters.forEach(animateCounter);
                    observer.disconnect();
                }
            });
        }, { threshold: 0.35 });

        observer.observe(stats);
    } else {
        counters.forEach(animateCounter);
    }
})();

// CURRENT YEAR
    const footerYear = document.querySelector('.footer > span');

    if (footerYear) {
        footerYear.textContent =
            `© ${new Date().getFullYear()} ALL RIGHTS RESERVED`;
    }

    // CONSOLE SIGNATURE
    console.log(
        '%c ABDULLAH AL FAHIM ',
        'background:#9b5cff;color:white;padding:10px;font-size:16px;font-weight:bold;'
    );

});

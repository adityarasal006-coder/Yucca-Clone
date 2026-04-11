gsap.registerPlugin(ScrollTrigger);

// 1. Initialize Lenis for that premium, talented-developer inertia smooth scroll
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

// Update ScrollTrigger on Lenis scroll
lenis.on('scroll', ScrollTrigger.update);

// Hook up GSAP ticker to Lenis
gsap.ticker.add((time)=>{
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// 2. Initial Hero Entry Animations
const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

// Staggered headline animation (RTL reveal)
tl.fromTo(".hero-headline", 
    { x: 100, opacity: 0 }, 
    { x: 0, opacity: 1, duration: 1.4, delay: 0.1 }
)
// Bring in the coffee splash
.fromTo(".hero-image", 
    { scale: 1.1, opacity: 0, x: 40 },
    { scale: 1, opacity: 1, x: 0, duration: 1.5 },
    "-=1.0"
)
// Stagger the frosted glass cards (RTL sequence)
.fromTo(".glass-card", 
    { x: 50, opacity: 0 },
    { x: 0, opacity: 1, duration: 1, stagger: { each: 0.15, from: "end" } },
    "-=1.2"
);

// 3. The Horizontal Slide Effect (Ensuring RTL movement)
// First, we no longer pin the hero. The hero will scroll away naturally, revealing the lift container.

const liftContainer = document.querySelector(".lift-sections");
const panels = gsap.utils.toArray(".lift-panel");

// Set all panels completely off-screen to the RIGHT (100%) initially
gsap.set(panels, { xPercent: 100 });

// Create a single scrubbing timeline for the lift container
let tlScroll = gsap.timeline({
    scrollTrigger: {
        trigger: liftContainer,
        start: "top top", // When lift container hits the top of the screen
        pin: true,        // Pin it so it acts as the scroll stage
        scrub: 1,         // Smooth scrubbing
        end: () => "+=" + (panels.length * 100) + "%" // Scroll duration based on number of panels
    }
});

// For each panel, animate it from right (100%) to left (0%)
panels.forEach((panel, i) => {
    tlScroll.to(panel, {
        xPercent: 0,
        ease: "none"
    });

    // Content fade up slightly as it arrives into view, translating Right-to-Left
    gsap.fromTo(panel.querySelector(".lift-content"), 
        { x: 100, opacity: 0 },
        { 
            x: 0, 
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
                trigger: liftContainer,
                start: () => "top top-=" + (i * window.innerHeight), 
                end: () => "top top-=" + ((i + 0.5) * window.innerHeight),
                scrub: 1
            }
        }
    );
});

// 4. Megamenu Hover Animation (Right-To-Left stagger)
const dropdownTrigger = document.querySelector(".dropdown-wrapper");
const megaMenu = document.querySelector(".mega-menu");
let megaCards = gsap.utils.toArray(".mega-card");

let hoverTl = gsap.timeline({ paused: true });

// Setup timeline: Right-to-Left entrance and Right-to-Left stagger sequence
// Starts from x: 150 (visually on the right) and slides to x: 0
// 'from: "end"' ensures the rightmost card animates first
hoverTl.fromTo(megaCards, 
    { x: 150, opacity: 0 }, 
    { x: 0, opacity: 1, duration: 0.5, stagger: { each: 0.1, from: "end" }, ease: "power3.out" }
);

dropdownTrigger.addEventListener("mouseenter", () => {
    megaMenu.style.display = "block";
    hoverTl.restart();
});

dropdownTrigger.addEventListener("mouseleave", () => {
    // Exit quickly moving towards the left (-50) to complete the Right-To-Left flow
    gsap.to(megaCards, { x: -50, opacity: 0, duration: 0.2, stagger: { each: 0.05, from: "end" }, onComplete: () => {
        megaMenu.style.display = "none";
    }});
});

// Hide header slightly when scrolling down, pop back on scroll up
ScrollTrigger.create({
    start: 'top -80',
    onUpdate: self => {
        if(self.direction === 1) {
            gsap.to('.site-header', { yPercent: -100, duration: 0.4, ease: 'power2.out' });
        } else {
            gsap.to('.site-header', { yPercent: 0, duration: 0.4, ease: 'power2.out', backgroundColor: 'rgba(229, 226, 217, 0.9)', backdropFilter: 'blur(10px)' });
        }
    }
});

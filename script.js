gsap.registerPlugin(ScrollTrigger);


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


lenis.on('scroll', ScrollTrigger.update);


gsap.ticker.add((time)=>{
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);


const tl = gsap.timeline({ defaults: { ease: "power4.out" } });


tl.fromTo(".hero-headline", 
    { x: 100, opacity: 0 }, 
    { x: 0, opacity: 1, duration: 1.4, delay: 0.1 }
)

.fromTo(".hero-image", 
    { scale: 1.1, opacity: 0, x: 40 },
    { scale: 1, opacity: 1, x: 0, duration: 1.5 },
    "-=1.0"
)

.fromTo(".glass-card", 
    { x: 50, opacity: 0 },
    { x: 0, opacity: 1, duration: 1, stagger: { each: 0.15, from: "end" } },
    "-=1.2"
);




const liftContainer = document.querySelector(".lift-sections");
const panels = gsap.utils.toArray(".lift-panel");


gsap.set(panels, { xPercent: 100 });


let tlScroll = gsap.timeline({
    scrollTrigger: {
        trigger: liftContainer,
        start: "top top", 
        pin: true,        
        scrub: 1,         
        end: () => "+=" + (panels.length * 100) + "%" 
    }
});


panels.forEach((panel, i) => {
    tlScroll.to(panel, {
        xPercent: 0,
        ease: "none"
    });

    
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


const dropdownTrigger = document.querySelector(".dropdown-wrapper");
const megaMenu = document.querySelector(".mega-menu");
let megaCards = gsap.utils.toArray(".mega-card");

let hoverTl = gsap.timeline({ paused: true });




hoverTl.fromTo(megaCards, 
    { x: 150, opacity: 0 }, 
    { x: 0, opacity: 1, duration: 0.5, stagger: { each: 0.1, from: "end" }, ease: "power3.out" }
);

dropdownTrigger.addEventListener("mouseenter", () => {
    megaMenu.style.display = "block";
    hoverTl.restart();
});

dropdownTrigger.addEventListener("mouseleave", () => {
    
    gsap.to(megaCards, { x: -50, opacity: 0, duration: 0.2, stagger: { each: 0.05, from: "end" }, onComplete: () => {
        megaMenu.style.display = "none";
    }});
});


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

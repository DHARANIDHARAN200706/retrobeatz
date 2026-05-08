// Initialize Lenis for smooth scrolling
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

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Canvas Setup
const canvas = document.getElementById('hero-canvas');
const context = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
});

const frameCount = 600;
const currentFrame = (index) => `./frames/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;
console.log("Cinematic Scroll: 600 frames initialized from the 'frames' folder.");

const images = [];
const sequence = {
    frame: 0,
    scale: 1 // Base scale for the zoom animation
};

// Preload Images
let loadedImages = 0;
const progressFill = document.getElementById('progress-fill');
const loader = document.getElementById('loader');

const preloadImages = () => {
    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.onload = () => {
            loadedImages++;
            const progress = (loadedImages / frameCount) * 100;
            progressFill.style.width = `${progress}%`;
            
            if (loadedImages === frameCount) {
                // Remove loader when done
                gsap.to(loader, {
                    opacity: 0,
                    duration: 1,
                    onComplete: () => {
                        loader.style.display = 'none';
                        initAnimations();
                    }
                });
            }
        };
        img.src = currentFrame(i);
        images.push(img);
    }
};

const render = () => {
    const img = images[Math.floor(sequence.frame)];
    if (!img) return;

    // Calculate responsive base scale
    const isMobile = window.innerWidth < 768;
    let scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    
    // On mobile, slightly reduce the scale to avoid heavy cropping of horizontal content
    if (isMobile) {
        scale *= 0.55; 
    }

    // Apply the animated scale from sequence.scale
    const finalScale = scale * sequence.scale;

    const x = (canvas.width / 2) - (img.width / 2) * finalScale;
    const y = (canvas.height / 2) - (img.height / 2) * finalScale;
    
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, x, y, img.width * finalScale, img.height * finalScale);
};

const initAnimations = () => {
    // Scroll scrubbing for image sequence
    gsap.to(sequence, {
        frame: frameCount - 1,
        scale: 1.2, // Subtle zoom in effect as you scroll
        snap: "frame",
        ease: "none",
        scrollTrigger: {
            trigger: "#main",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5
        },
        onUpdate: () => {
            render();
            // Fade out mobile-only elements as we scroll
            const mobileUI = document.querySelectorAll('.mobile-only');
            const progress = sequence.frame / (frameCount - 1);
            mobileUI.forEach(el => {
                el.style.opacity = Math.max(0, 1 - progress * 4);
            });
        }
    });


    // Initial render
    render();
};

preloadImages();

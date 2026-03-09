// --- Custom Cursor ---
const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');
const bgGlow = document.getElementById('bgGlow');

window.addEventListener('mousemove', function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    // Move Dot instantly
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Move outline with a slight delay using animate
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: 'forwards' });

    // Move background glow slightly for a parallax effect
    bgGlow.style.left = `${posX}px`;
    bgGlow.style.top = `${posY}px`;
});

// Cursor interactive effects on hoverable elements
const links = document.querySelectorAll('a, button, .hamburger, .social-icon, input, textarea');
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '50px';
        cursorOutline.style.height = '50px';
        cursorOutline.style.backgroundColor = 'rgba(0, 243, 255, 0.1)';
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });
    link.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '30px';
        cursorOutline.style.height = '30px';
        cursorOutline.style.backgroundColor = 'transparent';
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

// --- Navigation Menu (Mobile) ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close nav when clicking a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    navLinks.classList.remove('active');
    hamburger.querySelector('i').classList.remove('fa-times');
    hamburger.querySelector('i').classList.add('fa-bars');
}));


// --- Scroll Reveal Animation ---
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // If it's the skills section, animate progress bars
            if (entry.target.classList.contains('skills') || entry.target.closest('.skills')) {
                document.getElementById('skills').classList.add('visible');
            }
            
            observer.unobserve(entry.target); // Optional: only animate once
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// --- Active Nav Link Highlight ---
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').slice(1) === current) {
            item.classList.add('active');
        }
    });
});

// --- 3D Tilt Effect for Cards ---
const tiltCards = document.querySelectorAll('.tilt');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
        const rotateY = ((x - centerX) / centerX) * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
});

// --- EmailJS Integration ---
// Initialize EmailJS with provided Public Key
(function() {
    emailjs.init("6lK7kGAUA6j2gWcSn");
})();

const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const submitBtnText = submitBtn.querySelector('.btn-text');
const submitLoader = document.getElementById('submitLoader');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // UI state: loading
    submitBtnText.style.display = 'none';
    submitLoader.style.display = 'block';
    
    // Check if standard template ID is missing
    const templateID = "template_pdmr7uc"; // USER MUST REPLACE THIS
    const serviceID = "sp1014166@gmail.com"; 
    // Usually EmailJS template ID is required, however the user only provided
    // Service ID, Public Key, Private Key. If a template ID is required by the user's setup,
    // they might need to update it here. Assuming standard 'template_xxxx' format if they have a default one, 
    // or we can pass default and let them configure. 

    emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
            // Success
            submitBtnText.style.display = 'inline';
            submitLoader.style.display = 'none';
            formMessage.textContent = 'Transmission Successful. Signal Received.';
            formMessage.className = 'form-message success';
            contactForm.reset();
            
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }, (err) => {
            // Error
            submitBtnText.style.display = 'inline';
            submitLoader.style.display = 'none';
            formMessage.textContent = 'Transmission Failed. Check connection. (' + JSON.stringify(err) + ')';
            formMessage.className = 'form-message error';
            
            // Note: Since we might not have the correct template ID from the user info, 
            // display a specific error so they know why it might have failed.
            if(err.status === 400 || err.text.includes("template")) {
                formMessage.textContent += " Note: Verify Template ID in script.js";
            }
        });
});

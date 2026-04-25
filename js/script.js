// Mobile menu toggle
function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    const hamburger = document.getElementById('hamburger');
    
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Close mobile menu
function closeMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    const hamburger = document.getElementById('hamburger');
    
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
}

// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================
// EMAIL SETUP - Add your EmailJS Public Key
// ============================================
// 1. Go to https://www.emailjs.com/
// 2. Sign up for FREE account
// 3. Get your Public Key from Dashboard
// 4. Replace 'YOUR_PUBLIC_KEY' below with your actual key
// ============================================

const PUBLIC_KEY = '0N01PV9cOoC1XECcM'; // Replace with your EmailJS Public Key
const SERVICE_ID = 'service_bea_longevity';  // We'll create this in setup
const TEMPLATE_ID = 'template_bea_longevity'; // We'll create this in setup

// Initialize EmailJS (only if public key is set)
if (PUBLIC_KEY && PUBLIC_KEY !== '0N01PV9cOoC1XECcM') {
    emailjs.init(PUBLIC_KEY);
}

// Handle form submission
function handleSubmit(event) {
    event.preventDefault();
    
    // Check if EmailJS is properly configured
    if (!PUBLIC_KEY || PUBLIC_KEY === '0N01PV9cOoC1XECcM') {
        alert('⚠️ Email service not configured yet.\n\nTo enable emails:\n1. Visit: https://www.emailjs.com/\n2. Create FREE account\n3. Copy your Public Key\n4. Paste it in script.js (line 9)');
        return;
    }
    
    const form = document.getElementById('contact-form');
    const name = form.querySelector('input[name="name"]').value;
    const email = form.querySelector('input[name="email"]').value;
    const message = form.querySelector('textarea[name="message"]').value;
    
    // Validate input
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Prepare email data
    const templateParams = {
        to_email: 'gabo_mm2@hotmail.com',
        from_name: name,
        from_email: email,
        message: message,
        reply_to: email
    };
    
    // Send email via EmailJS
    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
        .then(response => {
            console.log('Email sent successfully:', response);
            alert('✅ Thank you! Your message has been sent to Bea Longevity. We will get back to you shortly.');
            form.reset();
        })
        .catch(error => {
            console.error('Email send failed:', error);
            alert('❌ Error sending email. Please check your configuration.\n\nMake sure your EmailJS Public Key is set correctly in script.js');
        })
        .finally(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
}

// Program details modal
function showProgram(programType) {
    const programDetails = {
        cellular: {
            title: 'Cellular Health Program',
            description: 'Optimize cellular function and extend healthspan.',
            details: [
                'Personalized NAD+ optimization',
                '12-week progressive protocol',
                'Mitochondrial health focus',
                'Weekly expert consultations',
                'Advanced biomarker testing'
            ]
        },
        fitness: {
            title: 'Longevity Fitness',
            description: 'Build functional strength proven to extend lifespan.',
            details: [
                'Evidence-based longevity exercises',
                '10-week comprehensive program',
                'Functional fitness focus',
                '3-4 sessions per week',
                'Personalized coaching included'
            ]
        },
        mind: {
            title: 'Mind & Longevity',
            description: 'Enhance cognitive resilience and mental health.',
            details: [
                'Meditation and mindfulness',
                '8-week transformation program',
                'Brain health optimization',
                'Biohacking techniques',
                'Stress management protocols'
            ]
        }
    };
    
    const program = programDetails[programType];
    
    // Create and display modal (simplified alert for demo)
    let message = `${program.title}\n\n${program.description}\n\nWhat\'s Included:\n`;
    program.details.forEach(detail => {
        message += `✓ ${detail}\n`;
    });
    
    alert(message);
}

// Smooth scroll behavior for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add active state to navigation links based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all cards for animation
document.querySelectorAll('.program-card, .trainer-card, .testimonial-card').forEach(card => {
    observer.observe(card);
});

// Load more programs (expandable content)
function loadMorePrograms() {
    console.log('Loading more programs...');
    // This can be expanded to load programs from a database
    alert('More programs coming soon!');
}

// Calculate BMI helper
function calculateBMI(weight, height) {
    // weight in kg, height in cm
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    return bmi.toFixed(1);
}

// Get BMI category
function getBMICategory(bmi) {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal weight';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    console.log('Bea Longevity website loaded successfully!');
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Attach form submission handler
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleSubmit);
    }
});

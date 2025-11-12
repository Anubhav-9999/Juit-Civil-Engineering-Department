// ============================================
// GLOBAL VARIABLES
// ============================================
let departmentInfo = null;

// ============================================
// DOM ELEMENTS
// ============================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('backToTop');
const contactForm = document.getElementById('contact-form');

// ============================================
// NAVIGATION FUNCTIONALITY
// ============================================
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section, .hero');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // Show/hide back to top button
    if (window.scrollY > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Back to top functionality
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// FETCH DEPARTMENT INFORMATION
// ============================================
async function fetchDepartmentInfo() {
    try {
        const response = await fetch('/api/info');
        const info = await response.json();
        departmentInfo = info;
        
        // Update about section
        document.getElementById('about-description').textContent = info.about;
        document.getElementById('mission-text').textContent = info.mission;
        document.getElementById('vision-text').textContent = info.vision;
        
        // Update contact information
        document.getElementById('contact-address').textContent = info.address;
        document.getElementById('contact-phone').textContent = info.phone;
        document.getElementById('contact-email').textContent = info.contactEmail;
        
        // Update page title
        document.title = `${info.name} | ${info.university}`;
    } catch (error) {
        console.error('Error fetching department info:', error);
        document.getElementById('about-description').textContent = 'Unable to load information. Please try again later.';
    }
}

// ============================================
// FETCH AND DISPLAY PROGRAMS
// ============================================
async function fetchPrograms() {
    try {
        const response = await fetch('/api/programs');
        const programs = await response.json();
        const container = document.getElementById('programs-grid');
        
        container.innerHTML = programs.map(program => `
            <div class="program-card">
                <h3>${program.name}</h3>
                <span class="program-duration">${program.duration}</span>
                <p>${program.description}</p>
                <div class="program-intake">Intake: ${program.intake} students</div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error fetching programs:', error);
        document.getElementById('programs-grid').innerHTML = '<div class="loading">Unable to load programs.</div>';
    }
}

// ============================================
// FETCH AND DISPLAY FACULTY
// ============================================
async function fetchFaculty() {
    try {
        const response = await fetch('/api/faculty');
        const faculty = await response.json();
        const container = document.getElementById('faculty-grid');
        
        container.innerHTML = faculty.map(member => {
            const initials = member.name.split(' ').map(n => n[0]).join('');
            return `
                <div class="faculty-card">
                    <div class="faculty-image">${initials}</div>
                    <h3>${member.name}</h3>
                    <div class="faculty-designation">${member.designation}</div>
                    <div class="faculty-qualification">${member.qualification}</div>
                    <div class="faculty-specialization">${member.specialization}</div>
                    <a href="mailto:${member.email}" class="faculty-email">${member.email}</a>
                </div>
            `;
        }).join('');
    } catch (error) {
        console.error('Error fetching faculty:', error);
        document.getElementById('faculty-grid').innerHTML = '<div class="loading">Unable to load faculty information.</div>';
    }
}

// ============================================
// FETCH AND DISPLAY RESEARCH AREAS
// ============================================
async function fetchResearch() {
    try {
        const response = await fetch('/api/research');
        const research = await response.json();
        const container = document.getElementById('research-grid');
        
        container.innerHTML = research.map(item => `
            <div class="research-card">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <div class="research-meta">
                    <span class="research-status ${item.status.toLowerCase()}">${item.status}</span>
                    <span class="research-funding">${item.funding}</span>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error fetching research:', error);
        document.getElementById('research-grid').innerHTML = '<div class="loading">Unable to load research areas.</div>';
    }
}

// ============================================
// FETCH AND DISPLAY PROJECTS
// ============================================
async function fetchProjects() {
    try {
        const response = await fetch('/api/projects');
        const projects = await response.json();
        const container = document.getElementById('projects-grid');
        
        container.innerHTML = projects.map(project => `
            <div class="project-card">
                <h3>${project.title}</h3>
                <p>${project.summary}</p>
                <div class="project-meta">
                    <span class="project-category">${project.category}</span>
                    <span class="project-year">${project.year}</span>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error fetching projects:', error);
        document.getElementById('projects-grid').innerHTML = '<div class="loading">Unable to load projects.</div>';
    }
}

// ============================================
// FETCH AND DISPLAY LABORATORIES
// ============================================
async function fetchLabs() {
    try {
        const response = await fetch('/api/labs');
        const labs = await response.json();
        const container = document.getElementById('labs-grid');
        
        container.innerHTML = labs.map(lab => `
            <div class="lab-card">
                <h3>${lab.name}</h3>
                <p>${lab.description}</p>
                <div class="lab-capacity">Capacity: ${lab.capacity} students</div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error fetching laboratories:', error);
        document.getElementById('labs-grid').innerHTML = '<div class="loading">Unable to load laboratory information.</div>';
    }
}

// ============================================
// FETCH AND DISPLAY NEWS
// ============================================
async function fetchNews() {
    try {
        const response = await fetch('/api/news');
        const news = await response.json();
        const container = document.getElementById('news-grid');
        
        container.innerHTML = news.map(item => {
            const date = new Date(item.date);
            const formattedDate = date.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });
            
            return `
                <div class="news-card">
                    <div class="news-date">${formattedDate}</div>
                    <h3>${item.title}</h3>
                    <p>${item.content}</p>
                </div>
            `;
        }).join('');
    } catch (error) {
        console.error('Error fetching news:', error);
        document.getElementById('news-grid').innerHTML = '<div class="loading">Unable to load news.</div>';
    }
}

// ============================================
// CONTACT FORM HANDLING
// ============================================
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim()
    };
    
    const resultDiv = document.getElementById('contact-result');
    resultDiv.textContent = 'Sending...';
    resultDiv.className = 'form-result';
    
    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            resultDiv.textContent = data.message;
            resultDiv.className = 'form-result success';
            contactForm.reset();
            
            // Clear success message after 5 seconds
            setTimeout(() => {
                resultDiv.textContent = '';
                resultDiv.className = 'form-result';
            }, 5000);
        } else {
            resultDiv.textContent = data.error || 'Failed to send message. Please try again.';
            resultDiv.className = 'form-result error';
        }
    } catch (error) {
        console.error('Error submitting contact form:', error);
        resultDiv.textContent = 'Network error. Please check your connection and try again.';
        resultDiv.className = 'form-result error';
    }
});

// ============================================
// ANIMATE STATISTICS ON SCROLL
// ============================================
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateValue(entry.target, 0, target, 2000);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => observer.observe(stat));
}

function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = current;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            element.textContent = end;
        }
    };
    window.requestAnimationFrame(step);
}

// ============================================
// FADE IN ANIMATION ON SCROLL
// ============================================
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.program-card, .faculty-card, .research-card, .project-card, .lab-card, .news-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.85)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// INITIALIZE APPLICATION
// ============================================
async function init() {
    // Fetch all data
    await Promise.all([
        fetchDepartmentInfo(),
        fetchPrograms(),
        fetchFaculty(),
        fetchResearch(),
        fetchProjects(),
        fetchLabs(),
        fetchNews()
    ]);
    
    // Setup animations
    animateStats();
    setupScrollAnimations();
    
    console.log('Website initialized successfully!');
}

// Start the application when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ============================================
// ERROR HANDLING
// ============================================
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
});

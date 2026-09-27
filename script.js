document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       1. Dynamic Portfolio Data Rendering
       ========================================================================== */
    const statsContainer = document.getElementById('stats-counter-bar');
    const skillsGrid = document.getElementById('skills-grid');
    const projectsGrid = document.getElementById('projects-grid');
    const timelineContainer = document.getElementById('timeline-container');
    const achievementsGrid = document.getElementById('achievements-grid');

    // Render Stats
    function renderStats() {
        if (!statsContainer || !portfolioData || !portfolioData.stats) return;
        statsContainer.innerHTML = portfolioData.stats.map(stat => `
            <div class="stat-item">
                <div class="stat-icon"><i data-lucide="${stat.icon}"></i></div>
                <div class="stat-info">
                    <span class="stat-value">${stat.value}</span>
                    <span class="stat-label">${stat.label}</span>
                </div>
            </div>
        `).join('');
    }

    // Render Skills
    function renderSkills(category = 'all') {
        if (!skillsGrid || !portfolioData || !portfolioData.skills) return;

        const filteredSkills = category === 'all' 
            ? portfolioData.skills 
            : portfolioData.skills.filter(skill => skill.category === category);

        skillsGrid.innerHTML = filteredSkills.map(skill => `
            <div class="skill-card">
                <div class="skill-top">
                    <div class="skill-icon-wrapper"><i data-lucide="${skill.icon}"></i></div>
                    <div class="skill-title-group">
                        <h3 class="skill-name">${skill.name}</h3>
                    </div>
                </div>
                <p class="skill-desc">${skill.desc}</p>
                <div class="skill-progress-container">
                    <div class="skill-progress-header">
                        <span>Proficiency</span>
                        <span class="skill-level-text">${skill.level}%</span>
                    </div>
                    <div class="skill-progress-track">
                        <div class="skill-progress-fill" data-level="${skill.level}"></div>
                    </div>
                </div>
            </div>
        `).join('');

        if (window.lucide) lucide.createIcons();

        // Animate skill bars
        setTimeout(() => {
            const fillBars = skillsGrid.querySelectorAll('.skill-progress-fill');
            fillBars.forEach(bar => {
                const level = bar.getAttribute('data-level');
                bar.style.width = `${level}%`;
            });
        }, 100);
    }

    // Render Timeline
    function renderTimeline() {
        if (!timelineContainer || !portfolioData || !portfolioData.milestones) return;
        timelineContainer.innerHTML = portfolioData.milestones.map(m => `
            <div class="timeline-item">
                <div class="timeline-node"></div>
                <div class="timeline-card">
                    <div class="timeline-header">
                        <span class="timeline-year">${m.year}</span>
                        <span class="badge-status ${m.badgeClass}">${m.status}</span>
                    </div>
                    <h3 class="timeline-title">${m.title}</h3>
                    <p class="timeline-institution">${m.institution}</p>
                    <p class="timeline-desc">${m.description}</p>
                    <div class="timeline-highlights">
                        ${m.highlights.map(h => `<span class="highlight-pill">${h}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Render Achievements
    function renderAchievements() {
        if (!achievementsGrid || !portfolioData || !portfolioData.achievements) return;
        achievementsGrid.innerHTML = portfolioData.achievements.map((item, index) => `
            <div class="achievement-card" data-index="${index}">
                <div>
                    <div class="achievement-header">
                        <div class="achievement-icon"><i data-lucide="${item.icon}"></i></div>
                        <span class="category-pill">${item.category}</span>
                    </div>
                    <h3 class="achievement-title">${item.title}</h3>
                    <p class="achievement-org">${item.organization}</p>
                    <p class="achievement-desc">${item.description}</p>
                </div>
                <div class="achievement-footer">
                    <span>${item.date}</span>
                    <span class="achievement-action">View Details <i data-lucide="arrow-up-right" style="width:14px; height:14px;"></i></span>
                </div>
            </div>
        `).join('');

        if (window.lucide) lucide.createIcons();

        // Attach click events for modal view
        const cards = achievementsGrid.querySelectorAll('.achievement-card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const idx = card.getAttribute('data-index');
                openAchievementModal(portfolioData.achievements[idx]);
            });
        });
    }

    // Render Projects
    function renderProjects() {
        if (!projectsGrid || !portfolioData || !portfolioData.projects) return;
        projectsGrid.innerHTML = portfolioData.projects.map(project => `
            <div class="project-card">
                <div>
                    <div class="project-header">
                        <div class="project-icon"><i data-lucide="${project.icon}"></i></div>
                        <span class="category-pill">${project.category}</span>
                    </div>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-desc">${project.description}</p>
                    <div class="project-tags">
                        ${project.highlights.map(h => `<span class="highlight-pill">${h}</span>`).join('')}
                    </div>
                </div>
                <div class="project-footer">
                    <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn-github">
                        <i data-lucide="github"></i> View Repository <i data-lucide="arrow-up-right" style="width:14px; height:14px;"></i>
                    </a>
                </div>
            </div>
        `).join('');

        if (window.lucide) lucide.createIcons();
    }

    // Initialize all data views
    renderStats();
    renderSkills('all');
    renderProjects();
    renderTimeline();
    renderAchievements();

    /* ==========================================================================
       2. Skills Category Filter Tabs
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            renderSkills(category);
        });
    });

    /* ==========================================================================
       3. Achievement Modal Logic
       ========================================================================== */
    const achievementModal = document.getElementById('achievement-modal');
    const closeAchievementBtn = document.getElementById('close-achievement-btn');
    const modalIcon = document.getElementById('modal-achievement-icon');
    const modalCategory = document.getElementById('modal-achievement-category');
    const modalTitle = document.getElementById('modal-achievement-title');
    const modalOrg = document.getElementById('modal-achievement-org');
    const modalDesc = document.getElementById('modal-achievement-desc');

    function openAchievementModal(item) {
        if (!achievementModal || !item) return;
        if (modalIcon) modalIcon.innerHTML = `<i data-lucide="${item.icon}"></i>`;
        if (modalCategory) modalCategory.textContent = item.category;
        if (modalTitle) modalTitle.textContent = item.title;
        if (modalOrg) modalOrg.textContent = `${item.organization} • ${item.date}`;
        if (modalDesc) modalDesc.textContent = item.description;

        if (window.lucide) lucide.createIcons();
        achievementModal.classList.add('open');
    }

    if (closeAchievementBtn && achievementModal) {
        closeAchievementBtn.addEventListener('click', () => {
            achievementModal.classList.remove('open');
        });

        achievementModal.addEventListener('click', (e) => {
            if (e.target === achievementModal) {
                achievementModal.classList.remove('open');
            }
        });
    }

    /* ==========================================================================
       4. Mobile Navigation Menu Toggle
       ========================================================================== */
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });

        // Close menu on link click
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
            });
        });
    }

    /* ==========================================================================
       5. ScrollSpy & Active Link Indicator
       ========================================================================== */
    const sections = document.querySelectorAll('section[id], main[id], footer[id]');
    const navLinkItems = document.querySelectorAll('.nav-link[href^="#"]');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinkItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       6. Custom Cursor & Interactive Effects
       ========================================================================== */
    const mainCard = document.querySelector('.main-card');
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');

    const typeWriterTitle = document.getElementById('typewriter-title');
    const textToType = "Artificial Intelligence & Data Science Student at REVA University.";
    let isTyping = false;

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        
        if (cursorDot && cursorOutline) {
            cursorDot.style.left = `${x}px`;
            cursorDot.style.top = `${y}px`;
            cursorOutline.animate({
                left: `${x}px`,
                top: `${y}px`
            }, { duration: 500, fill: "forwards" });
        }

        if (mainCard) {
            const rect = mainCard.getBoundingClientRect();
            const cardCenterX = rect.left + rect.width / 2;
            const cardCenterY = rect.top + rect.height / 2;
            const rotateX = (y - cardCenterY) * -0.01;
            const rotateY = (x - cardCenterX) * 0.01;
            
            mainCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        }
    });

    document.addEventListener('mouseleave', () => {
        if (mainCard) {
            mainCard.style.transform = `perspective(1000px) rotateX(0) rotateY(0) translateY(0)`;
        }
    });

    // Custom Cursor Hover States
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('a, button, .filter-btn, .skill-card, .timeline-card, .achievement-card, .contact-option-card')) {
            if (cursorOutline) {
                cursorOutline.style.width = '60px';
                cursorOutline.style.height = '60px';
                cursorOutline.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            }
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('a, button, .filter-btn, .skill-card, .timeline-card, .achievement-card, .contact-option-card')) {
            if (cursorOutline) {
                cursorOutline.style.width = '40px';
                cursorOutline.style.height = '40px';
                cursorOutline.style.backgroundColor = 'transparent';
            }
        }
    });

    /* Magnetic Buttons */
    const magneticButtons = document.querySelectorAll('.btn');
    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px)`;
        });
    });

    /* Login Modal Logic */
    const loginModal = document.getElementById('login-modal');
    const openLoginBtn = document.getElementById('open-login-btn');
    const closeLoginBtn = document.getElementById('close-login-btn');

    if (openLoginBtn && loginModal && closeLoginBtn) {
        openLoginBtn.addEventListener('click', () => {
            loginModal.classList.add('open');
        });

        closeLoginBtn.addEventListener('click', () => {
            loginModal.classList.remove('open');
        });

        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.classList.remove('open');
            }
        });
    }

    /* Contact Modal Logic */
    const contactModal = document.getElementById('contact-modal');
    const closeContactBtn = document.getElementById('close-contact-btn');
    const contactTriggers = document.querySelectorAll('.btn-contact, a[href="#contact"], .footer-contact-link');

    function openContactModal() {
        if (!contactModal) return;
        if (window.lucide) lucide.createIcons();
        contactModal.classList.add('open');
    }

    function closeContactModal() {
        if (!contactModal) return;
        contactModal.classList.remove('open');
    }

    contactTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            openContactModal();
        });
    });

    if (closeContactBtn && contactModal) {
        closeContactBtn.addEventListener('click', closeContactModal);

        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) {
                closeContactModal();
            }
        });
    }

    // Global Modal Escape Key Listener
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (contactModal && contactModal.classList.contains('open')) closeContactModal();
            if (loginModal && loginModal.classList.contains('open')) loginModal.classList.remove('open');
            if (achievementModal && achievementModal.classList.contains('open')) achievementModal.classList.remove('open');
        }
    });

    /* Scroll Reveal & Typing Observer */
    const revealElements = document.querySelectorAll('.reveal');

    const typeText = (element, text, i = 0) => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            setTimeout(() => typeText(element, text, i + 1), 50);
        } else {
            element.classList.add('done');
        }
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                if (entry.target.classList.contains('profile-section') && !isTyping) {
                    isTyping = true;
                    if (typeWriterTitle) {
                        typeText(typeWriterTitle, textToType);
                    }
                }

                // If skills section revealed, animate skill progress bars
                if (entry.target.id === 'skills') {
                    const fillBars = document.querySelectorAll('.skill-progress-fill');
                    fillBars.forEach(bar => {
                        const level = bar.getAttribute('data-level');
                        bar.style.width = `${level}%`;
                    });
                }
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
});

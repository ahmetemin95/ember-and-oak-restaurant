/* ============================================
   EMBER & OAK — JavaScript
   Navigation, Animations, Menu Tabs, Form
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---------- Navbar Scroll Effect ----------
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        // Add scrolled class
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active nav link based on scroll position
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // ---------- Mobile Navigation ----------
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on link click
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // ---------- Smooth Scroll ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---------- Scroll Reveal Animations ----------
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Handle delay classes
                const el = entry.target;
                const delay = el.classList.contains('delay-1') ? 150 :
                              el.classList.contains('delay-2') ? 300 :
                              el.classList.contains('delay-3') ? 450 : 0;

                setTimeout(() => {
                    el.classList.add('revealed');
                }, delay);

                revealObserver.unobserve(el);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ---------- Counter Animation ----------
    const counters = document.querySelectorAll('.stat-number[data-target]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const steps = 60;
                const increment = target / steps;
                let current = 0;
                let step = 0;

                const timer = setInterval(() => {
                    step++;
                    // Ease out
                    const progress = step / steps;
                    const easedProgress = 1 - Math.pow(1 - progress, 3);
                    current = Math.round(easedProgress * target);

                    counter.textContent = current;

                    if (step >= steps) {
                        counter.textContent = target;
                        clearInterval(timer);
                    }
                }, duration / steps);

                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // ---------- Menu Tabs ----------
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuPanels = document.querySelectorAll('.menu-panel');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');

            // Update active tab
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Show target panel
            menuPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === targetTab) {
                    panel.classList.add('active');
                }
            });
        });
    });

    // ---------- Reservation Form ----------
    const form = document.getElementById('reservationForm');
    const toast = document.getElementById('toast');

    // Set minimum date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simple animation on button
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span>Sending...</span>';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        // Simulate submission
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            btn.style.opacity = '1';
            form.reset();

            // Show toast
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 4000);
        }, 1500);
    });

    // ---------- Gallery hover parallax ----------
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            const img = item.querySelector('img');

            img.style.transform = `scale(1.06) translate(${x * 10}px, ${y * 10}px)`;
        });

        item.addEventListener('mouseleave', () => {
            const img = item.querySelector('img');
            img.style.transform = 'scale(1)';
        });
    });

    // ---------- Gallery Lightbox ----------
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    if (lightbox) {
        const galleryImages = [];
        let lightboxIndex = 0;

        galleryItems.forEach((item, i) => {
            const img = item.querySelector('img');
            const overlay = item.querySelector('.gallery-overlay span');
            galleryImages.push({ src: img.src, caption: overlay ? overlay.textContent : '' });
            item.style.cursor = 'pointer';
            item.addEventListener('click', () => {
                lightboxIndex = i;
                showLightbox(i);
            });
        });

        function showLightbox(i) {
            lightboxImg.src = galleryImages[i].src;
            lightboxCaption.textContent = galleryImages[i].caption;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            lightboxIndex = (lightboxIndex - 1 + galleryImages.length) % galleryImages.length;
            showLightbox(lightboxIndex);
        });

        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            lightboxIndex = (lightboxIndex + 1) % galleryImages.length;
            showLightbox(lightboxIndex);
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') lightboxPrev.click();
            if (e.key === 'ArrowRight') lightboxNext.click();
        });
    }

    // ---------- Menu Search & Diet Filters ----------
    const menuSearch = document.getElementById('menuSearch');
    if (menuSearch) {
        menuSearch.addEventListener('input', () => {
            const query = menuSearch.value.toLowerCase();
            document.querySelectorAll('.menu-item').forEach(item => {
                const name = item.querySelector('.menu-item-name').textContent.toLowerCase();
                const desc = item.querySelector('.menu-item-desc').textContent.toLowerCase();
                const tags = item.querySelector('.menu-item-tag');
                const tagText = tags ? tags.textContent.toLowerCase() : '';
                const match = name.includes(query) || desc.includes(query) || tagText.includes(query);
                item.style.display = match ? '' : 'none';
            });
        });
    }

    // Diet filter buttons
    document.querySelectorAll('.diet-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            const isActive = btn.classList.contains('active');

            document.querySelectorAll('.diet-filter-btn').forEach(b => b.classList.remove('active'));

            if (!isActive && filter !== 'all') {
                btn.classList.add('active');
                document.querySelectorAll('.menu-item').forEach(item => {
                    const tag = item.querySelector('.menu-item-tag');
                    const tagText = tag ? tag.textContent.toLowerCase() : '';
                    item.style.display = tagText.includes(filter) ? '' : 'none';
                });
            } else {
                document.querySelectorAll('.menu-item').forEach(item => {
                    item.style.display = '';
                });
            }
        });
    });

    // ---------- Open/Closed Status Widget ----------
    const statusWidget = document.getElementById('openStatus');
    if (statusWidget) {
        const hours = {
            0: null, // Sun special
            1: null, // Mon closed
            2: [17.5, 22],
            3: [17.5, 22],
            4: [17.5, 22],
            5: [17.5, 23],
            6: [17.5, 23],
        };
        // Sunday
        hours[0] = [17, 21.5];

        const now = new Date();
        const day = now.getDay();
        const currentHour = now.getHours() + now.getMinutes() / 60;
        const todayHours = hours[day];

        if (!todayHours) {
            statusWidget.innerHTML = '<span class="status-closed">● Closed Today</span>';
        } else if (currentHour >= todayHours[0] && currentHour < todayHours[1]) {
            const closeTime = Math.floor(todayHours[1]) + ':' + (todayHours[1] % 1 ? '30' : '00');
            statusWidget.innerHTML = '<span class="status-open">● Open Now</span> — Closes at ' + closeTime + ' PM';
        } else if (currentHour < todayHours[0]) {
            const openTime = Math.floor(todayHours[0]) + ':' + (todayHours[0] % 1 ? '30' : '00');
            statusWidget.innerHTML = '<span class="status-closed">● Closed</span> — Opens at ' + openTime + ' PM';
        } else {
            statusWidget.innerHTML = '<span class="status-closed">● Closed</span> — See you tomorrow!';
        }
    }

    // ---------- Testimonial Carousel ----------
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dotsContainer = document.getElementById('testimonialDots');
    let currentTestimonial = 0;

    if (testimonials.length > 0 && dotsContainer) {
        // Create dots
        testimonials.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToTestimonial(i));
            dotsContainer.appendChild(dot);
        });

        function goToTestimonial(index) {
            testimonials.forEach(t => t.classList.remove('active'));
            dotsContainer.querySelectorAll('.carousel-dot').forEach(d => d.classList.remove('active'));
            testimonials[index].classList.add('active');
            dotsContainer.children[index].classList.add('active');
            currentTestimonial = index;
        }

        // Auto-rotate
        setInterval(() => {
            goToTestimonial((currentTestimonial + 1) % testimonials.length);
        }, 5000);
    }

});

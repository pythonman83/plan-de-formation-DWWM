// Scroll Progress
        const scrollProgress = document.getElementById('scrollProgress');
        const progressCircle = document.getElementById('progressCircle');
        const progressValue = document.getElementById('progressValue');
        
        // Animate progress ring on load
        setTimeout(() => {
            progressCircle.style.strokeDashoffset = 408 * 0.05; // 95% success rate
            animateValue(progressValue, 0, 100, 2000);
        }, 500);
        
        function animateValue(element, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                element.textContent = Math.floor(progress * (end - start) + start) + '%';
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }
        
        // Scroll events
        window.addEventListener('scroll', () => {
            // Progress bar
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            scrollProgress.style.width = scrolled + '%';
            
            // Navbar shrink
            const navbar = document.getElementById('navbar');
            if (winScroll > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Back to top & print buttons
            const backToTop = document.getElementById('backToTop');
            const printBtn = document.getElementById('printBtn');
            if (winScroll > 500) {
                backToTop.classList.add('visible');
                printBtn.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
                printBtn.classList.remove('visible');
            }
            
            // Active nav link
            const sections = document.querySelectorAll('section[id]');
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 150;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (winScroll >= sectionTop && winScroll < sectionTop + sectionHeight) {
                    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === '#' + sectionId) {
                            link.classList.add('active');
                        }
                    });
                }
            });
            
            // Fade in animations
            document.querySelectorAll('.fade-in').forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                if (elementTop < windowHeight - 100) {
                    element.classList.add('visible');
                }
            });
            
            // Timeline animations
            document.querySelectorAll('.timeline-item').forEach((item, index) => {
                const itemTop = item.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                if (itemTop < windowHeight - 50) {
                    setTimeout(() => {
                        item.classList.add('visible');
                    }, index * 100);
                }
            });
        });
        
        // Back to top click
        document.getElementById('backToTop').addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        // Print button
        document.getElementById('printBtn').addEventListener('click', () => {
            window.print();
        });
        
        // Smooth scroll for nav links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
                
                // Close mobile menu
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    new bootstrap.Collapse(navbarCollapse).hide();
                }
            });
        });
        
        // Initial fade-in trigger
        window.dispatchEvent(new Event('scroll'));
        
        // Navbar toggler icon color fix
        document.querySelector('.navbar-toggler').innerHTML = '<i class="bi bi-list" style="font-size: 1.5rem; color: var(--text-light);"></i>';
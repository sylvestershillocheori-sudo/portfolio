
        // ================= MOBILE MENU =================

        const menuToggle = document.querySelector('.menu-toggle');
        const menuItems = document.querySelector('.menu-items');

        menuToggle.addEventListener('click', () => {

            menuItems.classList.toggle('active');

            if (menuItems.classList.contains('active')) {
                menuToggle.textContent = '✕';
            } else {
                menuToggle.textContent = '☰';
            }

        });


        // ================= CLOSE MOBILE MENU =================

        const menuLinks = document.querySelectorAll('.menu-items a');

        menuLinks.forEach((link) => {

            link.addEventListener('click', () => {

                menuItems.classList.remove('active');

                menuToggle.textContent = '☰';

            });

        });


        // ================= SCROLL REVEAL =================

        const revealElements = document.querySelectorAll('.reveal');

        const revealObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add('show');

                    } else {

                        entry.target.classList.remove('show');

                    }

                });

            },
            {
                threshold: 0.2
            }
        );


        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });


        // ================= BACK TO TOP =================

        const backToTop = document.querySelector('#backToTop');

        window.addEventListener('scroll', () => {

            if (window.scrollY > 400) {

                backToTop.classList.add('show');

            } else {

                backToTop.classList.remove('show');

            }

        });


        backToTop.addEventListener('click', () => {

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

        });
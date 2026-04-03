// assets/js/main.js
$(document).ready(function() {
    // 1. Navbar Scroll Effect
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // Run once on load in case page is already scrolled
    if ($(window).scrollTop() > 50) {
        $('.navbar').addClass('scrolled');
    }

    // 2. Smooth Scrolling for Navigation Links
    $('a.nav-link[href^="#"], .btn-primary-custom[href^="#"], .btn-secondary-custom[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            // Close mobile menu if open
            if ($('.navbar-collapse').hasClass('show')) {
                $('.navbar-toggler').click();
            }
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70 // Offset for fixed navbar
            }, 800);
        }
    });

    // 3. Highlight active nav link on scroll
    $(window).scroll(function() {
        var scrollDistance = $(window).scrollTop();

        // Assign active class to nav links while scolling
        $('section').each(function(i) {
            if ($(this).position().top - 100 <= scrollDistance) {
                $('.navbar-nav a.nav-link.active').removeClass('active');
                $('.navbar-nav a.nav-link').eq(i).addClass('active');
            }
        });
    });

    // 4. Scroll Trigger Animations
    function checkAnimations() {
        var windowHeight = $(window).height();
        var scrollPos = $(window).scrollTop();
        
        $('.animate-on-scroll').each(function() {
            var elPosition = $(this).offset().top;
            
            // If element is in viewport
            if (elPosition < scrollPos + windowHeight - 100) {
                $(this).addClass('fade-in-up');
            }
        });
    }

    // Check animations on load and scroll
    checkAnimations();
    $(window).scroll(function() {
        checkAnimations();
    });

    // 5. Testimonial Carousel Setup (Using Owl Carousel if included, or simple Bootstrap logic)
    // Here we're using a simple auto-hide/show if we don't have a carousel plugin
    // But since Bootstrap 5 has its own carousel component, we rely on that in HTML.
});

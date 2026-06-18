document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 0. MOBILE HAMBURGER MENU TOGGLE
    // ==========================================
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-menu a");

    if (hamburger) {
        // Toggle menu when hamburger is clicked
        hamburger.addEventListener("click", function () {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        // Close menu when a nav link is clicked
        navLinks.forEach(link => {
            link.addEventListener("click", function () {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });

        // Close menu when clicking outside
        document.addEventListener("click", function (e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            }
        });
    }

    // ==========================================
    // 1. CONTACT FORM FUNCTIONALITY
    // ==========================================
    const contactForm = document.querySelector(".secure-contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault(); // Prevents the default page reload

            // Gather form data
            const nameInput = this.querySelector('input[type="text"][placeholder="YOUR NAME"]').value;
            const emailInput = this.querySelector('input[type="email"]').value;
            const subjectInput = this.querySelector('input[type="text"][placeholder="YOUR SUBJECT"]').value;
            const messageInput = this.querySelector("textarea").value;
            const submitBtnText = this.querySelector(".submit-form-btn span");

            // UX Feedback: Change button text to show processing
            const originalText = submitBtnText.textContent;
            submitBtnText.textContent = "SENDING...";

            // Simulate a network request (Replace this with actual API call like Formspree/EmailJS later)
            setTimeout(() => {
                alert(`Thank you, ${nameInput}! Your message regarding "${subjectInput}" has been received. I will get back to you shortly.`);
                
                // Reset button and form
                submitBtnText.textContent = originalText;
                this.reset();
            }, 1500);
        });
    }

    // ==========================================
    // 2. CV DOWNLOAD BUTTON HANDLER
    // ==========================================
    const cvButton = document.querySelector(".download-btn");

    if (cvButton) {
        cvButton.addEventListener("click", function (e) {
            const fileHref = this.getAttribute("href");
            
            // Check if the link is still the placeholder text
            if (fileHref === "your-resume-file.pdf" || fileHref === "#") {
                e.preventDefault(); // Stop download attempt
                alert("My updated CV is currently being uploaded. Please check back soon!");
            }
            // If you have linked a real file (e.g., "assets/anthony-emebo-cv.pdf"), 
            // the browser will automatically download it because of the HTML 'download' attribute.
        });
    }

    // ==========================================
    // 3. PORTFOLIO PROJECT LINKS HANDLER
    // ==========================================
    const projectLinks = document.querySelectorAll(".project-links a");

    projectLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            const linkHref = this.getAttribute("href");
            
            // Prevent navigating if the link is empty or a placeholder hashtag
            if (linkHref === "#" || linkHref === "") {
                e.preventDefault();
                
                // Check if it's the GitHub icon or Live Link icon based on classes
                const iconClass = this.querySelector('i').className;
                if (iconClass.includes('bxl-github')) {
                    alert("The source code repository is currently private or being updated.");
                } else {
                    alert("The live deployment for this project is currently unavailable.");
                }
            }
        });
    });

    // ==========================================
    // 4. SMOOTH SCROLLING FOR NAVIGATION
    // ==========================================
    const navSmoothLinks = document.querySelectorAll("nav ul li a");

    navSmoothLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            
            // Only apply smooth scrolling to internal # links
            if (targetId.startsWith("#")) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 60, // 60px offset to prevent nav from hiding the section title
                        behavior: "smooth"
                    });
                }
            }
        });
    });
});
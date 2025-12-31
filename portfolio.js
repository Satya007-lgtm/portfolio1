// Initialize EmailJS
(function () {
    if (typeof emailjs !== 'undefined') {
        emailjs.init("RJfoa7k4tmwv4L0Nu"); // Public Key
    }
})();

document.addEventListener("DOMContentLoaded", () => {
    /* =========================
         EMAILJS FORM HANDLING
      ========================== */
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const btn = this.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = "Sending...";
            btn.disabled = true;

            const serviceID = "service_258036";
            const templateID = "template_25l7ii8";

            // Using the exact method verified by your diagnostic test
            const templateParams = {
                name: this.name.value,
                email: this.email.value,
                message: this.message.value
            };

            emailjs.send(serviceID, templateID, templateParams)
                .then(() => {
                    alert("Success! Your message has been sent.");
                    this.reset();
                })
                .catch((error) => {
                    console.error("EmailJS Error:", error);
                    const errorMsg = error.text || error.message || JSON.stringify(error);
                    alert("Submission failed!\n\nReason: " + errorMsg);
                })
                .finally(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                });
        });
    }

    /* =========================
         SCROLL ANIMATIONS
      ========================== */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('fade-in')) {
                    entry.target.classList.add('visible');
                }
                if (entry.target.classList.contains('progress-bar')) {
                    entry.target.classList.add('animate');
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));
    document.querySelectorAll(".progress-bar").forEach(bar => observer.observe(bar));

    /* =========================
         SMOOTH SCROLL
      ========================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (targetId === "#") return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navHeight = 80;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    /* =========================
         CERTIFICATE MODAL
      ========================== */
    const modal = document.getElementById("certModal");
    const modalImg = document.getElementById("modalImg");
    const closeBtn = document.querySelector(".close-modal");

    if (modal && modalImg) {
        // Listen for Certificate clicks
        document.querySelectorAll(".view-cert").forEach(btn => {
            btn.addEventListener("click", () => {
                const imgSrc = btn.getAttribute("data-cert");
                openModal(imgSrc);
            });
        });

        // Listen for Project clicks
        document.querySelectorAll(".view-project").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                const imgSrc = btn.getAttribute("data-project-img");
                openModal(imgSrc);
            });
        });

        const openModal = (imgSrc) => {
            modalImg.src = imgSrc;
            modal.style.display = "flex";
            setTimeout(() => {
                modal.classList.add("show");
            }, 10);
            document.body.style.overflow = "hidden"; // Prevent scrolling
            history.pushState({
                modalOpen: true
            }, "");
        };

        const closeModal = (isPopState = false) => {
            if (!modal.classList.contains("show")) return;

            modal.classList.remove("show");
            setTimeout(() => {
                modal.style.display = "none";
                modalImg.src = "";
            }, 300);
            document.body.style.overflow = "auto"; // Restore scrolling

            // If this wasn't called by a back button press, go back in history
            if (!isPopState) {
                history.back();
            }
        };

        if (closeBtn) {
            closeBtn.addEventListener("click", () => closeModal(false));
        }

        window.addEventListener("click", (e) => {
            if (e.target === modal) {
                closeModal(false);
            }
        });

        // Handle back button
        window.addEventListener("popstate", (e) => {
            closeModal(true);
        });
    }
});

// --- Share Portfolio Logic ---
document.addEventListener('DOMContentLoaded', () => {
    const shareBtn = document.getElementById('share-btn');
    if (shareBtn) {
        shareBtn.addEventListener('click', async () => {
            const shareData = {
                title: 'Satyanarayana Sadanala | Data Analyst Portfolio',
                text: 'Check out my Data Analytics portfolio featuring projects in Python, SQL, Power BI, and Excel.',
                url: window.location.href
            };

            try {
                if (navigator.share) {
                    await navigator.share(shareData);
                } else {
                    await navigator.clipboard.writeText(window.location.href);
                    const originalContent = shareBtn.innerHTML;
                    shareBtn.innerHTML = `
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        Copied!
                    `;
                    setTimeout(() => {
                        shareBtn.innerHTML = originalContent;
                    }, 2000);
                }
            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error('Error sharing:', err);
                }
            }
        });
    }
});

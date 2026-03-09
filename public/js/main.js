/**
 * armon.ia — Main JavaScript
 * Enhanced with form validation, submission handling, and accessibility
 * ========================================================================
 */

// =======================================
// HEADER SCROLL EFFECT
// =======================================
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// =======================================
// MOBILE MENU TOGGLE
// =======================================
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const menuOverlay = document.getElementById('menuOverlay');

function closeMenu() {
    menuToggle.classList.remove('active');
    nav.classList.remove('open');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
    menuToggle.setAttribute('aria-expanded', 'false');
    nav.setAttribute('aria-hidden', 'true');
}

function openMenu() {
    menuToggle.classList.add('active');
    nav.classList.add('open');
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    menuToggle.setAttribute('aria-expanded', 'true');
    nav.setAttribute('aria-hidden', 'false');
}

menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.contains('open');
    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }
});

// Close mobile menu when clicking overlay
menuOverlay.addEventListener('click', closeMenu);

// Close mobile menu when clicking a link
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Close mobile menu on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
    }
});

// =======================================
// SCROLL REVEAL ANIMATIONS
// =======================================
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const parent = entry.target.parentElement;
            const siblings = Array.from(parent.querySelectorAll('.reveal'));
            const index = siblings.indexOf(entry.target);
            // Stagger animation for multiple elements
            setTimeout(() => entry.target.classList.add('visible'), index * 100);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// =======================================
// PARALLAX EFFECT FOR CALM WAVES
// =======================================
const calmWaves = document.querySelector('.calm-waves');
if (calmWaves) {
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
            calmWaves.style.transform = `translate(0, calc(-50% + ${y * 0.15}px))`;
        }
    }, { passive: true });
}

// =======================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// =======================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - 80,
                behavior: 'smooth'
            });

            // Accessibility: Focus on target element
            target.setAttribute('tabindex', '-1');
            target.focus();
        }
    });
});

// =======================================
// LIQUID GLASS BUTTONS: MOUSE TRACKING
// =======================================
document.querySelectorAll('.btn-glass').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
        const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
        btn.style.setProperty('--mouse-x', x + '%');
        btn.style.setProperty('--mouse-y', y + '%');
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.setProperty('--mouse-x', '50%');
        btn.style.setProperty('--mouse-y', '50%');
    });
});

// =======================================
// FORM VALIDATION & SUBMISSION
// =======================================
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formFeedback = document.getElementById('form-feedback');

if (contactForm) {
    // Real-time validation
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            if (input.classList.contains('invalid')) {
                validateField(input);
            }
        });
    });

    // Form submission handler
    contactForm.addEventListener('submit', handleFormSubmit);
}

/**
 * Validate individual form field
 */
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Este campo es obligatorio';
    }

    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Por favor ingresá un email válido';
        }
    }

    // Minimum length validation
    if (field.hasAttribute('minlength') && value) {
        const minLength = parseInt(field.getAttribute('minlength'));
        if (value.length < minLength) {
            isValid = false;
            errorMessage = `Mínimo ${minLength} caracteres`;
        }
    }

    // Apply validation styles
    if (isValid) {
        field.classList.remove('invalid');
        field.classList.add('valid');
        removeFieldError(field);
    } else {
        field.classList.remove('valid');
        field.classList.add('invalid');
        showFieldError(field, errorMessage);
    }

    return isValid;
}

/**
 * Show field-level error message
 */
function showFieldError(field, message) {
    removeFieldError(field);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = 'color: #dc2626; font-size: 0.75rem; margin-top: 0.25rem;';
    field.parentElement.appendChild(errorDiv);
}

/**
 * Remove field-level error message
 */
function removeFieldError(field) {
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

/**
 * Handle form submission
 * Envía a Airtable (vía función serverless) Y Netlify Forms (backup)
 */
async function handleFormSubmit(e) {
    e.preventDefault();

    // Validate all fields
    const formInputs = contactForm.querySelectorAll('input:not([type="hidden"]), select, textarea');
    let allValid = true;
    formInputs.forEach(input => {
        if (!validateField(input)) {
            allValid = false;
        }
    });

    if (!allValid) {
        showFormFeedback('Por favor completá todos los campos correctamente', 'error');
        return;
    }

    // Show loading state
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    if (btnText && btnLoader) {
        btnText.classList.add('hidden');
        btnLoader.classList.remove('hidden');
    }
    submitBtn.disabled = true;

    // Track analytics event (placeholder)
    trackEvent('form_submission_started', {
        form_name: 'contact',
        page_url: window.location.href
    });

    try {
        // Prepare form data
        const formData = new FormData(contactForm);
        const data = {
            nombre: formData.get('nombre'),
            empresa: formData.get('empresa'),
            email: formData.get('email'),
            mensaje: formData.get('mensaje')
        };

        // =======================================================================
        // PASO 1: Intentar enviar a Airtable (vía función serverless)
        // =======================================================================
        let airtableSuccess = false;
        let airtableRecordId = null;

        try {
            console.log('📤 Enviando a Airtable...');

            const airtableResponse = await fetch('/api/save-contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            const airtableResult = await airtableResponse.json();

            if (airtableResponse.ok && airtableResult.success) {
                airtableSuccess = true;
                airtableRecordId = airtableResult.recordId;
                console.log('✅ Guardado en Airtable:', airtableRecordId);
            } else {
                console.warn('⚠️ Airtable falló:', airtableResult.error);
            }
        } catch (airtableError) {
            console.warn('⚠️ Error al enviar a Airtable:', airtableError.message);
            // No lanzar error, continuar con Netlify Forms como backup
        }

        // =======================================================================
        // PASO 2: Enviar a Netlify Forms (backup / redundancia)
        // =======================================================================
        let netlifySuccess = false;

        try {
            console.log('📤 Enviando a Netlify Forms (backup)...');

            const netlifyResponse = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(formData).toString()
            });

            if (netlifyResponse.ok) {
                netlifySuccess = true;
                console.log('✅ Guardado en Netlify Forms');
            } else {
                console.warn('⚠️ Netlify Forms falló');
            }
        } catch (netlifyError) {
            console.warn('⚠️ Error al enviar a Netlify Forms:', netlifyError.message);
        }

        // =======================================================================
        // PASO 3: Evaluar resultado y mostrar mensaje
        // =======================================================================
        if (airtableSuccess || netlifySuccess) {
            // Al menos uno funcionó - éxito!
            let successMessage = '¡Gracias! Recibimos tu mensaje. Te contactamos pronto.';

            // Mensaje detallado en desarrollo
            if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
                if (airtableSuccess && netlifySuccess) {
                    successMessage += ' (Guardado en Airtable y Netlify Forms)';
                } else if (airtableSuccess) {
                    successMessage += ' (Guardado en Airtable)';
                } else {
                    successMessage += ' (Guardado en Netlify Forms)';
                }
            }

            showFormFeedback(successMessage, 'success');
            contactForm.reset();

            // Remove validation classes
            formInputs.forEach(input => {
                input.classList.remove('valid', 'invalid');
                removeFieldError(input);
            });

            // Track analytics event
            trackEvent('form_submission_success', {
                form_name: 'contact',
                airtable_success: airtableSuccess,
                netlify_success: netlifySuccess,
                airtable_record_id: airtableRecordId
            });

            // Auto-hide success message after 5 seconds
            setTimeout(() => {
                formFeedback.classList.add('hidden');
            }, 5000);
        } else {
            // Ambos fallaron
            throw new Error('No se pudo guardar el contacto');
        }
    } catch (error) {
        console.error('❌ Form submission error:', error);
        showFormFeedback('Hubo un error al enviar el formulario. Por favor intentá nuevamente o escribinos a hola@armonia.com.ar', 'error');

        // Track analytics event
        trackEvent('form_submission_error', {
            form_name: 'contact',
            error_message: error.message
        });
    } finally {
        // Reset button state
        if (btnText && btnLoader) {
            btnText.classList.remove('hidden');
            btnLoader.classList.add('hidden');
        }
        submitBtn.disabled = false;
    }
}

/**
 * Show form-level feedback message
 */
function showFormFeedback(message, type = 'success') {
    formFeedback.textContent = message;
    formFeedback.className = `form-feedback ${type}`;
    formFeedback.classList.remove('hidden');

    // Scroll feedback into view
    formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// =======================================
// ANALYTICS TRACKING (Placeholder)
// =======================================
/**
 * Track analytics events
 * Replace with your analytics provider (Google Analytics, Plausible, etc.)
 */
function trackEvent(eventName, eventData = {}) {
    // Google Analytics 4 example:
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', eventName, eventData);
    // }

    // Plausible example:
    // if (typeof plausible !== 'undefined') {
    //     plausible(eventName, { props: eventData });
    // }

    // For now, just log to console in development
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log('Analytics Event:', eventName, eventData);
    }
}

// Track page view (placeholder)
trackEvent('page_view', {
    page_title: document.title,
    page_url: window.location.href
});

// =======================================
// KEYBOARD NAVIGATION IMPROVEMENTS
// =======================================
// Trap focus within mobile menu when open
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && nav.classList.contains('open')) {
        const focusableElements = nav.querySelectorAll('a, button');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
            // Shift + Tab
            if (document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            }
        } else {
            // Tab
            if (document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    }
});

// =======================================
// PERFORMANCE: Lazy loading (if needed)
// =======================================
// Images with loading="lazy" attribute are handled natively by browsers
// This is a placeholder for custom lazy loading if needed

console.log('✨ armon.ia website loaded successfully');

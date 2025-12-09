/* ========================================
   ORANGE OCEAN LLC - INTERACTIVE LOGIC
   Quiz System | Personalization Engine | CRM Integration
   ======================================== */

// === GLOBAL STATE ===
const OceanState = {
    userProfile: {
        sentiment: null,
        answer: null,
        email: null,
        timestamp: null,
        leadMagnet: null,
        onboardingSequence: null,
        crmTags: []
    },
    quizStep: 1,
    exitIntentShown: false
};

// === SENTIMENT MAPPING CONFIGURATION ===
const SentimentConfig = {
    biotech: {
        title: "Your Vision: The Regenerator",
        description: "You see AI as a co-designer of living systems — not just a tool, but a partner in planetary healing.",
        insights: [
            "Coral biobanks powered by machine learning",
            "Autonomous reef restoration drones",
            "AI-optimized kelp carbon sequestration"
        ],
        leadMagnet: {
            title: "Ocean × AI: A Primer",
            icon: "📗",
            benefits: [
                "How AI is designing living systems that restore ecosystems",
                "The tech stack behind regenerative ocean ventures",
                "Why ocean intelligence is the next infrastructure frontier"
            ],
            invitation: "innovation sprint"
        },
        onboardingSequence: "B",
        crmTags: ["Technical Innovator", "Biotech Interest", "AI Focus"]
    },
    data: {
        title: "Your Vision: The Guardian",
        description: "You see AI as a protective intelligence — monitoring, predicting, and preventing collapse before it happens.",
        insights: [
            "Real-time illegal fishing detection systems",
            "Predictive models for ocean tipping points",
            "AI-powered marine biodiversity tracking"
        ],
        leadMagnet: {
            title: "Ocean × AI: A Primer",
            icon: "📗",
            benefits: [
                "How AI monitors and predicts ecological collapse",
                "Real-time ocean intelligence systems in action",
                "The guardian tech stack for planetary protection"
            ],
            invitation: "innovation sprint"
        },
        onboardingSequence: "B",
        crmTags: ["Technical Innovator", "Data Science Interest", "AI Focus"]
    },
    governance: {
        title: "Your Vision: The Connector",
        description: "You see AI as a bridge — empowering communities to govern their waters through transparent, collective intelligence.",
        insights: [
            "Community-managed marine reserves with smart contracts",
            "Transparent supply chain verification for seafood",
            "Decentralized governance platforms for ocean commons"
        ],
        leadMagnet: {
            title: "The Future We Steward",
            icon: "📙",
            benefits: [
                "Community governance models that triple fish stocks",
                "How technology empowers local ocean stewardship",
                "Policy frameworks for collective ocean management"
            ],
            invitation: "policy workshop"
        },
        onboardingSequence: "C",
        crmTags: ["Policy Advocate", "Governance Interest", "Community Focus"]
    },
    investment: {
        title: "Your Vision: The Accelerator",
        description: "You see AI as an enabler of regenerative markets — unlocking economic value while ensuring ecological integrity.",
        insights: [
            "Blue carbon credit markets powered by AI verification",
            "Investment frameworks for regenerative ocean ventures",
            "ROI models for ecosystem restoration projects"
        ],
        leadMagnet: {
            title: "The Blue Growth Playbook",
            icon: "📘",
            benefits: [
                "Why regenerative ocean ventures deliver triple returns",
                "The biotech + AI convergence unlocking opportunities",
                "Investment strategies for Blue Growth futures"
            ],
            invitation: "investor roundtable"
        },
        onboardingSequence: "A",
        crmTags: ["Investor Profile", "Capital Interest", "ROI Focus"]
    },
    policy: {
        title: "Your Vision: The Truth-Teller",
        description: "You see AI as a transparency engine — holding industries accountable with data that can't be ignored.",
        insights: [
            "Real-time environmental compliance monitoring",
            "AI-powered advocacy tools for ocean protection",
            "Transparent impact measurement systems"
        ],
        leadMagnet: {
            title: "The Future We Steward",
            icon: "📙",
            benefits: [
                "Policy frameworks that actually work",
                "How transparency drives ocean accountability",
                "Tools for evidence-based advocacy"
            ],
            invitation: "policy workshop"
        },
        onboardingSequence: "C",
        crmTags: ["Policy Advocate", "Accountability Interest", "Transparency Focus"]
    }
};

// === INITIALIZATION ===
document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initTestimonialCarousel();
    initQuizSystem();
    initCTAButtons();
    initStatCounters();
    initExitIntent();
    initFormHandlers();
    console.log('🌊 Orange Ocean LLC - Landing Page Initialized');
});

// === SCROLL ANIMATIONS ===
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
}

// === TESTIMONIAL CAROUSEL ===
function initTestimonialCarousel() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.testimonial-dot');
    let currentSlide = 0;
    
    function showSlide(index) {
        testimonials.forEach(t => t.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        
        testimonials[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });
    
    // Auto-rotate every 8 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonials.length;
        showSlide(currentSlide);
    }, 8000);
}

// === STAT COUNTERS ===
function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.counted) {
                animateCounter(entry.target);
                entry.target.dataset.counted = 'true';
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateCounter(element) {
    const target = parseFloat(element.dataset.target);
    const prefix = element.dataset.prefix || '';
    const suffix = element.dataset.suffix || '';
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = prefix + current.toFixed(target % 1 !== 0 ? 1 : 0) + suffix;
    }, duration / steps);
}

// === QUIZ SYSTEM ===
function initQuizSystem() {
    const radialOptions = document.querySelectorAll('.radial-option');
    
    radialOptions.forEach(option => {
        option.addEventListener('click', function() {
            const sentiment = this.dataset.sentiment;
            const answer = this.dataset.answer;
            
            // Store user selection
            OceanState.userProfile.sentiment = sentiment;
            OceanState.userProfile.answer = answer;
            OceanState.userProfile.timestamp = new Date().toISOString();
            
            // Animate transition to Step 2
            showQuizStep(2);
            
            // Populate sentiment visualization
            populateSentimentVisualization(sentiment);
            
            // Auto-transition to Step 3 after 3 seconds
            setTimeout(() => {
                showQuizStep(3);
                populateLeadMagnetDelivery(sentiment);
            }, 3000);
        });
    });
}

function showQuizStep(stepNumber) {
    const steps = document.querySelectorAll('.quiz-step');
    steps.forEach(step => step.classList.remove('active'));
    document.getElementById(`step${stepNumber}`).classList.add('active');
    OceanState.quizStep = stepNumber;
}

function populateSentimentVisualization(sentiment) {
    const config = SentimentConfig[sentiment];
    
    document.getElementById('sentimentTitle').textContent = config.title;
    document.getElementById('sentimentDescription').textContent = config.description;
    
    const list = document.getElementById('sentimentList');
    list.innerHTML = '';
    config.insights.forEach(insight => {
        const li = document.createElement('li');
        li.textContent = insight;
        list.appendChild(li);
    });
}

function populateLeadMagnetDelivery(sentiment) {
    const config = SentimentConfig[sentiment];
    const magnet = config.leadMagnet;
    
    // Update lead magnet card
    document.getElementById('magnetTitle').textContent = magnet.title;
    
    const benefitsList = document.getElementById('magnetBenefits');
    benefitsList.innerHTML = '';
    magnet.benefits.forEach(benefit => {
        const li = document.createElement('li');
        li.textContent = benefit;
        benefitsList.appendChild(li);
    });
    
    document.getElementById('invitationType').textContent = magnet.invitation;
    
    // Store lead magnet info
    OceanState.userProfile.leadMagnet = magnet.title;
    OceanState.userProfile.onboardingSequence = config.onboardingSequence;
    OceanState.userProfile.crmTags = config.crmTags;
}

// === FORM HANDLERS ===
function initFormHandlers() {
    // Lead Magnet Form
    const leadMagnetForm = document.getElementById('leadMagnetForm');
    if (leadMagnetForm) {
        leadMagnetForm.addEventListener('submit', handleLeadMagnetSubmit);
    }
    
    // Exit Intent Form
    const exitIntentForm = document.getElementById('exitIntentForm');
    if (exitIntentForm) {
        exitIntentForm.addEventListener('submit', handleExitIntentSubmit);
    }
    
    // Newsletter CTA
    const newsletterCTA = document.getElementById('newsletterCTA');
    if (newsletterCTA) {
        newsletterCTA.addEventListener('click', () => {
            document.getElementById('quiz-section').scrollIntoView({ behavior: 'smooth' });
        });
    }
}

async function handleLeadMagnetSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById('emailInput').value;
    OceanState.userProfile.email = email;
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Processing...';
    submitBtn.disabled = true;
    
    // Send to CRM
    const success = await sendToCRM(OceanState.userProfile);
    
    if (success) {
        showQuizStep('Success');
        
        // Track conversion
        trackConversion('lead_magnet', OceanState.userProfile);
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    } else {
        alert('Oops! Something went wrong. Please try again.');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

async function handleExitIntentSubmit(e) {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    
    const profile = {
        email: email,
        sentiment: 'exit_intent',
        leadMagnet: 'The Blue Growth Playbook',
        onboardingSequence: 'A',
        crmTags: ['Exit Intent', 'Investor Profile'],
        timestamp: new Date().toISOString()
    };
    
    await sendToCRM(profile);
    
    // Close modal and show thank you
    document.getElementById('exitIntentModal').classList.remove('active');
    alert('✓ Check your inbox — your Blue Growth Playbook is on the way!');
    
    trackConversion('exit_intent', profile);
}

// === CRM INTEGRATION ===
async function sendToCRM(profile) {
    // This is where you integrate with your actual CRM
    // Options: HubSpot, Mailchimp, ActiveCampaign, Custom Webhook, etc.
    
    console.log('📧 Sending to CRM:', profile);
    
    // OPTION 1: HubSpot Integration
    // return await sendToHubSpot(profile);
    
    // OPTION 2: Mailchimp Integration
    // return await sendToMailchimp(profile);
    
    // OPTION 3: Custom Webhook
    return await sendToWebhook(profile);
    
    // OPTION 4: Local Storage (for testing)
    // return saveToLocalStorage(profile);
}

async function sendToWebhook(profile) {
    try {
        const response = await fetch('YOUR_WEBHOOK_URL_HERE', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: profile.email,
                sentiment: profile.sentiment,
                lead_magnet: profile.leadMagnet,
                onboarding_sequence: profile.onboardingSequence,
                tags: profile.crmTags,
                timestamp: profile.timestamp,
                source: 'Orange Ocean Landing Page'
            })
        });
        
        return response.ok;
    } catch (error) {
        console.error('CRM Error:', error);
        
        // Fallback: Save locally for testing
        saveToLocalStorage(profile);
        return true; // Return true for demo purposes
    }
}

function saveToLocalStorage(profile) {
    const leads = JSON.parse(localStorage.getItem('orangeOceanLeads') || '[]');
    leads.push(profile);
    localStorage.setItem('orangeOceanLeads', JSON.stringify(leads));
    console.log('💾 Saved to localStorage:', profile);
    return true;
}

// === HUBSPOT INTEGRATION EXAMPLE ===
async function sendToHubSpot(profile) {
    const portalId = 'YOUR_HUBSPOT_PORTAL_ID';
    const formGuid = 'YOUR_HUBSPOT_FORM_GUID';
    
    const data = {
        fields: [
            { name: 'email', value: profile.email },
            { name: 'ocean_sentiment', value: profile.sentiment },
            { name: 'lead_magnet', value: profile.leadMagnet },
            { name: 'onboarding_sequence', value: profile.onboardingSequence }
        ],
        context: {
            pageUri: window.location.href,
            pageName: 'Orange Ocean Landing Page'
        }
    };
    
    try {
        const response = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        return response.ok;
    } catch (error) {
        console.error('HubSpot Error:', error);
        return false;
    }
}

// === MAILCHIMP INTEGRATION EXAMPLE ===
async function sendToMailchimp(profile) {
    // Note: Mailchimp requires server-side proxy due to CORS
    // This should call your backend endpoint
    
    try {
        const response = await fetch('/api/mailchimp-subscribe', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: profile.email,
                tags: profile.crmTags,
                merge_fields: {
                    SENTIMENT: profile.sentiment,
                    MAGNET: profile.leadMagnet,
                    SEQUENCE: profile.onboardingSequence
                }
            })
        });
        
        return response.ok;
    } catch (error) {
        console.error('Mailchimp Error:', error);
        return false;
    }
}

// === CONVERSION TRACKING ===
function trackConversion(type, profile) {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', 'conversion', {
            'event_category': 'Lead Generation',
            'event_label': type,
            'value': 1,
            'sentiment': profile.sentiment
        });
    }
    
    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', 'Lead', {
            content_name: profile.leadMagnet,
            content_category: profile.sentiment
        });
    }
    
    // LinkedIn Insight Tag
    if (typeof lintrk !== 'undefined') {
        lintrk('track', { conversion_id: 'YOUR_CONVERSION_ID' });
    }
    
    console.log('📊 Conversion tracked:', type, profile);
}

// === CTA BUTTON HANDLERS ===
function initCTAButtons() {
    // Primary CTA - Scroll to Quiz
    const primaryCTA = document.getElementById('primaryCTA');
    if (primaryCTA) {
        primaryCTA.addEventListener('click', () => {
            document.getElementById('quiz-section').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Secondary CTA - Scroll to Value Prop
    const secondaryCTA = document.getElementById('secondaryCTA');
    if (secondaryCTA) {
        secondaryCTA.addEventListener('click', () => {
            document.getElementById('value-proposition').scrollIntoView({ behavior: 'smooth' });
        });
    }
}

// === EXIT INTENT DETECTION ===
function initExitIntent() {
    let exitIntentTriggered = false;
    
    document.addEventListener('mouseleave', (e) => {
        // Only trigger if cursor leaves from top and hasn't been shown before
        if (e.clientY < 0 && !exitIntentTriggered && !OceanState.exitIntentShown) {
            exitIntentTriggered = true;
            OceanState.exitIntentShown = true;
            
            // Don't show if already submitted email
            if (!OceanState.userProfile.email) {
                showExitIntentModal();
            }
        }
    });
    
    // Close modal on click outside
    const modal = document.getElementById('exitIntentModal');
    const modalClose = document.querySelector('.modal-close');
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
}

function showExitIntentModal() {
    const modal = document.getElementById('exitIntentModal');
    modal.classList.add('active');
    
    // Track exit intent trigger
    if (typeof gtag !== 'undefined') {
        gtag('event', 'exit_intent_shown');
    }
}

// === UTILITY FUNCTIONS ===
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// === VIEW LEADS (FOR TESTING) ===
window.viewLeads = function() {
    const leads = JSON.parse(localStorage.getItem('orangeOceanLeads') || '[]');
    console.table(leads);
    return leads;
};

// === EXPORT FOR DEBUGGING ===
window.OceanState = OceanState;
window.SentimentConfig = SentimentConfig;

console.log('💡 Debug Commands:');
console.log('  viewLeads() - View all captured leads');
console.log('  OceanState - View current user state');
console.log('  SentimentConfig - View personalization config');

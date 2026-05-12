// DOM Elements
const calculateBtn = document.getElementById("calculateBtn");
const birthdayEl = document.getElementById("birthday");
const calculationTimeEl = document.getElementById("calculationTime");
const currentDateTimeEl = document.getElementById("currentDateTime");
const calculationBaseTimeEl = document.getElementById("calculationBaseTime");
const precisionLevelEl = document.getElementById("precisionLevel");

// Results Elements
const ageValueEl = document.getElementById("ageValue");
const monthsValueEl = document.getElementById("monthsValue");
const daysValueEl = document.getElementById("daysValue");
const weeksValueEl = document.getElementById("weeksValue");
const hoursValueEl = document.getElementById("hoursValue");
const totalDaysEl = document.getElementById("totalDays");
const heartbeatsEl = document.getElementById("heartbeats");
const sleepTimeEl = document.getElementById("sleepTime");
const mealsEl = document.getElementById("meals");
const breathsEl = document.getElementById("breaths");
const nextBirthdayEl = document.getElementById("nextBirthday");
const countdownEl = document.getElementById("countdown");

// Generation Elements
const genBadgeEl = document.getElementById("genBadge");
const genIconEl = document.getElementById("genIcon");
const genNameEl = document.getElementById("genName");
const genYearsEl = document.getElementById("genYears");
const genFactEl = document.getElementById("genFact");

// Shayari Elements
const shayariTextEl = document.getElementById("shayariText");
const shayariAuthorEl = document.getElementById("shayariAuthor");

// Timeline Elements
const timelineProgressEl = document.getElementById("timelineProgress");
const timelineMarkerEl = document.getElementById("timelineMarker");
const lifeProgressEl = document.getElementById("lifeProgress");
const lifePhaseEl = document.getElementById("lifePhase");

// 3D Cube Element
const ageCubeEl = document.getElementById("ageCube");

// Global Variables
let cubeRotationInterval = null;
let cubeRotationEnabled = false;
let currentGeneration = 'unknown';

// Generation Data
const generations = {
    silent: { 
        name: "Silent Generation", 
        range: "1928-1945",
        icon: "fas fa-history",
        color: "#8B4513",
        emoji: "📜"
    },
    boomer: { 
        name: "Baby Boomers", 
        range: "1946-1964",
        icon: "fas fa-rocket",
        color: "#FF6B6B",
        emoji: "🚀"
    },
    genX: { 
        name: "Generation X", 
        range: "1965-1980",
        icon: "fas fa-tv",
        color: "#4ECDC4",
        emoji: "📺"
    },
    millennial: { 
        name: "Millennials", 
        range: "1981-1996",
        icon: "fas fa-laptop",
        color: "#45B7D1",
        emoji: "💻"
    },
    genZ: { 
        name: "Generation Z", 
        range: "1997-2012",
        icon: "fas fa-mobile-alt",
        color: "#96CEB4",
        emoji: "📱"
    },
    genAlpha: { 
        name: "Generation Alpha", 
        range: "2013-2025",
        icon: "fas fa-tablet-alt",
        color: "#FFEAA7",
        emoji: "🤖"
    }
};

// Generation Shayari Database
const generationShayari = {
    silent: [
        {
            text: "Wisdom earned through time's gentle hand, In silent strength, you've taken your stand. Through wars and peace, through joy and strife, You've crafted the pattern of a meaningful life.",
            author: "The Silent Observer"
        },
        {
            text: "Years have passed like pages turned, Lessons earned and wisdom learned. In your quiet, steadfast way, You've brightened each and every day.",
            author: "Timeless Wisdom"
        }
    ],
    boomer: [
        {
            text: "You changed the world with every dream, Like a flowing, powerful stream. From moon landings to social change, Your generation's truly strange!",
            author: "The Revolutionary"
        },
        {
            text: "Rock 'n' roll and freedom's call, You stood up proud and stood up tall. With every protest, every song, You showed the world where they belong.",
            author: "The Freedom Fighter"
        }
    ],
    genX: [
        {
            text: "Between the analog and digital tide, With independent spirit as your guide. Not silent, not loud, but just your own style, Making every challenge truly worthwhile.",
            author: "The Bridge Builder"
        },
        {
            text: "Grunge music playing in your mind, A unique perspective you did find. Between two worlds, you found your space, Setting your own unique pace.",
            author: "The Alternative Soul"
        }
    ],
    millennial: [
        {
            text: "With smartphone in hand and world at your feet, Every challenge you're destined to meet. From startups to side-hustles, you create, Designing your own unique fate.",
            author: "The Digital Pioneer"
        },
        {
            text: "Avocado toast and student debt, On life's strange ladder you've firmly set. But with resilience and tech-savvy grace, You're winning every single race.",
            author: "The Hustler"
        }
    ],
    genZ: [
        {
            text: "Born with a screen, a digital native, Your perspective is truly creative. TikTok dances and viral trends, With global friends, the world bends.",
            author: "The Digital Native"
        },
        {
            text: "Climate change and mental health, Redefining society's wealth. With every tweet and every post, You're what the world needs the most.",
            author: "The Activist"
        }
    ],
    genAlpha: [
        {
            text: "Youngest of all, with tablets and AI, Reaching for stars in the digital sky. Your journey's just starting, the future's so bright, You'll illuminate the world with your light.",
            author: "The Future Builder"
        },
        {
            text: "With Alexa as friend and YouTube as guide, In a digital ocean, you confidently ride. The youngest generation, full of surprise, With wonder and curiosity in your eyes.",
            author: "The Curiosity Seeker"
        }
    ]
};

// Generation Facts
const generationFacts = {
    silent: "Witnessed the Great Depression and WWII. Known for their financial caution and strong work ethic.",
    boomer: "Experienced the civil rights movement, moon landing, and birth of rock 'n' roll. The largest generation.",
    genX: "First generation to grow up with computers. Known for independence and skepticism.",
    millennial: "First digital natives. Came of age during 9/11 and the Great Recession.",
    genZ: "True digital natives who don't remember life before smartphones. Most diverse generation.",
    genAlpha: "First generation born entirely in the 21st century. Growing up with AI and voice assistants."
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Initialize particles
    createParticles();
    
    // Set max dates to current time
    const now = new Date();
    const nowString = formatDateTimeLocal(now);
    
    birthdayEl.max = nowString;
    calculationTimeEl.max = nowString;
    
    // Set default values
    const defaultBirthday = new Date();
    defaultBirthday.setFullYear(defaultBirthday.getFullYear() - 25);
    birthdayEl.value = formatDateTimeLocal(defaultBirthday);
    
    calculationTimeEl.value = nowString;
    
    // Initialize clock
    updateRealTimeClock();
    setInterval(updateRealTimeClock, 1000);
    
    // Calculate age on page load
    setTimeout(() => {
        calculateAge();
        animateEntrance();
    }, 500);
    
    // Initialize event listeners
    setupEventListeners();
});

// Create background particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 20 + 5;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        
        // Random color
        const colors = [
            'linear-gradient(135deg, #6366f1, #ec4899)',
            'linear-gradient(135deg, #10b981, #6366f1)',
            'linear-gradient(135deg, #ec4899, #f59e0b)'
        ];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        particlesContainer.appendChild(particle);
    }
}

// Animate entrance
function animateEntrance() {
    const elements = document.querySelectorAll('.calculator-card > *');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Format date for datetime-local input
function formatDateTimeLocal(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

// Update real-time clock
function updateRealTimeClock() {
    const now = new Date();
    const dateString = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const timeString = now.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    
    currentDateTimeEl.textContent = `${dateString} | ${timeString}`;
}

// Setup event listeners
function setupEventListeners() {
    calculateBtn.addEventListener("click", calculateAge);
    
    birthdayEl.addEventListener("change", function() {
        if (this.value && calculationTimeEl.value) {
            calculateAge();
        }
    });
    
    calculationTimeEl.addEventListener("change", function() {
        if (this.value && birthdayEl.value) {
            calculateAge();
        }
    });
    
    // Enter key support
    birthdayEl.addEventListener("keypress", function(e) {
        if (e.key === "Enter" && calculationTimeEl.value) {
            calculateAge();
        }
    });
    
    calculationTimeEl.addEventListener("keypress", function(e) {
        if (e.key === "Enter" && birthdayEl.value) {
            calculateAge();
        }
    });
    
    // Add click effects to buttons
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
            `;
            
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Calculate Age with precise timing
function calculateAge() {
    const birthdayValue = birthdayEl.value;
    const calculationTimeValue = calculationTimeEl.value;
    
    if (!birthdayValue || !calculationTimeValue) {
        showNotification("Please enter both birth date and calculation time", "warning");
        return;
    }
    
    try {
        const birthDate = new Date(birthdayValue);
        const calcDate = new Date(calculationTimeValue);
        
        if (calcDate < birthDate) {
            showNotification("Calculation time must be after birth date", "error");
            return;
        }
        
        // Update calculation base time display
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        calculationBaseTimeEl.textContent = calcDate.toLocaleDateString('en-US', options);
        
        // Calculate precise age
        const age = getPreciseAge(birthDate, calcDate);
        
        // Update results with animation
        updateResults(age);
        
        // Update generation info
        updateGenerationInfo(birthDate);
        
        // Update timeline
        updateTimeline(age.years);
        
        // Update precision level
        updatePrecisionLevel(birthDate, calcDate);
        
        // Add animation effects
        animateResults();
        
        // Show success notification
        showNotification(`Age calculated successfully: ${age.years} years`, "success");
        
    } catch (error) {
        console.error("Error calculating age:", error);
        showNotification("Please enter valid dates and times", "error");
    }
}

// Get Precise Age with milliseconds accuracy
function getPreciseAge(birthDate, calcDate) {
    const timeDiff = calcDate - birthDate;
    
    // Calculate total milliseconds
    const totalMs = timeDiff;
    
    // Calculate years
    const years = calcDate.getFullYear() - birthDate.getFullYear();
    const monthDiff = calcDate.getMonth() - birthDate.getMonth();
    const dayDiff = calcDate.getDate() - birthDate.getDate();
    
    // Adjust for not-yet-had birthday this year
    let adjustedYears = years;
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        adjustedYears--;
    }
    
    // Calculate months
    let months = monthDiff;
    if (months < 0) months += 12;
    if (dayDiff < 0) months--;
    
    // Calculate days
    const lastMonth = new Date(calcDate);
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    const daysInLastMonth = new Date(
        lastMonth.getFullYear(),
        lastMonth.getMonth() + 1,
        0
    ).getDate();
    
    let days = dayDiff;
    if (days < 0) {
        days += daysInLastMonth;
        months--;
    }
    
    // Calculate total values
    const totalDays = Math.floor(totalMs / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalHours = Math.floor(totalMs / (1000 * 60 * 60));
    const remainingHours = totalHours % 24;
    
    return {
        years: Math.max(0, adjustedYears),
        months: Math.max(0, months),
        days: Math.max(0, days),
        weeks: Math.max(0, Math.floor(totalDays / 7)),
        totalDays,
        totalWeeks,
        totalHours,
        remainingHours,
        totalMs,
        birthDate,
        calcDate
    };
}

// Show notification
function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 25px;
                border-radius: 12px;
                display: flex;
                align-items: center;
                gap: 12px;
                z-index: 1000;
                transform: translateX(150%);
                transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.1);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            }
            .notification-success {
                background: rgba(16, 185, 129, 0.15);
                border-left: 4px solid #10b981;
                color: #10b981;
            }
            .notification-warning {
                background: rgba(245, 158, 11, 0.15);
                border-left: 4px solid #f59e0b;
                color: #f59e0b;
            }
            .notification-error {
                background: rgba(239, 68, 68, 0.15);
                border-left: 4px solid #ef4444;
                color: #ef4444;
            }
            .notification.show {
                transform: translateX(0);
            }
        `;
        document.head.appendChild(style);
    }
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// Update Results with animation
function updateResults(age) {
    // Animate main age values
    animateValue(ageValueEl, age.years, 0);
    animateValue(monthsValueEl, age.months, 100);
    animateValue(daysValueEl, age.days, 200);
    animateValue(weeksValueEl, age.weeks, 300);
    animateValue(hoursValueEl, age.remainingHours, 400);
    animateValue(totalDaysEl, age.totalDays, 500);
    
    // Calculate fun facts
    const heartbeats = Math.floor(age.totalHours * 60 * 70); // Average 70 beats per minute
    heartbeatsEl.textContent = formatLargeNumber(heartbeats);
    
    const sleepHours = Math.floor(age.totalHours * 0.33); // 8 hours per day
    sleepTimeEl.textContent = formatLargeNumber(Math.floor(sleepHours / 24)) + ' days';
    
    const meals = Math.floor(age.totalDays * 3); // 3 meals per day
    mealsEl.textContent = formatLargeNumber(meals);
    
    const breaths = Math.floor(age.totalHours * 60 * 16); // 16 breaths per minute
    breathsEl.textContent = formatLargeNumber(breaths);
    
    // Calculate next birthday
    updateNextBirthday(age.birthDate, age.calcDate);
    
    // Trigger confetti if it's their birthday
    if (age.days === 0 && age.months === 0) {
        triggerConfetti();
    }
}

// Animate value change
function animateValue(element, targetValue, delay = 0) {
    setTimeout(() => {
        const currentText = element.textContent;
        const currentValue = currentText === '--' ? 0 : parseInt(currentText.replace(/,/g, '')) || 0;
        const target = parseInt(targetValue) || 0;
        
        if (currentValue === target) {
            element.textContent = formatLargeNumber(targetValue);
            return;
        }
        
        const duration = 800;
        const steps = 40;
        const stepTime = duration / steps;
        const increment = (target - currentValue) / steps;
        let current = currentValue;
        
        const animate = () => {
            current += increment;
            if (Math.abs(current - target) > Math.abs(increment)) {
                element.textContent = formatLargeNumber(Math.round(current));
                setTimeout(animate, stepTime);
            } else {
                element.textContent = formatLargeNumber(targetValue);
                element.classList.add('pulse');
                setTimeout(() => element.classList.remove('pulse'), 500);
            }
        };
        
        animate();
    }, delay);
}

// Format large numbers with commas
function formatLargeNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Update Next Birthday
function updateNextBirthday(birthDate, calcDate) {
    const nextBirthday = new Date(birthDate);
    nextBirthday.setFullYear(calcDate.getFullYear());
    
    // If birthday has passed this year, move to next year
    if (nextBirthday <= calcDate) {
        nextBirthday.setFullYear(calcDate.getFullYear() + 1);
    }
    
    // Calculate days until next birthday
    const timeDiff = nextBirthday - calcDate;
    const daysUntil = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    
    // Format display
    const options = { 
        weekday: 'long', 
        month: 'long', 
        day: 'numeric',
        year: 'numeric'
    };
    nextBirthdayEl.textContent = nextBirthday.toLocaleDateString('en-US', options);
    
    if (daysUntil === 0) {
        countdownEl.innerHTML = '<i class="fas fa-birthday-cake"></i><span>🎉 Happy Birthday! 🎉</span>';
        countdownEl.style.color = "#ec4899";
        countdownEl.style.fontWeight = "bold";
    } else {
        countdownEl.innerHTML = `<i class="fas fa-hourglass-half"></i><span>${formatLargeNumber(daysUntil)} day${daysUntil !== 1 ? 's' : ''} remaining</span>`;
        countdownEl.style.color = "";
        countdownEl.style.fontWeight = "";
    }
}

// Update Generation Information
function updateGenerationInfo(birthDate) {
    const birthYear = birthDate.getFullYear();
    let generation;
    
    if (birthYear >= 1928 && birthYear <= 1945) generation = 'silent';
    else if (birthYear >= 1946 && birthYear <= 1964) generation = 'boomer';
    else if (birthYear >= 1965 && birthYear <= 1980) generation = 'genX';
    else if (birthYear >= 1981 && birthYear <= 1996) generation = 'millennial';
    else if (birthYear >= 1997 && birthYear <= 2012) generation = 'genZ';
    else if (birthYear >= 2013) generation = 'genAlpha';
    else generation = 'unknown';
    
    currentGeneration = generation;
    
    if (generation === 'unknown') {
        genNameEl.textContent = "Unknown Generation";
        genYearsEl.textContent = "Outside defined ranges";
        genFactEl.textContent = "Your birth year falls outside standard generation definitions.";
        genBadgeEl.textContent = "Unique";
        genBadgeEl.style.background = "linear-gradient(135deg, #667, #889)";
        genIconEl.innerHTML = '<i class="fas fa-question"></i>';
        updateShayari('silent');
        return;
    }
    
    const genData = generations[generation];
    
    // Update generation display
    genNameEl.textContent = genData.name;
    genYearsEl.textContent = genData.range;
    genFactEl.textContent = generationFacts[generation];
    
    // Update badge
    genBadgeEl.textContent = genData.name.split(' ')[0];
    genBadgeEl.style.background = `linear-gradient(135deg, ${genData.color}, ${genData.color}AA)`;
    
    // Update icon with animation
    genIconEl.style.animation = 'scaleIn 0.6s ease';
    setTimeout(() => {
        genIconEl.innerHTML = `<i class="${genData.icon}"></i>`;
        genIconEl.style.background = `linear-gradient(135deg, ${genData.color}, ${genData.color}80)`;
    }, 300);
    
    // Update shayari
    updateShayari(generation);
}

// Update Shayari
function updateShayari(generation) {
    const shayaris = generationShayari[generation] || generationShayari.silent;
    const randomShayari = shayaris[Math.floor(Math.random() * shayaris.length)];
    
    shayariTextEl.style.opacity = '0';
    shayariAuthorEl.style.opacity = '0';
    
    setTimeout(() => {
        shayariTextEl.textContent = randomShayari.text;
        shayariAuthorEl.textContent = `— ${randomShayari.author}`;
        
        shayariTextEl.style.transition = 'opacity 0.4s ease';
        shayariAuthorEl.style.transition = 'opacity 0.4s ease';
        shayariTextEl.style.opacity = '1';
        shayariAuthorEl.style.opacity = '1';
    }, 200);
}

// Get new random shayari
function newShayari() {
    updateShayari(currentGeneration);
}

// Update Timeline
function updateTimeline(age) {
    // Calculate life progress (assuming 85 years average lifespan)
    const lifeProgress = Math.min(100, Math.round((age / 85) * 100));
    
    // Animate timeline progress
    timelineProgressEl.style.width = `${lifeProgress}%`;
    timelineMarkerEl.style.left = `${lifeProgress}%`;
    lifeProgressEl.textContent = `${lifeProgress}%`;
    
    // Determine life phase
    let lifePhase;
    if (age < 13) lifePhase = "Childhood";
    else if (age < 20) lifePhase = "Adolescence";
    else if (age < 35) lifePhase = "Young Adulthood";
    else if (age < 50) lifePhase = "Middle Adulthood";
    else if (age < 65) lifePhase = "Late Adulthood";
    else lifePhase = "Senior Years";
    
    lifePhaseEl.textContent = lifePhase;
    
    // Update milestone dots
    document.querySelectorAll('.milestone').forEach(milestone => {
        const milestoneAge = parseInt(milestone.dataset.age);
        const dot = milestone.querySelector('.milestone-dot');
        
        if (age >= milestoneAge) {
            dot.style.background = '#10b981';
            dot.style.boxShadow = '0 0 10px #10b981';
        } else {
            dot.style.background = 'rgba(255, 255, 255, 0.3)';
            dot.style.boxShadow = 'none';
        }
    });
}

// Update Precision Level
function updatePrecisionLevel(birthDate, calcDate) {
    const birthHasTime = birthDate.getHours() !== 0 || birthDate.getMinutes() !== 0;
    const calcHasTime = calcDate.getHours() !== 0 || calcDate.getMinutes() !== 0;
    
    if (birthHasTime && calcHasTime) {
        precisionLevelEl.textContent = "Millisecond Precision";
        precisionLevelEl.style.color = "#10b981";
    } else if (calcHasTime) {
        precisionLevelEl.textContent = "Minute Precision";
        precisionLevelEl.style.color = "#6366f1";
    } else {
        precisionLevelEl.textContent = "Day Precision";
        precisionLevelEl.style.color = "#ec4899";
    }
}

// Animate Results
function animateResults() {
    // Animate cube
    ageCubeEl.style.transition = 'transform 1s cubic-bezier(0.4, 0, 0.2, 1)';
    ageCubeEl.style.transform = `rotateX(-15deg) rotateY(-15deg) rotateY(360deg)`;
    
    setTimeout(() => {
        ageCubeEl.style.transform = `rotateX(-15deg) rotateY(-15deg)`;
    }, 1000);
    
    // Animate stat cards
    document.querySelectorAll('.stat-card-3d').forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
}

// Cube Controls
function rotateCube(direction) {
    const currentTransform = ageCubeEl.style.transform || 'rotateX(-15deg) rotateY(-15deg)';
    const match = currentTransform.match(/rotateY\(([-\d.]+)deg\)/);
    const currentRotation = match ? parseFloat(match[1]) : -15;
    
    const newRotation = direction === 'left' ? currentRotation - 90 : currentRotation + 90;
    
    ageCubeEl.style.transition = 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    ageCubeEl.style.transform = `rotateX(-15deg) rotateY(${newRotation}deg)`;
}

function toggleCubeRotation() {
    const rotateIcon = document.getElementById('rotateIcon');
    
    if (cubeRotationEnabled) {
        clearInterval(cubeRotationInterval);
        rotateIcon.className = 'fas fa-play';
        cubeRotationEnabled = false;
    } else {
        let rotation = -15;
        cubeRotationInterval = setInterval(() => {
            rotation += 1;
            ageCubeEl.style.transition = 'transform 0.05s linear';
            ageCubeEl.style.transform = `rotateX(-15deg) rotateY(${rotation}deg)`;
        }, 50);
        rotateIcon.className = 'fas fa-pause';
        cubeRotationEnabled = true;
    }
}

function resetCube() {
    ageCubeEl.style.transition = 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    ageCubeEl.style.transform = `rotateX(-15deg) rotateY(-15deg)`;
    
    if (cubeRotationEnabled) {
        toggleCubeRotation();
    }
}

// Helper Functions
function setToCurrentTime() {
    const now = new Date();
    calculationTimeEl.value = formatDateTimeLocal(now);
    
    // Add visual feedback
    const btn = document.querySelector('.time-now-btn');
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    setTimeout(() => {
        btn.style.background = 'linear-gradient(135deg, var(--primary), var(--primary-dark))';
    }, 500);
    
    if (birthdayEl.value) {
        calculateAge();
    }
}

function setDate(dateString) {
    birthdayEl.value = dateString;
    
    // Add visual feedback
    const btn = event.target.closest('.preset-btn');
    if (btn) {
        btn.style.background = 'rgba(99, 102, 241, 0.4)';
        setTimeout(() => {
            btn.style.background = 'rgba(255, 255, 255, 0.05)';
        }, 500);
    }
    
    if (calculationTimeEl.value) {
        calculateAge();
    }
}

function toggleTheme() {
    const body = document.body;
    const themeBtn = document.querySelector('.action-btn:nth-child(2)');
    
    if (body.classList.contains('light-theme')) {
        body.classList.remove('light-theme');
        themeBtn.innerHTML = '<i class="fas fa-sun"></i><span>Light</span>';
        
        // Update background
        body.style.background = 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)';
    } else {
        body.classList.add('light-theme');
        themeBtn.innerHTML = '<i class="fas fa-moon"></i><span>Dark</span>';
        
        // Update background for light theme
        body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
}

function shareResults() {
    const age = ageValueEl.textContent;
    const generation = genNameEl.textContent;
    const text = `I'm ${age} years old and belong to ${generation}! 🎂\nCalculated with 3D Age Calculator`;
    
    if (navigator.share) {
        navigator.share({
            title: 'My 3D Age Calculation',
            text: text,
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Results copied to clipboard! 📋', 'success');
        });
    }
}

function resetCalculator() {
    const defaultBirthday = new Date();
    defaultBirthday.setFullYear(defaultBirthday.getFullYear() - 25);
    birthdayEl.value = formatDateTimeLocal(defaultBirthday);
    
    const now = new Date();
    calculationTimeEl.value = formatDateTimeLocal(now);
    
    // Add visual feedback
    const btn = document.querySelector('.action-btn:nth-child(3)');
    btn.style.background = 'rgba(239, 68, 68, 0.2)';
    btn.style.borderColor = '#ef4444';
    setTimeout(() => {
        btn.style.background = '';
        btn.style.borderColor = '';
    }, 500);
    
    calculateAge();
}

// Confetti Effect
function triggerConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiPieces = [];
    const confettiCount = 150;
    
    // Create confetti pieces
    for (let i = 0; i < confettiCount; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 10 + 5,
            d: Math.random() * 5 + 2,
            color: `hsl(${Math.random() * 360}, 100%, 50%)`,
            tilt: Math.random() * 10 - 10,
            tiltAngleIncrement: Math.random() * 0.05 + 0.05,
            tiltAngle: 0
        });
    }
    
    let animationId;
    
    function drawConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confettiPieces.forEach(p => {
            ctx.beginPath();
            ctx.lineWidth = p.r / 2;
            ctx.strokeStyle = p.color;
            ctx.moveTo(p.x + p.tilt + p.r / 4, p.y);
            ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 4);
            ctx.stroke();
            
            p.tiltAngle += p.tiltAngleIncrement;
            p.y += (Math.cos(p.d) + 1 + p.r / 2) / 2;
            p.x += Math.sin(p.d);
            p.tilt = Math.sin(p.tiltAngle) * 15;
            
            if (p.y > canvas.height) {
                p.x = Math.random() * canvas.width;
                p.y = -20;
            }
        });
        
        animationId = requestAnimationFrame(drawConfetti);
    }
    
    drawConfetti();
    
    // Stop after 5 seconds
    setTimeout(() => {
        cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 5000);
}

// Add Ripple Effect CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    button {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(rippleStyle);
// Planet data with detailed information
const planetData = {
    Sun: {
        name: "The Sun",
        description: "The Sun is the star at the center of our Solar System. It is a nearly perfect sphere of hot plasma, heated to incandescence by nuclear fusion reactions in its core.",
        distance: "0 km (Center of Solar System)",
        orbitalPeriod: "N/A - Stationary",
        diameter: "1,392,700 km",
        facts: [
            "Contains 99.86% of the total mass of the Solar System",
            "Surface temperature is about 5,500°C",
            "Core temperature reaches 15 million°C",
            "Light from the Sun takes about 8 minutes to reach Earth"
        ]
    },
    Mercury: {
        name: "Mercury",
        description: "Mercury is the smallest planet in our solar system and the closest to the Sun. It's only slightly larger than Earth's Moon and has a rocky surface covered with craters.",
        distance: "57.9 million km",
        orbitalPeriod: "88 Earth days",
        diameter: "4,879 km",
        facts: [
            "Smallest planet in the solar system",
            "Fastest orbit around the Sun",
            "Has no atmosphere",
            "Surface temperature ranges from -180°C to 430°C"
        ]
    },
    Venus: {
        name: "Venus",
        description: "Venus is the second planet from the Sun and is Earth's closest planetary neighbor. It's often called Earth's 'twin' because of their similar size and mass.",
        distance: "108.2 million km",
        orbitalPeriod: "225 Earth days",
        diameter: "12,104 km",
        facts: [
            "Hottest planet in the solar system",
            "Spins in the opposite direction to most planets",
            "Has a thick toxic atmosphere",
            "Surface pressure is 90 times that of Earth"
        ]
    },
    Earth: {
        name: "Earth",
        description: "Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 71% of Earth's surface is covered with water.",
        distance: "149.6 million km",
        orbitalPeriod: "365.25 days",
        diameter: "12,742 km",
        facts: [
            "Only planet known to support life",
            "Has one natural satellite (the Moon)",
            "Core is made of iron and nickel",
            "Atmosphere protects from meteoroids"
        ]
    },
    Mars: {
        name: "Mars",
        description: "Mars is the fourth planet from the Sun and is often called the 'Red Planet' because of its reddish appearance. It has the largest volcano and canyon in the solar system.",
        distance: "227.9 million km",
        orbitalPeriod: "687 Earth days",
        diameter: "6,779 km",
        facts: [
            "Known as the Red Planet",
            "Has two small moons: Phobos and Deimos",
            "Home to Olympus Mons, the tallest volcano",
            "Has seasons similar to Earth"
        ]
    },
    Jupiter: {
        name: "Jupiter",
        description: "Jupiter is the largest planet in our solar system and is a gas giant. It's known for its Great Red Spot, a massive storm that has been raging for hundreds of years.",
        distance: "778.5 million km",
        orbitalPeriod: "12 Earth years",
        diameter: "139,820 km",
        facts: [
            "Largest planet in the solar system",
            "Has at least 95 known moons",
            "Great Red Spot is a storm larger than Earth",
            "Has the shortest day of all planets (10 hours)"
        ]
    },
    Saturn: {
        name: "Saturn",
        description: "Saturn is the sixth planet from the Sun and is famous for its beautiful ring system. It's the second-largest planet and is also a gas giant like Jupiter.",
        distance: "1.4 billion km",
        orbitalPeriod: "29 Earth years",
        diameter: "116,460 km",
        facts: [
            "Famous for its spectacular ring system",
            "Has at least 146 known moons",
            "Least dense planet - would float in water",
            "Titan is its largest moon"
        ]
    },
    Uranus: {
        name: "Uranus",
        description: "Uranus is the seventh planet from the Sun and is an ice giant. It's unique because it rotates on its side, with an axial tilt of about 98 degrees.",
        distance: "2.9 billion km",
        orbitalPeriod: "84 Earth years",
        diameter: "50,724 km",
        facts: [
            "Rotates on its side",
            "Has 27 known moons",
            "Discovered in 1781 by William Herschel",
            "Atmosphere contains methane giving it blue color"
        ]
    },
    Neptune: {
        name: "Neptune",
        description: "Neptune is the eighth and farthest planet from the Sun. It's an ice giant with the strongest winds in the solar system, reaching speeds of 2,100 km/h.",
        distance: "4.5 billion km",
        orbitalPeriod: "165 Earth years",
        diameter: "49,244 km",
        facts: [
            "Has the strongest winds in solar system",
            "Has 16 known moons",
            "Discovered through mathematical predictions",
            "Was the first planet located through math"
        ]
    }
};

// DOM Elements
const infoPanel = document.getElementById('info-panel');
const closeBtn = document.getElementById('close-panel');
const planetName = document.getElementById('planet-name');
const planetDescription = document.getElementById('planet-description');
const planetDistance = document.getElementById('planet-distance');
const planetPeriod = document.getElementById('planet-period');
const planetDiameter = document.getElementById('planet-diameter');

// Function to show planet information
function showPlanetInfo(planetKey) {
    const data = planetData[planetKey];
    
    if (data) {
        // Update the info panel content
        planetName.textContent = data.name;
        planetDescription.textContent = data.description;
        planetDistance.textContent = data.distance;
        planetPeriod.textContent = data.orbitalPeriod;
        planetDiameter.textContent = data.diameter;
        
        // Update facts section
        const factsList = document.getElementById('planet-facts-list');
        if (factsList && data.facts) {
            factsList.innerHTML = data.facts.map(fact => `<li>${fact}</li>`).join('');
        }
        
        // Show the panel
        infoPanel.classList.remove('hidden');
    }
}

// Function to hide the info panel
function hidePlanetInfo() {
    infoPanel.classList.add('hidden');
}

// Add click event listener for the Sun
document.querySelector('.sun').addEventListener('click', function(e) {
    e.stopPropagation();
    showPlanetInfo('Sun');
});

// Add click event listeners to all planets
document.querySelectorAll('.planet').forEach(planet => {
    planet.addEventListener('click', function(e) {
        // Prevent event from bubbling up
        e.stopPropagation();
        
        const planetName = this.getAttribute('data-planet');
        showPlanetInfo(planetName);
    });
    
    // Pause orbit animation on hover
    planet.addEventListener('mouseenter', function() {
        const orbit = this.closest('.orbit');
        if (orbit) {
            orbit.style.animationPlayState = 'paused';
        }
    });
    
    // Resume orbit animation on mouse leave
    planet.addEventListener('mouseleave', function() {
        const orbit = this.closest('.orbit');
        if (orbit) {
            orbit.style.animationPlayState = 'running';
        }
    });
});

// Close button event listener
closeBtn.addEventListener('click', hidePlanetInfo);

// Close panel when clicking outside (on the background)
document.addEventListener('click', function(e) {
    // Check if the click is not on a planet or the info panel
    if (!e.target.closest('.planet') && !e.target.closest('.info-panel')) {
        hidePlanetInfo();
    }
});

// Add keyboard support (Escape key to close)
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        hidePlanetInfo();
    }
});

// Stars and Galaxy Background
function createStars() {
    const starsContainer = document.getElementById('stars-container');
    const starCount = 300;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Random size (0.5px to 3px)
        const size = Math.random() * 2.5 + 0.5;
        
        // Random opacity (0.3 to 1)
        const opacity = Math.random() * 0.7 + 0.3;
        
        // Random twinkle animation delay
        const delay = Math.random() * 5;
        
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.opacity = opacity;
        star.style.animation = `twinkle ${2 + Math.random() * 3}s ease-in-out infinite ${delay}s`;
        
        starsContainer.appendChild(star);
    }
    
    // Create nebula/galaxy effect
    createNebula();
}

function createNebula() {
    const starsContainer = document.getElementById('stars-container');
    
    // Create multiple nebula clouds
    const nebulaColors = [
        'rgba(138, 43, 226, 0.1)',
        'rgba(0, 191, 255, 0.08)',
        'rgba(255, 0, 150, 0.06)',
        'rgba(75, 0, 130, 0.08)',
    ];
    
    for (let i = 0; i < 6; i++) {
        const nebula = document.createElement('div');
        nebula.className = 'nebula';
        
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = 200 + Math.random() * 400;
        const color = nebulaColors[Math.floor(Math.random() * nebulaColors.length)];
        const delay = Math.random() * 10;
        
        nebula.style.cssText = `
            position: absolute;
            left: ${x}%;
            top: ${y}%;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            filter: blur(60px);
            animation: nebula-drift ${20 + Math.random() * 20}s ease-in-out infinite ${delay}s;
            pointer-events: none;
        `;
        
        starsContainer.appendChild(nebula);
    }
    
    // Add CSS for animations
    addStarAnimations();
}

function addStarAnimations() {
    // Check if styles already added
    if (document.getElementById('star-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'star-styles';
    style.textContent = `
        @keyframes twinkle {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.2); }
        }
        
        @keyframes nebula-drift {
            0%, 100% { 
                transform: translate(0, 0) scale(1);
                opacity: 0.5;
            }
            25% { 
                transform: translate(30px, -20px) scale(1.1);
                opacity: 0.7;
            }
            50% { 
                transform: translate(-20px, 30px) scale(0.9);
                opacity: 0.4;
            }
            75% { 
                transform: translate(-30px, -10px) scale(1.05);
                opacity: 0.6;
            }
        }
        
        .shooting-star {
            position: absolute;
            width: 100px;
            height: 2px;
            background: linear-gradient(to right, transparent, white, transparent);
            opacity: 0;
            animation: shoot 3s ease-out infinite;
        }
        
        @keyframes shoot {
            0% {
                transform: translateX(0) translateY(0);
                opacity: 1;
            }
            70% {
                opacity: 1;
            }
            100% {
                transform: translateX(300px) translateY(300px);
                opacity: 0;
            }
        }
    `;
    
    document.head.appendChild(style);
}

// Add shooting stars occasionally
function addShootingStars() {
    const starsContainer = document.getElementById('stars-container');
    
    setInterval(() => {
        const shootingStar = document.createElement('div');
        shootingStar.className = 'shooting-star';
        
        const startX = Math.random() * 80;
        const startY = Math.random() * 50;
        
        shootingStar.style.left = `${startX}%`;
        shootingStar.style.top = `${startY}%`;
        shootingStar.style.animationDelay = `${Math.random() * 5}s`;
        
        starsContainer.appendChild(shootingStar);
        
        // Remove after animation
        setTimeout(() => {
            shootingStar.remove();
        }, 3000);
    }, 4000);
}

// Initialize stars when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    createStars();
    addShootingStars();
});

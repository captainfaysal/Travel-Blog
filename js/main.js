// Custom Cursor with Interactive Effects
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;
    
    // Immediate cursor movement
    cursor.style.left = posX + 'px';
    cursor.style.top = posY + 'px';
    
    // Delayed follower for smooth effect
    setTimeout(() => {
        cursorFollower.style.left = posX + 'px';
        cursorFollower.style.top = posY + 'px';
    }, 80);
});

// Initialize 3D Globe
function initGlobe() {
    // Check if Three.js is loaded
    if (typeof THREE === 'undefined') {
        console.error('Three.js is not loaded');
        return;
    }
    
    const container = document.getElementById('globe-container');
    if (!container) return;
    
    // Create scene
    const scene = new THREE.Scene();
    
    // Create camera with adjusted position for better view
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 300; // Moved back to accommodate larger globe
    
    // Create renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    
    // Create globe - larger and more detailed
    const globeRadius = 150; // Increased radius for more visibility
    const globeGeometry = new THREE.SphereGeometry(globeRadius, 128, 128); // Higher detail
    const globeMaterial = new THREE.MeshPhongMaterial({
        map: new THREE.TextureLoader().load('https://threejs.org/examples/textures/land_ocean_ice_cloud_2048.jpg'),
        bumpMap: new THREE.TextureLoader().load('https://threejs.org/examples/textures/earth_bumpmap.jpg'),
        bumpScale: 1.0, // Increased bump scale for more texture
        specularMap: new THREE.TextureLoader().load('https://threejs.org/examples/textures/earth_specular_2048.jpg'),
        specular: new THREE.Color('white'), // Brighter specular highlights
        shininess: 10 // Increased shininess
    });
    
    const globe = new THREE.Mesh(globeGeometry, globeMaterial);
    scene.add(globe);
    
    // Enhanced lighting for better visibility
    // Brighter ambient light
    const ambientLight = new THREE.AmbientLight(0x606060, 1.2);
    scene.add(ambientLight);
    
    // Main directional light (sun-like)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(5, 3, 5);
    scene.add(directionalLight);
    
    // Additional light from another angle for better definition
    const secondaryLight = new THREE.DirectionalLight(0xffffff, 0.8);
    secondaryLight.position.set(-5, 2, -5);
    scene.add(secondaryLight);
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
    
    // Animation loop with enhanced rotation
    function animate() {
        requestAnimationFrame(animate);
        
        // Rotate globe with increased speed for better visibility
        globe.rotation.y += 0.003;
        
        // Slight tilt animation for more dynamic appearance
        globe.rotation.x = Math.sin(Date.now() * 0.0001) * 0.1;
        
        renderer.render(scene, camera);
    }
    
    animate();
}

// Initialize globe when DOM is loaded
document.addEventListener('DOMContentLoaded', initGlobe);

// Enhanced cursor hover effects
const hoverElements = document.querySelectorAll('a, button, .gallery-item, .synergy-item, .trend-image');
const strongHoverElements = document.querySelectorAll('.gallery-item, .cta-button');
const magneticElements = document.querySelectorAll('.cta-button, .nav-link, .language-selector span');
const rotateElements = document.querySelectorAll('.cta-button, .scroll-indicator');

hoverElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-hover');
        cursorFollower.classList.add('cursor-hover');
    });
    
    element.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-hover');
        cursorFollower.classList.remove('cursor-hover');
    });
});

strongHoverElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-hover-large');
        cursorFollower.classList.add('cursor-hover-large');
    });
    
    element.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-hover-large');
        cursorFollower.classList.remove('cursor-hover-large');
    });
});

// Rotating cursor effect on special elements
rotateElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursorFollower.style.animation = 'rotateAnimation 2s infinite linear';
    });
    
    element.addEventListener('mouseleave', () => {
        cursorFollower.style.animation = '';
    });
});

// Magnetic effect on interactive elements
magneticElements.forEach(element => {
    element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const elementCenterX = rect.left + rect.width / 2;
        const elementCenterY = rect.top + rect.height / 2;
        
        // Calculate distance from mouse to center of element
        const distanceX = e.clientX - elementCenterX;
        const distanceY = e.clientY - elementCenterY;
        
        // Calculate magnetic pull (stronger when closer to center)
        const magneticPullX = distanceX * 0.3;
        const magneticPullY = distanceY * 0.3;
        
        // Apply magnetic effect
        element.style.transform = `translate(${magneticPullX}px, ${magneticPullY}px)`;
    });
    
    element.addEventListener('mouseleave', () => {
        // Reset position when mouse leaves
        element.style.transform = 'translate(0px, 0px)';
    });
});

// Parallax Effect on Scroll
function parallaxEffect() {
    const parallaxElements = document.querySelectorAll('.parallax-element');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-speed') || 0.3;
            const yPos = -(scrollY * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Mouse-based Parallax Effect
function mouseParallax() {
    const container = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const yearTag = document.querySelector('.year-tag');
    const synergyItems = document.querySelectorAll('.synergy-item');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Add pulse animation to year tag
    if (yearTag) {
        yearTag.addEventListener('mouseenter', () => {
            yearTag.style.animation = 'pulseAnimation 1.5s infinite';
        });
        
        yearTag.addEventListener('mouseleave', () => {
            yearTag.style.animation = '';
        });
    }
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        // Calculate position relative to center of screen
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const offsetX = (mouseX - centerX) / 50;
        const offsetY = (mouseY - centerY) / 50;
        
        // Apply to hero content with enhanced effect
        if (heroContent) {
            heroContent.style.transform = `translate(${offsetX * -0.5}px, ${offsetY * -0.5}px)`;
        }
        
        // Apply to synergy items with different intensities
        synergyItems.forEach((item, index) => {
            const intensity = 0.2 + (index * 0.1);
            item.style.transform = `translate(${offsetX * intensity}px, ${offsetY * intensity}px)`;
        });
        
        // Apply subtle effect to gallery items
        galleryItems.forEach((item, index) => {
            const intensity = 0.1 + (index * 0.05);
            const currentTransform = item.style.transform;
            // Preserve scroll-based transform if it exists
            if (currentTransform && currentTransform.includes('translateY')) {
                const yTransform = currentTransform.match(/translateY\(([^)]+)\)/)[1];
                item.style.transform = `translateY(${yTransform}) translate(${offsetX * intensity}px, ${offsetY * intensity}px)`;
            } else {
                item.style.transform = `translate(${offsetX * intensity}px, ${offsetY * intensity}px)`;
            }
        });
    });
}

parallaxEffect();
mouseParallax();

// Scroll Header Effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
    
    if (navLinks.classList.contains('active')) {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '80px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.backgroundColor = '#fff';
        navLinks.style.padding = '20px';
        navLinks.style.boxShadow = '0 10px 15px rgba(0, 0, 0, 0.1)';
    } else {
        navLinks.style.display = '';
    }
});

// Scroll Animation for Sections
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    const synergySections = document.querySelectorAll('.synergy-item');
    
    const observerOptions = {
        root: null,
        rootMargin: '-100px 0px',
        threshold: 0.15
    };
    
    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scrolled');
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    // Synergy items fade in animation
    const synergyObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        root: null,
        rootMargin: '-50px 0px',
        threshold: 0.1
    });
    
    synergySections.forEach(item => {
        synergyObserver.observe(item);
    });
});

// Scroll Indicator with enhanced interaction
const scrollIndicator = document.querySelector('.scroll-indicator');

if (scrollIndicator) {
    // Add hover effect
    scrollIndicator.addEventListener('mouseenter', () => {
        scrollIndicator.style.animation = 'pulseAnimation 1.5s infinite';
    });
    
    scrollIndicator.addEventListener('mouseleave', () => {
        scrollIndicator.style.animation = 'fadeIn 1s forwards';
    });
    
    // Add click navigation
    scrollIndicator.addEventListener('click', () => {
        const designTrendSection = document.querySelector('.design-trend');
        if (designTrendSection) {
            // Add visual feedback on click
            scrollIndicator.style.transform = 'translateX(-50%) scale(0.9)';
            setTimeout(() => {
                scrollIndicator.style.transform = 'translateX(-50%)';
            }, 200);
            
            designTrendSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Exhibition Gallery Interaction
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        // Modal or detailed view logic would go here
        console.log('Exhibition item clicked');
        // For a real implementation, you would show a modal with more details
    });
});

// Language Selector
const languageSelector = document.querySelector('.language-selector');

if (languageSelector) {
    const languageOptions = languageSelector.querySelectorAll('a');
    
    languageOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.preventDefault();
            const selectedLang = option.getAttribute('data-lang');
            console.log(`Language changed to: ${selectedLang}`);
            // In a real implementation, you would change the language of the site
            // Now handling English and Bangla instead of Korean
            
            // Update active state
            languageOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
        });
    });
}

// Scroll Animation
const scrollElements = document.querySelectorAll('.section-header, .about-content, .product-grid, .gallery-container, .contact-container');

const elementInView = (el, percentageScroll = 100) => {
    const elementTop = el.getBoundingClientRect().top;
    const elementHeight = el.getBoundingClientRect().height;
    const windowHeight = window.innerHeight;
    
    const threshold = (windowHeight - (elementHeight * (percentageScroll / 100))) / 2;
    
    return elementTop <= threshold;
};

const displayScrollElement = (element) => {
    element.classList.add('scrolled');
};

const hideScrollElement = (element) => {
    element.classList.remove('scrolled');
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 100)) {
            displayScrollElement(el);
        } else {
            hideScrollElement(el);
        }
    });
};

// Add scroll animation styles
scrollElements.forEach((el) => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.5s ease-in-out, transform 0.5s ease-in-out';
    el.style.transform = 'translateY(20px)';
});

document.addEventListener('scroll', () => {
    handleScrollAnimation();
});

// 3D Destination Cards Effect
function initDestinationCards() {
    const cards = document.querySelectorAll('.destination-card');
    
    cards.forEach(card => {
        // Create 3D effect on hover
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const angleX = (y - centerY) / 10;
            const angleY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale3d(1.05, 1.05, 1.05)`;
            card.style.transition = 'transform 0.1s';
            
            // Add dynamic shadow
            card.style.boxShadow = `${-angleY/3}px ${angleX/3}px 30px rgba(0,0,0,0.5)`;
        });
        
        // Reset on mouse leave
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            card.style.transition = 'transform 0.5s, box-shadow 0.5s';
            card.style.boxShadow = '0 5px 15px rgba(0,0,0,0.3)';
        });
        
        // Add click animation
        card.addEventListener('mousedown', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(0.95, 0.95, 0.95)';
        });
        
        card.addEventListener('mouseup', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1.05, 1.05, 1.05)';
        });
    });
}

// Add animated travel icons to About Me section
function initTravelIcons() {
    const synergyItems = document.querySelectorAll('.synergy-item');
    
    // Icons for each synergy item
    const icons = [
        '<i class="fas fa-route fa-3x"></i>',
        '<i class="fas fa-camera fa-3x"></i>',
        '<i class="fas fa-globe-americas fa-3x"></i>'
    ];
    
    synergyItems.forEach((item, index) => {
        // Create icon container
        const iconContainer = document.createElement('div');
        iconContainer.className = 'travel-icon';
        iconContainer.innerHTML = icons[index % icons.length];
        
        // Insert icon at the beginning of the item
        item.insertBefore(iconContainer, item.firstChild);
        
        // Add hover animation
        item.addEventListener('mouseenter', () => {
            iconContainer.classList.add('icon-pulse');
        });
        
        item.addEventListener('mouseleave', () => {
            iconContainer.classList.remove('icon-pulse');
        });
    });
}

// Initialize 3D rotating cube for About Me section
function init3DCube() {
    const cubeContainer = document.querySelector('.cube-container');
    if (!cubeContainer) return;
    
    // Add mouse interaction to control cube rotation
    cubeContainer.addEventListener('mousemove', (e) => {
        const cube = document.querySelector('.cube');
        if (!cube) return;
        
        const rect = cubeContainer.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        const rotateY = (mouseX - centerX) / 10;
        const rotateX = (centerY - mouseY) / 10;
        
        cube.style.transform = `translateZ(-100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    // Reset rotation when mouse leaves
    cubeContainer.addEventListener('mouseleave', () => {
        const cube = document.querySelector('.cube');
        if (!cube) return;
        
        cube.style.transform = 'translateZ(-100px) rotateX(0deg) rotateY(0deg)';
        cube.style.animation = 'cube-rotate 20s infinite linear';
    });
    
    // Pause animation on hover
    cubeContainer.addEventListener('mouseenter', () => {
        const cube = document.querySelector('.cube');
        if (!cube) return;
        
        cube.style.animation = 'none';
    });
}

// Initialize particles background for About Me section
function initParticles() {
    if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#4da6ff'
                },
                shape: {
                    type: 'circle',
                    stroke: {
                        width: 0,
                        color: '#000000'
                    },
                },
                opacity: {
                    value: 0.5,
                    random: true,
                },
                size: {
                    value: 3,
                    random: true,
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#4da6ff',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: true,
                    out_mode: 'out',
                    bounce: false,
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }
}

// Initialize all animations
document.addEventListener('DOMContentLoaded', () => {
    handleScrollAnimation();
    initDestinationCards();
    initTravelIcons();
    init3DCube();
    initParticles();
    
    // Form submission handling
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
    
    // Comment form handling
    const commentForm = document.querySelector('.comment-form form');
    const commentsContainer = document.querySelector('.comments-container');

    if (commentForm) {
        commentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const nameInput = commentForm.querySelector('#name');
            const emailInput = commentForm.querySelector('#email');
            const commentInput = commentForm.querySelector('#comment');
            
            if (nameInput && commentInput && commentsContainer) {
                // Create new comment element
                const newComment = document.createElement('div');
                newComment.className = 'comment';
                
                // Get current date
                const currentDate = new Date();
                const formattedDate = currentDate.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                });
                
                // Set comment HTML
                newComment.innerHTML = `
                    <div class="comment-header">
                        <span class="comment-author">${nameInput.value}</span>
                        <span class="comment-date">${formattedDate}</span>
                    </div>
                    <div class="comment-body">
                        <p>${commentInput.value}</p>
                    </div>
                `;
                
                // Add comment to container
                commentsContainer.prepend(newComment);
                
                // Reset form
                commentForm.reset();
                
                // Show success message
                alert('Thank you for your comment!');
            }
        });
    }
    
    // Gallery 3D Carousel
    const galleryItems = document.querySelectorAll('.gallery-item');
    const galleryContainer = document.querySelector('.exhibition-gallery');
    
    // Set background images for gallery items
    galleryItems.forEach((item, index) => {
        const imagePath = item.getAttribute('data-image');
        if (imagePath) {
            // Use absolute path from root to ensure images load correctly
            const absoluteImagePath = `/images/${imagePath}`;
            
            // Force the background image to be set with !important
            item.style.setProperty('background-image', `url('${absoluteImagePath}')`, 'important');
            
            // Add a data attribute to track if image is loaded
            item.setAttribute('data-loaded', 'true');
            
            // Create an image element to check if the image exists
            const img = new Image();
            img.onload = function() {
                // Image exists and loaded successfully
                console.log(`Image loaded successfully: ${imagePath}`);
                // Ensure the image is visible
                item.style.setProperty('opacity', '1', 'important');
            };
            img.onerror = function() {
                // Try relative path as fallback
                console.warn(`Failed with absolute path, trying relative path: ${imagePath}`);
                const relativeImagePath = `images/${imagePath}`;
                item.style.setProperty('background-image', `url('${relativeImagePath}')`, 'important');
                
                // Create another image to check the relative path
                const imgRelative = new Image();
                imgRelative.onload = function() {
                    console.log(`Image loaded successfully with relative path: ${relativeImagePath}`);
                    item.style.setProperty('opacity', '1', 'important');
                };
                imgRelative.onerror = function() {
                    // Both paths failed, use a fallback
                    console.error(`Failed to load image: ${imagePath}`);
                    item.style.setProperty('background-image', 'linear-gradient(45deg, #333, #111)', 'important');
                    item.classList.add('image-error');
                };
                imgRelative.src = relativeImagePath;
            };
            img.src = absoluteImagePath;
        } else {
            // No image path provided, use a gradient fallback
            item.style.setProperty('background-image', 'linear-gradient(45deg, #333, #111)', 'important');
        }
    });
    
    // Initialize positions with enhanced 3D effect
    function setInitialPositions() {
        galleryItems.forEach((item, index) => {
            // Set initial positions based on index with improved spacing and rotation
            switch (index % 6) {
                case 0:
                    item.style.transform = 'translateX(-450px) translateZ(-150px) rotateY(25deg) translateY(10px)';
                    item.style.opacity = '0.7';
                    item.style.zIndex = '1';
                    break;
                case 1:
                    item.style.transform = 'translateX(-250px) translateZ(-75px) rotateY(15deg) translateY(-5px)';
                    item.style.opacity = '0.85';
                    item.style.zIndex = '2';
                    break;
                case 2:
                    item.style.transform = 'translateZ(50px) scale(1.1) translateY(0)';
                    item.style.opacity = '1';
                    item.style.zIndex = '5';
                    break;
                case 3:
                    item.style.transform = 'translateX(250px) translateZ(-75px) rotateY(-15deg) translateY(-5px)';
                    item.style.opacity = '0.85';
                    item.style.zIndex = '2';
                    break;
                case 4:
                    item.style.transform = 'translateX(450px) translateZ(-150px) rotateY(-25deg) translateY(10px)';
                    item.style.opacity = '0.7';
                    item.style.zIndex = '1';
                    break;
                case 5:
                    item.style.transform = 'translateX(650px) translateZ(-200px) rotateY(-30deg) translateY(15px)';
                    item.style.opacity = '0.6';
                    item.style.zIndex = '0';
                    break;
            }
            
            // Force visibility with a slight delay for smoother loading
            setTimeout(() => {
                item.style.setProperty('opacity', item.style.opacity, 'important');
                
                // Create a separate element for the floating animation
                if (!item.querySelector('.floating-effect')) {
                    const floatingEffect = document.createElement('div');
                    floatingEffect.className = `floating-effect float-type-${index % 3 + 1}`;
                    item.appendChild(floatingEffect);
                }
            }, 200);
        });
    }
    
    // Rotate carousel with enhanced animation
    function rotateCarousel(direction) {
        // Store current positions
        const positions = [];
        galleryItems.forEach(item => {
            positions.push({
                transform: item.style.transform,
                opacity: item.style.opacity,
                zIndex: item.style.zIndex,
                animation: item.style.animation
            });
        });
        
        // Temporarily pause animations during transition
        galleryItems.forEach(item => {
            item.style.animation = 'none';
        });
        
        // Update positions based on direction with smooth transition
        galleryItems.forEach((item, index) => {
            let newIndex;
            if (direction === 'left') {
                newIndex = (index + 1) % galleryItems.length;
            } else {
                newIndex = (index - 1 + galleryItems.length) % galleryItems.length;
            }
            
            // Apply transition with slight delay for cascade effect
            setTimeout(() => {
                item.style.transform = positions[newIndex].transform;
                item.style.opacity = positions[newIndex].opacity;
                item.style.zIndex = positions[newIndex].zIndex;
                
                // Force opacity with !important
                item.style.setProperty('opacity', positions[newIndex].opacity, 'important');
            }, index * 50);
        });
        
        // Restore floating effects after transition completes
        setTimeout(() => {
            galleryItems.forEach((item, index) => {
                // Get the floating effect element
                const floatingEffect = item.querySelector('.floating-effect');
                if (floatingEffect) {
                    // Update the class based on the new position
                    const floatTypeClass = `float-type-${index % 3 + 1}`;
                    floatingEffect.className = `floating-effect ${floatTypeClass}`;
                }
            });
        }, galleryItems.length * 50 + 500);
    }
    
    // Add navigation buttons
    const prevButton = document.createElement('button');
    prevButton.className = 'gallery-nav prev-button';
    prevButton.innerHTML = '<i class="fas fa-chevron-left"></i>';
    galleryContainer.appendChild(prevButton);
    
    const nextButton = document.createElement('button');
    nextButton.className = 'gallery-nav next-button';
    nextButton.innerHTML = '<i class="fas fa-chevron-right"></i>';
    galleryContainer.appendChild(nextButton);
    
    // Add event listeners
    prevButton.addEventListener('click', () => rotateCarousel('right'));
    nextButton.addEventListener('click', () => rotateCarousel('left'));
    
    // Initialize carousel
    setInitialPositions();
    
    // Gallery item click for lightbox
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imagePath = item.getAttribute('data-image');
            if (imagePath) {
                // Create lightbox with 3D effect
                const lightbox = document.createElement('div');
                lightbox.className = 'lightbox';
                lightbox.innerHTML = `
                    <div class="lightbox-content">
                        <img src="images/${imagePath}" alt="Travel photo">
                        <span class="close-lightbox">&times;</span>
                    </div>
                `;
                
                // Add lightbox to body with animation
                document.body.appendChild(lightbox);
                setTimeout(() => {
                    lightbox.classList.add('active');
                }, 10);
                
                // Prevent scrolling
                document.body.style.overflow = 'hidden';
                
                // Close lightbox on click with animation
                lightbox.addEventListener('click', (e) => {
                    if (e.target === lightbox || e.target.className === 'close-lightbox') {
                        lightbox.classList.remove('active');
                        setTimeout(() => {
                            document.body.removeChild(lightbox);
                            document.body.style.overflow = '';
                        }, 300);
                    }
                });
            }
        });
    });
});
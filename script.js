/* =================================================================
 * Q&A ACCORDION LOGIC
 * Handles the show/hide functionality for the FAQ section.
 * ================================================================= */
const qaItems = document.querySelectorAll('.qa-item');
qaItems.forEach(item => {
    const question = item.querySelector('.qa-question');
    const answer = item.querySelector('.qa-answer');
    const toggle = item.querySelector('.qa-toggle');

    question.addEventListener('click', () => {
        const isOpen = answer.style.maxHeight && answer.style.maxHeight !== '0px';

        // Close all other answers
        qaItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.querySelector('.qa-answer').style.maxHeight = '0px';
                otherItem.querySelector('.qa-toggle').textContent = '+';
            }
        });

        // Toggle the clicked answer
        if (isOpen) {
            answer.style.maxHeight = '0px';
            toggle.textContent = '+';
        } else {
            answer.style.maxHeight = answer.scrollHeight + 'px';
            toggle.textContent = '-';
        }
    });
});

/* =================================================================
 * MOBILE MENU LOGIC
 * Toggles the navigation menu on mobile devices.
 * ================================================================= */
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const headerNav = document.querySelector('.header-nav');

if (mobileMenuBtn && headerNav) {
    mobileMenuBtn.addEventListener('click', () => {
        headerNav.classList.toggle('active');
    });

    // Close menu when a link is clicked
    headerNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            headerNav.classList.remove('active');
        });
    });
}

/* =================================================================
 * BANNER ANIMATION LOGIC
 * Creates a seamless, wavy, scrolling text effect for the banner.
 * ================================================================= */
const bannerContent = document.querySelector('.banner-content');

if (bannerContent) {
    // -----------------------------------------------------------------
    // 1. DUPLICATE CONTENT FOR SEAMLESS SCROLLING
    // -----------------------------------------------------------------
    const baseItems = Array.from(bannerContent.children);
    for (let i = 0; i < 10; i++) {
        baseItems.forEach(item => bannerContent.appendChild(item.cloneNode(true)));
    }

    // -----------------------------------------------------------------
    // 2. SPLIT TEXT INTO INDIVIDUAL CHARACTERS
    // This allows each character to be animated independently.
    // -----------------------------------------------------------------
    const allItems = Array.from(bannerContent.children);
    allItems.forEach(item => {
        const text = item.textContent;
        item.textContent = '';
        [...text].forEach(char => {
            const span = document.createElement('span');
            span.textContent = char;
            span.classList.add('char');
            span.style.display = 'inline-block';
            span.style.whiteSpace = 'pre';
            item.appendChild(span);
        });
    });

    // -----------------------------------------------------------------
    // 3. CLONE AGAIN FOR THE INFINITE LOOP EFFECT
    // -----------------------------------------------------------------
    const bannerItems = Array.from(bannerContent.children);
    bannerItems.forEach(item => {
        const clone = item.cloneNode(true);
        bannerContent.appendChild(clone);
    });

    // Cache all items (originals + clones) for the animation loop
    const allBannerChars = Array.from(bannerContent.querySelectorAll('.char'));

    // -----------------------------------------------------------------
    // 4. ANIMATION VARIABLES
    // -----------------------------------------------------------------
    let scrollPos = 0;
    const speed = 1; // Adjust speed (pixels per frame)

    let originalWidth = 0;
    let itemOffsets = [];
    let waveFreq = 0.01;
    // -----------------------------------------------------------------
    // 5. INITIALIZATION & RESIZE HANDLING
    // -----------------------------------------------------------------

    function initBanner() {
        // Calculate total width of the scrolling content (half of the duplicated total)
        originalWidth = bannerContent.scrollWidth / 2;

        // Cache the horizontal offset of each char relative to the container
        const containerRect = bannerContent.getBoundingClientRect();
        itemOffsets = allBannerChars.map(char => {
            return char.getBoundingClientRect().left - containerRect.left;
        });

        // Calculate a wave frequency that ensures the wave matches up perfectly when the loop resets
        // We need: (originalWidth * freq) to be a multiple of 2 * PI
        const desiredFreq = 0.01;
        let cycles = Math.round((originalWidth * desiredFreq) / (2 * Math.PI));
        if (cycles < 1) cycles = 1;
        waveFreq = (cycles * 2 * Math.PI) / originalWidth;
    }

    // Initialize dimensions
    initBanner();
    window.addEventListener('resize', initBanner);
    window.addEventListener('load', initBanner);

    // -----------------------------------------------------------------
    // 6. ANIMATION LOOP
    // This function runs on every frame to update the banner's position.
    // -----------------------------------------------------------------
    function animateBanner() {
        scrollPos -= speed;
        // Reset position when the first set of content has scrolled completely out
        if (Math.abs(scrollPos) >= originalWidth) {
            scrollPos = 0;
        }

        // Use translate3d for hardware acceleration
        bannerContent.style.transform = `translate3d(${scrollPos}px, 0, 0)`;

        // Add wavy effect to children
        allBannerChars.forEach((child, index) => {
            // Calculate Y based on the visual X position for a seamless ripple
            const currentX = itemOffsets[index] + scrollPos;
            const yPos = Math.sin(currentX * waveFreq) * 10;
            // Use translate3d to promote to a new layer for smoother rendering and to prevent pixelation.
            child.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });

        requestAnimationFrame(animateBanner);
    }
    animateBanner();
}
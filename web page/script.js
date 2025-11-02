document.addEventListener('DOMContentLoaded', () => {
    const welcomeMessage = document.getElementById('welcome-message');
    const tagline = document.querySelector('.tagline');
    const scrollArrow = document.querySelector('.scroll-down-arrow');
    const serviceBoxes = document.querySelectorAll('.service-box');
    const portfolioSection = document.getElementById('portfolio');
    const currentFilterText = document.getElementById('current-filter-text');
    
    const slideshowContainer = document.getElementById('slideshow-container');
    const videoGrid = document.getElementById('video-grid');

    let slideIndex = 0;
    let slideshowTimer;

    // --- 1. DATA STRUCTURE FOR ALL SHOWCASES ---
    
    const portfolioData = {
        wedding: {
            images: [
                { src: 'assets/wedding1.jpg', alt: 'Elegant Wedding Ceremony' },
                { src: 'assets/wedding2.jpg', alt: 'Candid Couple Shot' },
                { src: 'assets/wedding3.jpg', alt: 'Reception Decor' },
                { src: 'assets/wedding4.jpg', alt: 'Bridal Portrait' },
            ],
            videos: [
                { url: 'https://youtu.be/L7JYDOKIf_U', title: 'Wedding Highlight Film' },
                { url: 'https://youtu.be/yhZiQEcCgUE', title: 'Full Ceremony Video' },
            ],
        },
        corporate: {
            images: [
                { src: 'assets/corporate1.jpg', alt: 'Conference Keynote Speaker' },
                { src: 'assets/corporate2.jpg', alt: 'Team Building Event' },
                { src: 'assets/corporate3.jpg', alt: 'Product Launch' },
            ],
            videos: [
                { url: 'https://youtu.be/P_R31J51n2g', title: 'Corporate Event Recap' },
            ],
        },
        birthday: {
            images: [
                { src: 'assets/birthday1.jpg', alt: 'Birthday Cake Cutting' },
                { src: 'assets/birthday2.jpg', alt: 'Family Portrait' },
                { src: 'assets/birthday3.jpg', alt: 'Party Setup' },
            ],
            videos: [
                { url: 'https://youtu.be/m6m2992jYdY', title: 'Sweet Sixteen Celebration' },
            ],
        },
        prewedding: {
            images: [
                { src: 'assets/prewedding1.jpg', alt: 'Romantic Sunset Shoot' },
                { src: 'assets/prewedding2.jpg', alt: 'Nature Themed Shoot' },
                { src: 'assets/prewedding3.jpg', alt: 'Urban Location Shoot' },
                { src: 'assets/prewedding4.jpg', alt: 'Candid Moments' },
            ],
            videos: [
                { url: 'https://youtu.be/o-4QW_h9b-o', title: 'Pre-Wedding Love Story' },
            ],
        },
        ceremony: {
            images: [
                { src: 'assets/ceremony1.jpg', alt: 'Rice Ceremony Rituals' },
                { src: 'assets/ceremony2.jpg', alt: 'Baby Portrait' },
                { src: 'assets/ceremony3.jpg', alt: 'Family Group Photo' },
            ],
            videos: [
                { url: 'https://youtu.be/54L3A78b9vP', title: 'Annaprashan Highlight' },
            ],
        },
        other: {
            images: [
                { src: 'assets/other1.jpg', alt: 'Generic Event Photo 1' },
                { src: 'assets/other2.jpg', alt: 'Generic Event Photo 2' },
            ],
            videos: [
                { url: 'https://youtu.be/c1z1g78v9mK', title: 'Miscellaneous Events Reel' },
            ],
        },
    };

    // --- 2. DYNAMIC CONTENT GENERATION FUNCTIONS ---

    function getYouTubeThumbnail(url) {
        const videoId = url.split('/').pop();
        return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    }

    function populateSlideshow(images) {
        slideshowContainer.innerHTML = ''; 
        
        images.forEach(image => {
            const img = document.createElement('img');
            img.src = image.src;
            img.alt = image.alt;
            img.classList.add('showcase-image', 'my-slide');
            slideshowContainer.appendChild(img);
        });
        
        const newSlides = slideshowContainer.querySelectorAll('.my-slide');
        if (newSlides.length > 0) {
            startSlideshow(newSlides);
        } else {
            slideshowContainer.innerHTML = '<p class="text-center" style="padding: 50px;">No image highlights available for this category yet.</p>';
            clearTimeout(slideshowTimer);
        }
    }
    
    function populateVideoGrid(videos) {
        videoGrid.innerHTML = '';
        
        if (videos.length === 0) {
            videoGrid.innerHTML = '<p class="text-center" style="padding: 20px;">No video examples available for this category yet.</p>';
            return;
        }

        videos.forEach((video, index) => {
            const thumbnailURL = getYouTubeThumbnail(video.url);
            
            const link = document.createElement('a');
            link.href = video.url;
            link.target = '_blank';
            link.classList.add('video-thumbnail-link');
            
            link.innerHTML = `
                <div class="video-thumbnail" style="background-image: url('${thumbnailURL}');">
                    <i class="fas fa-play-circle fa-3x"></i>
                </div>
                <p>${video.title}</p>
            `;
            
            videoGrid.appendChild(link);
            
            setTimeout(() => {
                link.classList.add('show');
            }, 100 + (index * 150)); 
        });
    }

    // --- 3. SLIDESHOW ANIMATION LOGIC ---

    let currentSlides;

    function showSlides() {
        if (!currentSlides || currentSlides.length === 0) return;

        currentSlides.forEach(slide => {
            slide.style.display = 'none';
            slide.classList.remove('fade-in-slide'); 
        });

        slideIndex++;
        if (slideIndex > currentSlides.length) {
            slideIndex = 1; 
        }

        const currentSlide = currentSlides[slideIndex - 1];
        if (currentSlide) {
            currentSlide.style.display = 'block';
            void currentSlide.offsetWidth; 
            currentSlide.classList.add('fade-in-slide');
        }
        
        slideshowTimer = setTimeout(showSlides, 4000); 
    }

    function startSlideshow(slides) {
        clearTimeout(slideshowTimer); 
        currentSlides = slides;
        slideIndex = 0; 
        showSlides();
    }
    
    // --- 4. INITIAL ANIMATIONS & EVENT LISTENERS ---
    
    setTimeout(() => {
        welcomeMessage.style.opacity = '1';
        welcomeMessage.style.transition = 'opacity 1s ease-in';
        tagline.style.opacity = '1';
    }, 1000);

    setTimeout(() => {
        scrollArrow.style.opacity = '1';
    }, 2500);

    // SERVICE BOX CLICK HANDLER (Main Logic)
    serviceBoxes.forEach(box => {
        box.addEventListener('click', (e) => {
            const categoryKey = e.currentTarget.getAttribute('data-target');
            const categoryName = e.currentTarget.querySelector('h3').textContent;
            
            const data = portfolioData[categoryKey];

            if (!data) {
                console.error(`No portfolio data found for category: ${categoryKey}`);
                return;
            }

            populateSlideshow(data.images);
            populateVideoGrid(data.videos);

            portfolioSection.classList.remove('hidden');

            currentFilterText.textContent = categoryName;

            document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // CONTACT BUTTON: REMOVED EVENT LISTENER - LINK HANDLES NAVIGATION.
    // document.getElementById('contact-btn').addEventListener('click', () => {
    //     alert("Thank you for your enquiry! We will be in touch shortly.");
    // });
});
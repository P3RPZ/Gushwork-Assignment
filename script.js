document.addEventListener('DOMContentLoaded', () => {

    /* Mobile Menu Toggle */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNavOverlay = document.getElementById('mobileNav');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        mobileNavOverlay.classList.toggle('active');
        document.body.style.overflow = mobileNavOverlay.classList.contains('active') ? 'hidden' : '';
    });

    document.querySelectorAll('.mobile-nav a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            mobileNavOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    /* Sticky Header */
    const header = document.getElementById('mainHeader');
    const threshold = window.innerHeight * 0.8;
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        if (currentScrollY > threshold) {
            header.classList.add('is-sticky');
            header.classList.toggle('show', currentScrollY > lastScrollY);
        } else {
            header.classList.remove('is-sticky', 'show');
        }
        lastScrollY = currentScrollY;
    });

    /* Image Carousel */
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const indicators = document.querySelectorAll('.indicator');
    const thumbnails = document.querySelectorAll('.thumbnail-btn');
    let currentSlide = 0;

    function showSlide(index) {
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        slides.forEach((slide, i) => {
            const isActive = i === currentSlide;
            slide.classList.toggle('active', isActive);
            if (indicators[i]) indicators[i].classList.toggle('active', isActive);
            if (thumbnails[i]) thumbnails[i].classList.toggle('active', isActive);
        });

        hideZoom();
    }

    prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
    nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    indicators.forEach((indicator, i) => indicator.addEventListener('click', () => showSlide(i)));
    thumbnails.forEach((thumb, i) => thumb.addEventListener('click', () => showSlide(i)));

    /* Image Zoom on Hover */
    const carouselContainer = document.getElementById('heroCarousel');
    const zoomResult = document.getElementById('globalZoomResult');
    const carouselTrack = document.getElementById('carouselTrack');
    const zoomLevel = 2.5;

    function hideZoom() {
        zoomResult.classList.remove('show');
        carouselContainer.classList.remove('is-zooming');
        document.querySelectorAll('.zoom-lens').forEach(l => l.style.display = 'none');
    }

    carouselTrack.addEventListener('mouseenter', () => {
        if (window.innerWidth <= 1024) return;
        const activeSlide = document.querySelector('.carousel-slide.active');
        if (!activeSlide) return;
        const img = activeSlide.querySelector('.zoom-image');
        const lens = activeSlide.querySelector('.zoom-lens');
        if (!img || !lens) return;

        zoomResult.style.backgroundImage = `url("${img.src}")`;
        zoomResult.style.backgroundSize = `${img.width * zoomLevel}px ${img.height * zoomLevel}px`;
        lens.style.display = 'block';
        zoomResult.classList.add('show');
        carouselContainer.classList.add('is-zooming');
    });

    carouselTrack.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 1024) return;
        const activeSlide = document.querySelector('.carousel-slide.active');
        if (!activeSlide) return;
        const img = activeSlide.querySelector('.zoom-image');
        const lens = activeSlide.querySelector('.zoom-lens');
        if (!img || !lens || lens.style.display === 'none') return;

        const rect = img.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;

        const lensWidth = zoomResult.offsetWidth / zoomLevel;
        const lensHeight = zoomResult.offsetHeight / zoomLevel;
        lens.style.width = `${lensWidth}px`;
        lens.style.height = `${lensHeight}px`;

        x = Math.min(Math.max(x, lensWidth / 2), img.width - lensWidth / 2);
        y = Math.min(Math.max(y, lensHeight / 2), img.height - lensHeight / 2);

        lens.style.left = `${x - lensWidth / 2}px`;
        lens.style.top = `${y - lensHeight / 2}px`;
        zoomResult.style.backgroundPosition = `${-(x * zoomLevel - zoomResult.offsetWidth / 2)}px ${-(y * zoomLevel - zoomResult.offsetHeight / 2)}px`;
    });

    carouselTrack.addEventListener('mouseleave', hideZoom);

    /* FAQ Accordion */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answerDiv = item.querySelector('.faq-answer');

        if (item.classList.contains('active') && answerDiv) {
            answerDiv.style.maxHeight = answerDiv.scrollHeight + 'px';
        }

        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            faqItems.forEach(other => {
                other.classList.remove('active');
                const ans = other.querySelector('.faq-answer');
                if (ans) ans.style.maxHeight = null;
            });

            if (!isActive) {
                item.classList.add('active');
                answerDiv.style.maxHeight = answerDiv.scrollHeight + 'px';
            }
        });
    });

    /* Drag-to-Scroll helper (shared by Applications and Testimonials) */
    function makeDraggable(track) {
        let isDown = false, startX, scrollLeft;

        track.addEventListener('mousedown', (e) => {
            isDown = true;
            track.style.cursor = 'grabbing';
            startX = e.pageX - track.offsetLeft;
            scrollLeft = track.scrollLeft;
        });
        track.addEventListener('mouseleave', () => { isDown = false; track.style.cursor = 'grab'; });
        track.addEventListener('mouseup', () => { isDown = false; track.style.cursor = 'grab'; });
        track.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - track.offsetLeft;
            track.scrollLeft = scrollLeft - (x - startX) * 2;
        });
    }

    /* Applications Track */
    const appTrack = document.getElementById('appTrack');
    const appPrev = document.getElementById('appPrev');
    const appNext = document.getElementById('appNext');

    if (appTrack && appPrev && appNext) {
        const scrollAmount = 374; // card width + gap
        appNext.addEventListener('click', () => appTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' }));
        appPrev.addEventListener('click', () => appTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' }));
        makeDraggable(appTrack);

        appTrack.querySelectorAll('.app-card').forEach(card => {
            card.addEventListener('click', () => {
                appTrack.querySelectorAll('.app-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
            });
        });
    }

    /* Manufacturing Process Tabs */
    const processTabs = document.querySelectorAll('.process-tab');
    processTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            processTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    /* Testimonials Track */
    const testiTrack = document.getElementById('testiTrack');
    if (testiTrack) makeDraggable(testiTrack);

    /* Datasheet & Quote Modals */
    function bindModal(modalId, openIds, closeId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        const open = () => { modal.classList.add('is-open'); document.body.style.overflow = 'hidden'; };
        const close = () => { modal.classList.remove('is-open'); document.body.style.overflow = ''; };

        openIds.forEach(id => {
            const btn = document.getElementById(id);
            if (btn) btn.addEventListener('click', open);
        });

        const closeBtn = document.getElementById(closeId);
        if (closeBtn) closeBtn.addEventListener('click', close);

        modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
        });
    }

    bindModal('datasheetModal', ['openDatasheetModal'], 'closeDatasheetModal');
    bindModal('quoteModal', ['openQuoteModal', 'openQuoteModalHero'], 'closeQuoteModal');
});

/* Form submit handlers */
function handleDatasheetSubmit(e) {
    e.preventDefault();
    alert(`Thank you! The catalogue will be sent to: ${document.getElementById('modalEmail').value}`);
    document.getElementById('datasheetModal').classList.remove('is-open');
    document.body.style.overflow = '';
    e.target.reset();
}

function handleQuoteSubmit(e) {
    e.preventDefault();
    alert('Thank you! We will call you back shortly.');
    document.getElementById('quoteModal').classList.remove('is-open');
    document.body.style.overflow = '';
    e.target.reset();
}

const ctaButton = document.getElementById('cta-btn');

ctaButton.addEventListener('click', () => {
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth'
    });
});

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 50) {
        navbar.style.background = '#ffffff';
        navbar.style.padding = '15px 10%';
    } else {
        navbar.style.padding = '20px 10%';
    }
});

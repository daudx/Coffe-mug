document.addEventListener('DOMContentLoaded', () => {
    // Buy Now Button Handler
    const buyNowBtn = document.getElementById('buyNowBtn');
    
    buyNowBtn.addEventListener('click', () => {
        // Add a simple animation effect
        buyNowBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            buyNowBtn.style.transform = 'scale(1)';
            alert('Thank you for your interest! This feature is coming soon. Please order via WhatsApp for now.');
        }, 150);
    });

    // 3D Tilt Effect for Product Image
    const container = document.querySelector('.image-wrapper');
    const img = document.querySelector('.product-image');

    container.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = container.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;

        const moveX = (x - 0.5) * 20; // Maximum rotation in degrees
        const moveY = (y - 0.5) * 20;

        img.style.transform = `rotateY(${moveX}deg) rotateX(${-moveY}deg) scale(1.05)`;
    });

    container.addEventListener('mouseleave', () => {
        img.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
    });
});

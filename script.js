document.addEventListener('DOMContentLoaded', () => {

    // Gold rate animation
    const animateValue = (id, start, end, duration) => {
        const obj = document.getElementById(id);
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const current = Math.floor(progress * (end - start) + start);
            obj.innerHTML = `₹${current.toLocaleString()}`;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };

    // Animate rates on load (Actual Chennai rates for March 7, 2026)
    animateValue('gold-rate-24k', 10000, 16320, 1500);
    animateValue('gold-rate-22k', 10000, 14960, 1800);
    animateValue('silver-rate', 200, 290, 2000);

    // Update the 'Last Updated' timestamp dynamically to current time
    const now = new Date();
    const timeString = now.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }) +
        ', ' + now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const updateEl = document.getElementById('update-time');
    if (updateEl) updateEl.innerText = timeString;

    // Scroll revealed navigation background
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 1)';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            header.style.padding = '15px 5%';
        } else {
            header.style.background = 'rgba(255, 253, 245, 0.95)';
            header.style.boxShadow = 'none';
            header.style.padding = '20px 5%';
        }
    });

    // Simple scroll reveal
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.collection-card, .about-content, .about-image').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = '0.8s ease-out';
        observer.observe(el);
    });

    // Tamil Welcome Alert (Greeting in heart of Salem)
    const hours = new Date().getHours();
    let greeting = 'வணக்கம்! ராஜம் ஜூவல்லரி உங்களை வரவேற்கிறது!';
    if (hours < 12) greeting = 'காலை வணக்கம்! ராஜம் ஜூவல்லரி உங்களை வரவேற்கிறது!';
    else if (hours < 17) greeting = 'மதிய வணக்கம்! ராஜம் ஜூவல்லரி உங்களை வரவேற்கிறது!';
    else greeting = 'மாலை வணக்கம்! ராஜம் ஜூவல்லரி உங்களை வரவேற்கிறது!';

    // Optionally show or do something with this greeting in future steps.
});

document.addEventListener('DOMContentLoaded', () => {
    /* 
       تأثيرات الظهور عند التمرير 
    */
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };

    // تشغيل عند التمرير
    window.addEventListener('scroll', revealOnScroll);
    
    // تشغيل مرة واحدة عند التحميل
    setTimeout(revealOnScroll, 100);

    /* 
       جلب بيانات الطقس لطنجة 
    */
    const fetchWeather = async () => {
        try {
            const response = await fetch('https://wttr.in/Tangier?format=%C+%t');
            const data = await response.text();
            if (data) {
                if (document.getElementById('weather-desc')) {
                    document.getElementById('weather-desc').innerText = data;
                }
                if (document.getElementById('nav-weather-desc')) {
                    document.getElementById('nav-weather-desc').innerText = data;
                }
            }
        } catch (error) {
            const fallback = 'Tangier, MA';
            if (document.getElementById('weather-desc')) document.getElementById('weather-desc').innerText = fallback;
            if (document.getElementById('nav-weather-desc')) document.getElementById('nav-weather-desc').innerText = fallback;
        }
    };

    // fetchWeather();
});

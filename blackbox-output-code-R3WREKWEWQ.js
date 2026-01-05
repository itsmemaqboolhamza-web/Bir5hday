document.addEventListener('DOMContentLoaded', function() {
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    const page3 = document.getElementById('page3');
    const page4 = document.getElementById('page4');
    const message = document.getElementById('message');
    const celebrateBtn = document.getElementById('celebrate-btn');
    const cake = document.getElementById('cake');
    const letterBox = document.getElementById('letter-box');

    // Page 1: Show fireworks for 10 seconds, then message and button
    setTimeout(() => {
        message.classList.remove('hidden');
        celebrateBtn.classList.remove('hidden');
    }, 10000);

    // Button click: Go to Page 2
    celebrateBtn.addEventListener('click', () => {
        page1.classList.remove('active');
        page2.classList.add('active');
    });

    // Cake click (blow): Go to Page 3
    cake.addEventListener('click', () => {
        page2.classList.remove('active');
        page3.classList.add('active');
    });

    // Letter box click: Go to Page 4
    letterBox.addEventListener('click', () => {
        page3.classList.remove('active');
        page4.classList.add('active');
    });
});
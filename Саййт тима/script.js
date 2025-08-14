document.addEventListener('DOMContentLoaded', function() {
    // Сюрприз-кнопка
    const surpriseBtn = document.getElementById('surprise-btn');
    const surpriseModal = document.getElementById('surprise-modal');
    const closeModal = document.querySelector('.close');
    
    if (surpriseBtn && surpriseModal) {
        surpriseBtn.addEventListener('click', function() {
            surpriseModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            surpriseModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Закрытие модального окна при клике вне его
    window.addEventListener('click', function(e) {
        if (e.target === surpriseModal) {
            surpriseModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Кнопка танцев
    const danceBtn = document.querySelector('.dance-btn');
    if (danceBtn) {
        danceBtn.addEventListener('click', function() {
            const dancingElements = document.querySelectorAll('.dancing-man, .trophy, .icon');
            dancingElements.forEach(el => {
                el.style.animation = 'dance 0.5s infinite';
            });
            
            setTimeout(() => {
                dancingElements.forEach(el => {
                    el.style.animation = '';
                });
            }, 5000);
        });
    }
    
    // Карусель цитат
    const quotes = document.querySelectorAll('.quote');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentQuote = 0;
    
    function showQuote(index) {
        quotes.forEach(quote => quote.classList.remove('active'));
        quotes[index].classList.add('active');
        currentQuote = index;
    }
    
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', function() {
            let newIndex = currentQuote - 1;
            if (newIndex < 0) newIndex = quotes.length - 1;
            showQuote(newIndex);
        });
        
        nextBtn.addEventListener('click', function() {
            let newIndex = currentQuote + 1;
            if (newIndex >= quotes.length) newIndex = 0;
            showQuote(newIndex);
        });
    }
    
    // Автопереключение цитат
    setInterval(() => {
        let newIndex = currentQuote + 1;
        if (newIndex >= quotes.length) newIndex = 0;
        showQuote(newIndex);
    }, 5000);
    
    // Форма цитат
    const quoteForm = document.getElementById('quote-form');
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = this.querySelector('input');
            if (input.value.trim() !== '') {
                alert('Спасибо за новую цитату! Тимур будет рад! 😊');
                input.value = '';
            }
        });
    }
    
    // Пасхалка
    const easterEggBtn = document.getElementById('easter-egg-btn');
    const easterEgg = document.getElementById('easter-egg');
    const closeEgg = document.querySelector('.close-egg');
    
    if (easterEggBtn) {
        easterEggBtn.addEventListener('click', function() {
            easterEgg.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            
            // Добавляем конфетти
            const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
            for (let i = 0; i < 100; i++) {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.borderRadius = '50%';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-10px';
                confetti.style.zIndex = '1002';
                confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
                
                document.body.appendChild(confetti);
                
                // Удаляем конфетти после анимации
                setTimeout(() => {
                    confetti.remove();
                }, 5000);
            }
            
            // Добавляем стили для анимации конфетти
            const style = document.createElement('style');
            style.textContent = `
                @keyframes fall {
                    to {
                        transform: translateY(100vh) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        });
    }
    
    if (closeEgg) {
        closeEgg.addEventListener('click', function() {
            easterEgg.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
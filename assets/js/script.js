// Бургер-меню
const burgerMenu = document.getElementById('burgerMenu');
const nav = document.querySelector('.nav');

burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    nav.classList.toggle('active');
});

// Закрытие меню при клике на ссылку
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        burgerMenu.classList.remove('active');
        nav.classList.remove('active');
    });
});

// Обработка формы
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Получаем данные формы
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        message: document.getElementById('message').value.trim()
    };
    
    // Показываем индикатор загрузки
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.textContent = 'Отправка...';
    submitButton.disabled = true;
    
    try {
        // Отправляем данные в Google Sheets через Apps Script
        const scriptURL = 'https://script.google.com/macros/s/AKfycbzdKwOGcZnwzQPatYVvkPIg3fbId3NWygsb5HratxwMBSRhLW3tt0lf6fLBTK98s5t0/exec';
        
        // Используем GET запрос с параметрами (более надежный способ для Google Apps Script)
        const params = new URLSearchParams({
            name: formData.name,
            email: formData.email,
            message: formData.message
        });
        
        const response = await fetch(`${scriptURL}?${params.toString()}`, {
            method: 'GET',
            mode: 'no-cors'
        });
        
        // Так как mode: 'no-cors' не позволяет прочитать ответ,
        // считаем, что запрос отправлен успешно
        alert('Форма отправлена! Спасибо за обращение.');
        contactForm.reset();
        
    } catch (error) {
        console.error('Ошибка при отправке формы:', error);
        alert('Произошла ошибка при отправке формы. Пожалуйста, попробуйте еще раз.');
    } finally {
        submitButton.textContent = originalButtonText;
        submitButton.disabled = false;
    }
});


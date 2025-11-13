// Функции навигации
function switchTab(tabName) {
    // Скрываем все табы
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Удаляем активный класс с кнопок
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Показываем нужный таб
    const activeTab = document.getElementById(tabName);
    if (activeTab) {
        activeTab.classList.add('active');
    }

    // Помечаем активную кнопку
    if (event && event.target) {
        event.target.classList.add('active');
    }

    // Плавная прокрутка вверх
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    console.log('Информационный портал о Роскомнадзоре инициализирован');
    
    // Обработка формы обратной связи
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    // Добавляем интерактивность к карточкам
    addCardInteractivity();
}

// Обработка отправки формы
function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const subject = form.querySelector('select').value;
    const message = form.querySelector('textarea').value;

    // Валидация
    if (!name || !email || subject === 'Выберите тему' || !message) {
        showNotification('Пожалуйста, заполните все поля', 'warning');
        return;
    }

    // Отправка данных
    console.log('Отправка формы:', {
        name,
        email,
        subject,
        message
    });

    showNotification('✓ Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.', 'success');
    form.reset();
}

// Система уведомлений
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    let bgColor = '#3b82f6'; // info
    if (type === 'success') bgColor = '#10b981';
    if (type === 'warning') bgColor = '#f59e0b';
    if (type === 'error') bgColor = '#ef4444';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${bgColor};
        color: white;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-weight: 500;
        max-width: 400px;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Добавляем стили анимации если они не добавлены
function addAnimationStyles() {
    if (document.getElementById('notification-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Интерактивность карточек
function addCardInteractivity() {
    const cards = document.querySelectorAll('.info-card, .function-card, .contact-card, .structure-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
            this.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.12)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
        });
    });
}

// Поиск по странице
function searchOnPage(query) {
    const content = document.querySelector('.container').textContent;
    const regex = new RegExp(query, 'gi');
    const matches = content.match(regex);
    
    console.log(`Найдено совпадений для "${query}": ${matches ? matches.length : 0}`);
    return matches ? matches.length : 0;
}

// Экспорт информации в JSON
function exportPageData() {
    const data = {
        title: 'Информационный портал о Роскомнадзоре',
        createdAt: new Date().toISOString(),
        sections: {
            info: document.getElementById('info')?.textContent || '',
            functions: document.getElementById('functions')?.textContent || '',
            history: document.getElementById('history')?.textContent || '',
            structure: document.getElementById('structure')?.textContent || '',
            regulations: document.getElementById('regulations')?.textContent || '',
            contacts: document.getElementById('contacts')?.textContent || ''
        }
    };

    const dataStr = JSON.stringify(data, null, 2);
    const link = document.createElement('a');
    link.href = 'data:application/json,' + encodeURIComponent(dataStr);
    link.download = 'roskom_portal_data.json';
    link.click();
    
    showNotification('✓ Данные экспортированы в JSON', 'success');
}

// Печать страницы
function printPage() {
    window.print();
    showNotification('Страница отправлена на печать', 'info');
}

// Генерация содержания (таблица контента)
function generateTableOfContents() {
    const headings = document.querySelectorAll('h2');
    const toc = [];
    
    headings.forEach((heading, index) => {
        toc.push({
            level: 2,
            text: heading.textContent,
            id: heading.parentElement.id
        });
    });
    
    return toc;
}

// Сочетания клавиш
document.addEventListener('keydown', function(e) {
    // Ctrl+1-6 для переключения вкладок
    const tabs = ['info', 'functions', 'history', 'structure', 'regulations', 'contacts'];
    
    if (e.ctrlKey && e.key >= '1' && e.key <= '6') {
        const tabIndex = parseInt(e.key) - 1;
        if (tabs[tabIndex]) {
            e.preventDefault();
            switchTab(tabs[tabIndex]);
            showNotification(`Вкладка: ${tabs[tabIndex]}`, 'info');
        }
    }
    
    // Ctrl+P - печать
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        printPage();
    }
    
    // Ctrl+E - экспорт
    if (e.ctrlKey && e.key === 'e') {
        e.preventDefault();
        exportPageData();
    }
});

// Статистика по составу персонала
function getStaffStatistics() {
    return {
        totalStaff: 'несколько тысяч сотрудников',
        departments: 6,
        regionalOffices: 83,
        federalDistricts: 8,
        mainOffice: 'Москва'
    };
}

// Информация о функциях
function getFunctionInfo(functionName) {
    const functions = {
        'телекоммуникации': 'Лицензирование операторов связи, выдача номеров, контроль качества услуг',
        'безопасность': 'Блокирование опасных сайтов, противодействие терроризму и экстремизму',
        'дети': 'Защита детей от вредоносной информации и опасного контента',
        'интернет': 'Контроль интернет-провайдеров и соблюдение законодательства',
        'сми': 'Выдача лицензий вещателям, контроль содержания программ'
    };
    
    return functions[functionName.toLowerCase()] || 'Информация не найдена';
}

// Инициализация при загрузке
addAnimationStyles();

// Консоль для разработчика
console.log('%cРоскомнадзор - Информационный портал', 'color: #1e3a8a; font-size: 18px; font-weight: bold;');
console.log('%cДобро пожаловать! Доступные команды:', 'color: #666; font-size: 12px;');
console.log('switchTab(tabName) - переключиться на вкладку');
console.log('searchOnPage(query) - поиск по странице');
console.log('exportPageData() - экспорт данных');
console.log('printPage() - печать страницы');
console.log('getStaffStatistics() - статистика персонала');
console.log('getFunctionInfo(name) - информация о функциях');

// Логирование активности
window.addEventListener('click', function(e) {
    const target = e.target;
    if (target.classList.contains('nav-btn')) {
        console.log('Клик по вкладке:', target.textContent);
    }
});

// Проверка браузера
if (!('localStorage' in window)) {
    console.warn('localStorage не доступен');
}

// Версия портала
const portalVersion = '1.0.0';
const lastUpdated = '2024-11-13';
console.log(`Версия портала: ${portalVersion} (обновлено: ${lastUpdated})`);

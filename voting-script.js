// Данные голосования
let votesData = {
    yes: localStorage.getItem('votesYes') ? parseInt(localStorage.getItem('votesYes')) : Math.floor(Math.random() * 100) + 50,
    no: localStorage.getItem('votesNo') ? parseInt(localStorage.getItem('votesNo')) : Math.floor(Math.random() * 100) + 30,
    abstain: localStorage.getItem('votesAbstain') ? parseInt(localStorage.getItem('votesAbstain')) : Math.floor(Math.random() * 100) + 20,
    userVote: localStorage.getItem('userVote') || null
};

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    initializeVoting();
    updateDisplay();
});

function initializeVoting() {
    // Если пользователь уже голосовал, отмечаем его выбор
    if (votesData.userVote) {
        const radio = document.querySelector(`input[value="${votesData.userVote}"]`);
        if (radio) {
            radio.checked = true;
        }
    }

    // Добавляем стили если их нет
    if (!document.getElementById('voting-styles')) {
        const style = document.createElement('style');
        style.id = 'voting-styles';
        style.innerHTML = `
            .voting-widget {
                position: fixed;
                bottom: 20px;
                right: 20px;
                z-index: 10000;
                animation: slideUp 0.5s ease;
            }

            @keyframes slideUp {
                from {
                    transform: translateY(400px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }

            @keyframes slideDown {
                from {
                    opacity: 1;
                    transform: translateY(0);
                }
                to {
                    opacity: 0;
                    transform: translateY(400px);
                }
            }

            .voting-container {
                background: linear-gradient(135deg, #f0f4ff 0%, #e0e7ff 100%);
                border: 2px solid #3b82f6;
                border-radius: 12px;
                padding: 20px;
                width: 320px;
                box-shadow: 0 8px 24px rgba(59, 130, 246, 0.2);
            }

            .bar-theme .voting-container {
                background: linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%);
                border-color: #b8860b;
            }

            .voting-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 15px;
                border-bottom: 2px solid #3b82f6;
                padding-bottom: 10px;
            }

            .bar-theme .voting-header {
                border-bottom-color: #b8860b;
            }

            .voting-header h3 {
                margin: 0;
                color: #1e3a8a;
                font-size: 1.1em;
            }

            .bar-theme .voting-header h3 {
                color: #b8860b;
            }

            .close-btn {
                background: none;
                border: none;
                font-size: 1.3em;
                cursor: pointer;
                color: #3b82f6;
                padding: 0 5px;
                transition: all 0.3s ease;
            }

            .bar-theme .close-btn {
                color: #b8860b;
            }

            .close-btn:hover {
                transform: rotate(90deg);
                color: #d32f2f;
            }

            .voting-question {
                text-align: center;
                margin-bottom: 15px;
            }

            .voting-question p {
                color: #1e3a8a;
                font-weight: 600;
                margin: 0;
                font-size: 1em;
            }

            .bar-theme .voting-question p {
                color: #b8860b;
            }

            .voting-options {
                display: flex;
                flex-direction: column;
                gap: 12px;
                margin-bottom: 15px;
            }

            .vote-option {
                display: flex;
                align-items: center;
                gap: 10px;
            }

            .vote-option input[type="radio"] {
                width: 18px;
                height: 18px;
                cursor: pointer;
                accent-color: #3b82f6;
            }

            .bar-theme .vote-option input[type="radio"] {
                accent-color: #b8860b;
            }

            .vote-option label {
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex: 1;
                cursor: pointer;
                padding: 10px;
                background: white;
                border-radius: 6px;
                border: 1px solid #e0e7ff;
                transition: all 0.3s ease;
            }

            .bar-theme .vote-option label {
                background: #3d3d3d;
                border-color: #b8860b;
                color: #b8860b;
            }

            .vote-option input[type="radio"]:checked + label {
                background: #dbeafe;
                border-color: #3b82f6;
                font-weight: 600;
            }

            .bar-theme .vote-option input[type="radio"]:checked + label {
                background: #3d3d3d;
                border-color: #b8860b;
            }

            .vote-label {
                font-size: 0.95em;
                color: #1f2937;
            }

            .bar-theme .vote-label {
                color: #b8860b;
            }

            .vote-count {
                background: #3b82f6;
                color: white;
                padding: 2px 8px;
                border-radius: 4px;
                font-size: 0.85em;
                font-weight: 600;
                min-width: 30px;
                text-align: center;
            }

            .bar-theme .vote-count {
                background: #b8860b;
            }

            .voting-results {
                display: flex;
                flex-direction: column;
                gap: 8px;
                margin-bottom: 15px;
            }

            .progress-bar {
                height: 6px;
                background: #e0e7ff;
                border-radius: 3px;
                overflow: hidden;
            }

            .bar-theme .progress-bar {
                background: #4a4a4a;
            }

            .progress-bar::after {
                content: '';
                display: block;
                height: 100%;
                background: linear-gradient(90deg, #3b82f6, #60a5fa);
                width: 0%;
                transition: width 0.3s ease;
            }

            .bar-theme .progress-bar::after {
                background: linear-gradient(90deg, #b8860b, #d4a574);
            }

            .voting-stats {
                background: white;
                padding: 12px;
                border-radius: 6px;
                text-align: center;
                margin-bottom: 15px;
                border: 1px solid #e0e7ff;
            }

            .bar-theme .voting-stats {
                background: #3d3d3d;
                border-color: #b8860b;
            }

            .voting-stats p {
                margin: 5px 0;
                color: #1f2937;
                font-size: 0.9em;
            }

            .bar-theme .voting-stats p {
                color: #b8860b;
            }

            .voting-stats strong {
                color: #3b82f6;
                font-weight: 700;
            }

            .bar-theme .voting-stats strong {
                color: #b8860b;
            }

            .voting-footer {
                display: flex;
                gap: 10px;
            }

            .btn-reset,
            .btn-submit {
                flex: 1;
                padding: 10px 15px;
                border: none;
                border-radius: 6px;
                font-weight: 600;
                cursor: pointer;
                font-size: 0.9em;
                transition: all 0.3s ease;
            }

            .btn-reset {
                background: #ef4444;
                color: white;
            }

            .btn-reset:hover {
                background: #dc2626;
                transform: translateY(-2px);
            }

            .btn-submit {
                background: #10b981;
                color: white;
            }

            .btn-submit:hover {
                background: #059669;
                transform: translateY(-2px);
            }

            @media (max-width: 480px) {
                .voting-widget {
                    bottom: 10px;
                    right: 10px;
                    left: 10px;
                }

                .voting-container {
                    width: 100%;
                }

                .voting-footer {
                    flex-direction: column;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Обновление голосов
function updateVotes(value) {
    const prevVote = votesData.userVote;
    
    // Если пользователь уже голосовал, вычитаем старый голос
    if (prevVote && votesData[prevVote] > 0) {
        votesData[prevVote]--;
    }
    
    // Добавляем новый голос
    votesData[value]++;
    votesData.userVote = value;
    
    // Сохраняем
    localStorage.setItem('votesYes', votesData.yes);
    localStorage.setItem('votesNo', votesData.no);
    localStorage.setItem('votesAbstain', votesData.abstain);
    localStorage.setItem('userVote', value);
    
    updateDisplay();
    showVoteNotification(value);
}

// Отправка голоса
function submitVote() {
    if (!votesData.userVote) {
        showNotification('Пожалуйста, выберите вариант ответа', 'warning');
        return;
    }

    showNotification('✓ Ваш голос принят и сохранён', 'success');
    console.log('Голос отправлен:', votesData);
}

// Очистка результатов
function resetVotes() {
    if (confirm('Вы уверены, что хотите очистить все результаты голосования?')) {
        votesData = { yes: 0, no: 0, abstain: 0, userVote: null };
        localStorage.removeItem('votesYes');
        localStorage.removeItem('votesNo');
        localStorage.removeItem('votesAbstain');
        localStorage.removeItem('userVote');
        updateDisplay();
        document.querySelectorAll('input[name="voteSite"]').forEach(input => input.checked = false);
        showNotification('Результаты голосования очищены', 'info');
    }
}

// Закрытие виджета
function closeVoting() {
    const widget = document.getElementById('votingWidget');
    if (widget) {
        widget.style.animation = 'slideDown 0.5s ease forwards';
        setTimeout(() => {
            widget.style.display = 'none';
        }, 500);
    }
}

// Показать виджет
function showVoting() {
    const widget = document.getElementById('votingWidget');
    if (widget) {
        widget.style.display = 'block';
        widget.style.animation = 'slideUp 0.5s ease';
    }
}

// Обновление отображения
function updateDisplay() {
    const total = votesData.yes + votesData.no + votesData.abstain;
    
    // Обновляем счётчики
    const countYes = document.getElementById('countYes');
    const countNo = document.getElementById('countNo');
    const countAbstain = document.getElementById('countAbstain');
    
    if (countYes) countYes.textContent = votesData.yes;
    if (countNo) countNo.textContent = votesData.no;
    if (countAbstain) countAbstain.textContent = votesData.abstain;
    
    // Обновляем прогресс-бары
    const progressYes = document.getElementById('progressYes');
    const progressNo = document.getElementById('progressNo');
    const progressAbstain = document.getElementById('progressAbstain');
    
    if (total > 0) {
        const yesPercent = (votesData.yes / total) * 100;
        const noPercent = (votesData.no / total) * 100;
        const abstainPercent = (votesData.abstain / total) * 100;
        
        if (progressYes) progressYes.style.setProperty('--progress-width', yesPercent + '%');
        if (progressNo) progressNo.style.setProperty('--progress-width', noPercent + '%');
        if (progressAbstain) progressAbstain.style.setProperty('--progress-width', abstainPercent + '%');
        
        // Добавляем CSS переменную если её нет
        if (!document.getElementById('progress-style')) {
            const style = document.createElement('style');
            style.id = 'progress-style';
            style.textContent = `
                .progress-bar::after {
                    width: var(--progress-width, 0%) !important;
                }
            `;
            document.head.appendChild(style);
        }
        
        // Обновляем статистику
        const statsText = document.getElementById('statsText');
        if (statsText) {
            statsText.innerHTML = `Всего голосов: <strong>${total}</strong>`;
        }
        
        const percentText = document.getElementById('percentText');
        if (percentText) {
            percentText.innerHTML = `Да: <strong>${yesPercent.toFixed(1)}%</strong> | Нет: <strong>${noPercent.toFixed(1)}%</strong> | Воздержаться: <strong>${abstainPercent.toFixed(1)}%</strong>`;
        }
    }
}

// Уведомление о голосе
function showVoteNotification(value) {
    const messages = {
        yes: '🗳️ Спасибо! Вы проголосовали за закрытие',
        no: '🗳️ Спасибо! Вы проголосовали за сохранение',
        abstain: '🗳️ Спасибо! Вы воздержались'
    };
    
    showNotification(messages[value], 'info');
}

// Система уведомлений
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        padding: 15px 25px;
        background: ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : '#3b82f6'};
        color: white;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10001;
        animation: slideDown 0.3s ease;
        font-weight: 500;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

console.log('%c🗳️ Виджет голосования загружен', 'color: #3b82f6; font-size: 14px; font-weight: bold;');

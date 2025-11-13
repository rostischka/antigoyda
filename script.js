// Переменные состояния
let currentVisitors = 0;
const maxCapacity = 80;
let visitorsData = {
    Monday: 30,
    Tuesday: 28,
    Wednesday: 35,
    Thursday: 50,
    Friday: 75,
    Saturday: 80,
    Sunday: 45
};

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Устанавливаем текущую дату
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('visitorDate');
    if (dateInput) {
        dateInput.value = today;
    }

    // Инициализируем данные посетителей
    updateVisitorStats();
    drawOccupancyChart();
}

// ФУНКЦИИ НАВИГАЦИИ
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
    event.target.classList.add('active');

    // Перерисовываем график если переключились на вкладку посетителей
    if (tabName === 'visitors') {
        setTimeout(() => {
            drawOccupancyChart();
        }, 100);
    }
}

// УПРАВЛЕНИЕ ПОСЕТИТЕЛЯМИ
function addVisitors() {
    const count = parseInt(document.getElementById('visitorCount').value);
    if (isNaN(count) || count < 1) {
        alert('Введите корректное количество посетителей');
        return;
    }

    if (currentVisitors + count > maxCapacity) {
        alert(`Невозможно добавить ${count} посетителей. Максимум ${maxCapacity - currentVisitors} мест`);
        return;
    }

    currentVisitors += count;
    updateVisitorStats();
    drawOccupancyChart();
    showNotification(`Добавлено ${count} посетителей`, 'success');
}

function removeVisitors() {
    const count = parseInt(document.getElementById('visitorCount').value);
    if (isNaN(count) || count < 1) {
        alert('Введите корректное количество посетителей');
        return;
    }

    if (currentVisitors - count < 0) {
        alert('Невозможно удалить больше посетителей, чем есть');
        return;
    }

    currentVisitors -= count;
    updateVisitorStats();
    drawOccupancyChart();
    showNotification(`${count} посетителей убыло`, 'info');
}

function resetVisitors() {
    if (confirm('Вы уверены, что хотите очистить всех посетителей?')) {
        currentVisitors = 0;
        updateVisitorStats();
        drawOccupancyChart();
        showNotification('Статистика очищена', 'info');
    }
}

function updateVisitorStats() {
    const freeSeats = maxCapacity - currentVisitors;
    const percentage = Math.round((currentVisitors / maxCapacity) * 100);

    document.getElementById('currentVisitors').textContent = currentVisitors;
    document.getElementById('freeSeats').textContent = freeSeats;
    document.getElementById('fillPercentage').textContent = percentage + '%';

    // Меняем цвет индикатора заполненности
    const fillPercentageEl = document.getElementById('fillPercentage');
    if (percentage >= 80) {
        fillPercentageEl.parentElement.style.borderTop = '4px solid #d32f2f';
    } else if (percentage >= 50) {
        fillPercentageEl.parentElement.style.borderTop = '4px solid #ff9800';
    } else {
        fillPercentageEl.parentElement.style.borderTop = '4px solid #51cf66';
    }
}

// ГРАФИК ЗАПОЛНЕННОСТИ
function drawOccupancyChart() {
    const chartContainer = document.getElementById('occupancyChart');
    if (!chartContainer) return;

    // Данные посещаемости по часам (примерные)
    const hours = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00', '00:00', '01:00'];
    const occupancy = [5, 15, 25, 35, 45, 60, 70, 55, 20]; // Процент заполнения

    let chartHTML = '<div style="display: flex; align-items: flex-end; gap: 8px; height: 250px; padding: 20px; background: #f9f9f9; border-radius: 6px;">';
    
    const maxOccupancy = Math.max(...occupancy);
    
    occupancy.forEach((value, index) => {
        const barHeight = (value / maxOccupancy) * 200;
        const colors = [
            '#51cf66', '#51cf66', '#ff9800', '#ff9800', '#ff9800', '#d32f2f', '#d32f2f', '#ff9800', '#51cf66'
        ];
        
        chartHTML += `
            <div style="display: flex; flex-direction: column; align-items: center; flex: 1;">
                <div style="width: 100%; height: ${barHeight}px; background: ${colors[index]}; border-radius: 4px 4px 0 0; transition: all 0.3s ease;" title="${value}%"></div>
                <div style="font-size: 0.8em; color: #666; margin-top: 8px; text-align: center;">${hours[index]}</div>
            </div>
        `;
    });
    
    chartHTML += '</div>';
    chartContainer.innerHTML = chartHTML;
}

// РАСЧЁТЫ ФИНАНСОВ
function calculateFinances() {
    const workDays = parseInt(document.getElementById('workDays').value);
    const avgVisitors = parseInt(document.getElementById('avgVisitors').value);
    const avgCheck = parseInt(document.getElementById('avgCheck').value);

    if (isNaN(workDays) || isNaN(avgVisitors) || isNaN(avgCheck) || 
        workDays < 1 || avgVisitors < 1 || avgCheck < 1) {
        alert('Заполните все поля корректными числами');
        return;
    }

    // Расходы
    const salary = 540000;
    const rent = 150000;
    const drinks = 180000;
    const food = 90000;
    const utilities = 25000;
    const internet = 3000;
    const insurance = 20000;
    const marketing = 30000;
    const household = 15000;
    const maintenance = 20000;

    const totalExpenses = salary + rent + drinks + food + utilities + internet + 
                         insurance + marketing + household + maintenance;

    // Доход
    const monthlyVisitors = workDays * avgVisitors;
    const monthlyRevenue = monthlyVisitors * avgCheck;

    // Прибыль
    const profit = monthlyRevenue - totalExpenses;
    const profitMargin = ((profit / monthlyRevenue) * 100).toFixed(2);
    const roi = ((profit / totalExpenses) * 100).toFixed(2);

    // Показываем результаты
    let resultHTML = `
        <h3>📊 Результаты расчётов</h3>
        <div class="result-item">
            <span class="result-label">Рабочих дней в месяц:</span>
            <span class="result-value">${workDays} дней</span>
        </div>
        <div class="result-item">
            <span class="result-label">Посетителей за месяц:</span>
            <span class="result-value">${monthlyVisitors.toLocaleString('ru-RU')} чел.</span>
        </div>
        <div class="result-item">
            <span class="result-label">Средний чек:</span>
            <span class="result-value">${avgCheck} руб.</span>
        </div>
        <hr style="margin: 15px 0; border: none; border-top: 2px solid #e0e0e0;">
        <div class="result-item">
            <span class="result-label">Месячная выручка:</span>
            <span class="result-value" style="color: #51cf66; font-size: 1.3em;">
                ${monthlyRevenue.toLocaleString('ru-RU')} руб.
            </span>
        </div>
        <div class="result-item">
            <span class="result-label">Месячные расходы:</span>
            <span class="result-value" style="color: #d32f2f; font-size: 1.3em;">
                ${totalExpenses.toLocaleString('ru-RU')} руб.
            </span>
        </div>
        <div class="result-item">
            <span class="result-label">Чистая прибыль:</span>
            <span class="result-value" style="color: ${profit >= 0 ? '#51cf66' : '#d32f2f'}; font-size: 1.3em;">
                ${profit.toLocaleString('ru-RU')} руб.
            </span>
        </div>
        <hr style="margin: 15px 0; border: none; border-top: 2px solid #e0e0e0;">
        <div class="result-item">
            <span class="result-label">Рентабельность:</span>
            <span class="result-value" style="color: ${profit >= 0 ? '#51cf66' : '#d32f2f'};">
                ${profitMargin}%
            </span>
        </div>
        <div class="result-item">
            <span class="result-label">ROI (Возврат на инвестиции):</span>
            <span class="result-value" style="color: ${profit >= 0 ? '#51cf66' : '#d32f2f'};">
                ${roi}%
            </span>
        </div>
    `;

    // Добавляем рекомендации
    if (profit < 0) {
        resultHTML += `
            <div style="background: #ffebee; border: 2px solid #d32f2f; padding: 15px; border-radius: 6px; margin-top: 20px;">
                <strong style="color: #d32f2f;">⚠️ Рекомендации для прибыльности:</strong>
                <ul style="margin: 10px 0 0 20px; color: #c62a2a;">
                    <li>Увеличить средний чек на ${Math.ceil((totalExpenses - monthlyRevenue) / monthlyVisitors)} руб.</li>
                    <li>Привлечь дополнительно ${Math.ceil((totalExpenses - monthlyRevenue) / avgCheck)} посетителей в месяц</li>
                    <li>Сократить расходы на ${((totalExpenses - monthlyRevenue) / totalExpenses * 100).toFixed(1)}%</li>
                    <li>Организовать специальные события (вечеринки, дни рождения)</li>
                </ul>
            </div>
        `;
    } else {
        resultHTML += `
            <div style="background: #e8f5e9; border: 2px solid #51cf66; padding: 15px; border-radius: 6px; margin-top: 20px;">
                <strong style="color: #51cf66;">✓ Бар прибыльный при данных параметрах!</strong>
                <p style="margin: 8px 0 0 0;">Годовая прибыль: <strong style="font-size: 1.2em;">${(profit * 12).toLocaleString('ru-RU')} руб.</strong></p>
            </div>
        `;
    }

    document.getElementById('financesResult').innerHTML = resultHTML;
    showNotification('Расчёты выполнены успешно', 'success');
}

// УВЕДОМЛЕНИЯ
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#51cf66' : type === 'danger' ? '#d32f2f' : '#2196F3'};
        color: white;
        border-radius: 6px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Анимация уведомлений
const style = document.createElement('style');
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

// Расширенные расчёты для демонстрации
function calculateAdvancedMetrics() {
    // Данные для расширенного анализа
    const metrics = {
        averageCheckIncrease: 150, // руб./месяц
        newCustomersPerMonth: 25,
        eventIncomeBoost: 45000, // руб./месяц
        costReductionTarget: 50000 // руб./месяц
    };

    return metrics;
}

// Экспорт данных в CSV
function exportDataToCSV() {
    const data = [
        ['БАР ELITE - Отчёт'],
        [''],
        ['Текущие посетители', currentVisitors],
        ['Максимальная вместимость', maxCapacity],
        ['Процент заполнения', ((currentVisitors / maxCapacity) * 100).toFixed(2) + '%'],
        [''],
        ['Дата создания отчёта', new Date().toLocaleDateString('ru-RU')]
    ];

    let csv = data.map(row => row.join(',')).join('\n');
    let link = document.createElement('a');
    link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    link.download = 'bar_report_' + new Date().getTime() + '.csv';
    link.click();

    showNotification('Отчёт экспортирован', 'success');
}

// Функция для печати
function printReport() {
    window.print();
    showNotification('Отчёт отправлен на печать', 'success');
}

// Клавиатурные сокращения
document.addEventListener('keydown', function(e) {
    // Ctrl+S - сохранить отчёт
    if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        exportDataToCSV();
    }
    // Ctrl+P - печать
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        printReport();
    }
});

// Функция для расчёта себестоимости напитка
function calculateDrinkCost() {
    const priceOnMenu = 350; // цена мартини
    const costPrice = 110; // себестоимость
    const margin = ((priceOnMenu - costPrice) / priceOnMenu * 100).toFixed(1);
    
    return {
        price: priceOnMenu,
        cost: costPrice,
        profit: priceOnMenu - costPrice,
        margin: margin
    };
}

// Консоль для разработчика
console.log('%cБАР ELITE - Система управления и расчётов', 'color: #b8860b; font-size: 20px; font-weight: bold;');
console.log('%cДобро пожаловать! Для справки введите: help()', 'color: #666; font-size: 14px;');

function help() {
    console.log('%cДоступные команды:', 'color: #b8860b; font-weight: bold;');
    console.log('calculateDrinkCost() - расчёт рентабельности напитка');
    console.log('calculateAdvancedMetrics() - расширенные метрики');
    console.log('addVisitors(count) - добавить посетителей');
    console.log('removeVisitors(count) - удалить посетителей');
}

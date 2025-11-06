// Константы с ценами и множителями
const PRICE_DATA = {
    basePrices: {
        'Mercedes-Benz S-Class': 180000,
        'BMW 7 Series': 170000,
        'Audi A8': 160000,
        'Lexus LS': 155000,
        '': 0
    },
    serviceMultipliers: {
        'Oil Change': 0.15,
        'Brake Service': 0.25,
        'Tire Rotation': 0.10,
        'Full Diagnostics': 0.35,
        '': 0
    }
};

/**
 * Обновляет предварительную стоимость в зависимости от выбора автомобиля и услуги
 * @returns {number} Расчетная стоимость услуги
 */
function updateCalculator() {
    const carSelect = document.getElementById('car-make');
    const car = carSelect ? carSelect.value : '';
    const serviceInput = document.querySelector('input[name="service-type"]:checked');
    const service = serviceInput ? serviceInput.value : '';

    const base = PRICE_DATA.basePrices[car] || 0;
    const mult = PRICE_DATA.serviceMultipliers[service] || 0;

    let price = 0;
    if (base > 0 && mult > 0) {
        price = Math.round((base * mult) / 1000) * 1000; // округляем до тысяч
    }

    const priceEl = document.getElementById('estimated-cost');
    if (priceEl) {
        priceEl.textContent = price > 0 ? '₸' + price.toLocaleString('ru-RU') : '₸0';
    }
    return price;
}

/**
 * Проверяет корректность номера телефона
 * @param {string} phone Номер телефона для проверки
 * @returns {boolean} Результат проверки
 */
function isValidKazakhPhone(phone) {
    // Удаляем все нецифровые символы
    const cleanPhone = phone.replace(/\D/g, '');
    
    // Проверяем, начинается ли номер с +7 или 7 и имеет правильную длину
    return (cleanPhone.startsWith('7') && cleanPhone.length === 11) || 
           (cleanPhone.startsWith('77') && cleanPhone.length === 11);
}

/**
 * Отправляет лид в WhatsApp с заполненным сообщением
 * Включает валидацию формы и форматирование данных
 */
function sendWhatsAppLead() {
    const name = (document.getElementById('lead-name') || {}).value || '';
    const phone = (document.getElementById('lead-phone') || {}).value || '';
    const car = (document.getElementById('car-make') || {}).value || 'не указан';
    const serviceInput = document.querySelector('input[name="service-type"]:checked');
    const service = serviceInput ? serviceInput.value : 'не указана';
    const priceText = (document.getElementById('estimated-cost') || {}).textContent || '₸0';

    // Валидация формы
    if (!name.trim()) {
        alert('Пожалуйста, укажите ваше имя.');
        document.getElementById('lead-name').focus();
        return;
    }
    
    if (!phone.trim()) {
        alert('Пожалуйста, укажите номер телефона.');
        document.getElementById('lead-phone').focus();
        return;
    }

    // Проверка формата казахстанского номера
    if (!isValidKazakhPhone(phone)) {
        alert('Пожалуйста, введите корректный казахстанский номер телефона, начинающийся с +7.');
        document.getElementById('lead-phone').focus();
        return;
    }

    const message = `Здравствуйте! Меня зовут ${name}. Хочу записаться на услугу: ${service} для ${car}. Телефон: ${phone}. Предварительная стоимость: ${priceText}.`;
    const encoded = encodeURIComponent(message);
    const waNumber = '77015550000';
    const url = `https://wa.me/${waNumber}?text=${encoded}`;

    // Открыть WhatsApp в новой вкладке
    window.open(url, '_blank');
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function () {
    updateCalculator();
});

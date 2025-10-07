// Модуль для обработки услуг и заявок

// Модуль для обработки услуг и заявок
const handleContact = require('./contact');  // Импорт модуля контактов (если есть)

function handleServices(bot, query, userStates) {
    const chatId = query.message.chat.id;
    const data = query.data;

    if (data === 'services') {
        // Главная страница услуг: кнопки для категорий
        bot.sendMessage(chatId, 'Выберите категорию услуг:', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Создание индивидуальных решений (веб-сайты, порталы)', callback_data: 'category_web' }],
                    [{ text: 'Разработка CRM-систем', callback_data: 'category_crm' }],
                    [{ text: 'ERP-системы под заказ', callback_data: 'category_erp' }],
                    [{ text: 'Мобильные приложения', callback_data: 'category_mobile' }],
                    [{ text: 'Создание маркетплейсов и платформ', callback_data: 'category_marketplace' }],
                    [{ text: 'Веб- и мобильная автоматизация, интеграции, API', callback_data: 'category_automation' }],
                    [{ text: 'Консалтинг и аудит IT-инфраструктуры', callback_data: 'category_consulting' }],
                    [{ text: 'DevOps и поддержка', callback_data: 'category_devops' }],
                    [{ text: 'Предоставление гарантии/страхование', callback_data: 'category_guarantee' }],
                    [{ text: '⬅️ Назад', callback_data: 'back_to_main' }]  // Кнопка назад в главное меню
                ]
            }
        });
    } else if (data === 'back_to_main') {
        // Обработка кнопки "Назад" из главного меню услуг: перенаправляем в mainBot (главное меню)
        const mainBot = require('./clientBot');  // Правильный импорт!
        mainBot(bot, query, userStates);  // Вызываем главное меню
    } else if (data === 'category_web') {
        // Категория: Создание индивидуальных решений
        const message = `Создание индивидуальных решений (веб-сайты, порталы, корпоративные сайты):\n` +
            `• Лендинг: от 9.990 ₽\n` +
            `• Базовый сайт: от 19.900 ₽\n` +
            `• Сложный корпоративный сайт: от 99.000 ₽\n` +
            `• Онлайн-магазин / маркетплейс: от 149.000 ₽`;
        bot.sendMessage(chatId, message, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Оставить заявку', callback_data: 'request_web' }],
                    [{ text: 'Связаться', callback_data: 'contact_from_services' }],
                    [{ text: '⬅️ Назад', callback_data: 'services' }]
                ]
            }
        });
    } else if (data === 'category_crm') {
        // Категория: Разработка CRM-систем
        const message = `Разработка CRM-систем:\n` +
            `• Стандартная CRM: от 59.000 ₽\n` +
            `• Индивидуальная CRM с расширенным функционалом: от 149.000 ₽\n` +
            `• Интеграция с внешними системами: по договоренности`;
        bot.sendMessage(chatId, message, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Оставить заявку', callback_data: 'request_crm' }],
                    [{ text: 'Связаться', callback_data: 'contact_from_services' }],
                    [{ text: '⬅️ Назад', callback_data: 'services' }]
                ]
            }
        });
    } else if (data === 'category_erp') {
        // Категория: ERP-системы под заказ
        const message = `ERP-системы под заказ:\n` +
            `• Базовая ERP для малого бизнеса: от 299.000 ₽\n` +
            `• Вендорные решения с модульной настройкой: от 599.000 ₽\n` +
            `• Полноценная кастомизированная ERP: по проекту`;
        bot.sendMessage(chatId, message, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Оставить заявку', callback_data: 'request_erp' }],
                    [{ text: 'Связаться', callback_data: 'contact_from_services' }],
                    [{ text: '⬅️ Назад', callback_data: 'services' }]
                ]
            }
        });
    } else if (data === 'category_mobile') {
        // Категория: Мобильные приложения
        const message = `Мобильные приложения:\n` +
            `• iOS/Android приложение (простое): от 99.000 ₽\n` +
            `• Нативное приложение со сложной логикой: от 249.000 ₽\n` +
            `• Кроссплатформенное приложение: от 199.000 ₽`;
        bot.sendMessage(chatId, message, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Оставить заявку', callback_data: 'request_mobile' }],
                    [{ text: 'Связаться', callback_data: 'contact_from_services' }],
                    [{ text: '⬅️ Назад', callback_data: 'services' }]
                ]
            }
        });
    } else if (data === 'category_marketplace') {
        // Категория: Создание маркетплейсов и платформ
        const message = `Создание маркетплейсов и платформ:\n` +
            `• Минимальный продукт: от 299.000 ₽\n` +
            `• Полноценный маркетплейс с платежной системой и управлением пользователями: от 599.000 ₽`;
        bot.sendMessage(chatId, message, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Оставить заявку', callback_data: 'request_marketplace' }],
                    [{ text: 'Связаться', callback_data: 'contact_from_services' }],
                    [{ text: '⬅️ Назад', callback_data: 'services' }]
                ]
            }
        });
    } else if (data === 'category_automation') {
        // Категория: Веб- и мобильная автоматизация, интеграции, API
        const message = `Веб- и мобильная автоматизация, интеграции, API:\n` +
            `• Разработка интеграционных решений: от 29.000 ₽ за сценарий\n` +
            `• Интеграция и автоматизация бизнес-процессов: по сложности`;
        bot.sendMessage(chatId, message, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Оставить заявку', callback_data: 'request_automation' }],
                    [{ text: 'Связаться', callback_data: 'contact_from_services' }],
                    [{ text: '⬅️ Назад', callback_data: 'services' }]
                ]
            }
        });
    } else if (data === 'category_consulting') {
        // Категория: Консалтинг и аудит IT-инфраструктуры
        const message = `Консалтинг и аудит IT-инфраструктуры:\n` +
            `• Аудит текущих систем: от 9.900 ₽\n` +
            `• Консультации по оптимизации: по договоренности`;
        bot.sendMessage(chatId, message, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Оставить заявку', callback_data: 'request_consulting' }],
                    [{ text: 'Связаться', callback_data: 'contact_from_services' }],
                    [{ text: '⬅️ Назад', callback_data: 'services' }]
                ]
            }
        });
    } else if (data === 'category_devops') {
        // Категория: DevOps и поддержка
        const message = `DevOps и поддержка:\n` +
            `• Техническая поддержка и обслуживание: от 9.900 ₽ в месяц\n` +
            `• Облачные решения и серверные интеграции: по договоренности`;
        bot.sendMessage(chatId, message, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Оставить заявку', callback_data: 'request_devops' }],
                    [{ text: 'Связаться', callback_data: 'contact_from_services' }],
                    [{ text: '⬅️ Назад', callback_data: 'services' }]
                ]
            }
        });
    } else if (data === 'category_guarantee') {
        // Категория: Предоставление гарантии/страхование
        const message = `Предоставление гарантии/страхование: от 9.900 ₽`;
        bot.sendMessage(chatId, message, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Оставить заявку', callback_data: 'request_guarantee' }],
                    [{ text: 'Связаться', callback_data: 'contact_from_services' }],
                    [{ text: '⬅️ Назад', callback_data: 'services' }]
                ]
            }
        });
    } else if (data.startsWith('request_')) {
        // Запуск формы заявки
        const service = data.replace('request_', '');
        userStates.set(chatId, { step: 'waiting_name', service });
        bot.sendMessage(chatId, '1️⃣ Введите ваше имя:', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '⬅️ Назад', callback_data: 'services' }]
                ]
            }
        });
    } else if (data === 'contact_from_services') {
        // Переход к контактам
        handleContact(bot, query, userStates);
    }
}

module.exports = handleServices;


module.exports = handleServices;

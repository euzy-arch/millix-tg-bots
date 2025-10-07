// Модуль для обработки раздела "Дополнительно"
function handleAdditional(bot, query, userStates) {
    const chatId = query.message.chat.id;
    const data = query.data;

    if (data === 'additional') {
        // Главное меню "Дополнительно" с кнопкой "Комплексные решения"
        bot.sendMessage(chatId, 'Раздел "Дополнительно":', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🏢 Комплексные решения', callback_data: 'additional_complex' }],
                    [{ text: '⬅️ Назад', callback_data: 'back_to_main' }]
                ]
            }
        });
    } else if (data === 'additional_complex') {
        // Меню с пакетами: Start, Business, Premium
        bot.sendMessage(chatId, 'Выберите комплексное решение:', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🚀 Start (Стартапы, малый бизнес, физические лица / от 9900 ₽)', callback_data: 'additional_start' }],
                    [{ text: '💼 Business (Компании в росте / от 99.000 ₽)', callback_data: 'additional_business' }],
                    [{ text: '⭐ Premium (Средний и крупный бизнес, инвестируемые стартапы / от 299.000 ₽)', callback_data: 'additional_premium' }],
                    [{ text: '⬅️ Назад', callback_data: 'additional' }]
                ]
            }
        });
    } else if (data === 'additional_start') {
        // Описание пакета Start с кнопкой "Оставить заявку"
        const message = '🚀 Пакет Start (от 9900 ₽)\n\nЧто входит:\n• Лендинг\n• Мини-CRM\n• Подключение аналитики\n• Поддержка 1 месяц';
        bot.sendMessage(chatId, message, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Оставить заявку', callback_data: 'request_additional_start' }],
                    [{ text: '⬅️ Назад', callback_data: 'additional_complex' }]
                ]
            }
        });
    } else if (data === 'additional_business') {
        // Описание пакета Business с кнопкой "Оставить заявку"
        const message = '💼 Пакет Business (от 99.000 ₽)\n\nЧто входит:\n• Корпоративный сайт или интернет-магазин\n• Индивидуальная CRM\n• Интеграции (WhatsApp, Telegram, 1С)\n• Поддержка 3 месяца\n• Консалтинг (2 сессии)';
        bot.sendMessage(chatId, message, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Оставить заявку', callback_data: 'request_additional_business' }],
                    [{ text: '⬅️ Назад', callback_data: 'additional_complex' }]
                ]
            }
        });
    } else if (data === 'additional_premium') {
        // Описание пакета Premium с кнопкой "Оставить заявку"
        const message = '⭐ Пакет Premium (от 299.000 ₽)\n\nЧто входит:\n• ERP или маркетплейс «под ключ»\n• Мобильное приложение (iOS + Android)\n• CRM с расширенными функциями\n• API-интеграции\n• DevOps + облака\n• Поддержка 6 месяцев';
        bot.sendMessage(chatId, message, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Оставить заявку', callback_data: 'request_additional_premium' }],
                    [{ text: '⬅️ Назад', callback_data: 'additional_complex' }]
                ]
            }
        });
    } else if (data.startsWith('request_additional_')) {
        // Обработка "Оставить заявку" — устанавливаем состояние для формы (аналогично услугам)
        let service;
        if (data === 'request_additional_start') {
            service = 'Комплексное решение: Start';
        } else if (data === 'request_additional_business') {
            service = 'Комплексное решение: Business';
        } else if (data === 'request_additional_premium') {
            service = 'Комплексное решение: Premium';
        }
        userStates.set(chatId, { step: 'waiting_name', service });
        bot.sendMessage(chatId, 'Введите ваше имя', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '⬅️ Назад', callback_data: 'additional' }]  // Назад к "Дополнительно"
                ]
            }
        });
    }
}

module.exports = handleAdditional;

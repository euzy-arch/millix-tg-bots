const TelegramBot = require('node-telegram-bot-api');
const bot = new TelegramBot(process.env.BOT_TOKEN_CLIENT, { polling: true });
const nodemailer = require('nodemailer');  // Для отправки email (если нужно)

// Импортируем модули
const handleServices = require('./services');  // Убедитесь, что файл называется services.js (или handleServices.js, если переименовали)
const handleContact = require('./contact');
const handleCases = require('./cases');
const handleFeedback = require('./feedback');
const handleAdditional = require('./additional');

// Состояния для диалогов (в памяти: chatId -> { step, data })
const userStates = new Map();

// Функция отправки уведомления менеджеру через Telegram
function sendToManager(name, phone, service, message, username, email) {
    const managerChatId = '485215103';  // Ваш ID
    let text;
    if (service === 'Отзыв') {
        // Для отзывов: только отзыв и пользователь
        text = `🔔 Новый отзыв!\nОтзыв: ${message}\nПользователь: @${username || 'Неизвестный'}\nВремя: ${new Date().toLocaleString()}`;
    } else {
        // Для заявок: полный набор данных
        text = `🔔 Новая заявка!\nИмя: ${name || 'Не указано'}\nТелефон: ${phone || 'Не указан'}\nПочта: ${email || 'Не указана'}\nУслуга: ${service || 'Не указана'}\nСообщение: ${message}\nПользователь: @${username || 'Неизвестный'}\nВремя: ${new Date().toLocaleString()}`;
    }
    bot.sendMessage(managerChatId, text)
        .then(() => console.log('Сообщение отправлено менеджеру'))
        .catch(err => console.error('Ошибка отправки менеджеру:', err.message));
}


// Функция отправки на email (опционально, раскомментируйте pass если нужно)
function sendEmail(name, phone, service, message) {
    const transporter = nodemailer.createTransporter({
        service: 'gmail',
        auth: {
            user: 'hend1504s@gmail.com',  // Ваш email
            pass: 'ваш_app_password'     // Пароль приложения (раскомментируйте и вставьте)
        }
    });
    transporter.sendMail({
        to: 'hend1504s@gmail.com',
        subject: 'Новая заявка',
        text: `Имя: ${name || 'Не указано'}\nТелефон: ${phone}\nУслуга: ${service}\nСообщение: ${message}`
    }).catch(err => console.error('Ошибка отправки email:', err.message));
}

// Функция для отправки главного меню
function sendMainMenu(chatId) {
    const keyboard = {
        reply_markup: {
            inline_keyboard: [
                [{ text: '💼 Услуги', callback_data: 'services' }],
                [{ text: '💬 Связаться', callback_data: 'contact' }],
                [{ text: '📊 Кейсы', callback_data: 'cases' }],
                [{ text: '📞 Обратная связь', callback_data: 'feedback' }],
                [{ text: '➕ Дополнительно', callback_data: 'additional' }]
            ]
        }
    };
    bot.sendMessage(chatId, 'Привет! Описание компании. Выберите:', keyboard);
}

// Приветствие и меню
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    sendMainMenu(chatId);
    userStates.delete(chatId);  // Сброс состояний при старте
});

// Обработка меню (делегируем модулям)
bot.on('callback_query', (query) => {
    const chatId = query.message.chat.id;
    const data = query.data;

    // Обязательно отвечаем на callback, чтобы кнопка не "висела"
    bot.answerCallbackQuery(query.id);
    console.log('Callback received:', query.data, 'from chat:', query.message.chat.id);  // Лог для диагностики

    if (data === 'back_to_main') {
        sendMainMenu(chatId);
        userStates.delete(chatId);  // Сброс состояний
    } else if (data === 'services' || data.startsWith('services_') || data.startsWith('category_') || data.startsWith('request_')) {
        // ДОБАВЛЕНО: data.startsWith('category_') — чтобы обрабатывать category_web и другие категории
        handleServices(bot, query, userStates);
    } else if (data === 'contact' || data.startsWith('contact_') || data === 'contact_from_services') {
        // ДОБАВЛЕНО: data === 'contact_from_services' — для кнопки "Связаться" из услуг
        handleContact(bot, query, userStates);
    } else if (data === 'cases') {
        handleCases(bot, query, userStates);
    } else if (data === 'feedback' || data.startsWith('feedback_')) {
        handleFeedback(bot, query, userStates);
    } else if (data === 'additional' || data.startsWith('additional_') || data.startsWith('request_additional_')) {
        handleAdditional(bot, query, userStates);
    }
});

// Обработка текстовых сообщений для форм
bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;
    const state = userStates.get(chatId);

    if (!state) return;  // Если нет состояния, игнорируем

    // Форма для услуг (уже есть)
    if (state.step === 'waiting_name') {
        state.name = text;
        state.step = 'waiting_phone';
        bot.sendMessage(chatId, 'Введите ваш номер телефона', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '⬅️ Назад', callback_data: 'services' }]
                ]
            }
        });
    } else if (state.step === 'waiting_phone') {
        state.phone = text;
        state.step = 'waiting_email';
        bot.sendMessage(chatId, 'Введите вашу почту', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '⬅️ Назад', callback_data: 'services' }]
                ]
            }
        });
    } else if (state.step === 'waiting_email') {
        state.email = text;
        state.step = 'waiting_comment';
        bot.sendMessage(chatId, 'Введите комментарий', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '⬅️ Назад', callback_data: 'services' }]
                ]
            }
        });
    } else if (state.step === 'waiting_comment') {
        state.comment = text;
        const { name, phone, email, service, comment } = state;
        sendToManager(name, phone, service, comment, msg.from.username, email);
        bot.sendMessage(chatId, 'Спасибо! Ваша заявка отправлена. Мы свяжемся с вами.');
        userStates.delete(chatId);
        sendMainMenu(chatId);
    }

    // НОВОЕ: Форма для контактов (добавьте после блока услуг)
    else if (state.step === 'contact_waiting_name') {
        state.name = text;
        state.step = 'contact_waiting_phone';
        bot.sendMessage(chatId, 'Введите ваш номер телефона', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '⬅️ Назад', callback_data: 'contact' }]  // Назад к контактам
                ]
            }
        });
    } else if (state.step === 'contact_waiting_phone') {
        state.phone = text;
        state.step = 'contact_waiting_email';
        bot.sendMessage(chatId, 'Введите вашу почту', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '⬅️ Назад', callback_data: 'contact' }]
                ]
            }
        });
    } else if (state.step === 'contact_waiting_email') {
        state.email = text;
        state.step = 'contact_waiting_comment';
        bot.sendMessage(chatId, 'Введите комментарий', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '⬅️ Назад', callback_data: 'contact' }]
                ]
            }
        });
    } else if (state.step === 'contact_waiting_comment') {
        state.comment = text;
        const { name, phone, email, service, comment } = state;
        sendToManager(name, phone, service, comment, msg.from.username, email);
        bot.sendMessage(chatId, 'Спасибо! Ваша заявка на встречу отправлена. Мы свяжемся с вами.');
        userStates.delete(chatId);
        sendMainMenu(chatId);
    }
    else if (state.step === 'waiting_feedback') {
        const feedback = text;
        // Отправляем отзыв менеджеру (адаптируем sendToManager для отзыва)
        sendToManager(null, null, 'Отзыв', feedback, msg.from.username, null);
        bot.sendMessage(chatId, 'Спасибо за ваш отзыв!');
        userStates.delete(chatId);
        sendMainMenu(chatId);
    }
});

// Экспортируем функции для использования в других модулях (например, в handleServices.js)
module.exports = { bot, sendMainMenu };

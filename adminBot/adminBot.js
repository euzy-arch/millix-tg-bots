const TelegramBot = require('node-telegram-bot-api');
const bot = new TelegramBot(process.env.BOT_TOKEN_ADMIN, { polling: true });
const mongoose = require('mongoose'); // Подключите базу для заявок

// Модель заявки (связь с клиентским ботом)
const RequestSchema = new mongoose.Schema({ name: String, service: String, /* ... */ });
const Request = mongoose.model('Request', RequestSchema);

bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, 'Админ-панель', {
        reply_markup: {
            inline_keyboard: [
                [{ text: '📋 Список заявок', callback_data: 'requests' }],
                [{ text: '📊 Статистика', callback_data: 'stats' }],
                [{ text: '✉️ Массовая рассылка', callback_data: 'mailing' }],
                [{ text: '🔐 Настройки', callback_data: 'settings' }]
            ]
        }
    });
});

bot.on('callback_query', (query) => {
    const chatId = query.message.chat.id;
    const data = query.data;
    if (data === 'requests') {
        // Получите заявки из базы и отправьте список
        Request.find({}, (err, requests) => {
            bot.sendMessage(chatId, requests.map(r => `${r.name}: ${r.service}`).join('\n'));
        });
    } else if (data === 'mailing') {
        // Форма для рассылки: спросите текст, затем отправьте всем пользователям из базы
        bot.sendMessage(chatId, 'Введите текст рассылки:');
        // Сохраните состояние и отправьте через клиентского бота
    }
    // Аналогично для stats (считайте из базы) и settings (роли пользователей)
});

module.exports = bot;

// Модуль для обработки раздела "Обратная связь"
function handleFeedback(bot, query) {
    const chatId = query.message.chat.id;
    const data = query.data;

    if (data === 'feedback') {
        // Форма для отзыва
        bot.sendMessage(chatId, 'Оставьте ваш отзыв:', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '⬅️ Назад', callback_data: 'back_to_main' }]  // Кнопка назад
                ]
            }
        });
    }
}

module.exports = handleFeedback;

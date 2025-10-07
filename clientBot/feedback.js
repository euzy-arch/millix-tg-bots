// Модуль для обработки раздела "Обратная связь"
function handleFeedback(bot, query, userStates) {
    const chatId = query.message.chat.id;
    const data = query.data;

    if (data === 'feedback') {
        // Форма для отзыва: устанавливаем состояние для сбора отзыва
        userStates.set(chatId, { step: 'waiting_feedback' });
        bot.sendMessage(chatId, 'Оставьте ваш отзыв о компании MilliX', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '⬅️ Назад', callback_data: 'back_to_main' }]  // Кнопка назад
                ]
            }
        });
    }
}

module.exports = handleFeedback;

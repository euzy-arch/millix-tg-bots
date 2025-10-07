// Модуль для обработки раздела "Кейсы"
function handleCases(bot, query) {
    const chatId = query.message.chat.id;
    const data = query.data;

    if (data === 'cases') {
        // Показать кейсы (из базы или статично)
        bot.sendMessage(chatId, 'Скоро тут будут добавлены кейсы Millix!', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '⬅️ Назад', callback_data: 'back_to_main' }]  // Кнопка назад
                ]
            }
        });
    }
}

module.exports = handleCases;

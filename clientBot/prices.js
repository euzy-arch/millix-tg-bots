// Модуль для обработки раздела "Цены"
function handlePrices(bot, query) {
    const chatId = query.message.chat.id;
    const data = query.data;

    if (data === 'prices') {
        // Показать таблицу цен
        bot.sendMessage(chatId, 'Цены: \n- Услуга1: 1000$ \n- Услуга2: 2000$ \n- Услуга3: 1500$.', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '⬅️ Назад', callback_data: 'back_to_main' }]  // Кнопка назад
                ]
            }
        });
    }
}

module.exports = handlePrices;

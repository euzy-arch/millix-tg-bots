// Модуль для обработки раздела "Связаться"
function handleContact(bot, query, userStates) {
    const chatId = query.message.chat.id;
    const data = query.data;

    if (data === 'contact') {
        // Показать контакты и кнопку для записи
        bot.sendMessage(chatId, 'Наши контакты: email@company.com, +123456789. Хотите записаться на встречу?', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'Записаться', callback_data: 'contact_book' }],
                    [{ text: '⬅️ Назад', callback_data: 'back_to_main' }]  // Изменено: теперь 'main_menu' для возврата в главное меню
                ]
            }
        });
    } else if (data === 'contact_book') {
        // Начинаем форму для контактов: просим имя (отдельные шаги с префиксом 'contact_')
        userStates.set(chatId, { step: 'contact_waiting_name', service: 'Контакты' });  // Устанавливаем состояние с service
        bot.sendMessage(chatId, 'Введите ваше имя', {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '⬅️ Назад', callback_data: 'contact' }]  // Назад к контактам
                ]
            }
        });
    }
}

module.exports = handleContact;

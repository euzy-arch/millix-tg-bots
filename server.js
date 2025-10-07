require('dotenv').config();
require('./clientBot/clientBot');
require('./adminBot/adminBot');

const express = require('express');
const app = express();
app.listen(process.env.PORT || 3000, () => {
    console.log('Server running...');
});

console.log('BOT_TOKEN_CLIENT:', process.env.BOT_TOKEN_CLIENT);
console.log('BOT_TOKEN_ADMIN:', process.env.BOT_TOKEN_ADMIN);

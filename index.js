const TelegramBot = require("node-telegram-bot-api");

const TOKEN = "8348485669:AAEXKkoS4kwtcrwrCsKRj9kz4gCsFSTwYBQ"

const bot = new TelegramBot(TOKEN, { polling: true});

bot.on("message", (msg) => {
    console.log(msg);
    const chatId = msg.chat.id;
    const text = msg.text;
    

});




console.log("Bot ishga tushdi");

const sus = require('./bot')
const servers = ['kaboom.pw:25565:kaboom', '']

sus.createBots(servers, {
  username: ' '
}).forEach((bot) => bot.on('login', () => bot.chatQueue.push('i accidentally deleted index.js and lost console code lol')))

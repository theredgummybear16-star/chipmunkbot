function inject (bot) {
  bot.fancyMsg = function (rank, username, message) {
    bot.tellraw([
      { text: '', color: 'gray' },
      { text: '[', color: 'dark_gray' },
      rank,
      { text: '] ', color: 'dark_gray' },
      [{ text: '', color: bot.colors.secondary }, username],
      { text: ' › ', color: 'dark_gray' },
      message
    ], '@a')
  }
}

module.exports = inject

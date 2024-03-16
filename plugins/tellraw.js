function inject (bot) {
  function tellraw (text, target = '@a') {
    bot.core.run(`minecraft:tellraw ${target} ${JSON.stringify(text)}`)
  }

  bot.tellraw = tellraw
}

module.exports = inject

const name = 'translate'
const description = 'Translates text.'
const usages = ['<language> <text>']
const aliases = ['translate']
const enabled = true

const permLevel = 0

const { Translate } = require('translate')

async function execute (bot, cmd, player, args, handler) {
  const language = args.shift()
  const text = args.join(' ').replace(/§.?/g, '')
  bot.core.run(`minecraft:tellraw @a ${JSON.stringify(
    { text: JSON.stringify(await Translate(text, language)), color: bot.colors.primary }
  )}`)
}

module.exports = { name, description, usages, aliases, enabled, execute, permLevel }

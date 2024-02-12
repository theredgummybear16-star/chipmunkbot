const name = 'crashmf'
const description = 'Crashes mineflayer bots.'
const usage = '{prefix}crashmf'
const aliases = ['crashmf']
const enabled = true

const permLevel = 0

function execute (bot, cmd, entity, args, handler) {
  bot.core.run(`/tellraw @a ${JSON.stringify({ translate: 'translation.test.invalid', with: ['amogeese'] })}`)
}

module.exports = { name, description, usage, aliases, enabled, execute, permLevel }

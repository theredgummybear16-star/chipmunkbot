const name = 'section'
const description = 'sus ploit.'
const usages = []
const aliases = ['section']
const enabled = true

const permLevel = 0

function execute (bot, cmd, entity, args, handler) {
  bot.core.run(`/tellraw @a ${JSON.stringify({ text: 'Click here to get kicked!', underlined: true, clickEvent: { action: 'run_command', value: '/\u00a7' } })}`)
}

module.exports = { name, description, usages, aliases, enabled, execute, permLevel }

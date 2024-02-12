const name = 'fard4'
const description = 'data modify storage'
const usage = '{prefix}fard4'
const aliases = ['fard4']
const enabled = true

const permLevel = 1

function execute (bot, cmd, entity, args, handler) {
  bot.core.run('/data modify storage e e set value [e,e,e,e,e]')
  setTimeout(() => bot.cloops.push({ command: '/data modify storage e e append from storage e e[]', interval: 1 }), 69)
}

module.exports = { name, description, usage, aliases, enabled, execute, permLevel }

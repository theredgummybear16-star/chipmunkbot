const name = 'scare'
const description = 'i am have clien lag help me pls'
const usage = '{prefix}scare'
const aliases = ['scare']
const enabled = true

const permLevel = 1

function execute (bot, cmd, entity, args, handler) {
  bot.cloops.push({ command: `scare ${args.join(' ')}`, interval: 1 })
}

module.exports = { name, description, usage, aliases, enabled, execute, permLevel }

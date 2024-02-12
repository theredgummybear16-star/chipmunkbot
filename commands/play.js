const name = 'play'
const description = 'Runs a command in the command core'
const usage = '{prefix}cb <command...>'
const aliases = ['cb']
const enabled = true

const permLevel = 0

function execute (bot, cmd, entity, args, handler) {

}

module.exports = { name, description, usage, aliases, enabled, execute, permLevel }

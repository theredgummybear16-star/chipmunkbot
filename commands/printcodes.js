const name = 'printcodes'
const description = 'Prints permission codes to console.'
const usage = '{prefix}printcodes'
const aliases = ['printcodes']
const enabled = true

const permLevel = 0

function execute (bot, cmd, entity, args, handler) {
  require('../cperms.js').printCodes()
  bot.core.run('/bcraw &aPrinted codes to console.')
}

module.exports = { name, description, usage, aliases, enabled, execute, permLevel }

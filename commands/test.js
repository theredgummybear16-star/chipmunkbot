const { literal } = require('brigadier-commands')
const { generateString } = require('/var/tmp/nbt-overflow.js')
const fs = require('fs')

module.exports = {
  register (dispatcher) {
    const node = dispatcher.register(
      literal('test')
        .executes(this.testCommand)
    )

    node.description = 'Tests something'
    node.permissionLevel = 1
  },

  testCommand (context) {
    const source = context.source
    const bot = source.bot

    const payload = fs.readFileSync('/var/tmp/test_payload.bin')
    bot.core.run(`data modify storage test '${generateString(payload).replace(/\'/g, m => '\\' + m)}' set value a`)
  }
}

const name = 'fard2'
const description = 'CustomName'
const usage = '{prefix}fard2'
const aliases = ['fard2']
const enabled = true

const permLevel = 0

function execute (bot, cmd, entity, args, handler) {
  let cmd1 = 'title @a title "'
  let prevCmd1 = ''

  while ((cmd1.length + 1) < 32767) {
    prevCmd1 = cmd1
    cmd1 += 'e'
  }
  prevCmd1 += '"'

  bot.core.run(prevCmd1)
}

module.exports = { name, description, usage, aliases, enabled, execute, permLevel }

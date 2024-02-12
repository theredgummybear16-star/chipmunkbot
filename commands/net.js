const name = 'net'
const description = 'Runs a command as each bot.'
const usage = '{prefix}netcb <command...>'
const aliases = ['net']
const enabled = true

const permLevel = 0

function execute (bot, cmd, player, args, handler) {
  const command = args.shift()
  if (handler.info(command).name === name) { return bot.core.run(`/tellraw @a ${JSON.stringify({ text: 'You may not run net using net.', color: bot.colors.error })}`) }

  bot.getBots().forEach((bot) => {
    handler.execute(bot, command, player, args.slice(0))
  })
}

module.exports = { name, description, usage, aliases, enabled, execute, permLevel }

const name = 'kbwl'
const description = 'white list'
const usages = ['on', 'off', 'add', 'remove', 'list']
const aliases = ['kbwl']
const enabled = true

const permLevel = 1

function execute (bot, cmd, player, args, handler) {
  const subCommand = args.shift()
  const username = args.join(' ')
  let i
  switch (subCommand) {
    case 'on':
      bot.kbwl.players.push(player.name)
      bot.kbwl.enabled = true
      bot.core.run('bcraw &bKBWL is now on.')
      break
    case 'off':
      bot.kbwl.enabled = false
      bot.core.run('bcraw &bKBWL is now off.')
      break
    case 'add':
      bot.kbwl.players.push(username)
      bot.core.run(`bcraw &aAdded ${username} to the whitelist.`)
      break
    case 'remove':
      i = bot.kbwl.players.indexOf(username)
      if (i < 0) { return bot.core.run(`/bcraw &cThe player ${username} is not whitelisted!`) }
      bot.kbwl.players.splice(1, i)
      break
    case 'list':
      bot.core.run(`/tellraw @a ${JSON.stringify(`Whitelisted players: \n${bot.kbwl.players.join('\n')}`)}`)
      break
    default:
      throw new Error('Invalid or missing argument.')
  }
}

module.exports = { name, description, usages, aliases, enabled, execute, permLevel }

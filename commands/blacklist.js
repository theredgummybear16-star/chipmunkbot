const name = 'blacklist'
const description = 'idk'
const usages = [
  'add <pattern> <flags>',
  'remove <pattern> <flags>',
  'list'
]
const aliases = ['blacklist']
const enabled = true

const permLevel = 1

function execute (bot, cmd, player, args, handler) {
  const subCmd = args.shift()

  let i, msg
  switch (subCmd) {
    case 'add':
      bot.blacklist.push([args[0], args[1]])
      bot.core.run(`minecraft:tellraw @a ${JSON.stringify([
        { text: 'Added regex ', color: bot.colors.primary },
        { text: `/${args[0]}/${args[1]}`, color: bot.colors.secondary },
        ' to the blacklist.'
      ])}`)
      break
    case 'remove':
      i = bot.blacklist.indexOf([args[0], args[1]])
      if (i < 0) throw new Error(`There is no regex /${args[0]}/${args[1]} in the blacklist.`)

      bot.blacklist.splice(i, 1)
      bot.core.run(`minecraft:tellraw @a ${JSON.stringify([
        { text: 'Removed regex ', color: bot.colors.primary },
        { text: `/${args[0]}/${args[1]}`, color: bot.colors.secondary },
        ' from the blacklist.'
      ])}`)
      break
    case 'list':
      msg = [{ text: 'Regexes:\n', color: bot.colors.primary }]
      bot.blacklist.forEach(([pattern, flags]) => {
        msg.push({ text: `/${pattern}/${flags}\n`, color: bot.colors.secondary })
      })
      msg[msg.length - 1].text = msg[msg.length - 1].text.slice(0, -1)
      bot.core.run(`minecraft:tellraw @a ${JSON.stringify(msg)}`)
  }
}

module.exports = { name, description, usages, aliases, enabled, execute, permLevel }

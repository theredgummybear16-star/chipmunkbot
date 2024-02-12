const name = 'dragonfard'
const description = 'slash summon ender dragon'
const usage = '{prefix}dragonfard'
const aliases = ['dragonfard']
const enabled = true

const permLevel = 1

function execute (bot, cmd, entity, args, handler) {
  let i = 0
  setInterval(() => {
    bot.core.run(`/execute at @e run setblock ~ 1 ~${i++} command_block{Command:'summon ender_dragon ~ ~ ~ {Health:0}',auto:1} destroy`)
    if (i > 50) { i = 0 }
  }, 1)
}

module.exports = { name, description, usage, aliases, enabled, execute, permLevel }

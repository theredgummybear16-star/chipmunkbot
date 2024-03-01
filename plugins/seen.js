const fs = require('fs')
const path = require('path')

const filepath = path.resolve('persistent', 'seen.json')

// load the seen data
let seen = {}
try {
  seen = require(filepath)
} catch (e) {
  console.log('An error occured while loading seen players.')
}

// save it every 5 minutes
setInterval(() => {
  fs.writeFileSync(filepath, JSON.stringify(seen))
}, 5 * 6000)

// expose the data to the bot
function inject (bot) {
  bot.seen = seen

  bot.on('player_added', player => {
    if (player.uuid === bot._client.uuid) return

    seen[player.username] ??= {}
    if (seen[player.username].first == null) {
      seen[player.username].first = new Date()
      bot.core.run('minecraft:tellraw @a ' + JSON.stringify([
        { text: 'Welcome ', color: bot.colors.primary },
        { text: player.username, color: bot.colors.secondary },
        ' to the server!'
      ]))
    }
    seen[player.username].last = new Date()
  })

  bot.on('player_removed', player => {
    if (seen[player.username] != null) seen[player.username].last = new Date()
  })
}

module.exports = inject

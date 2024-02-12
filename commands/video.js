const name = 'video'
const description = 'Plays videos'
const usages = ['play <filepath...>', 'stop']
const aliases = ['video']
const enabled = true

// const fs = require('fs')

function execute (bot, cmd, entity, args, handler) {
  const subCmd = args.shift().toLowerCase()
  let filepath
  switch (subCmd) {
    case 'play':
      filepath = args.join(' ').replace(/\u00a7.?/g, '')
      // if (!fs.existsSync(filepath) || !fs.statSync(filepath).isFile()) throw new Error('Invalid filepath: '+filepath)
      // client.util.writeChat({ text: 'Loading '+filepath })
      bot.video.play(filepath)
      break
    case 'stop':
      bot.video.stop()
      // client.util.writeChat({ text: 'Stopped video playback.' })
      break
    // case 'nowplaing':
    //  client.util.writeChat({ text: 'Currently playing song: '+targetClient.util.music.nowPlaying })
    //  break
    default:
      throw new Error('Invalid or missing argument')
  }
}

module.exports = { name, description, usages, aliases, enabled, permLevel: 0, execute }

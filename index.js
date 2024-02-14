const readline = require('readline')
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prefix: '> '
})

const { createBots } = require('./bot.js')
// const commandHandler = require('./commands.js')

const fs = require('fs')
const path = require('path')
const moment = require('moment')

const logDir = 'logs'
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir)

let filepath = path.join(logDir, moment().format('YYYY-MM-DD'))
if (fs.existsSync(filepath)) {
  const pathWithSeparator = filepath + '-'
  let i = 0
  while (fs.existsSync(filepath)) {
    filepath = pathWithSeparator + (i++)
  }
}
filepath += '.log'
fs.writeFileSync(filepath, '')

const servers = [
  'play.kaboom.pw:25565:kaboom',
  'chipmunk.land:25565:kaboom'
]

const bots = createBots(servers, {
  username: ' ',
  prefix: "'",
  colors: { primary: 'green', secondary: 'dark_green', error: 'red' },
  version: '1.20.4',
  randomizeUsername: true,
  autoReconnect: true
  // 'online-mode': { enabled: false, username: 'removed lol', password: null }
})

bots.forEach((bot) => {
  bot.console.filepath = filepath
  bot.console.setRl(rl)
  bot.commands.loadFromDir('commands')
})

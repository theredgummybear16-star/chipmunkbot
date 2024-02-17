const readline = require('readline')
const createBot = require('./bot.js')
const fs = require('fs')
const path = require('path')
const moment = require('moment')
const json5 = require('json5')

if (!fs.existsSync('config.json5')) {
  fs.copyFileSync(path.join(__dirname, 'default.json5'), 'config.json5')
  console.info('No config file was found, so a default one was created.')
}
const config = json5.parse(fs.readFileSync('config.json5', 'utf-8'))

const logdir = 'logs'
if (!fs.existsSync(logdir)) fs.mkdirSync(logdir)

let logfile = path.join(logdir, moment().format('YYYY-MM-DD'))
if (fs.existsSync(logfile)) {
  const pathWithSeparator = logfile + '-'
  let i = 0
  while (fs.existsSync(logfile)) {
    logfile = pathWithSeparator + (i++)
  }
}
logfile += '.log'
fs.writeFileSync(logfile, '')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prefix: '> '
})

for (const options of config.bots) {
  const bot = createBot(options)

  bot.on('error', console.error)

  bot.console.filepath = logfile
  bot.console.setRl(rl)
  bot.commands.loadFromDir('commands')
}

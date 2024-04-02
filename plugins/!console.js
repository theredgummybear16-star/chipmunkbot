const fs = require('fs')
const util = require('util')
const colorCodeStringify = require('../util/chat/stringify/color_code')
const ansiStringify = require('../util/chat/stringify/ansi')
const CommandSource = require('../util/command/command_source')

function inject (bot) {
  bot.console = {
    filepath: null,
    host: 'all',
    log,
    warn,
    error,
    _log,
    setRl,
    _rl: null
  }
  function log (data) {
    _log('\u00a72INFO', process.stdout, data)
  }
  function warn (data) {
    _log('\u00a7eWARN', process.stderr, data)
  }
  function error (data) {
    _log('\u00a7cERROR', process.stderr, data)
  }
  function _log (prefix, stdout, data) {
    // format it
    const _prefix = `[${formatDate()} ${prefix}\u00a7r] [${bot.host}] `
    const stringifyOptions = { lang: bot.registry?.language ?? {} }

    const formattedData = _prefix + colorCodeStringify(data, stringifyOptions) + '\n'
    const ansi = ansiStringify(_prefix, stringifyOptions) + ansiStringify(data, stringifyOptions) + '\x1b[0m\n'

    // log to file
    const filepath = bot.console.filepath
    if (filepath != null) {
      fs.appendFile(filepath, formattedData, err => {
        if (err) console.error(err)
      })
    }

    // log to stdout
    stdout.write(ansi + '')
  }

  function formatDate (date = new Date()) {
    const hours = date.getHours()
    const minutes = date.getMinutes()
    const seconds = date.getSeconds()

    return [hours, minutes, seconds].map(n => n.toString().padStart(2, '0')).join(':')
  }

  function setRl (rl) {
    rl?.prompt(true)
    rl?.on('line', handleLine)
    // bot.console._rl?.removeListener('line', handleLine)
    bot.console._rl = rl

    function handleLine (line) {
      if (bot.host !== bot.console.host && bot.console.host !== 'all') return
      if (line.startsWith('.')) {
        const source = new CommandSource({ bot, permissionLevel: Infinity, sendFeedback, displayName: 'console' })
        bot.commands.execute(line.substring(1), source)
      } else {
        bot.fancyMsg('test', '_ChipMC_', line)
        rl?.prompt(true)
      }
    }

    function sendFeedback (text, sendFeedback) {
      bot.console.log(text)
    }
  }
}

module.exports = inject

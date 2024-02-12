const name = 'bruhify'
const description = 'recyclebot'
const usages = ['<text>']
const aliases = ['bruhify']
const enabled = true

const permLevel = 0

let isBruhifying = false
const colorsys = require('colorsys')

function execute (bot, cmd, player, args, handler) {
  if (isBruhifying) throw new Error('The bot is already bruhifying text!')
  isBruhifying = true

  const message = args.join(' ')

  const lines = []
  let j = 0
  for (let i = 0; i < message.length; i++) {
    const result = []
    let hue = j
    message.split('').forEach((char) => {
      result.push({ text: char, color: colorsys.hsv2Hex(hue, 100, 100) })
      hue += 355 / Math.max(message.length, 20)
    })

    lines.push(JSON.stringify([{ text: '▚ ', color: 'light_purple' }].concat(result, [' ▚'])))
    j += 355 / Math.max(message.length, 20)
  }

  let k = 0
  const interval = setInterval(() => {
    bot.core.run(`minecraft:tellraw @a ${lines[k]}`)
    if (++k > lines.length) {
      clearInterval(interval)
      isBruhifying = false
    }
  }, 50)
}

module.exports = { name, description, usages, aliases, enabled, execute, permLevel }

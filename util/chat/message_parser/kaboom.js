const util = require('util')
const { getChangedFormatting } = require('../utility')

const { colors } = require('../formatting.json')
const colormap = Object.fromEntries(colors.map(color => [color.name, '&' + color.code[1]]))

// This is the regex used for matching urls in extras, with ^ and $ added
const urlRegex = /^((https?:\/\/(ww(w|\d)\.)?|ww(w|\d))[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9]{2,6}\b([-a-zA-Z0-9@:%_+.~#?&/=]*))$/

function parseMessage (message, data) {
  if (message === null || typeof message !== 'object') return

  if (message.text !== '' || !Array.isArray(message.extra) || message.extra.length < 3) return

  const children = message.extra

  const prefix = children[0]
  let displayName = data.senderName ?? { text: '' }
  let contents = { text: '' }

  if (isSeparatorAt(children, 1)) { // Missing/blank display name
    if (children.length > 3) contents = children[3]
  } else if (isSeparatorAt(children, 2)) {
    displayName = children[1]
    if (children.length > 4) contents = children[4]
  } else {
    return undefined
  }

  const playerListDisplayName = { extra: [prefix, displayName], text: '' }
  let sender
  if (data.senderUuid) {
    sender = data.players.find(player => player.uuid === data.senderUuid)
  } else {
    const playerListDisplayName = { extra: [prefix, displayName], text: '' }
    sender = data.players.find(player => util.isDeepStrictEqual(player.displayName, playerListDisplayName))
  }

  if (!sender) return undefined

  let plain = data.plain
  if (!plain) plain = getPlainContents(contents)

  return { sender, contents, type: 'minecraft:chat', displayName, plain }
}

function getPlainContents (contents) {
  let string = ''

  let format = getPlainFormatting(contents, {})
  if (format.startsWith('&r')) format = format.substring(2)
  string += format

  if (contents.text) string += contents.text

  if (contents.extra) {
  let previousChild = contents
    for (const child of contents.extra) {
      string += getPlainFormatting(child, previousChild)
      string += child.text

      previousChild = child
    }
  }

  return string
}

function getPlainFormatting (text, previousText) {
  if (isUrl(text)) return ''

  const format = getChangedFormatting(text, previousText, {})
  let string = ''

  if ('color' in format) string += colormap[format.color] || '&r'

  if (format.bold) string += '&l'
  if (format.italic) string += '&o'
  if (format.underlined) string += '&n'
  if (format.strikethrough) string += '&m'
  if (format.obfuscated) string += '&k'

  return string
}

function isSeparatorAt (children, start) {
  return (children[start]?.text === ':' || children[start]?.text === '\xa7f:') && children[start + 1]?.text === ' ' 
}

const isUrl = text => text.color === 'blue' && text.underlined && text.clickEvent?.action === 'open_url' && text.clickEvent?.value === (text.text?.includes?.('://') ? text.text : 'https://' + text.text) && urlRegex.test(text.text)

module.exports = parseMessage

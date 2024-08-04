const util = require('util')
const json5 = require('json5')

function parseMessage (message, data) {
  if (message === null || typeof message !== 'object') return

  if (!message.translate?.startsWith?.('chat.type.') || !Array.isArray(message.with) || message.with.length !== 2) return

  const [displayName, contents] = message.with

  let sender
  if (data.senderUuid) {
    sender = data.players.find(player => player.uuid === data.senderUuid)
  } else {
    const hoverEvent = displayName.hoverEvent
    if (hoverEvent?.action !== 'show_entity') return

    const value = hoverEvent.contents ? hoverEvent.contents : parseLegacyHoverEvent(hoverEvent.value?.text)

    if (!value) return undefined
    sender = data.players.find(player => player.uuid === value.id)
  }

  if (!sender) return undefined

  let plain = data.plain
  if (!plain) plain = String(contents.text ?? contents)

  return { sender, contents, type: 'minecraft:chat', displayName, plain }
}

function parseLegacyHoverEvent (value) {
  try {
    return json5.parse(value) // TODO: Use a proper SNBT parser
  } catch {
    return undefined
  }
}

module.exports = parseMessage

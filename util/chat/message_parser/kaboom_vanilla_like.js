const util = require('util')

function parseMessage (message, data) {
  if (message === null || typeof message !== 'object') return

  if (message.translate !== 'chat.type.text' || !Array.isArray(message.with) || message.with.length !== 2) return

  const [displayName, contents] = message.with

  let sender
  if (data.senderUuid) {
    sender = data.players.find(player => player.uuid === data.senderUuid)
  } else {
    const playerListDisplayName = { extra: [displayName], text: '' }
    sender = data.players.find(player => util.isDeepStrictEqual(player.displayName, playerListDisplayName))
  }

  if (!sender) return undefined

  let plain = data.plain
  if (!plain) plain = getPlainContents(contents)

  return { sender, contents, type: 'minecraft:chat', displayName, plain }
}

function getPlainContents (contents) {
  let string = contents.text
  if (contents.extra) for (const child of contents.extra) string += child.text

  return string
}

module.exports = parseMessage

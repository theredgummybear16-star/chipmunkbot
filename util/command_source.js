class CommandSource {
  constructor ({ bot, permissionLevel = 0, sendFeedback = () => {} } = {}) {
    this.bot = bot
    this.permissionLevel = permissionLevel
    this.sendFeedback = sendFeedback
  }

  sendError (error) {
    this.sendFeedback([{ text: '', color: 'red' }, error], false)
  }
}

module.exports = CommandSource

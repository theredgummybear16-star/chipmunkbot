const plainStringify = require('../chat/stringify/plain')

class TextMessage {
  constructor (text) {
    this.text = text
  }

  getString () {
    return plainStringify(this.text, { lang: {} })
  }

  toString () {
    return this.getString()
  }
}

module.exports = TextMessage

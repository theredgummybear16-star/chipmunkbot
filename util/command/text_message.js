const parseText = require('../text_parser.js')

class TextMessage {
  constructor (text) {
    this.text = text
  }

  getString () {
    const { clean } = parseText(this.text)
    return clean
  }

  toString () {
    return this.getString()
  }
}

module.exports = TextMessage

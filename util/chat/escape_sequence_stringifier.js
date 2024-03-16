const { colors, formatting, reset } = require('./formatting.json')

function escapeSequenceStringify (text, { sequences, lang = {}, parent } = {}) {
  text = normalize(text)

  let rootText = false
  if (parent == null) {
    parent = {}
    rootText = true
  }

  let formattingString = ''

  formattingString += sequences.colors[text.color ?? parent.color] || ''

  if (text.bold ?? parent.bold) formattingString += sequences.formatting.bold
  if (text.italic ?? parent.italic) formattingString += sequences.formatting.italic
  if (text.underlined ?? parent.underlined) formattingString += sequences.formatting.underlined
  if (text.strikethrough ?? parent.strikethrough) formattingString += sequences.formatting.strikethrough
  if (text.obfuscated ?? parent.obfuscated) formattingString += sequences.formatting.obfuscated

  if (!formattingString && !rootText) formattingString = sequences.reset

  let string = formattingString

  if (text.text != null) string += text.text
  if (text.translate != null) {
    let format
    if (Object.hasOwn(lang, text.translate)) format = lang[text.translate]
    else if (text.fallback != null) format = text.fallback
    else format = text.translate

    const _with = text.with || []

    string += format.replace(/%(?:(\d+)\$)?(s|%)/g, (g0, g1) => {
      if (g0 === '%%') return '%'

      const idx = g1 ? parseInt(g1) : i++
      if (_with[idx]) {
        return escapeSequenceStringify(_with[idx], { sequences, lang, parent: text }) + formattingString
      }

      return ''
    })
  }
  if (text.selector != null) string += text.selector
  if (text.keybind) {
    // TODO
  }

  if (text.extra) {
    for (const extra of text.extra) {
      string += escapeSequenceStringify(extra, { sequences, lang, parent: text })
    }
  }

  return string
}

const colorCodeMapper = colors => Object.fromEntries(colors.map(color => [color.name, color.code]))
const colorCodeSequences = { colors: colorCodeMapper(colors), formatting: colorCodeMapper(formatting), reset: reset.code }
const colorCodeStringify = (text, { lang }) => escapeSequenceStringify(text, { sequences: colorCodeSequences, lang })

const ansiMapper = colors => Object.fromEntries(colors.map(color => [color.name, color.ansi]))
const ansiSequences = { colors: ansiMapper(colors), formatting: ansiMapper(formatting), reset: reset.ansi }
const ansiSringify = (text, { lang }) => escapeSequenceStringify(text, { sequences: ansiSequences, lang })

function normalize (text) {
  if (typeof text === 'string') return { text }
  if (Array.isArray(text)) {
    const text2 = [...text]
    const text3 = { ...normalize(text2.shift()) }
    text3.extra = text2
    return text3
  }
  return text
}

module.exports = { escapeSequenceStringify, colorCodeStringify, ansiSringify }

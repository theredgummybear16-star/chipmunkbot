const { colors, formatting, reset } = require('../formatting.json')
const { normalize, intToRgb, getChangedFormatting } = require('../utility')

const colormap = {
  white: '\x0F\x0300',
  black: '\x0F\x0301',
  dark_blue: '\x0F\x0302',
  dark_green: '\x0F\x0303',
  red: '\x0F\x0304',
  dark_red: '\x0F\x0305',
  dark_purple: '\x0F\x0306',
  gold: '\x0F\x0307',
  yellow: '\x0F\x0308',
  green: '\x0F\x0309',
  dark_aqua: '\x0F\x0310',
  aqua: '\x0F\x0311',
  blue: '\x0F\x0312',
  light_purple: '\x0F\x0313',
  dark_gray: '\x0F\x0314',
  gray: '\x0F\x0315',
}
const formatmap = {
  bold: '\x02',
  underlined: '\x1F',
  italic: '\x1D',
  strikethrough: '\x1E',
  obfuscated: ''
}
const resetCode = '\x0F'

const colorcodemap = Object.fromEntries(colors.map(color => [color.code, colormap[color.name]]))
const formatcodemap = Object.fromEntries(formatting.map(format => [format.code, formatmap[format.name]]))

function ircStringify (text, { lang = {}, previousText, parent } = {}) {
  text = normalize(text)

  let string = getFormatting(text, previousText, parent)

  if (text.text != null) string += preprocessText(text.text)
  else if (text.translate != null) {
    let format
    if (Object.hasOwn(lang, text.translate)) format = lang[text.translate]
    else if (text.fallback != null) format = text.fallback
    else format = text.translate

    const _with = text.with || []
    let i = 0

    string += preprocessText(format).replace(/%(?:(\d+)\$)?(s|%)/g, (g0, g1) => {
      if (g0 === '%%') return '%'

      const idx = g1 ? parseInt(g1) : i++
      if (_with[idx]) {
        return ircStringify(_with[idx], { lang, previousText: text, parent: text }) + getFormatting(text, _with[idx], parent)
      }

      return ''
    })
  }
  else if (text.selector != null) string += preprocessText(text.selector)
  else if (text.keybind) {
    // TODO
  }

  if (text.extra) {
    let previousChild = text
    for (const child of text.extra) {
      string += ircStringify(child, { lang, previousText: previousChild, parent: text })
      previousChild = child
    }
  }

  return string
}

function getFormatting (text, previousText, parent) {
  const format = getChangedFormatting(text, previousText, parent)
  let string = ''

  if ('color' in format) {
    if (format.color && format.color[0] === '#') {
      const hex = format.color.substring(1).padStart(6, '0')
      string += '\x0F\x04' + hex
    }
    else if (colormap[format.color]) string += colormap[format.color]
    else if (parent) string += resetCode
  }

  if (format.bold) string += formatmap.bold
  if (format.italic) string += formatmap.italic
  if (format.underlined) string += formatmap.underlined
  if (format.strikethrough) string += formatmap.strikethrough
  if (format.obfuscated) string += formatmap.obfuscated

  return string
}

function preprocessText (input) {
  let string = ''

  for (let i = 0; i < input.length; i++) {
    const c = input[i]

    if (c === '§') {
      if ((i + 1) >= input.length) break

      const code = input.substring(i, i + 2)
      i++

      if (colorcodemap[code]) string += colorcodemap[code]
      else if (formatcodemap[code]) string += formatcodemap[code]
      else if (code === '\xa7r') string += resetCode

      continue
    }
    else string += c
  }

  return string
}

module.exports = ircStringify

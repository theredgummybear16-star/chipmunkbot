const { colors, formatting, reset } = require('../formatting.json')
const { normalize, intToRgb, getNearestColor, getChangedFormatting } = require('../utility')

const colormap = Object.fromEntries(colors.map(color => [color.name, color.code]))
const formatmap = Object.fromEntries(formatting.map(format => [format.name, format.code]))

function colorCodeStringify (text, { lang = {}, previousText, parent } = {}) {
  text = normalize(text)

  let string = getFormatting(text, previousText, parent)

  if (text.text != null) string += text.text
  else if (text.translate != null) {
    let format
    if (Object.hasOwn(lang, text.translate)) format = lang[text.translate]
    else if (text.fallback != null) format = text.fallback
    else format = text.translate

    const _with = text.with || []
    let i = 0

    string += format.replace(/%(?:(\d+)\$)?(s|%)/g, (g0, g1) => {
      if (g0 === '%%') return '%'

      const idx = g1 ? parseInt(g1) : i++
      if (_with[idx]) {
        return colorCodeStringify(_with[idx], { lang, previousText: text, parent: text }) + getFormatting(text, _with[idx], parent)
      }

      return ''
    })
  }
  else if (text.selector != null) string += text.selector
  else if (text.keybind) {
    // TODO
  }

  if (text.extra) {
    let previousChild = text
    for (const child of text.extra) {
      string += colorCodeStringify(child, { lang, previousText: previousChild, parent: text })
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
      const rgb = parseInt(format.color.substring(1), 16) & 0xffffff
      string += colors[getNearestColor(rgb)].code
    }
    else if (colormap[format.color]) string += colormap[format.color]
    else if (parent) string += reset.code
  }

  if (format.bold) string += formatmap.bold
  if (format.italic) string += formatmap.italic
  if (format.underlined) string += formatmap.underlined
  if (format.strikethrough) string += formatmap.strikethrough
  if (format.obfuscated) string += formatmap.obfuscated

  return string
}

module.exports = colorCodeStringify

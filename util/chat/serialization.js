function parseJsonText (json) {
  return JSON.parse(json)
}

function parseNbtText (data) {
  if (typeof data.value !== 'object') return data.value
  if (Array.isArray(data.value)) return [...data.value]
  if (data.type === 'list') return data.value.value.map(value => parseNbtText({ value }))
  return Object.fromEntries(Object.entries(data.value).map(([key, value]) => ([key === '' ? 'text' : key, parseNbtText(value)])))
}

module.exports = { parseJsonText, parseNbtText }

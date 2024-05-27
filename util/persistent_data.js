const fs = require('fs/promises')
const _fs = require('fs')
const nbt = require('prismarine-nbt')
const zlib = require('zlib')
const fileExists = require('./file_exists')

class PersistentData {
  #endianness
  data = null

  constructor (filepath) {
    this.filepath = filepath
    this.loaded = false
  }

  async load () {
    const { parsed, type } = await this.#loadData(this.filepath, true)

    this.data = this.parse(parsed)
    this.#endianness = type
    this.loaded = true
  }

  async #loadData (filepath, tryBackup) {
    if (!await fileExists(filepath)) {
      return { parsed: nbt.comp({}), type: 'big' }
    }

    const buffer = await fs.readFile(filepath)

    try {
      return nbt.parse(buffer)
    } catch (error) {
      if (tryBackup) return this.#loadData(filepath + '_old', false)
      throw error
    }
  }

  async save () {
    const data = this.unparse(this.data)
    if (await fileExists(this.filepath)) await fs.copyFile(this.filepath, this.filepath + '_old') // Back up our data before a save

    return new Promise((resolve, reject) => {
      const gzip = zlib.createGzip()
      const out = _fs.createWriteStream(this.filepath)

      gzip.on('finish', () => resolve())
      gzip.on('error', error => reject(error))
      out.on('error', error => reject(error))

      gzip.pipe(out)
      gzip.write(nbt.writeUncompressed(data))
      gzip.end()
    })
  }

  async unload (save) {
    if (save) await this.save()

    this.data = null
    this.#endianness = undefined
    this.loaded = false
  }

  parse (data) {
    return data
  }

  unparse (data) {
    return data
  }
}

module.exports = PersistentData

const nbt = require('prismarine-nbt')
const SNBT = require('../util/snbt')

function inject (bot) {
  // const mcData = require('minecraft-data')(bot._client.version)
  // const commandBlocks = [ mcData.blocksByName.command_block.id, mcData.blocksByName.chain_command_block.id, mcData.blocksByName.repeating_command_block.id ]

  const core = {}

  core.pos = { x: null, y: null, z: null }
  core.size = { fromX: -8, fromY: 0, fromZ: -8, toX: 8, toY: 0, toZ: 8 }
  core.block = { x: core.size.fromX, y: core.size.fromY, z: core.size.fromZ }
  core.refill = () => bot.chat.queue.push(`/fill ${core.pos.x + core.size.fromX} ${core.pos.y + core.size.fromY} ${core.pos.z + core.size.fromZ} ${core.pos.x + core.size.toX} ${core.pos.y + core.size.toY} ${core.size.toZ + core.pos.z} repeating_command_block${SNBT.stringify(nbt.comp({ CustomName: nbt.string(JSON.stringify('')) }))} destroy`)
  core.reset = (position = bot.position) => {
    core.pos = { x: Math.round(position.x), y: 0, z: Math.round(position.z) }
    core.block = { x: core.size.fromX, y: core.size.fromY, z: core.size.fromZ }
    core.refill()
  }
  core.run = async (command) => {
    if (!bot.loggedIn || !command) return

    core.block.x++
    if (core.block.x > core.size.toX) {
      core.block.x = core.size.fromX
      core.block.z++
      if (core.block.z > core.size.toZ) {
        core.block.z = core.size.fromZ
        core.block.y++
        if (core.block.y > core.size.toY) {
          core.block.x = core.size.fromX
          core.block.y = core.size.fromY
          core.block.z = core.size.fromZ
        }
      }
    }
    const location = { x: core.pos.x + core.block.x, y: core.pos.y + core.block.y, z: core.pos.z + core.block.z }
    bot._client.write('update_command_block', { location, command, mode: 1, flags: 0b100 })

    if (bot.brand !== 'kaboom') {
      setTimeout(() =>
        bot._client.write('update_command_block', { location, command: '', mode: 1, flags: 0b100 }
        ), 50)
    }
  }
  // bot._client.on('block_change', (packet) => {
  //  if (packet.location.x >= (core.pos.x + core.size.fromX) && packet.location.x <= (core.pos.x + core.size.toX)
  //  && packet.location.y >= (core.pos.y + core.size.fromY) && packet.location.y <= (core.pos.y + core.size.toY)
  //  && packet.location.z >= (core.pos.z + core.size.fromZ) && packet.location.z <= (core.pos.z + core.size.toZ)
  //  && !commandBlocks.includes(packet.type))
  //  bot.core.refill()
  // })

  bot.core = core
  bot._client.on('position', (position) => {
    bot.core.reset(position)
  })
  setInterval(bot.core.reset, 60 * 1000)
}

module.exports.bot = inject

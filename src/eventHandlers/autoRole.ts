import { GuildMember } from 'discord.js'

import { EventHandler } from '@/eventHandlers'

async function guildMemberAdd(member: GuildMember) {
    // await member.roles.add('798356990359240734')
    await member.roles.add('1042874549731078196')
}

export const autoRoleEventHandler: EventHandler = {
    guildMemberAdd,
}

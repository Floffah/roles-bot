import { GuildMember } from 'discord.js'

import { EventHandler } from '@/eventHandlers'

async function guildMemberAdd(member: GuildMember) {
    await member.roles.add('798356990359240734')
}

export const autoRoleEventHandler: EventHandler = {
    guildMemberAdd,
}

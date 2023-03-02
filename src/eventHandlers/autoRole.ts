import { GuildMember } from 'discord.js'

import { EventHandler } from '@/eventHandlers'

async function guildMemberAdd(member: GuildMember) {
    // await member.roles.add('798356990359240734')
    try {
        await member.roles.add('1042874549731078196')
        console.log('added role')
    } catch (e) {
        console.log(e)
    }
}

export const autoRoleEventHandler: EventHandler = {
    guildMemberAdd,
}

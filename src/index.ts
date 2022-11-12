import { Client, IntentsBitField } from 'discord.js'
import 'dotenv/config'

export const client = new Client({
    intents: [IntentsBitField.Flags.Guilds, IntentsBitField.Flags.GuildMembers],
})

async function init() {
    await client.login()

    client.user?.setPresence({
        status: 'invisible',
    })

    // const guild = await client.guilds.fetch('782979049403973682')
    // const guildMembers = await guild.members.fetch()
    //
    // let total = 0
    // for (const guildMember of guildMembers.values()) {
    //     if (
    //         !guildMember.roles.cache.has('798356990359240734') &&
    //         guildMember.joinedTimestamp &&
    //         guildMember.joinedTimestamp <
    //             new Date('September 1, 2022 03:24:00').getTime()
    //     ) {
    //         console.log('added role to', guildMember.user.tag)
    //         total++
    //         await guildMember.roles.add('798356990359240734')
    //     }
    // }
    // console.log(total)

    client.on('guildMemberAdd', async (member) => {
        console.log('added role to', member.user.tag)
        await member.roles.add('798356990359240734')
    })
}

init()

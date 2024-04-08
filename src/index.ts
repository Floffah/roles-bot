import { Client, IntentsBitField, SlashCommandBuilder } from 'discord.js'
import 'dotenv/config'

import { commands } from '@/commands'
import { eventHandlers } from '@/eventHandlers'
import { Command } from '@/types/commands'

export const client = new Client({
    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildMembers,
        IntentsBitField.Flags.GuildEmojisAndStickers,
        IntentsBitField.Flags.GuildMessageReactions,
        IntentsBitField.Flags.GuildMessages,
    ],
    presence: {
        status: 'invisible',
    },
})

export const registeredCommands = new Map<string, Command>()

async function init() {
    await client.login()

    for (const eventHandler of eventHandlers) {
        for (const [event, handler] of Object.entries(eventHandler)) {
            if (event === 'botInit') {
                await handler()
            } else {
                client.on(event, handler)
            }
        }
    }

    let applicationCommands: SlashCommandBuilder[] = []

    for (const command of commands) {
        applicationCommands.push(
            new SlashCommandBuilder()
                .setName(command.name)
                .setDescription(command.description),
        )

        registeredCommands.set(command.name, command)
    }

    await client.application?.commands.set(applicationCommands)

    console.log('bot started')

    const studyverseGuild = await client.guilds.fetch('782979049403973682')
    const members = await studyverseGuild.members.fetch()
    console.log('members', members.size)
    for (let member of members.values()) {
        if (member.user.bot) continue
        member = await member.fetch()
        const roles = member.roles.cache
        if (!roles.has('1042874549731078196') && !member.user.bot) {
            await member.roles.add('1042874549731078196')
            console.log('added missing role')
        } else {
            console.log('skipped user')
        }
    }
}

init()

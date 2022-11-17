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
}

init()

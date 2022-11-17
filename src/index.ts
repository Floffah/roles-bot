import { Client, IntentsBitField } from 'discord.js'
import 'dotenv/config'

import { eventHandlers } from '@/eventHandlers'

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

    console.log('bot started')
}

init()

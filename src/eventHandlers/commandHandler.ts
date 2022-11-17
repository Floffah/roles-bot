import { Interaction } from 'discord.js'

import { registeredCommands } from '@/index'

async function interactionCreate(interaction: Interaction) {
    if (
        interaction.isCommand() &&
        registeredCommands.has(interaction.commandName)
    ) {
        const command = registeredCommands.get(interaction.commandName)

        if (command) {
            await command.execute(interaction)
        }
    }
}

export const commandHandlerEventHandler = {
    interactionCreate,
}

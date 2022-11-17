import { subjectRoles } from '@/data/discordEmojiRoles'
import { Command } from '@/types/commands'

export const roomCommand: Command = {
    name: 'room',
    description: "Get a link to your subject's room",
    execute: async (interaction) => {
        const associatedReactionRole = subjectRoles.find(
            (role) => role.associatedChannelId === interaction.channelId,
        )

        if (
            associatedReactionRole &&
            associatedReactionRole.associatedRoomName
        ) {
            await interaction.reply(
                `Check out ${associatedReactionRole.associatedRoomName}, ${associatedReactionRole.associatedRoomDescription}\n\nClick to join room:\n<${associatedReactionRole.associatedRoomLink}>`,
            )
        } else {
            await interaction.reply({
                content: 'This channel is not associated with any subject',
                ephemeral: true,
            })
        }
    },
}

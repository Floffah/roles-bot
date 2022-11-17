import {
    MessageReaction,
    PartialMessageReaction,
    PartialUser,
    User,
} from 'discord.js'

import {
    academicLevelRoles,
    locationRoles,
    subjectRoles,
} from '@/data/discordEmojiRoles'
import {
    academicLevelMenuMessageId,
    locationMenuMessageId,
    subjectMenuMessageId,
} from '@/eventHandlers/addRolesMenu/discordIds'
import { ensureMemberRole } from '@/eventHandlers/addRolesMenu/ensureMemberRole'
import { usersProcessingReactionPromises } from '@/eventHandlers/addRolesMenu/index'

const allReactionRoles = [
    ...locationRoles,
    ...academicLevelRoles,
    ...subjectRoles,
]

export async function messageReactionRemove(
    reaction: MessageReaction | PartialMessageReaction,
    user: User | PartialUser,
) {
    // make sure the message is one of the three reaction menus
    if (
        ![
            locationMenuMessageId,
            academicLevelMenuMessageId,
            subjectMenuMessageId,
        ].includes(reaction.message.id)
    ) {
        return
    }

    // wait for other reactions to finish processing
    if (usersProcessingReactionPromises.has(user.id)) {
        await Promise.all(
            usersProcessingReactionPromises.get(user.id) as Promise<void>[],
        )
    }

    // add a new promise that will resolve when the reaction is done processing
    usersProcessingReactionPromises.set(user.id, [
        ...(usersProcessingReactionPromises.get(user.id) ?? []),
        new Promise(async (resolve) => {
            // get the corresponding role to the reaction
            const correspondingReactionRole = allReactionRoles.find(
                (reactionRole) =>
                    reactionRole.emojiId === reaction.emoji.id ||
                    reactionRole.emojiId === reaction.emoji.name,
            )

            // if it exists then remove it from the user
            if (correspondingReactionRole) {
                const member = await reaction.message.guild?.members.fetch(
                    user.id,
                )

                if (member) {
                    await member.roles.remove(correspondingReactionRole.roleId)

                    resolve()

                    // now check if the user has at least one role from each menu and give them the member role if so
                    await ensureMemberRole(
                        member,
                        correspondingReactionRole,
                        'remove',
                    )
                } else {
                    resolve()
                }
            } else {
                resolve()
            }
        }),
    ])
}

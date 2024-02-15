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
import { RoleData } from '@/types/roles'

export async function messageReactionAdd(
    reaction: MessageReaction | PartialMessageReaction,
    user: User | PartialUser,
) {
    if (reaction.message.id === locationMenuMessageId) {
        await handleSpecificReactionMenu(locationRoles, 1, reaction, user)
    } else if (reaction.message.id === academicLevelMenuMessageId) {
        await handleSpecificReactionMenu(academicLevelRoles, 1, reaction, user)
    } else if (reaction.message.id === subjectMenuMessageId) {
        await handleSpecificReactionMenu(subjectRoles, 3, reaction, user)
    }
}

async function handleSpecificReactionMenu(
    roleData: RoleData,
    maxRoles: number,
    reaction: MessageReaction | PartialMessageReaction,
    user: User | PartialUser,
) {
    // make sure we don't process multiple reactions at the same time and accidentally allow the user more than maxRoles
    if (usersProcessingReactionPromises.has(user.id)) {
        await Promise.all(
            usersProcessingReactionPromises.get(user.id) as Promise<void>[],
        )
    }

    // add a new promise that resolves when we're done processing this reaction
    usersProcessingReactionPromises.set(user.id, [
        ...(usersProcessingReactionPromises.get(user.id) ?? []),
        new Promise(async (resolve) => {
            // fetch the message and member from the discord api
            const message = await reaction.message.fetch()
            const member = await message.guild?.members.fetch(user.id)

            if (member) {
                // get all the roles the user already has
                const existingRoles = member.roles.cache.filter((userRole) =>
                    roleData.some(
                        (reactionRole) => reactionRole.roleId === userRole.id,
                    ),
                )

                // if the user has reached the max number of roles, remove one
                if (existingRoles.size >= maxRoles) {
                    let messageReactions = Array.from(
                        reaction.message.reactions.cache.values(),
                    )

                    // get list of reactions the user currently is reacted to, sorted by the order of the roleData array
                    const userReactions = messageReactions
                        .filter((messageReaction) =>
                            existingRoles.some((existingRole) => {
                                const correspondingReactionRole = roleData.find(
                                    (reactionRole) =>
                                        reactionRole.roleId === existingRole.id,
                                )
                                return (
                                    correspondingReactionRole?.emojiId ===
                                        messageReaction.emoji.id ||
                                    correspondingReactionRole?.emojiId ===
                                        messageReaction.emoji.name
                                )
                            }),
                        )
                        .sort((a, b) => {
                            const aIndex = roleData.findIndex(
                                (reactionRole) =>
                                    reactionRole.emojiId === a.emoji.id ||
                                    reactionRole.emojiId === a.emoji.name,
                            )
                            const bIndex = roleData.findIndex(
                                (reactionRole) =>
                                    reactionRole.emojiId === b.emoji.id ||
                                    reactionRole.emojiId === b.emoji.name,
                            )

                            return aIndex - bIndex
                        })

                    // figure out if the emoji the user just reacted to is before the ones they currently have ...
                    const newReactionIsBeforeExisting =
                        roleData.findIndex(
                            (reactionRole) =>
                                reactionRole.emojiId === reaction.emoji.id ||
                                reactionRole.emojiId === reaction.emoji.name,
                        ) <
                        roleData.findIndex(
                            (reactionRole) =>
                                reactionRole.emojiId ===
                                    userReactions[0].emoji.id ||
                                reactionRole.emojiId ===
                                    userReactions[0].emoji.name,
                        )

                    // ... and if so reverse the array so we remove the last one instead of the one they just reacted to
                    if (newReactionIsBeforeExisting) {
                        messageReactions = messageReactions.reverse()
                    }

                    // remove the first reaction in the array and remove the corresponding role if applicable
                    for (const oldReaction of messageReactions) {
                        // check if the user has the role
                        const correspondingReactionRole = roleData.find(
                            (reactionRole) =>
                                reactionRole.emojiId === oldReaction.emoji.id ||
                                reactionRole.emojiId === oldReaction.emoji.name,
                        )
                        const hasCorrespondingRole =
                            correspondingReactionRole &&
                            existingRoles.has(correspondingReactionRole.roleId)

                        // and make sure its not the one they just reacted to
                        const reactionEmojiIdentical =
                            oldReaction.emoji.id === 'null' ||
                            oldReaction.emoji.id === null
                                ? oldReaction.emoji.name === reaction.emoji.name
                                : oldReaction.emoji.id === reaction.emoji.id

                        if (reactionEmojiIdentical || !hasCorrespondingRole) {
                            continue
                        }

                        // and finally remove it
                        await oldReaction.users.remove(user.id)

                        if (correspondingReactionRole) {
                            await member.roles.remove(
                                correspondingReactionRole.roleId,
                            )
                        }

                        break
                    }
                }

                // find the role and add it to the user
                const reactionRole = roleData.find(
                    (role) =>
                        role.emojiId === reaction.emoji.id ||
                        role.emojiId === reaction.emoji.name,
                )
                if (reactionRole) {
                    await member.roles.add(reactionRole.roleId)

                    // if (reactionRole.associatedChannelId) {
                    //     const associatedChannel =
                    //         await reaction.message.guild?.channels.fetch(
                    //             reactionRole.associatedChannelId,
                    //         )
                    //
                    //     if (
                    //         associatedChannel &&
                    //         associatedChannel.isTextBased()
                    //     ) {
                    //         await associatedChannel.send(
                    //             `Hey <#${reactionRole.associatedChannelId}> squad! Please welcome your new study buddy to the group, <@${user.id}> 👋`,
                    //         )
                    //     }
                    // }

                    resolve()

                    // now check if the user has at least one role from each menu (not roleData)
                    await ensureMemberRole(member, reactionRole, 'add')
                } else {
                    resolve()
                }
            } else {
                resolve()
            }
        }),
    ])
}

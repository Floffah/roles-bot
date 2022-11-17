import { EventHandler } from '@/eventHandlers'
import {
    academicLevelMenuMessageId,
    addRolesChannelId,
    locationMenuMessageId,
    studyverseGuildId,
    subjectMenuMessageId,
} from '@/eventHandlers/addRolesMenu/discordIds'
import { messageReactionAdd } from '@/eventHandlers/addRolesMenu/onAdd'
import { messageReactionRemove } from '@/eventHandlers/addRolesMenu/onRemove'
import { client } from '@/index'

async function botInit() {
    const studyverseGuild = await client.guilds.fetch(studyverseGuildId)
    const addRolesChannel = await studyverseGuild.channels.fetch(
        addRolesChannelId,
    )

    // fetch associated messages so we start getting reaction events for them
    if (addRolesChannel && addRolesChannel.isTextBased()) {
        await addRolesChannel.messages.fetch(locationMenuMessageId)
        await addRolesChannel.messages.fetch(academicLevelMenuMessageId)
        await addRolesChannel.messages.fetch(subjectMenuMessageId)
    }
}

export const usersProcessingReactionPromises = new Map<
    string,
    Promise<void>[]
>()

export const addRolesMenu: EventHandler = {
    botInit,
    messageReactionAdd,
    messageReactionRemove,
}

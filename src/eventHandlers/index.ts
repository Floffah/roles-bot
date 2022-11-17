import { ClientEvents } from 'discord.js'

import { addRolesMenu } from '@/eventHandlers/addRolesMenu'

export type EventHandler = Partial<
    Record<
        keyof ClientEvents | 'botInit',
        (...args: any[]) => void | Promise<void>
    >
>

export const eventHandlers: EventHandler[] = [
    // autoRoleEventHandler,
    addRolesMenu,
]

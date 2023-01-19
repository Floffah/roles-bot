import { ClientEvents } from 'discord.js'

import { addRolesMenu } from '@/eventHandlers/addRolesMenu'
import { autoRoleEventHandler } from '@/eventHandlers/autoRole'
import { commandHandlerEventHandler } from '@/eventHandlers/commandHandler'

export type EventHandler = Partial<
    Record<
        keyof ClientEvents | 'botInit',
        (...args: any[]) => void | Promise<void>
    >
>

export const eventHandlers: EventHandler[] = [
    autoRoleEventHandler,
    addRolesMenu,
    commandHandlerEventHandler,
]

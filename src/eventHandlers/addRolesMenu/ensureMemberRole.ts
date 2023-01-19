import { GuildMember } from 'discord.js'

// import {
//     academicLevelRoles,
//     locationRoles,
//     subjectRoles,
// } from '@/data/discordEmojiRoles'
// import { memberRoleId } from '@/eventHandlers/addRolesMenu/discordIds'
import { RoleData } from '@/types'

export async function ensureMemberRole(
    member: GuildMember,
    reactionRole: RoleData[number],
    type: 'add' | 'remove',
) {
    // now check if the user has at least one role from each menu (not roleData)
    const userRoles = member.roles.cache.clone()
    if (type === 'add') {
        userRoles.set(reactionRole.roleId, {} as any)
    } else {
        userRoles.delete(reactionRole.roleId)
    }

    // const menus = [locationRoles, academicLevelRoles, subjectRoles]
    // const userHasRoleFromAllMenus = menus.every((menu) =>
    //     menu.some((role) => userRoles.has(role.roleId)),
    // )
    //
    // // if they do, give them the member role
    // if (userHasRoleFromAllMenus) {
    //     await member.roles.add(memberRoleId)
    //     // but if they have the member role but not all the roles from all the menus, remove the member role
    // } else if (userRoles.has(memberRoleId)) {
    //     await member.roles.remove(memberRoleId)
    // }
}

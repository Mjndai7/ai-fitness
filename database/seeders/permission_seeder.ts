import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { Permission } from 'adonis-lucid-permission/services/permission'
import { Role } from 'adonis-lucid-permission/services/role'

export default class extends BaseSeeder {
  async run() {
    const superAdmin = await Role.create({ name: 'super admin' })
    const admin = await Role.create({ name: 'admin' })
    const user = await Role.create({ name: 'user' })

    const permission = await Permission.create({ name: 'add profile' })

    await superAdmin.syncPermissions(permission)
    await admin.syncPermissions(permission)
    await user.syncPermissions(permission)
  }
}

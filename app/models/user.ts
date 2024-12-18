import { DateTime } from 'luxon'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { BaseModel, column, hasOne, manyToMany } from '@adonisjs/lucid/orm'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { withAuthorizable } from 'adonis-lucid-permission'
import { DbRememberMeTokensProvider } from '@adonisjs/auth/session'
import { DbAccessTokensProvider } from '@adonisjs/auth/access_tokens'
import Profile from './profile.js'
import type { HasOne, ManyToMany } from '@adonisjs/lucid/types/relations'
import Allergy from './allergy.js'
import Diet from './diet.js'
import { Filterable } from 'adonis-lucid-filter'
import UserFilter from './filters/user_filter.js'
import Challenge from './challenge.js'
import Goal from './goal.js'

const AuthFinder = withAuthFinder(() => hash.use('scrypt'), {
  uids: ['email', 'phone'],
  passwordColumnName: 'otp',
})

const HasAuthorizable = withAuthorizable({
  rolesPivotTable: 'user_roles',
  permissionsPivotTable: 'user_permissions',
})

export default class User extends compose(BaseModel, AuthFinder, Filterable, HasAuthorizable) {
  static $filter = () => UserFilter

  static rememberMeTokens = DbRememberMeTokensProvider.forModel(User)

  static accessTokens = DbAccessTokensProvider.forModel(User, {
    expiresIn: '30 days',
    prefix: 'oat_',
    table: 'auth_access_tokens',
    type: 'auth_token',
    tokenSecretLength: 40,
  })

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare firstName: string

  @column()
  declare lastName: string | null

  @column()
  declare email: string

  @column()
  declare phone: string

  @column()
  declare whatsapp: string

  @column()
  declare gender: 'male' | 'female' | 'other'

  @column()
  declare origin:
    | 'instagram'
    | 'facebook'
    | 'twitter'
    | 'youtube'
    | 'linkedin'
    | 'pinterest'
    | 'snapchat'
    | 'tiktok'
    | 'reddit'
    | 'whatsapp'
    | 'telegram'
    | 'discord'
    | 'referral'
    | 'other'

  @column({ serializeAs: 'password' })
  declare otp: string

  @column.dateTime()
  declare dob: DateTime

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null

  @column.dateTime({ serializeAs: 'otp_generated_at' }) // Add this line
  declare otp_generated_at: DateTime | null // Declare the new field

  @hasOne(() => Profile)
  declare profile: HasOne<typeof Profile>

  @manyToMany(() => Allergy, {
    pivotTable: 'user_allergies',
  })
  declare allergies: ManyToMany<typeof Allergy>

  @manyToMany(() => Goal, {
    pivotTable: 'user_goals',
  })
  declare goals: ManyToMany<typeof Goal>

  @manyToMany(() => Diet, {
    pivotTable: 'user_diets',
  })
  declare diets: ManyToMany<typeof Diet>

  @manyToMany(() => Challenge, {
    pivotTable: 'user_challenges',
  })
  declare challenges: ManyToMany<typeof Challenge>
}

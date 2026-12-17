import {sqliteTable,text,integer,check} from 'drizzle-orm/sqlite-core'
import {sql} from 'drizzle-orm'
export const orders=sqliteTable('orders',{id:text('id').primaryKey(),owner:text('owner').notNull(),details:text('details').notNull(),created:integer('created').notNull(),status:text('status').notNull(),tracking:text('tracking')})
export const inventory=sqliteTable('inventory',{sku:text('sku').primaryKey(),available:integer('available').notNull()},t=>[check('nonnegative',sql`${t.available} >= 0`)])

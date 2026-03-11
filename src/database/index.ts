import { PrismaPg } from '@prisma/adapter-pg'
import 'dotenv/config'

import { PrismaClient } from '../../prisma/generated/client'

const connectionString = process.env.DATABASE_URL
if (!connectionString) throw new Error('DATABASE_URL not found')
const adapter = new PrismaPg({ connectionString })
export const db = new PrismaClient({ adapter })

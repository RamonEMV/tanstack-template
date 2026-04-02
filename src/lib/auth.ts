import { betterAuth } from 'better-auth'
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { db } from "#/db/index" // <--- Path to your Drizzle db instance
import { tanstackStartCookies } from 'better-auth/tanstack-start'

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "mysql", // Change to "sqlite" or "mysql" depending on your DB
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [tanstackStartCookies()],
})

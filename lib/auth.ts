import { betterAuth } from "better-auth";
import { admin, username } from "better-auth/plugins";
import { pool } from "./db";

export const auth = betterAuth({
    database: pool,
    emailAndPassword: {
        enabled: true
    },
    // username plugin handles the schema
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        },
    },
    plugins: [
        admin(),
        username()
    ],
    secret: process.env.BETTER_AUTH_SECRET || "luxuriously-secret-key-1234567890",
    baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
});

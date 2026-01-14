import {z} from "zod"

export const RefreshTokenSchema = z.object({
    refreshToken: z.string().nonempty("Refresh token cannot be empty")
});

export type RefreshTokenInput = z.infer<typeof RefreshTokenSchema>


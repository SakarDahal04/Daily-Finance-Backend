import { z } from "zod";
// const ACCEPTED_FILE_TYPES = ["xlsx", "csv"];

export const PanUserSchema = z.object({
  partyName: z.string().nonempty("Name must be provided"),
  panNumber: z.string().length(9, "Pan number must be of length 9"),
  address: z.string().min(3, "Address should have at least 3 characters"),
  phoneNumber: z
    .string()
    .regex(/^\d{9,10}$/, "Number must be of length 9 or 10"),
});

export const PanUserViaExcel = z.object({
  buffer: z.instanceof(Buffer, { message: "File buffer is missing" }),
  mimetype: z
    .string()
    .refine(
      (type) =>
        type ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      {
        message: "Only .xlsx files are allowed",
      }
    ),
  size: z.number().max(5 * 1024 * 1024, "File size must be less than 5MB"),
});

export type PanInput = z.infer<typeof PanUserSchema>;

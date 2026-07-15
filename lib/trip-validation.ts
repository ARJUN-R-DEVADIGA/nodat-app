import { z } from "zod";

export const createTripSchema = z.object({
  title: z
    .string()
    .min(3, "Trip title must be at least 3 characters"),

  destination: z
    .string()
    .min(2, "Destination is required"),

  description: z
    .string()
    .optional(),

  budget: z
    .number()
    .min(0),

  startDate: z.coerce.date(),

  endDate: z.coerce.date(),
});
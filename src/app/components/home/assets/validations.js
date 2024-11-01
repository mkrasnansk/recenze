import { z } from "zod";

export const validationAddReview = z.object({
  productTitle: z
    .string()
    .trim()
    .max(50, {
      message: "Toto pole môže mať maximálne 50 znakov.",
    })
    .min(1, {
      message: "Toto pole musi byť vyplnené.",
    }),
  subtitle: z.string().trim().min(1, {
    message: "Toto pole musi byť vyplnené.",
  }),
  base64: z.string().trim().optional(),
  companie: z.string().trim().min(1, {
    message: "Toto pole musi byť vyplnené.",
  }),
  urlLink: z
    .string()
    .refine(
      (value) =>
        value === "" ||
        /^(https?):\/\/(?=.*\.[a-z]{2,})[^\s$.?#].[^\s]*$/i.test(value),
      {
        message:
          "Toto pole musi obsahovat validnu url adresu (https://www.google/abc...).",
      }
    )
    .optional(),
});

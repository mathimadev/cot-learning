import { z } from "zod";

export const credentialsSchema = z.object({
  email: z.string().trim().email("Correo inválido").max(254),
  password: z
    .string()
    .min(8, "Mínimo 8 caracteres")
    .max(128, "Máximo 128 caracteres"),
});

export const registerSchema = credentialsSchema.extend({
  name: z
    .string()
    .trim()
    .min(2, "Nombre demasiado corto")
    .max(80, "Nombre demasiado largo"),
});

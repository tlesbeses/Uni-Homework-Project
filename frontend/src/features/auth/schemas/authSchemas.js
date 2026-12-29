import { z } from "zod";

export const studentNumberSchema = z.string().trim().regex(/^[a-zA-Z0-9-]{1,32}$/, "Usá entre 1 y 32 letras, números o guiones");

export const registerSchema = z.object({
    username: z.string().min(3, "Mínimo 3 caracteres"),
    first_name: z.string().min(2, "El nombre es obligatorio"),
    last_name: z.string().min(2, "El apellido es obligatorio"),
    student_number: studentNumberSchema,
    email: z.string().email("Correo inválido"),
    password: z.string().min(6, "Mínimo 6 caracteres"),
    confirmPassword: z.string(),
    acceptTerms: z.boolean().refine((value) => value === true, {
        message: "Debés aceptar los Términos y Condiciones y la Política de Privacidad"
    })
}).refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"]
});

export const loginSchema = z.object({
    username: z.string().min(1, "El usuario es obligatorio"),
    password: z.string().min(1, "La contraseña es obligatoria")
});

export const forgotPasswordSchema = z.object({
    email: z.string().email("Correo inválido")
});

export const resetPasswordSchema = z.object({
    newPassword: z.string().min(6, "Mínimo 6 caracteres"),
    confirmPassword: z.string()
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"]
});

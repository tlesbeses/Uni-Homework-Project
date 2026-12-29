import { InputField } from "@/shared/components/ui/InputField";
import { Button } from "@/shared/components/ui/Button";
import { useUserForm } from "../hooks/useUserForm";
import { useAuth } from "../providers/AuthProvider";

export const UserForm = () => {
    const { isStudent } = useAuth();
    const { register, handleSubmit, errors, isSubmitting, serverError, onSubmit } = useUserForm();

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-3" noValidate>
            <InputField
                label="Nombre de usuario"
                name="username"
                register={register}
                error={errors.username?.message}
                placeholder="Tu usuario"
            />

            <InputField
                label="Nombre"
                name="first_name"
                register={register}
                error={errors.first_name?.message}
                placeholder="Tu nombre"
            />

            <InputField
                label="Apellido"
                name="last_name"
                register={register}
                error={errors.last_name?.message}
                placeholder="Tu apellido"
            />

            {isStudent && <InputField
                label="ID de estudiante"
                name="student_number"
                register={register}
                error={errors.student_number?.message}
                placeholder="Tu ID de estudiante"
            />}

            <InputField
                label="Correo electrónico"
                name="email"
                type="email"
                register={register}
                error={errors.email?.message}
                placeholder="correo@ejemplo.com"
            />

            {serverError && (
                <p className="text-red-500 text-xs">{serverError}</p>
            )}

            <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full"
            >
                {isSubmitting ? "Guardando..." : "Guardar cambios"}
            </Button>
        </form>
    );
};

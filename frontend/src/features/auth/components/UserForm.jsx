import { InputField } from "@/shared/components/ui/InputField";
import { Button } from "@/shared/components/ui/Button";
import { useUserForm } from "../hooks/useUserForm";
import { useAuth } from "../providers/AuthProvider";

export const UserForm = () => {
    const { user, isStudent } = useAuth();
    const { register, handleSubmit, errors, isSubmitting, serverError, onSubmit } = useUserForm();

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-3" noValidate>
            {isStudent && user?.student_number && <p className="text-sm text-gray-600">ID de estudiante: {user.student_number}</p>}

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

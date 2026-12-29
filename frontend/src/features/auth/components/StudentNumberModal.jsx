import { useState } from "react";
import { useAuth } from "@/features/auth/providers/AuthProvider";
import { setStudentNumber } from "@/features/auth/services/authService";
import { Modal } from "@/shared/components/ui/Modal";
import { Button } from "@/shared/components/ui/Button";
import { needsTermsAcceptance } from "@/features/legal/utils";

export const StudentNumberModal = () => {
    const { user, isStudent, isImpersonating, updateUser } = useAuth();
    const [value, setValue] = useState("");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const open = Boolean(user && isStudent && !user.student_number && !isImpersonating && !needsTermsAcceptance(user));

    const submit = async (event) => {
        event.preventDefault();
        const number = value.trim().toUpperCase();
        if (!/^[A-Z0-9-]{1,32}$/.test(number)) {
            setError("Usá entre 1 y 32 letras, números o guiones.");
            return;
        }
        setSaving(true);
        setError("");
        try {
            const updated = await setStudentNumber(number);
            updateUser(updated);
        } catch (err) {
            const detail = err.response?.data?.student_number;
            setError(Array.isArray(detail) ? detail[0] : detail || "No se pudo guardar el ID. Intentá de nuevo.");
        } finally {
            setSaving(false);
        }
    };

    if (!open) {
        return null;
    }
    return (
        <Modal open title="Agregá tu ID de estudiante">
            <form onSubmit={submit} className="space-y-4 p-6">
                <p className="text-sm text-gray-600">Necesitamos tu ID para identificar tus inscripciones y notas. Ingresalo para continuar.</p>
                <label htmlFor="student-number" className="block text-sm font-medium text-gray-700">ID de estudiante</label>
                <input id="student-number" value={value} onChange={(event) => setValue(event.target.value)}
                    maxLength={32} autoComplete="off" aria-invalid={Boolean(error)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400" />
                {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                <Button type="submit" loading={saving} disabled={saving} className="w-full">Guardar ID</Button>
            </form>
        </Modal>
    );
};

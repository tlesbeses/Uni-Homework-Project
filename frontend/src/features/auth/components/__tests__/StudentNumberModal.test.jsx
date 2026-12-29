import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StudentNumberModal } from "../StudentNumberModal";

const { auth, saveNumber } = vi.hoisted(() => ({
    auth: {
        user: { id: 1, roles: ["Student"], student_number: null },
        isStudent: true,
        isImpersonating: false,
        updateUser: vi.fn(),
    },
    saveNumber: vi.fn(),
}));

vi.mock("@/features/auth/providers/AuthProvider", () => ({ useAuth: () => auth }));
vi.mock("@/features/auth/services/authService", () => ({ setStudentNumber: saveNumber }));

describe("StudentNumberModal", () => {
    beforeEach(() => {
        auth.user = { id: 1, roles: ["Student"], student_number: null };
        auth.isStudent = true;
        auth.isImpersonating = false;
        auth.updateUser.mockReset();
        saveNumber.mockReset();
    });

    it("requires a missing student ID and saves it before continuing", async () => {
        saveNumber.mockResolvedValue({ ...auth.user, student_number: "STU-0042" });
        render(<StudentNumberModal />);
        expect(screen.getByRole("dialog")).toBeInTheDocument();
        expect(screen.queryByRole("button", { name: "Cerrar" })).not.toBeInTheDocument();
        const input = screen.getByLabelText("ID de estudiante");
        expect(input).toHaveClass("bg-white", "text-gray-900");
        await userEvent.type(input, "stu-0042");
        expect(input).toHaveValue("stu-0042");
        await userEvent.click(screen.getByRole("button", { name: "Guardar ID" }));
        await waitFor(() => expect(saveNumber).toHaveBeenCalledWith("STU-0042"));
        expect(auth.updateUser).toHaveBeenCalledWith(expect.objectContaining({ student_number: "STU-0042" }));
    });

    it("keeps the prompt open when the ID is already used", async () => {
        saveNumber.mockRejectedValue({ response: { data: { student_number: ["Este ID de estudiante ya está registrado."] } } });
        render(<StudentNumberModal />);
        await userEvent.type(screen.getByLabelText("ID de estudiante"), "STU-0042");
        await userEvent.click(screen.getByRole("button", { name: "Guardar ID" }));
        expect(await screen.findByRole("alert")).toHaveTextContent("ya está registrado");
        expect(screen.getByRole("dialog")).toBeInTheDocument();
    });

    it("does not prompt teachers or students who already have an ID", () => {
        auth.isStudent = false;
        const { rerender } = render(<StudentNumberModal />);
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
        auth.isStudent = true;
        auth.user.student_number = "STU-0042";
        rerender(<StudentNumberModal />);
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
});

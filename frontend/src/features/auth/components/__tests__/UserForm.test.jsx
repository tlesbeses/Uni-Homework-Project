import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { UserForm } from "../UserForm";

const { auth, updateProfile } = vi.hoisted(() => ({
    auth: {
        user: {
            id: 7, username: "ana", first_name: "Ana", last_name: "Pez",
            email: "ana@example.com", student_number: "STU-0042", roles: ["Student"],
        },
        isStudent: true,
        updateUser: vi.fn(),
    },
    updateProfile: vi.fn(),
}));

vi.mock("@/features/auth/providers/AuthProvider", () => ({ useAuth: () => auth }));
vi.mock("@/features/auth/services/authService", () => ({ updateUserProfile: updateProfile }));
vi.mock("react-toastify", () => ({ toast: { success: vi.fn() } }));

describe("UserForm", () => {
    beforeEach(() => {
        auth.updateUser.mockReset();
        updateProfile.mockReset();
    });

    it("lets a student edit their ID and stores the server's normalized value", async () => {
        updateProfile.mockResolvedValue({ ...auth.user, student_number: "STU-0099" });
        render(<MemoryRouter><UserForm /></MemoryRouter>);
        const input = screen.getByLabelText("ID de estudiante");
        expect(input).toHaveValue("STU-0042");
        await userEvent.clear(input);
        await userEvent.type(input, "stu-0099");
        await userEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
        await waitFor(() => expect(updateProfile).toHaveBeenCalledWith(expect.objectContaining({ student_number: "stu-0099" })));
        expect(auth.updateUser).toHaveBeenCalledWith(expect.objectContaining({ student_number: "STU-0099" }));
    });

    it("shows a duplicate ID error returned by the API", async () => {
        updateProfile.mockRejectedValue({ response: { data: { student_number: ["Este ID de estudiante ya está registrado."] } } });
        render(<MemoryRouter><UserForm /></MemoryRouter>);
        const input = screen.getByLabelText("ID de estudiante");
        await userEvent.clear(input);
        await userEvent.type(input, "STU-0099");
        await userEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
        expect(await screen.findByText("Este ID de estudiante ya está registrado.")).toBeInTheDocument();
    });
});

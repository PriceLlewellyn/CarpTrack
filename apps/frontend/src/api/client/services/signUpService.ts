import type { SignUpFormDetails } from "@/src/types/userSignUpTypes";
import { post } from "../apiClient";

export async function signUp(data: SignUpFormDetails) {

    const response = await post<SignUpFormDetails>("auth/register", data);

    if(!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message || "Failed to create user")
    }

    return response.json();
}
import { useMutation } from "@tanstack/react-query";
import { signUp } from "../api/client/services/signUpService";
import type { SignUpFormDetails } from "../types/userSignUpTypes";

export function useCreateUser() {
    return useMutation({
        mutationFn: (data: SignUpFormDetails) => signUp(data)
    });
}
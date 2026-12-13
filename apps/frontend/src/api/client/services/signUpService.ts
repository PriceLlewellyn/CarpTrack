import type { SignUpFormDetails } from "@/src/types/userSignUpTypes";
import { post } from "../apiClient.ts";

export async function signUp(data: SignUpFormDetails) {
    return post("auth/register", data);
}
import api from "./api";
import type { User, UserResponse } from "../users/types/user";

export const getUsers = async (): Promise<UserResponse> => {
    const response = await api.get<UserResponse>("/users");

    return response.data;
};

export const getUserById = async (id: number): Promise<User> => {
    const response = await api.get<User>(`/users/${id}`);

    return response.data;
};

export const searchUsers = async (
    query: string
): Promise<UserResponse> => {
    const response = await api.get<UserResponse>(
        `/users/search?q=${encodeURIComponent(query)}`
    );

    return response.data;
};
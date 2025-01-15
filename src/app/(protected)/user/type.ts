
export type RoleType = "ADMIN" | "STAFF"

export interface IUser {
    no: number;
    id: number;
    firstName: string;
    username: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    role: RoleType;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
}

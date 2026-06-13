import { Model } from "mongoose"

export interface IAddress {
    city: string,
    street: string,
    zip: number
}

export interface IUser {
    firstName: string
    lastName: string
    age: number,
    email: string
    password: string
    role: "USER" | "ADMIN" | "SUPER_ADMIN",
    address: IAddress
}

export interface UserInstanceMethod {
    hashPassword(password: string): Promise<void>
}

export interface UserStaticMethods extends Model<IUser, {}, UserInstanceMethod> {
    hashPassword(password: string): Promise<string>
}
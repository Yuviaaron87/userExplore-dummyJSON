export interface UserAddress {
    address: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    coordinates: {
        lat: number;
        lng: number;
    };
    country: string;
}

export interface UserCompany {
    department: string;
    name: string;
    title: string;
    address: UserAddress;
}

export interface UserBank {
    cardExpire: string;
    cardNumber: string;
    cardType: string;
    currency: string;
    iban: string;
}

export interface UserHair {
    color: string;
    type: string;
}

export interface User {
    id: number;
    firstName: string;
    lastName: string;
    maidenName: string;
    age: number;
    gender: string;
    email: string;
    phone: string;
    username: string;
    password: string;
    birthDate: string;
    image: string;
    bloodGroup: string;
    height: number;
    weight: number;
    eyeColor: string;
    hair: UserHair;
    address: UserAddress;
    company: UserCompany;
    university: string;
    bank: UserBank;
    role: string;
}

export interface UserResponse {
    users: User[];
    total: number;
    skip: number;
    limit: number;
}
export interface NavButtons {
    id: number;
    name: string;
    url: string;
    tag?: string;
}

export interface RegisterData {
    username: string;
    email: string;
    password: string;
    repeatPassword: string;
}

export interface LoginData {
    username: string;
    password: string;
}

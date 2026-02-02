export interface IRegistion {
name:string
email: string;
mobileNo: string;
password: string;
}

export interface IRegistrationResponse {
message: string
status: number
userId: number
}

export interface ILogin {
email: string;
password: string;
}
export interface ILoginResponse {
 stuts: number,
 message:string,
 accessToken: string,
 refreshToken: string,
 expiresInMinutes:string
}
export interface RegisterForm {
  userName: string;
  userEmail: string;
  userPassword: string;
  userConfirmPassword?: string;
}
export interface LoginForm {
  userEmail: string;
  userPassword: string;
}

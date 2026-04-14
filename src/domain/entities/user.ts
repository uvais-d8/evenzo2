export type UserRole = 'user' | 'vendor' | 'admin';

export interface UserProps {
  id?: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
}

export class User {
  public readonly id?: string;
  public readonly name: string;
  public readonly email: string;
  public readonly password?: string;
  public readonly role: UserRole;

  constructor(props: UserProps) {
    if (!props.email.includes('@')) throw new Error("Invalid email.");
    if (props.password && props.password.length < 6) throw new Error("Password too short.");
    
    this.id = props.id;
    this.name = props.name;
    this.email = props.email;
    this.password = props.password;
    this.role = props.role;
  }
}
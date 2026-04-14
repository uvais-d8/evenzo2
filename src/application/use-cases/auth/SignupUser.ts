import { User, UserProps } from "../../../domain/entities/user";
import { IUserRepository } from "../../repositories/IUserRepository";

export class SignupUser {
  constructor(private userRepository: IUserRepository) {}

  async execute(data: UserProps): Promise<User> {
    const userExists = await this.userRepository.findByEmail(data.email);
    
    if (userExists) {
      throw new Error("User already registered.");
    }

    const user = new User(data);
    return await this.userRepository.save(user);
  }
}

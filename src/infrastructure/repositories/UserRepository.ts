import { User, UserRole } from "../../domain/entities/user";
import { UserModel } from "../database/models/userModel";
import { IUserRepository } from "../../application/repositories/IUserRepository";

export class UserRepository implements IUserRepository {
  async save(user: User): Promise<User> {
    const newUser = new UserModel({
      name: user.name,
      email: user.email,
      password: user.password,
      role: user.role
    });
    const savedUser = await newUser.save();
    return new User({
      id: savedUser._id.toString(),
      name: savedUser.name,
      email: savedUser.email,
      password: savedUser.password,
      role: savedUser.role as UserRole
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    const foundUser = await UserModel.findOne({ email });
    if (!foundUser) return null;
    return new User({
      id: foundUser._id.toString(),
      name: foundUser.name,
      email: foundUser.email,
      password: foundUser.password,
      role: foundUser.role as UserRole
    });
  }

  async findById(id: string): Promise<User | null> {
    const foundUser = await UserModel.findById(id);
    if (!foundUser) return null;
    return new User({
      id: foundUser._id.toString(),
      name: foundUser.name,
      email: foundUser.email,
      password: foundUser.password,
      role: foundUser.role as UserRole
    });
  }
}
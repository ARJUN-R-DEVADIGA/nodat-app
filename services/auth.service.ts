import { UserRepository } from "@/repositories/user.repository";
import { hashPassword, comparePassword } from "@/lib/hash";
import { createToken } from "@/lib/auth";

const userRepository = new UserRepository();

export class AuthService {
  async register(
    name: string,
    email: string,
    password: string
  ) {
    const existing = await userRepository.findByEmail(email);

    if (existing) {
      throw new Error("Email already exists.");
    }

    const hashed = await hashPassword(password);

    const user = await userRepository.create({
      name,
      email,
      password: hashed,
    });

    const token = await createToken(user.id);

    return {
      user,
      token,
    };
  }

  async login(email: string, password: string) {
    const user = await userRepository.findByEmail(email);

    if (!user) {
      throw new Error("Invalid credentials.");
    }

    const valid = await comparePassword(
      password,
      user.password
    );

    if (!valid) {
      throw new Error("Invalid credentials.");
    }

    const token = await createToken(user.id);

    return {
      user,
      token,
    };
  }
}
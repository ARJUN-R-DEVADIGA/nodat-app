import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import { UserRepository } from "@/repositories/user.repository";

const userRepository = new UserRepository();

export async function getCurrentUser() {
  console.log("getCurrentUser called");

  try {
    const cookieStore = await cookies();

    const token = cookieStore.get("token")?.value;
    console.log("Token:", token);

    if (!token) {
      return null;
    }

    const payload = await verifyToken(token);
    console.log("Payload:", payload);

    const user = await userRepository.findById(payload.userId as string);
    console.log("User:", user);

    return user;
  } catch (error) {
    console.error(error);
    return null;
  }
}
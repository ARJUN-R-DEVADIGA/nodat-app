import { NextRequest, NextResponse } from "next/server";
import { registerSchema } from "@/lib/validation";
import { AuthService } from "@/services/auth.service";

const authService = new AuthService();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, password } = registerSchema.parse(body);

    const { user, token } = await authService.register(
      name,
      email,
      password
    );

    const response = NextResponse.json(
      {
        success: true,
        message: "User registered successfully.",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      { status: 201 }
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong.",
      },
      { status: 400 }
    );
  }
}
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/getUser";
import { createTripSchema } from "@/lib/trip-validation";
import { TripService } from "@/services/trip.service";

const service = new TripService();

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const body = await req.json();

    const validated =
      createTripSchema.parse(body);

    const trip = await service.createTrip({
      ...validated,
      ownerId: user.id,
    });

    return NextResponse.json(
      {
        success: true,
        trip,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong",
      },
      {
        status: 400,
      }
    );
  }
}
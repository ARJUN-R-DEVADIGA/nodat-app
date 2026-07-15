import { prisma } from "@/lib/prisma";
import { TripRole } from "@prisma/client";

interface CreateTripData {
  title: string;
  destination: string;
  description?: string;
  budget?: number;
  startDate: Date;
  endDate: Date;
  ownerId: string;
}

export class TripRepository {
  async create(data: CreateTripData) {
    return prisma.trip.create({
      data: {
        title: data.title,
        destination: data.destination,
        description: data.description,
        budget: data.budget,
        startDate: data.startDate,
        endDate: data.endDate,
        ownerId: data.ownerId,

        members: {
          create: {
            userId: data.ownerId,
            role: TripRole.OWNER,
          },
        },
      },

      include: {
        members: true,
      },
    });
  }

  async findByOwner(ownerId: string) {
    return prisma.trip.findMany({
      where: {
        ownerId,
      },

      orderBy: {
        createdAt: "desc",
      },
    });
  }
}
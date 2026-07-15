import { TripRepository } from "@/repositories/trip.repository";

const repository = new TripRepository();

export class TripService {
  async createTrip(data: {
    title: string;
    destination: string;
    description?: string;
    budget?: number;
    startDate: Date;
    endDate: Date;
    ownerId: string;
  }) {
    if (data.endDate < data.startDate) {
      throw new Error(
        "End date cannot be before start date."
      );
    }

    return repository.create(data);
  }
}
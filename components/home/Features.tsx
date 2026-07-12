import {
    Camera,
    Wallet,
    Plane,
} from "lucide-react";

export default function Features() {

    return (

        <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-8 py-20 md:grid-cols-3">

            <div className="rounded-2xl border p-8">

                <Plane size={40} />

                <h2 className="mt-4 text-2xl font-bold">
                    Plan Trips
                </h2>

                <p className="mt-2 text-gray-600">
                    Create trips and invite friends.
                </p>

            </div>

            <div className="rounded-2xl border p-8">

                <Wallet size={40} />

                <h2 className="mt-4 text-2xl font-bold">
                    Split Bills
                </h2>

                <p className="mt-2 text-gray-600">
                    Automatic expense calculation.
                </p>

            </div>

            <div className="rounded-2xl border p-8">

                <Camera size={40} />

                <h2 className="mt-4 text-2xl font-bold">
                    Share Memories
                </h2>

                <p className="mt-2 text-gray-600">
                    Photos and videos forever.
                </p>

            </div>

        </section>

    );

}
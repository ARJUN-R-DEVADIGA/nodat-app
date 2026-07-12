import {
  Plane,
  Wallet,
  Images,
  Users,
} from "lucide-react";

import StatCard from "./StatCard";

export default function Stats() {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <StatCard
        title="Trips"
        value="0"
        icon={<Plane />}
      />

      <StatCard
        title="Expenses"
        value="₹0"
        icon={<Wallet />}
      />

      <StatCard
        title="Photos"
        value="0"
        icon={<Images />}
      />

      <StatCard
        title="Friends"
        value="0"
        icon={<Users />}
      />

    </div>
  );
}
import LogoutButton from "./LogoutButton";

interface HeaderProps {
  name: string;
}

export default function Header({
  name,
}: HeaderProps) {
  return (
    <div className="flex items-center justify-between">

      <div>
        <h1 className="text-4xl font-bold">
          Welcome back, {name} 👋
        </h1>

        <p className="mt-2 text-gray-500">
          Here's what's happening today.
        </p>
      </div>

      <LogoutButton />

    </div>
  );
}
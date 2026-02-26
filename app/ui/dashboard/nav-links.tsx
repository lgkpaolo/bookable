import { usePathname } from "next/navigation";
import Link from "next/link";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col mr-5">
      <Link
        className={`link hover:bg-gray-100 ${pathname === "/dashboard" ? "bg-gray-100" : ""}`}
        href={"/dashboard"}
      >
        Vue d&apos;ensemble
      </Link>
      <Link
        className={`link hover:bg-gray-100 ${pathname === "/dashboard/upcoming" ? "bg-gray-100" : ""}`}
        href={"/dashboard/upcoming"}
      >
        Réservations à venir
      </Link>
      <Link
        className={`link hover:bg-gray-100 ${pathname === "/dashboard/pending" ? "bg-gray-100" : ""}`}
        href={"/dashboard/pending"}
      >
        Réservations à valider
      </Link>
      <Link
        className={`link hover:bg-gray-100 ${pathname === "/dashboard/settings" ? "bg-gray-100" : ""}`}
        href={"/dashboard/settings"}
      >
        Paramètres de l&apos;établissement
      </Link>
    </nav>
  );
}

"use client";

import Link from "next/link";
import NavLinks from "../ui/dashboard/nav-links";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <nav className="flex justify-between uppercase p-5 bg-gray-50 shadow-lg">
        <div>
          <p>Nom de l&apos;établissement</p>
        </div>
        <div>
          <Link className="mr-5" href={"/account/settings"}>
            Paramètres
          </Link>
          <Link className="mr-5" href={"/account/logout"}>
            Déconnexion
          </Link>
        </div>
      </nav>
      <main className="p-5 flex">
        <NavLinks />
        <section>{children}</section>
      </main>
    </>
  );
}

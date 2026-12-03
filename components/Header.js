"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/lib/app-context";

const links = [
  { href: "/home", label: "Home" },
  { href: "/calendar", label: "Calendar" },
  { href: "/profile", label: "Profile" },
  { href: "/about", label: "About Us" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useApp();

  async function out() {
    await logout();
    router.push("/");
  }

  return (
    <header className="header">
      <Link href="/home" className="brand">Basic Growth</Link>
      <nav className="nav" aria-label="Main">
        {links.map((l) => (
          <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>{l.label}</Link>
        ))}
      </nav>
      <div className="user">
        <span>Hi, {user?.displayName || user?.email || "User"}</span>
        <button className="btn-logout" onClick={out}>Log out</button>
      </div>
    </header>
  );
}

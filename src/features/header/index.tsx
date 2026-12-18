import { HeaderView, type NavLink } from "./header.view";

const NAV_LINKS: NavLink[] = [
  { label: "Shop", href: "/products" },
  { label: "On Sale", href: "#" },
  { label: "New Arrivals", href: "#" },
  { label: "Brands", href: "#" },
];

export function Header() {
  return <HeaderView navLinks={NAV_LINKS} />;
}

import { HeaderView } from "./header.view";

const NAV_LINKS = ["Shop", "On Sale", "New Arrivals", "Brands"];

export function Header() {
  return <HeaderView navLinks={NAV_LINKS} />;
}

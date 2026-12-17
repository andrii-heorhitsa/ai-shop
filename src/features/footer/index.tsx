import { FooterView, type FooterColumn } from "./footer.view";

const FOOTER_COLUMNS: FooterColumn[] = [
  { title: "Company", links: ["About", "Features", "Works", "Career"] },
  {
    title: "Help",
    links: [
      "Customer Support",
      "Delivery Details",
      "Terms & Conditions",
      "Privacy Policy",
    ],
  },
  {
    title: "FAQ",
    links: ["Account", "Manage Deliveries", "Orders", "Payments"],
  },
  {
    title: "Resources",
    links: ["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"],
  },
];

export function Footer() {
  return <FooterView columns={FOOTER_COLUMNS} year={2026} />;
}

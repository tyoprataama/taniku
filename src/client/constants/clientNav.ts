interface ClientNavItem {
  label: string;
  path: string;
}

export const clientNav: ClientNavItem[] = [
  { label: "Beranda", path: "/" },
  { label: "Showcase Data", path: "/showcase" },
  { label: "Studi Kasus", path: "/case-study" },
  { label: "Kontak", path: "/contact" },
];

export const profile = {
  name: "Tyo Putra",
  role: "Frontend / Full-Stack Developer",
  email: "tyopriyantoputra@gmail.com",
  location: "Kediri, Indonesia",
};

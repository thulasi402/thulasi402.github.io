export const site = {
  url: "https://thulasireddy.com",
  name: "Thulasi Reddy",
  title: "Thulasi Reddy | DevOps Lead & Cloud Infrastructure Engineer",
  description:
    "Professional portfolio of Thulasi Reddy, showcasing DevOps engineering, cloud infrastructure, Kubernetes, platform engineering, automation, and independent engineering products.",
  ogImage: {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "Thulasi Reddy — DevOps Lead and Cloud Infrastructure Engineer",
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const navigation: NavItem[] = [
  { label: "About", href: "/about/" },
  { label: "Experience", href: "/experience/" },
  { label: "Expertise", href: "/expertise/" },
  { label: "Projects", href: "/projects/" },
  { label: "Architecture", href: "/architecture/" },
  { label: "Products", href: "/products/" },
  { label: "Certifications", href: "/certifications/" },
  { label: "Open Source", href: "/open-source/" },
];

export const contactNavItem: NavItem = { label: "Contact", href: "/contact/" };

export const buildYear = new Date().getFullYear();

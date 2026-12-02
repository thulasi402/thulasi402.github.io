import Link from "next/link";
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  const currentYear = 2026;

  const footerSections = [
    {
      title: "Navigation",
      links: [
        { href: "/", label: "Home" },
        { href: "/about", label: "About" },
        { href: "/experience", label: "Experience" },
        { href: "/expertise", label: "Expertise" }
      ]
    },
    {
      title: "Work",
      links: [
        { href: "/projects", label: "Projects" },
        { href: "/architecture", label: "Architecture" },
        { href: "/products", label: "Products" },
        { href: "/certifications", label: "Certifications" }
      ]
    },
    {
      title: "Connect",
      links: [
        { href: "/contact", label: "Contact" },
        { href: profile.github, label: "GitHub", external: true },
        { href: profile.linkedIn || "#", label: "LinkedIn", external: true }
      ]
    }
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-3">
              Thulasi Reddy
            </h3>
            <p className="text-slate-400 text-sm mb-4">
              DevOps Lead & Cloud Infrastructure Engineer
            </p>
            <div className="flex items-center space-x-3">
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-slate-400 hover:text-blue-400 hover:bg-slate-800/50 rounded-lg transition-all"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
              )}
              {profile.linkedIn && (
                <a
                  href={profile.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-slate-400 hover:text-blue-400 hover:bg-slate-800/50 rounded-lg transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              )}
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="p-2 text-slate-400 hover:text-blue-400 hover:bg-slate-800/50 rounded-lg transition-all"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>
              )}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-blue-400 text-sm flex items-center gap-1 transition-colors"
                      >
                        {link.label}
                        <ExternalLink size={12} />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-slate-400 hover:text-blue-400 text-sm transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {currentYear} Thulasi Reddy. All rights reserved.
            </p>
            <p className="text-slate-500 text-sm">
              Built with Next.js, TypeScript, and Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import { profile } from "@/data/profile";
import { Mail, Github, Linkedin, MapPin, Download, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (profile.email) {
      navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <PageLayout>
      <section className="py-20 bg-slate-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Get In Touch"
            title="Contact Me"
            description="Let's discuss cloud infrastructure, DevOps engineering, or potential collaborations."
            centered
          />

          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-3">
              {profile.name}
            </h2>
            <p className="text-xl text-slate-300 mb-2">{profile.title}</p>
            <div className="flex items-center justify-center gap-2 text-slate-400">
              <MapPin size={18} />
              <span>{profile.location}</span>
            </div>
          </div>

          {/* Contact Methods */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Email */}
            {profile.email ? (
              <div className="p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl hover:bg-slate-800/70 hover:border-blue-500/50 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 bg-blue-500/10 rounded-lg">
                    <Mail className="text-blue-400" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-100">Email</h3>
                </div>
                <p className="text-slate-300 mb-4">{profile.email}</p>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors w-full justify-center"
                >
                  {copied ? (
                    <>
                      <Check size={18} />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={18} />
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="p-6 bg-slate-800/30 border border-slate-700/30 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 bg-slate-700/50 rounded-lg">
                    <Mail className="text-slate-500" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-400">Email</h3>
                </div>
                <p className="text-slate-500">Email to be configured</p>
              </div>
            )}

            {/* LinkedIn */}
            {profile.linkedIn ? (
              <a
                href={profile.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl hover:bg-slate-800/70 hover:border-blue-500/50 transition-all group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                    <Linkedin className="text-blue-400" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-100">LinkedIn</h3>
                </div>
                <p className="text-slate-300 mb-4">Connect on LinkedIn</p>
                <span className="text-blue-400 font-medium">View Profile →</span>
              </a>
            ) : (
              <div className="p-6 bg-slate-800/30 border border-slate-700/30 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 bg-slate-700/50 rounded-lg">
                    <Linkedin className="text-slate-500" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-400">LinkedIn</h3>
                </div>
                <p className="text-slate-500">LinkedIn profile to be configured</p>
              </div>
            )}
          </div>

          {/* Additional Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* GitHub */}
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl hover:bg-slate-800/70 hover:border-blue-500/50 transition-all group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                  <Github className="text-blue-400" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-slate-100">GitHub</h3>
              </div>
              <p className="text-slate-300 mb-4">View my open source work and projects</p>
              <span className="text-blue-400 font-medium">View Profile →</span>
            </a>

            {/* Resume */}
            <button
              className="p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl hover:bg-slate-800/70 hover:border-blue-500/50 transition-all group text-left"
              title="Resume download - to be configured"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                  <Download className="text-blue-400" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-slate-100">Resume</h3>
              </div>
              <p className="text-slate-300 mb-4">Download my professional resume</p>
              <span className="text-blue-400 font-medium">Download PDF →</span>
            </button>
          </div>

          {/* Professional Summary */}
          <div className="mt-12 p-8 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 backdrop-blur-sm border border-blue-500/30 rounded-xl">
            <h3 className="text-2xl font-bold text-slate-100 mb-4">Open to Opportunities</h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              I'm open to discussing DevOps engineering roles, cloud infrastructure projects,
              platform engineering initiatives, and technical consulting opportunities.
            </p>
            <p className="text-slate-300 leading-relaxed">
              With 10+ years in IT and 7+ years specializing in DevOps, I bring deep expertise in
              Azure cloud platforms, Kubernetes orchestration, infrastructure automation, and building
              reliable engineering systems at scale.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

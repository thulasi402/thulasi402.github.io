"use client";

import { ArrowRight, Download, Github, Mail } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-900/20" />

      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center space-y-8">
          {/* Name */}
          <div className="space-y-2">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {profile.name.toUpperCase()}
              </span>
            </h1>
          </div>

          {/* Main Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 max-w-4xl mx-auto leading-tight">
            {profile.headline}
          </h2>

          {/* Supporting Headline */}
          <p className="text-xl sm:text-2xl text-slate-300 max-w-3xl mx-auto font-light">
            {profile.subheadline}
          </p>

          {/* Title */}
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            {profile.title}
          </p>

          {/* Introduction */}
          <div className="max-w-4xl mx-auto">
            <p className="text-slate-300 text-lg leading-relaxed whitespace-pre-line">
              {profile.introduction}
            </p>
          </div>

          {/* Career Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto pt-8">
            {profile.highlights.map((highlight, index) => (
              <div
                key={index}
                className="p-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg hover:bg-slate-800/70 hover:border-blue-500/50 transition-all"
              >
                <p className="text-slate-200 font-semibold text-sm text-center">
                  {highlight.label}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link
              href="/projects"
              className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all"
            >
              Explore My Work
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/products"
              className="group flex items-center gap-2 px-8 py-4 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-blue-500/50 text-slate-200 font-semibold rounded-lg transition-all"
            >
              View Products
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Secondary Actions */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 text-slate-300 hover:text-blue-400 border border-slate-700/50 hover:border-blue-500/50 rounded-lg transition-all"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>

            <Link
              href="/contact"
              className="flex items-center gap-2 px-6 py-3 text-slate-300 hover:text-blue-400 border border-slate-700/50 hover:border-blue-500/50 rounded-lg transition-all"
            >
              <Mail size={20} />
              <span>Contact</span>
            </Link>

            <button
              className="flex items-center gap-2 px-6 py-3 text-slate-300 hover:text-blue-400 border border-slate-700/50 hover:border-blue-500/50 rounded-lg transition-all"
              title="Resume download - to be configured"
            >
              <Download size={20} />
              <span>Resume</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-500 rounded-full p-1">
          <div className="w-1.5 h-3 bg-slate-500 rounded-full mx-auto animate-pulse" />
        </div>
      </div>
    </section>
  );
}

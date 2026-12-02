# Thulasi Reddy - Professional Portfolio

A premium, enterprise-grade portfolio website for Thulasi Reddy - DevOps Lead & Cloud Infrastructure Engineer.

**Live Site:** [https://thulasireddy.com](https://thulasireddy.com)

## 🚀 Overview

This is a modern, professional portfolio website built with Next.js, showcasing:

- 10+ years of IT experience
- 7+ years of DevOps engineering expertise
- Cloud infrastructure projects (Azure, AWS, GCP)
- Kubernetes & platform engineering
- Independent product development
- Professional certifications

## 🛠️ Technology Stack

- **Framework:** Next.js 16.5 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4.3
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Deployment:** GitHub Pages
- **CI/CD:** GitHub Actions

## 📁 Project Structure

```
thulasireddy-portfolio/
├── src/
│   ├── app/                    # Next.js app pages
│   │   ├── page.tsx           # Homepage
│   │   ├── about/             # About page
│   │   ├── experience/        # Experience page
│   │   ├── expertise/         # Technical expertise
│   │   ├── projects/          # Engineering projects
│   │   ├── architecture/      # Architecture diagrams
│   │   ├── products/          # Independent products
│   │   ├── certifications/    # Certifications
│   │   └── contact/           # Contact page
│   ├── components/            # Reusable components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── PageLayout.tsx
│   │   ├── SectionHeader.tsx
│   │   ├── SkillCard.tsx
│   │   ├── ProjectCard.tsx
│   │   └── ProductCard.tsx
│   └── data/                  # Content data files
│       ├── profile.ts
│       ├── experience.ts
│       ├── skills.ts
│       ├── projects.ts
│       └── products.ts
├── public/                    # Static assets
│   ├── CNAME                 # Custom domain configuration
│   ├── .nojekyll             # GitHub Pages configuration
│   └── robots.txt            # SEO configuration
└── .github/
    └── workflows/
        └── deploy.yml         # GitHub Actions workflow
```

## 🎨 Design Features

### Premium Dark Theme
- Deep navy & charcoal backgrounds
- Electric blue & cyan accents
- Glass morphism effects
- Smooth animations & transitions
- Fully responsive design

### Key Sections
1. **Hero** - Professional introduction with career highlights
2. **About** - DevOps journey and expertise overview
3. **Experience** - Detailed work responsibilities
4. **Expertise** - Categorized technical skills
5. **Projects** - 5 detailed case studies with architecture
6. **Architecture** - System design diagrams (Mermaid)
7. **Products** - 4 independent products in development
8. **Certifications** - Professional credentials
9. **Contact** - Professional contact information

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ 
- npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/thulasi402/thulasireddy-portfolio.git
cd thulasireddy-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

The static site will be generated in the `out/` directory.

## 📝 Content Customization

### Update Personal Information

Edit the data files in `src/data/`:

**`profile.ts`** - Update:
- Email address
- LinkedIn URL
- Professional information

**`experience.ts`** - Update:
- Company name
- Employment dates
- Specific achievements

**`skills.ts`** - Update:
- Certification completion dates
- Add/remove certifications

**`projects.ts`** - Update:
- Project details
- Outcomes and metrics

**`products.ts`** - Update:
- Product development status
- Demo URLs
- GitHub repository URLs

## 🌐 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete deployment instructions.

### Quick Deploy

1. Enable GitHub Pages (Settings → Pages → Source: GitHub Actions)
2. Configure DNS records for thulasireddy.com
3. Push to main branch:
```bash
git push origin main
```

The site will automatically deploy via GitHub Actions.

## 📋 Remaining Configuration Items

### High Priority
1. **Personal Information:**
   - [ ] Add email address in `src/data/profile.ts`
   - [ ] Add LinkedIn URL in `src/data/profile.ts`

2. **Experience Details:**
   - [ ] Update company name in `src/data/experience.ts`
   - [ ] Add employment dates in `src/data/experience.ts`

3. **Certifications:**
   - [ ] Add AZ-104 completion year in `src/data/skills.ts`
   - [ ] Add credential URL for AZ-104

4. **Resume:**
   - [ ] Add resume PDF to `public/resume.pdf`

### Optional Enhancements
1. **Products:**
   - [ ] Add demo URLs when products are ready
   - [ ] Add GitHub repository URLs (if public)

2. **Analytics:**
   - [ ] Add Google Analytics (if desired)

3. **SEO:**
   - [ ] Add Open Graph images to `public/`
   - [ ] Generate and add sitemap.xml

## 🎯 Key Features Implemented

✅ Premium dark enterprise design  
✅ Fully responsive mobile layout  
✅ SEO optimized with metadata  
✅ Static export for GitHub Pages  
✅ Automated CI/CD deployment  
✅ Performance optimized  
✅ Accessible navigation  
✅ Professional content structure  
✅ Reusable component architecture  
✅ Type-safe TypeScript codebase  
✅ 9 comprehensive pages  
✅ 5 detailed project case studies  
✅ 4 independent products showcase  
✅ Interactive architecture diagrams  
✅ Professional contact section  

## 📄 License

© 2026 Thulasi Reddy. All rights reserved.

---

**Built with Next.js, TypeScript, and Tailwind CSS**
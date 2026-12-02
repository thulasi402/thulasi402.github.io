# Deployment Guide for thulasireddy.com

## 🚀 Complete Deployment Checklist

### Phase 1: Pre-Deployment Configuration

#### 1.1 Personal Information Updates
Before deploying, complete these configuration items:

**File: `src/data/profile.ts`**
```typescript
// Update these fields:
email: "your.email@domain.com",           // Add your email
linkedIn: "https://linkedin.com/in/...",  // Add LinkedIn URL
```

**File: `src/data/experience.ts`**
```typescript
// Update these fields:
company: "Your Company Name",              // Replace "To be configured"
period: "Month Year - Present",           // Add employment dates
```

**File: `src/data/skills.ts`**
```typescript
// Update certification year:
year: "2024",                             // Add completion year for AZ-104
credentialUrl: "https://..."              // Optional: Add credential URL
```

#### 1.2 Resume File
1. Add your resume as `public/resume.pdf`
2. The download link is already configured

#### 1.3 Test Build Locally
```bash
npm run build
```
Verify no errors occur.

### Phase 2: GitHub Repository Setup

#### 2.1 Initialize Git Repository (if not done)
```bash
git init
git add .
git commit -m "Initial commit: Complete portfolio implementation"
git branch -M main
git remote add origin https://github.com/thulasi402/thulasireddy-portfolio.git
git push -u origin main
```

#### 2.2 Enable GitHub Pages

1. Go to repository: `https://github.com/thulasi402/thulasireddy-portfolio`
2. Navigate to: **Settings → Pages**
3. Under "Build and deployment":
   - Source: **GitHub Actions**
   - Click **Save**

### Phase 3: DNS Configuration

#### 3.1 Configure Domain (thulasireddy.com)

Log in to your domain registrar and add these DNS records:

**A Records (GitHub Pages IPs):**
```
Type: A
Name: @
TTL: 3600
Value: 185.199.108.153

Type: A
Name: @
TTL: 3600
Value: 185.199.109.153

Type: A
Name: @
TTL: 3600
Value: 185.199.110.153

Type: A
Name: @
TTL: 3600
Value: 185.199.111.153
```

**CNAME Record (www subdomain):**
```
Type: CNAME
Name: www
TTL: 3600
Value: thulasi402.github.io
```

#### 3.2 Verify DNS Configuration

After adding DNS records, verify propagation:
```bash
# Check A records
nslookup thulasireddy.com

# Check CNAME
nslookup www.thulasireddy.com
```

**Note:** DNS propagation can take 24-48 hours.

### Phase 4: GitHub Pages Custom Domain

#### 4.1 Configure Custom Domain in GitHub

1. Go to: **Settings → Pages**
2. Under "Custom domain":
   - Enter: `thulasireddy.com`
   - Click **Save**
3. Wait for DNS check to complete
4. Once verified, check **Enforce HTTPS**

The `public/CNAME` file is already configured with your domain.

### Phase 5: Deployment

#### 5.1 Trigger First Deployment

```bash
# Make any final changes
git add .
git commit -m "Deploy production portfolio"
git push origin main
```

#### 5.2 Monitor Deployment

1. Go to: **Actions** tab in GitHub
2. Watch the "Deploy to GitHub Pages" workflow
3. Deployment typically takes 2-3 minutes

#### 5.3 Verify Deployment

Once deployment completes:

1. **Via GitHub Pages URL:**
   - `https://thulasi402.github.io/`

2. **Via Custom Domain (after DNS propagation):**
   - `https://thulasireddy.com`
   - `https://www.thulasireddy.com`

### Phase 6: Post-Deployment Verification

#### 6.1 Check All Pages Load
- [ ] Homepage: `/`
- [ ] About: `/about`
- [ ] Experience: `/experience`
- [ ] Expertise: `/expertise`
- [ ] Projects: `/projects`
- [ ] Architecture: `/architecture`
- [ ] Products: `/products`
- [ ] Certifications: `/certifications`
- [ ] Contact: `/contact`

#### 6.2 Verify Features
- [ ] Navigation works on all pages
- [ ] Mobile menu functions correctly
- [ ] All links are working
- [ ] Images load correctly
- [ ] Responsive design works on mobile
- [ ] SEO metadata is present (view page source)

#### 6.3 Test Performance
- Use [PageSpeed Insights](https://pagespeed.web.dev/)
- Check mobile and desktop scores
- Verify loading times

### Phase 7: Optional Enhancements

#### 7.1 Add Google Analytics (Optional)

If you want analytics:

1. Create Google Analytics 4 property
2. Get tracking ID (G-XXXXXXXXXX)
3. Add to `src/app/layout.tsx`:

```typescript
// Add this in the <head> section
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

#### 7.2 Add Sitemap (Optional)

Generate sitemap for better SEO:

**File: `public/sitemap.xml`**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://thulasireddy.com/</loc>
    <lastmod>2026-12-03</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://thulasireddy.com/about/</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Add other pages -->
</urlset>
```

## 🔧 Troubleshooting

### Build Fails in GitHub Actions

**Check:**
1. View workflow logs in Actions tab
2. Verify all dependencies in package.json
3. Ensure no TypeScript errors locally
4. Check Next.js version compatibility

**Solution:**
```bash
# Test locally first
npm run build

# If successful, commit and push
git add .
git commit -m "Fix build issues"
git push
```

### Custom Domain Not Working

**Common Issues:**

1. **DNS not propagated:**
   - Wait 24-48 hours
   - Use DNS checker: https://dnschecker.org

2. **HTTPS not enforcing:**
   - Wait for DNS to fully propagate
   - GitHub needs to provision SSL certificate
   - Can take several hours

3. **404 errors:**
   - Verify CNAME file exists in `public/`
   - Check GitHub Pages settings
   - Ensure domain is correctly configured

### Pages Show 404

**Check:**
1. Verify build completed successfully
2. Check `out/` directory has all pages
3. Ensure `trailingSlash: true` in next.config.ts
4. Clear browser cache

### Mermaid Diagrams Not Rendering

**Solution:**
Add Mermaid.js CDN in architecture page or use static images as fallback.

## 📱 Testing on Different Devices

### Desktop
- Chrome, Firefox, Safari, Edge
- Test all navigation links
- Verify hover effects

### Mobile
- iOS Safari
- Android Chrome
- Test mobile menu
- Verify touch interactions

### Tablet
- iPad Safari
- Android tablets
- Test responsive breakpoints

## 🔄 Future Updates

### To Update Content:

1. Edit data files in `src/data/`
2. Test locally: `npm run dev`
3. Build: `npm run build`
4. Deploy:
```bash
git add .
git commit -m "Update content: [description]"
git push origin main
```

### To Update Dependencies:

```bash
# Check for updates
npm outdated

# Update specific package
npm update package-name

# Update all packages
npm update

# Test after updates
npm run build
```

## 📊 Monitoring

### Check Website Status:
- GitHub Actions: https://github.com/thulasi402/thulasireddy-portfolio/actions
- GitHub Pages: Repository Settings → Pages

### Monitor Performance:
- Google Search Console (after setup)
- PageSpeed Insights
- GTmetrix

## ✅ Launch Checklist

Before announcing the website:

- [ ] All personal information updated
- [ ] Resume PDF added
- [ ] All links tested and working
- [ ] Mobile responsive verified
- [ ] SEO metadata confirmed
- [ ] DNS fully propagated
- [ ] HTTPS enforced
- [ ] All pages load correctly
- [ ] Architecture diagrams render
- [ ] Forms work (contact page)
- [ ] Performance scores acceptable

## 🎉 You're Live!

Once everything is verified, your portfolio is live at:
- **https://thulasireddy.com**

Share your portfolio:
- LinkedIn profile
- GitHub profile
- Resume
- Professional networks
- Job applications

---

**Need Help?**
- GitHub Pages Docs: https://docs.github.com/en/pages
- Next.js Static Export: https://nextjs.org/docs/app/guides/static-exports
- DNS Configuration: Contact your domain registrar

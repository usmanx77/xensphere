# Customization Guide for Your Company Website

This guide will help you personalize the template with your company information.

## ✅ Already Fixed Issues

The following issues have been fixed:
- ✅ Language code changed from "zxx" to "en"
- ✅ Missing image reference fixed (intro/14.png → intro/17.png)
- ✅ Duplicate service content replaced with unique services
- ✅ All images now have descriptive alt text
- ✅ Placeholder links replaced with proper page links
- ✅ Social media links prepared for your URLs
- ✅ SEO meta tags improved
- ✅ Copyright year updates automatically
- ✅ HTML error pages removed

## 📝 Items You Need to Customize

### 1. Company Information (Priority: HIGH)

#### In `index.html`, search and replace:

**Company Name:**
- Line 12: `<meta name="author" content="Your Company Name">`
- Line 16: `<meta property="og:title" content="Your Company Name - Creative Digital Agency">`
- Line 22: `<meta property="twitter:title" content="Your Company Name - Creative Digital Agency">`
- Line 26: `<title>Your Company Name - Creative Digital Agency | Branding, Web Design & Development</title>`
- Line 1042: `© <span id="current-year">2025</span> Your Company Name. All Rights Reserved`

**Company Description:**
- Line 11: Update meta description with your company's unique value proposition
- Line 17: Update Open Graph description
- Line 23: Update Twitter description
- Line 203-205: Update the hero section description
- Line 988-989: Update footer description

**Contact Information:**
- Line 1019: Update location (currently "Boston, MA")
- Line 1021-1022: Update address
- Line 1024: Update email (currently "hello@archin.co")
- Line 1025: Update phone number (currently "(054) 3256 78 87")

### 2. Social Media Links (Priority: HIGH)

**Footer Social Links (Lines 994-1012):**
Replace `href="#"` with your actual social media URLs:
- Facebook: `href="https://facebook.com/yourpage"`
- Instagram: `href="https://instagram.com/yourprofile"`
- LinkedIn: `href="https://linkedin.com/company/yourcompany"`
- YouTube: `href="https://youtube.com/yourchannel"`

**Team Member Social Links (Lines 679-763):**
Update social media links for each team member with their actual profiles.

### 3. Services Section (Priority: MEDIUM)

The services section now has three unique services:
1. **Branding** (Line 319)
2. **Web Development** (Line 351)
3. **Digital Marketing** (Line 380)

**To customize:**
- Update service titles (h2 tags)
- Update service descriptions (p tags)
- Update service features (ul/li lists)
- Replace service images if needed (currently using serv/1.jpg, serv/2.jpg, serv/3.jpg)

### 4. Team Section (Priority: MEDIUM)

**Team Members (Lines 666-769):**
- Update team member names (h3 tags)
- Update job titles (span tags)
- Replace team photos (currently team/1.png through team/4.png)
- Update social media links for each member

### 5. Portfolio/Works Section (Priority: MEDIUM)

**Portfolio Items (Lines 217-291):**
- Update project names (h6 tags)
- Update project categories (span tags)
- Replace portfolio images (currently works/1/1.webp through works/1/4.webp)

### 6. Testimonials (Priority: LOW)

**Testimonials (Lines 434-496):**
- Update testimonial text (h4 tags)
- Update client names (span tags)
- Update company names (p tags)
- Replace avatar images (currently testim/avatar1.jpg through avatar3.jpg)

### 7. Blog Section (Priority: LOW)

**Blog Posts (Lines 793-912):**
- Update blog post titles (h6 tags)
- Update blog post categories (span tags)
- Update author names
- Replace blog images (currently blog/1.png through blog/4.png)
- Update blog post links (currently pointing to blog-details.html)

### 8. Statistics/Numbers (Priority: LOW)

**Statistics Section (Lines 583-617):**
- Update the numbers: "15 M", "86+", "98%", "223m"
- Update the descriptions for each statistic

### 9. Logo (Priority: HIGH)

**Logo Files:**
- Replace `assets/imgs/ui-logo-light.svg` with your company logo
- Ensure it's in SVG format for best quality, or update the file extension if using PNG/JPG

### 10. Favicon (Priority: MEDIUM)

**Favicon Files:**
- Replace `assets/imgs/favicon.ico` with your favicon
- Replace `assets/imgs/apple-touch-icon.png` with your Apple touch icon
- Replace `assets/imgs/android-chrome-192x192.png` with your Android icon
- Replace `assets/imgs/favicon-32x32.png` with your 32x32 favicon

## 🎨 Quick Customization Checklist

- [ ] Replace "Your Company Name" throughout the file
- [ ] Update contact information (address, email, phone)
- [ ] Add your social media URLs
- [ ] Replace logo file
- [ ] Update company description in hero and footer
- [ ] Customize services section with your actual services
- [ ] Update team member information
- [ ] Replace portfolio images and project names
- [ ] Update testimonials with real client feedback
- [ ] Replace favicon files
- [ ] Update meta descriptions for SEO
- [ ] Review and update all images with your own

## 🔍 How to Find Items to Customize

1. **Use Find & Replace** in your code editor:
   - Search for: "Your Company Name"
   - Search for: "Xensphere"
   - Search for: "hello@archin.co"
   - Search for: "Boston, MA"

2. **Key Sections:**
   - Head section (lines 1-60): Meta tags, title
   - Hero section (lines 185-296): Main heading and description
   - Services (lines 304-405): Your services
   - Footer (lines 924-1060): Contact info, social links, copyright

## 📸 Image Replacement Guide

When replacing images, maintain the same file names OR update the src attributes:
- Logo: `assets/imgs/ui-logo-light.svg`
- Services: `assets/imgs/serv/1.jpg`, `serv/2.jpg`, `serv/3.jpg`
- Portfolio: `assets/imgs/works/1/1.webp` through `works/1/4.webp`
- Team: `assets/imgs/team/1.png` through `team/4.png`
- Blog: `assets/imgs/blog/1.png` through `blog/4.png`

## 🚀 Next Steps

1. Start with high-priority items (company name, contact info, logo)
2. Customize content sections (services, team, portfolio)
3. Add your own images
4. Test all links work correctly
5. Review the site on different devices
6. Update other HTML pages (about-us.html, contact-us.html, etc.) with similar customizations

## 💡 Tips

- Keep a backup of the original template
- Test changes in a browser after each major update
- Use descriptive alt text for all images (already done!)
- Ensure all links point to valid pages
- Check that social media links open in new tabs (already configured)

Good luck with your website! 🎉


# Component Migration Guide

This guide explains how to migrate all HTML files to use the new component system, eliminating duplicate navbar and footer content across pages.

## What Was Done

1. **Created Reusable Components:**
   - `components/navbar.html` - Standardized navbar with XenSphere branding
   - `components/footer.html` - Standardized footer with XenSphere contact information

2. **Created Component Loader:**
   - `assets/js/components-loader.js` - JavaScript that dynamically loads components into pages

3. **Created Shared Styles:**
   - `assets/css/components.css` - Consolidated footer styles (no more duplicate styles)

## Files Already Updated

- ✅ `index.html` - Fully migrated
- ✅ `services.html` - Fully migrated

## How to Update Remaining Files

For each HTML file that needs updating, follow these steps:

### Step 1: Add Component CSS Link

In the `<head>` section, after the `style.css` link, add:

```html
<!-- Component Styles -->
<link rel="stylesheet" href="assets/css/components.css">
```

### Step 2: Replace Navbar

Find the navbar section (look for `<!-- ==================== Start Navbar ==================== -->`) and replace the entire `<nav>...</nav>` block with:

```html
<!-- ==================== Start Navbar ==================== -->
<div id="navbar-placeholder"></div>
<!-- ==================== End Navbar ==================== -->
```

### Step 3: Replace Footer

Find the footer section (look for `<!-- ==================== Start Footer ==================== -->`) and replace the entire `<footer>...</footer>` block with:

```html
<!-- ==================== Start Footer ==================== -->
<div id="footer-placeholder"></div>
<!-- ==================== End Footer ==================== -->
```

### Step 4: Remove Duplicate Footer Styles

If you see a `<style>` tag with footer styles (like `.footer-split`, `.footer-cta`, etc.), remove those styles since they're now in `components.css`.

### Step 5: Add Component Loader Script

Before the closing `</body>` tag, after `scripts.js`, add:

```html
<!-- Components Loader -->
<script src="assets/js/components-loader.js"></script>
```

## Files That Need Updating

- [ ] about-us.html
- [ ] pricing.html
- [ ] blog.html
- [ ] blog-details.html
- [ ] contact-us.html
- [ ] team.html
- [ ] faqs.html
- [ ] work-grid2.html
- [ ] work-grid3.html
- [ ] work-masonry.html
- [ ] work-masonry3.html
- [ ] project-details.html

**Note:** Duplicate theme variations have been removed:
- ❌ Deleted: home-creative-agency.html, home-creative-portfolio.html, home-design-agency.html, home-freelancer.html, home-marketing-agency.html, home-startup.html (kept index.html as main home)
- ❌ Deleted: portfolio-carousel.html, portfolio-elegant.html, portfolio-interactive.html, portfolio-parallax-slider.html (kept work-grid and work-masonry pages)
- ❌ Deleted: project-details1.html (duplicate)

## Benefits

1. **Single Source of Truth:** Update navbar/footer once, changes reflect everywhere
2. **Consistent Branding:** All pages use the same XenSphere information
3. **Easier Maintenance:** No more hunting through 20+ files to update contact info
4. **Cleaner Code:** Removed duplicate styles and HTML

## Testing

After updating a file:
1. Open it in a browser
2. Check that navbar loads correctly
3. Check that footer loads with correct XenSphere information
4. Verify all links work

## Troubleshooting

**Components not loading?**
- Check browser console for errors
- Verify file paths are correct (components should be in `/components/` folder)
- Make sure `components-loader.js` is loaded after jQuery

**Styles look wrong?**
- Ensure `components.css` is linked in the `<head>`
- Check that old duplicate styles were removed

**Links not working?**
- Verify the component HTML files have correct relative paths
- Check that component loader is determining paths correctly


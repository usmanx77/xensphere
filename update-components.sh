#!/bin/bash

# Script to update all HTML files to use component loader
# This replaces duplicate navbar and footer content with placeholders

echo "Updating HTML files to use component loader..."

# List of HTML files to update (excluding index.html which is already done)
FILES=(
    "about-us.html"
    "services.html"
    "pricing.html"
    "blog.html"
    "blog-details.html"
    "contact-us.html"
    "team.html"
    "faqs.html"
    "work-grid2.html"
    "work-grid3.html"
    "work-masonry.html"
    "work-masonry3.html"
    "project-details.html"
    "project-details1.html"
    "portfolio-carousel.html"
    "portfolio-elegant.html"
    "portfolio-interactive.html"
    "portfolio-parallax-slider.html"
    "home-creative-agency.html"
    "home-creative-portfolio.html"
    "home-design-agency.html"
    "home-freelancer.html"
    "home-marketing-agency.html"
    "home-startup.html"
)

for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "Processing $file..."
        
        # Add component CSS link if not present (after style.css)
        if ! grep -q "components.css" "$file"; then
            sed -i '/assets\/css\/style.css/a\    \n    <!-- Component Styles -->\n    <link rel="stylesheet" href="assets/css/components.css">' "$file"
        fi
        
        # Add component loader script if not present (before closing body tag)
        if ! grep -q "components-loader.js" "$file"; then
            sed -i '/assets\/js\/scripts.js/a\    \n    <!-- Components Loader -->\n    <script src="assets/js/components-loader.js"><\/script>' "$file"
        fi
    else
        echo "File $file not found, skipping..."
    fi
done

echo "Done! Note: You still need to manually replace navbar and footer sections with placeholders in each file."
echo "Look for:"
echo "  - Navbar: Replace <nav> section with: <div id=\"navbar-placeholder\"></div>"
echo "  - Footer: Replace <footer> section with: <div id=\"footer-placeholder\"></div>"


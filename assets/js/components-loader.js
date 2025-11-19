/**
 * Components Loader
 * Dynamically loads navbar and footer components into all pages
 * This eliminates duplicate content across multiple HTML files
 */

(function() {
    'use strict';

    // Function to load component HTML
    function loadComponent(componentName, targetSelector) {
        const targetElement = document.querySelector(targetSelector);
        if (!targetElement) {
            console.warn(`Target element "${targetSelector}" not found for component "${componentName}"`);
            return;
        }

        // Determine the correct path based on current page location
        const currentPath = window.location.pathname;
        const isRoot = currentPath === '/' || currentPath.endsWith('/index.html') || 
                      (currentPath.split('/').filter(p => p && p.includes('.html')).length === 1 && 
                       currentPath.split('/').filter(p => p && !p.includes('.html') && p !== '').length <= 1);
        const basePath = isRoot ? './' : '../';
        const componentPath = `${basePath}components/${componentName}.html`;

        fetch(componentPath)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Failed to load ${componentName}: ${response.statusText}`);
                }
                return response.text();
            })
            .then(html => {
                // Insert the component HTML
                targetElement.insertAdjacentHTML('afterend', html);
                
                // Remove the placeholder element
                targetElement.remove();

                // Reinitialize any scripts that depend on the component
                if (typeof window.initComponentScripts === 'function') {
                    window.initComponentScripts(componentName);
                }

                // Dispatch custom event for component loaded
                document.dispatchEvent(new CustomEvent('componentLoaded', {
                    detail: { component: componentName }
                }));
            })
            .catch(error => {
                console.error(`Error loading component "${componentName}":`, error);
                // Fallback: show error message or keep placeholder
                targetElement.style.display = 'block';
            });
    }

    // Initialize components when DOM is ready
    function initComponents() {
        // Load navbar if placeholder exists
        const navbarPlaceholder = document.getElementById('navbar-placeholder');
        if (navbarPlaceholder) {
            loadComponent('navbar', '#navbar-placeholder');
        }

        // Load footer if placeholder exists
        const footerPlaceholder = document.getElementById('footer-placeholder');
        if (footerPlaceholder) {
            loadComponent('footer', '#footer-placeholder');
        }

        // Update copyright year after footer loads
        document.addEventListener('componentLoaded', function(e) {
            if (e.detail.component === 'footer') {
                const yearElement = document.getElementById('current-year');
                if (yearElement) {
                    yearElement.textContent = new Date().getFullYear();
                }
            }
        });
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initComponents);
    } else {
        initComponents();
    }
})();


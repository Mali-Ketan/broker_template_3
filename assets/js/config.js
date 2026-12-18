/* ==========================================================================
   Broker settings
   --------------------------------------------------------------------------
   Change the values below to rebrand the website for a broker.
   Every page reads this file, so a change here updates the whole site.
   See README.md for the full white-label checklist.
   ========================================================================== */
window.SITE_CONFIG = {
  /* Brand */
  brandName: 'SureNest',
  brandSuffix: 'Insurance Brokers',
  logo: '',                  // Optional image logo, e.g. 'assets/images/logo.svg'. Leave empty to use the built-in shield mark.
  logoWithText: true,        // Keep the brand name next to the image logo

  /* Colours
     theme: 'emerald' | 'ocean' | 'violet' | 'coral' | 'midnight' | 'sapphire' | 'teal' | 'custom'
     When theme is 'custom', fill in the colours below (hex values). */
  theme: 'emerald',
  colors: {
    primary: '',             // Buttons, links, icons, highlights  e.g. '#0f766e'
    accent: '',              // Secondary buttons and badges       e.g. '#f59e0b'
    deep: ''                 // Footer and dark sections            e.g. '#062925'
  },
  showThemeSwitcher: true,   // Demo colour picker. Set to false on a live broker website.

  /* Contact */
  phone: '+91 00000 00000',
  whatsapp: '910000000000',  // Country code + number, digits only
  email: 'care@yourbroker.example',
  hours: 'Mon–Sat, 9:00 AM – 7:00 PM',
  careersEmail: 'careers@yourbroker.example',

  /* Legal and regulatory (never publish made-up values) */
  legalName: '[Broker Legal Name]',
  registration: '[IRDAI Registration No.]',
  office: '[Registered Office Address]',
  grievanceOfficer: '[Grievance Officer Name]',
  grievanceEmail: 'grievance@yourbroker.example',
  grievancePhone: '+91 00000 00000',

  /* Social media — use '' to hide an icon */
  social: {
    facebook: '#',
    instagram: '#',
    linkedin: '#',
    x: '#',
    youtube: '#'
  },

  /* Optional company facts shown on the About page.
     Only add numbers you can verify. Leave empty to hide the section.
     Example: [{ value: 12, suffix: '+', label: 'Years in insurance', icon: 'bi-award' }] */
  stats: []
};

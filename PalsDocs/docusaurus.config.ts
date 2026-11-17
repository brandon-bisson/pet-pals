import { themes as prismThemes } from 'prism-react-renderer'
import type { Config } from '@docusaurus/types'
import type * as Preset from '@docusaurus/preset-classic'

const config: Config = {
  title: 'PetPals Docs', // Updated title
  tagline: 'Documentation for the PetPals Project', // Updated tagline
  favicon: 'img/favicon.ico', // Assuming a favicon exists or will be added

  // Base URL and deployment settings (adjust if needed, e.g., for GitHub Pages)
  url: 'https://petpals.example.com', // Placeholder, replace if deployed
  baseUrl: '/',
  // organizationName: 'your-github-org', // Placeholder, replace with your GitHub organization/username
  // projectName: 'petpals', // Placeholder, replace with your repo name
  // onBrokenLinks: 'throw', // or 'warn'

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts', // Points to our new sidebar config
          // editUrl: 'https://github.com/your-github-org/petpals/tree/main/docs/', // Example edit URL, uncomment and update if needed
        },
        // blog: { // Keeping blog section as is, assuming it might be used later - REMOVED AS PER USER REQUEST
        //   showReadingTime: true,
        //   feedOptions: {
        //     type: ['rss', 'atom'],
        //   },
        // },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // image: 'img/docusaurus-social-card.jpg', // Use a project-specific social card - REMOVED AS PER USER REQUEST
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'PetPals Docs', // Updated title
      logo: {
        alt: 'PetPals Logo', // Placeholder, update if a logo is available
        src: 'img/logo.svg', // Placeholder, update if a logo is available
      },
      items: [
        // Link to the main documentation sidebar
        {
          type: 'docSidebar',
          sidebarId: 'mainSidebar', // Use the ID of our new sidebar
          position: 'left',
          label: 'Docs', // Label for the main docs link
        },
        // {to: '/blog', label: 'Blog', position: 'left'}, // REMOVED AS PER USER REQUEST
        // {
        //   href: 'https://github.com/your-github-org/petpals', // Link to your project's GitHub repo
        //   label: 'GitHub',
        //   position: 'right',
        // },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Setup',
              to: '/docs/setup/',
            },
            {
              label: 'Features',
              to: '/docs/features/',
            },
            {
              label: 'Product',
              to: '/docs/product/petpals-prd',
            },
            {
              label: 'API Reference',
              to: '/docs/api/', // Example link to a key section
            },
            {
              label: 'Data Models',
              to: '/docs/models',
            },
          ],
        },
        // Add more footer links as needed
        {
          title: 'Project',
          items: [
            {
              label: 'PetPals GitHub',
              href: 'https://github.com/your-github-org/petpals', // Replace with actual repo URL
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} PetPals Project. Built with Docusaurus.`, // Updated copyright
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
}

export default config

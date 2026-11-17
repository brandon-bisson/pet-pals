import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'

const sidebars: SidebarsConfig = {
  // Define a main sidebar that categorizes the documentation
  mainSidebar: [
    {
      type: 'category',
      label: 'Setup', // Relabeled from 'Setup & Contribution'
      collapsible: true,
      collapsed: false,
      items: [
        'setup/index', // Corresponds to setup/index.md
      ],
    },
    {
      type: 'category',
      label: 'Features',
      collapsible: true,
      collapsed: false,
      items: [
        'features/index', // Corresponds to features/index.md
      ],
    },
    {
      // Added for the new Product PRD
      type: 'category',
      label: 'Product',
      collapsible: true,
      collapsed: false,
      items: [
        'product/petpals-prd', // Corresponds to docs/product/petpals-prd.md
      ],
    },
    {
      type: 'category',
      label: 'PetPals API', // This will be the 'API' in the requested order
      collapsible: true,
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Server API',
          collapsible: true,
          collapsed: false,
          items: [
            'api/server/index',
            'api/server/pet-routes',
            'api/server/owner-routes',
          ],
        },
        {
          type: 'category',
          label: 'Client API',
          collapsible: true,
          collapsed: false,
          items: [
            'api/client/index',
            'api/client/pet-api',
            'api/client/owner-api',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Data Models',
      collapsible: true,
      collapsed: false,
      items: [
        'models/index', // Corresponds to models/index.md
        'models/pet', // Corresponds to models/pet.md
        'models/owner', // Corresponds to models/owner.md
      ],
    },
  ],
}

export default sidebars

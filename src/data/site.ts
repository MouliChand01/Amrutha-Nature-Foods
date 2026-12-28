import logoAsset from '@/assets/amrutha-logo.asset.json'
import heroVideoAsset from '@/assets/hero-video.asset.json'
import heroPosterAsset from '@/assets/hero-poster.asset.json'

export const siteConfig = {
  name: 'Amrutha Nature Foods',
  tagline: 'Pure Single-Ingredient Indian Food Powders',
  description:
    'Amrutha Nature Foods crafts gently dehydrated, single-ingredient fruit, vegetable, leaf, flower, and root powders rooted in traditional Indian kitchens. No added sugar, colours, or preservatives.',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://amruthanaturefoods.com',

  // Business contact details — update these placeholder values with your real details
  whatsappNumber: '919640208444',
  phone: '+91 9640208444',
  email: 'hello@amruthanaturefoods.com',
  location: 'Hyderabad, Telangana, India',
  locationShort: 'Hyderabad, Telangana',
  hours: 'Monday – Saturday, 9:00 AM – 6:30 PM IST',

  socials: {
    instagram: 'https://instagram.com/amruthanaturefoods',
    facebook: 'https://facebook.com/amruthanaturefoods',
    youtube: 'https://youtube.com/@amruthanaturefoods',
  },

  logo: logoAsset,
  heroVideo: heroVideoAsset,
  heroPoster: heroPosterAsset,
  ogImage: '/media/brand/og-amrutha.jpg',

  // Analytics & Search Console — paste your real IDs when ready
  googleAnalyticsId: '', // e.g. 'G-XXXXXXXXXX'
  googleSearchConsoleCode: '', // e.g. 'xxxxxxxxxxxxxxxxxxxx'

  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    { label: 'How to Prepare', to: '/how-to-prepare' },
    { label: "Nature's Power", to: '/natures-power' },
    { label: 'About', to: '/about' },
    { label: 'Feedback', to: '/feedback' },
    { label: 'Contact', to: '/contact' },
  ] as const,
} as const

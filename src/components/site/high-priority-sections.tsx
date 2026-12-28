import { Link } from '@tanstack/react-router'
import {
  MessageCircle,
  Package,
  RefreshCcw,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { comboBundles } from '@/data/bundles'
import colourFromPlantAsset from '@/assets/colour-from-plant.asset.json'
import { formatINR } from '@/lib/utils'
import { BotanicalDivider, Reveal } from './botanicals'

const orderSteps = [
  {
    step: '01',
    icon: ShoppingBag,
    title: 'Pick Your Powders',
    body: 'Browse all 18 single-ingredient powders or starter combos and choose your preferred pack size (50 g, 100 g, 250 g, or 500 g).',
  },
  {
    step: '02',
    icon: MessageCircle,
    title: 'Message Us on WhatsApp',
    body: 'Tap "Order via WhatsApp" to open a pre-filled message straight to our team—no sign-up or lengthy checkout required.',
  },
  {
    step: '03',
    icon: Truck,
    title: 'Confirm & Receive Fresh',
    body: 'We confirm availability, delivery charges, and payment details on WhatsApp before packing and dispatching across India.',
  },
]

export function HowToOrderSection() {
  return (
    <section
      id="how-to-order"
      aria-labelledby="how-to-order-heading"
      className="bg-cream surface-editorial py-16 sm:py-20 border-b border-border-soft/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark">
            Simple WhatsApp Ordering
          </p>
          <h2
            id="how-to-order-heading"
            className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-forest"
          >
            How to Order in 3 Easy Steps
          </h2>
          <BotanicalDivider />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {orderSteps.map((item, i) => {
            const Icon = item.icon
            return (
              <Reveal key={item.step} delayMs={i * 70}>
                <div className="relative h-full rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 sm:p-7 shadow-botanical card-lift">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-golden">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-serif text-4xl font-semibold text-golden/55 leading-none">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const comparisonRows = [
  {
    feature: 'Ingredients',
    amrutha: '100% whole ingredient',
    commercial: 'Often mixed with starch',
  },
  {
    feature: 'Sugar and salt',
    amrutha: 'None added',
    commercial: 'May be added',
  },
  {
    feature: 'Colour',
    amrutha: 'Natural pigment',
    commercial: 'Often synthetic dyes',
  },
  {
    feature: 'Preservatives',
    amrutha: 'None',
    commercial: 'Often treated',
  },
]

export function ComparisonSection() {
  return (
    <section
      id="why-amrutha"
      aria-labelledby="comparison-heading"
      className="bg-white py-12 sm:py-16 border-b border-border-soft/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border-soft bg-white shadow-botanical">
          <div className="grid w-full grid-cols-1 lg:grid-cols-12 lg:h-[460px]">
            {/* Left overhead bamboo basket photo */}
            <div className="relative lg:col-span-5 h-[260px] sm:h-[340px] lg:h-full bg-cream-soft overflow-hidden">
              <picture className="absolute inset-0 h-full w-full">
                <source srcSet={colourFromPlantAsset.url} type="image/webp" />
                <img
                  src={colourFromPlantAsset.fallbackUrl ?? colourFromPlantAsset.url}
                  alt={colourFromPlantAsset.alt}
                  width={colourFromPlantAsset.width}
                  height={colourFromPlantAsset.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[42%_center]"
                />
              </picture>
            </div>

            {/* Right editorial heading + minimalist hairline comparison table */}
            <div className="lg:col-span-7 flex flex-col justify-center bg-white px-6 py-9 sm:px-10 sm:py-10 lg:px-12 xl:px-16 lg:py-10">
              <Reveal className="max-w-xl">
                <h2
                  id="comparison-heading"
                  className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-medium leading-[1.06] tracking-tight text-forest"
                >
                  The colour comes    from the plant
                  {/* <br /> */}
               
                </h2>

                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-ink-muted">
                  No dyes, no fillers. Just the ingredient, gently dried and finely ground.
                </p>

                <div className="mt-6 w-full overflow-x-auto">
                  <table className="w-full min-w-[320px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-forest/20">
                        <th className="py-2 pr-4 text-xs font-normal text-ink-muted w-[30%]">
                          <span className="sr-only">Attribute</span>
                        </th>
                        <th className="py-2 pr-4 font-serif text-lg sm:text-xl font-medium text-forest w-[36%]">
                          Amrutha
                        </th>
                        <th className="py-2 text-xs font-normal text-ink-muted w-[34%]">
                          Typical store powders
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-soft/80">
                      {comparisonRows.map((row) => (
                        <tr key={row.feature}>
                          <td className="py-2.5 pr-4 text-xs sm:text-sm text-ink-muted">
                            {row.feature}
                          </td>
                          <td className="py-2.5 pr-4 text-xs sm:text-sm font-semibold text-ink">
                            {row.amrutha}
                          </td>
                          <td className="py-2.5 text-xs sm:text-sm text-ink-muted">
                            {row.commercial}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ComboBundlesSection() {
  return (
    <section
      id="combo-packs"
      aria-labelledby="combo-packs-heading"
      className="w-full surface-order-band text-cream"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-0">
          {/* Left slim title */}
          <div className="lg:col-span-4 lg:pr-10">
            <h2
              id="combo-packs-heading"
              className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-cream leading-tight"
            >
              <Link to="/combos" className="hover:text-golden transition-colors">
                Better together
              </Link>
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-cream/75">
              Three combos, one WhatsApp message.{' '}
              <Link
                to="/combos"
                className="text-golden font-medium underline-offset-4 hover:underline whitespace-nowrap"
              >
                View combos →
              </Link>
            </p>
          </div>

          {/* Right compact hairline combo rows */}
          <div className="lg:col-span-8 lg:border-l lg:border-cream/20 lg:pl-10 divide-y divide-cream/18">
            {comboBundles.map((bundle) => {
              const ingredientSummary = bundle.items.map((item) => item.shortName).join(', ')
              return (
                <Link
                  key={bundle.id}
                  to="/combos"
                  className="group grid grid-cols-12 items-center gap-2 py-3.5 first:pt-0 last:pb-0 sm:py-4 transition-colors"
                >
                  <span className="col-span-5 sm:col-span-4 font-serif text-lg sm:text-xl font-medium text-cream group-hover:text-golden transition-colors">
                    {bundle.name}
                  </span>
                  <span className="col-span-4 sm:col-span-5 text-xs text-cream/72 truncate">
                    {ingredientSummary}
                  </span>
                  <span className="col-span-3 sm:col-span-3 flex items-baseline justify-end gap-1.5 whitespace-nowrap">
                    <span className="text-xs text-cream/55 line-through">
                      {formatINR(bundle.compareAtINR)}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-golden">
                      {formatINR(bundle.priceINR)}
                    </span>
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export function ShippingPolicyCard() {
  const policies = [
    {
      icon: Package,
      title: 'Careful Small-Batch Packing',
      body: 'Orders are packed cleanly in moisture-safe pouches/jars to preserve colour and aroma during transit.',
    },
    {
      icon: Truck,
      title: 'Dispatch & Delivery',
      body: 'Orders are typically dispatched within 1–2 business days after confirmation. Pan-India delivery timelines and shipping charges are shared on WhatsApp before payment.',
    },
    {
      icon: RefreshCcw,
      title: 'Damaged Pack Support',
      body: 'If a parcel arrives torn or damaged in transit, share a quick photo within 24 hours of delivery on WhatsApp and our team will help arrange a replacement.',
    },
  ]

  return (
    <div className="mt-10 rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 sm:p-8 shadow-botanical">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-golden-dark">
        Shipping &amp; Care
      </p>
      <h2 className="mt-2 font-serif text-3xl font-medium text-forest">
        Delivery &amp; Replacement Policy
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {policies.map((item) => {
          const Icon = item.icon
          return (
            <div key={item.title} className="space-y-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest/8 text-forest">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-xl font-semibold text-forest">{item.title}</h3>
              <p className="text-sm leading-relaxed text-ink-muted">{item.body}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

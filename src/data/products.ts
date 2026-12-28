import appleAsset from '@/assets/product-apple-powder.asset.json'
import bananaAsset from '@/assets/product-banana-powder.asset.json'
import beetrootAsset from '@/assets/product-beetroot-powder.asset.json'
import carrotAsset from '@/assets/product-carrot-powder.asset.json'
import tomatoAsset from '@/assets/product-tomato-powder.asset.json'
import lemonAsset from '@/assets/product-lemon-powder.asset.json'
import amlaAsset from '@/assets/product-amla-powder.asset.json'
import curryLeafAsset from '@/assets/product-curry-leaf-powder.asset.json'
import moringaAsset from '@/assets/product-moringa-leaf-powder.asset.json'
import rosePetalAsset from '@/assets/product-rose-petal-powder.asset.json'
import garlicAsset from '@/assets/product-garlic-powder.asset.json'
import butterflyPeaAsset from '@/assets/product-butterfly-pea-powder.asset.json'
import gingerAsset from '@/assets/product-ginger-powder.asset.json'
import ashwagandhaAsset from '@/assets/product-ashwagandha-root-powder.asset.json'
import abcAppleAsset from '@/assets/product-abc-apple-beetroot-carrot-powder.asset.json'
import abcAmlaAsset from '@/assets/product-abc-amla-beetroot-carrot-powder.asset.json'
import mixedFruitsAsset from '@/assets/product-mixed-fruits-powder.asset.json'
import neemLeafAsset from '@/assets/product-neem-leaf-powder.asset.json'

export type ProductCategory =
  | 'Fruits'
  | 'Vegetables'
  | 'Leaves'
  | 'Flowers'
  | 'Roots & Aromatics'
  | 'Blends'

export type GoalTag =
  | 'Light & Balanced Meals'
  | 'Nourishing Energy'
  | 'Skin & Glow Care'
  | 'Daily Ritual Drinks'
  | 'Natural Food Colour'
  | 'Everyday Kitchen Spice'
  | 'Traditional Wellness Pantry'

export interface AssetPointer {
  url: string
  fallbackUrl?: string
  alt: string
  width: number
  height: number
  mimeType: string
}

export interface PackSizeOption {
  label: string
  weightGrams: number
  priceINR: number
}

export interface PreparationGuide {
  prepTime: string
  servings: string
  whatYouNeed: string[]
  steps: string[]
  servingSuggestion: string
  tips: string[]
}

export interface Product {
  slug: string
  name: string
  shortName: string
  category: ProductCategory
  tagline: string
  description: string
  longDescription: string
  ingredients: string[]
  highlights: string[]
  goalTags: GoalTag[]
  bestForNote: string
  originNote: string
  traditionalMethod: string
  image: AssetPointer
  packSizes: PackSizeOption[]
  featured: boolean
  preparation: PreparationGuide
  colourAccent: string
  shelfLife: string
  storage: string
}

export const goalTagOptions: GoalTag[] = [
  'Light & Balanced Meals',
  'Nourishing Energy',
  'Skin & Glow Care',
  'Daily Ritual Drinks',
  'Natural Food Colour',
  'Everyday Kitchen Spice',
  'Traditional Wellness Pantry',
]

export const products: Product[] = [
  {
    slug: 'amla-powder',
    name: 'Amla Powder',
    shortName: 'Amla',
    category: 'Fruits',
    tagline: 'Bright, tangy Indian gooseberry milled fine for daily kitchen rituals.',
    description:
      'Made solely from sun-ripened Indian gooseberries, gently dehydrated and stone-milled into a soft, tart powder with zero additives.',
    longDescription:
      'Amla has held a treasured place in Indian households for generations. We select firm, seasonal gooseberries, hand-sort and deseed them, dry them gently at low temperatures to preserve their bright tang and earthy aroma, and mill them in small batches.',
    ingredients: ['100% Dehydrated Indian Gooseberry (Amla)'],
    highlights: [
      'Single-ingredient whole fruit powder',
      'No added sugar, salt, or preservatives',
      'Naturally tangy flavour for drinks and chutneys',
      'Small-batch milled for fine texture',
    ],
    goalTags: ['Skin & Glow Care', 'Light & Balanced Meals', 'Daily Ritual Drinks'],
    bestForNote:
      'Popular in morning warm-water cups, light citrusy drinks, green smoothies, and traditional glowing-skin kitchen routines.',
    originNote: 'Seasonal Indian gooseberries sourced from trusted orchard growers across South and Central India.',
    traditionalMethod: 'Deseeded, low-temperature dehydrated, and finely ground without artificial anti-caking agents.',
    image: amlaAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 180 },
      { label: '250 g', weightGrams: 250, priceINR: 390 },
      { label: '500 g', weightGrams: 500, priceINR: 720 },
    ],
    featured: true,
    colourAccent: '#7C8547',
    shelfLife: '12 months from packing',
    storage: 'Store in a cool, dry place in an airtight jar away from moisture.',
    preparation: {
      prepTime: '2 minutes',
      servings: '1 glass',
      whatYouNeed: [
        '1/2 to 1 teaspoon Amrutha Amla Powder',
        '1 glass warm or room-temperature water (200 ml)',
        '1 teaspoon honey or jaggery (optional)',
        'A pinch of roasted cumin or black salt (optional)',
      ],
      steps: [
        'Measure 1/2 to 1 teaspoon of Amla Powder into a clean glass.',
        'Add a splash of water first and stir to form a smooth paste.',
        'Pour in the remaining water and stir briskly until well blended.',
        'Add honey, jaggery, or a pinch of roasted cumin to taste and enjoy fresh.',
      ],
      servingSuggestion: 'Enjoy as a refreshing morning drink, or fold into chutneys, rasam, and green smoothies.',
      tips: [
        'Always use a completely dry spoon to keep the powder free-flowing.',
        'Pairs wonderfully with a touch of ginger powder for a warming twist.',
      ],
    },
  },
  {
    slug: 'moringa-leaf-powder',
    name: 'Moringa Leaf Powder',
    shortName: 'Moringa',
    category: 'Leaves',
    tagline: 'Shade-dried drumstick leaves with a fresh, earthy green character.',
    description:
      'Tender moringa leaves carefully harvested, shade-dried to protect their vivid green colour, and milled into a versatile everyday leaf powder.',
    longDescription:
      'Known affectionately across South India as munagaku or murungai keerai, moringa leaves are a beloved kitchen staple. We gently wash, shade-dry, and mill mature tender leaves so you can stir vibrant greenery into dals, batters, parathas, and drinks any day of the week.',
    ingredients: ['100% Shade-Dried Moringa Leaves (Moringa oleifera)'],
    highlights: [
      'Vivid green colour from shade drying',
      'Clean, earthy aroma with no fillers',
      'Blends effortlessly into smoothies, dals, and doughs',
      'Harvested and packed in small batches',
    ],
    goalTags: ['Light & Balanced Meals', 'Traditional Wellness Pantry', 'Daily Ritual Drinks'],
    bestForNote:
      'Loved by those adding leafy greens into light lunches, spiced buttermilk, roti dough, and everyday balanced meals.',
    originNote: 'Tender moringa leaves harvested from sunlit farm plots in Telangana and Andhra Pradesh.',
    traditionalMethod: 'Cleaned in fresh water, air- and shade-dried away from harsh sun, then finely milled.',
    image: moringaAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 195 },
      { label: '250 g', weightGrams: 250, priceINR: 420 },
      { label: '500 g', weightGrams: 500, priceINR: 780 },
    ],
    featured: true,
    colourAccent: '#4E7A2A',
    shelfLife: '12 months from packing',
    storage: 'Keep tightly sealed away from direct sunlight to preserve natural green colour.',
    preparation: {
      prepTime: '3 minutes',
      servings: '1 serving',
      whatYouNeed: [
        '1 teaspoon Amrutha Moringa Leaf Powder',
        '1 cup warm water, buttermilk, or smoothie base',
        'A squeeze of lemon juice (optional)',
        'A pinch of salt or honey to taste',
      ],
      steps: [
        'Add 1 teaspoon of Moringa Leaf Powder to a mug, blender, or mixing bowl.',
        'Whisk in a little liquid to dissolve evenly without lumps.',
        'Top up with warm water, spiced buttermilk, or fruit smoothie base.',
        'Taste and brighten with fresh lemon juice or a pinch of salt before serving.',
      ],
      servingSuggestion: 'Mix into roti dough, idli batter, hot rice with ghee, or roasted lentil podi.',
      tips: [
        'Stir into soups and dals right after switching off the flame to keep the fresh flavour.',
        'Start with half a teaspoon if you are new to its earthy taste.',
      ],
    },
  },
  {
    slug: 'beetroot-powder',
    name: 'Beetroot Powder',
    shortName: 'Beetroot',
    category: 'Vegetables',
    tagline: 'Deep ruby-red sweetness from slow-dried whole beetroots.',
    description:
      'Rich, naturally sweet beetroot powder offering luminous natural colour for lattes, smoothies, rotis, batters, and festive desserts.',
    longDescription:
      'Our beetroot powder is crafted from crisp, deeply coloured beetroots sliced thin and gently dehydrated. It delivers an unmistakable ruby hue and mild earthy sweetness—making it an effortless natural colouring and flavouring ingredient in both sweet and savoury cooking.',
    ingredients: ['100% Dehydrated Beetroot'],
    highlights: [
      'Deep ruby-magenta natural colour',
      'No artificial dyes, sugar, or starch',
      'Dissolves smoothly into warm milk, doughs, and smoothies',
      'Naturally sweet, earthy kitchen staple',
    ],
    goalTags: ['Skin & Glow Care', 'Natural Food Colour', 'Nourishing Energy'],
    bestForNote:
      'A favourite in ruby milk lattes, smoothie bowls, natural pink rotis, and wholesome pre-workout or evening drinks.',
    originNote: 'Firm, deep-red beetroots sourced from cool-climate vegetable belts.',
    traditionalMethod: 'Washed, thinly sliced, gently dried to lock in colour, and finely milled.',
    image: beetrootAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 190 },
      { label: '250 g', weightGrams: 250, priceINR: 410 },
      { label: '500 g', weightGrams: 500, priceINR: 760 },
    ],
    featured: true,
    colourAccent: '#9A113E',
    shelfLife: '12 months from packing',
    storage: 'Store airtight in a cool, dark cupboard; natural pigments respond to light and humidity.',
    preparation: {
      prepTime: '3 minutes',
      servings: '1 glass',
      whatYouNeed: [
        '1 teaspoon Amrutha Beetroot Powder',
        '200 ml warm milk, plant milk, or cold water',
        '1 teaspoon honey or palm jaggery (optional)',
        'A pinch of cardamom or cinnamon (optional)',
      ],
      steps: [
        'Place 1 teaspoon of Beetroot Powder in a cup.',
        'Add 2 tablespoons of warm liquid and stir into a smooth ruby paste.',
        'Pour in the remaining milk or water while stirring gently.',
        'Finish with cardamom and honey or serve chilled over ice.',
      ],
      servingSuggestion: 'Use to tint pink chapatis, dosa batter, pancake mixes, raita, and homemade halwa.',
      tips: [
        'For vibrant colour in baking, fold into batter right before cooking.',
        'Reseal immediately after scooping—beetroot powder naturally attracts moisture.',
      ],
    },
  },
  {
    slug: 'butterfly-pea-powder',
    name: 'Butterfly Pea Flower Powder',
    shortName: 'Butterfly Pea',
    category: 'Flowers',
    tagline: 'Luminous royal-blue floral petals that turn violet with a drop of lemon.',
    description:
      'Pure dried aparajita flower petals milled into a vivid sapphire powder for colour-changing teas, lemonades, rice dishes, and patisserie.',
    longDescription:
      'Picked fresh in the early morning, our butterfly pea flowers (aparajita / shankhpushpi petals) are carefully dried and finely milled into a stunning cobalt-blue botanical powder. Enjoy its delicate herbal aroma and watch it gracefully shift from royal blue to violet the moment citrus touches your glass.',
    ingredients: ['100% Dried Butterfly Pea Flowers (Clitoria ternatea)'],
    highlights: [
      'Pure botanical cobalt-blue colour with zero dyes',
      'Delicate, mildly earthy floral note',
      'Naturally shifts blue to purple with lemon juice',
      'Beautiful in teas, lemonades, coconut rice, and desserts',
    ],
    goalTags: ['Natural Food Colour', 'Daily Ritual Drinks', 'Skin & Glow Care'],
    bestForNote:
      'Great for caffeine-free calming blue teas, refreshing lemon coolers, and naturally coloured desserts.',
    originNote: 'Hand-picked morning blooms dried cleanly in small lots.',
    traditionalMethod: 'Whole petals gently dried out of harsh light and milled to a velvety fine blue powder.',
    image: butterflyPeaAsset,
    packSizes: [
      { label: '50 g', weightGrams: 50, priceINR: 260 },
      { label: '100 g', weightGrams: 100, priceINR: 460 },
      { label: '250 g', weightGrams: 250, priceINR: 990 },
    ],
    featured: true,
    colourAccent: '#233B9B',
    shelfLife: '12 months from packing',
    storage: 'Store tightly closed in a cool, dark place to retain vivid blue tone.',
    preparation: {
      prepTime: '2 minutes',
      servings: '1 cup',
      whatYouNeed: [
        '1/4 to 1/2 teaspoon Amrutha Butterfly Pea Flower Powder',
        '200 ml hot water (for tea) or chilled water (for cooler)',
        '1 teaspoon honey or sugar syrup (optional)',
        'Fresh lemon juice to watch the colour transform',
      ],
      steps: [
        'Add 1/4 to 1/2 teaspoon of powder to a heatproof glass or teacup.',
        'Pour in hot water and stir until fully dissolved into a brilliant sapphire blue.',
        'Sweeten lightly with honey if desired, or let cool over ice.',
        'Add a few drops of fresh lemon juice to shift the drink from blue to bright violet.',
      ],
      servingSuggestion: 'Ideal for blue iced lattes, layered festive coolers, coconut rice, and buttercream frosting.',
      tips: [
        'A little goes a long way—start with 1/4 teaspoon per cup for a luminous blue.',
        'Pair with our Lemon Powder or fresh mint leaves for an instant mocktail.',
      ],
    },
  },
  {
    slug: 'rose-petal-powder',
    name: 'Rose Petal Powder',
    shortName: 'Rose Petal',
    category: 'Flowers',
    tagline: 'Fragrant, blush-pink edible rose petals dried gently for timeless aroma.',
    description:
      'Delicate whole rose petals dried slowly and finely ground into a velvety pink powder for milk drinks, sweets, teas, and festive bakes.',
    longDescription:
      'Our rose petal powder captures the gentle perfume of classic Indian garden roses. Slow drying protects the soft pink petals and delicate floral aroma without artificial rose essence or synthetic colouring.',
    ingredients: ['100% Dried Rose Petals'],
    highlights: [
      'Natural blush-pink hue, zero synthetic essence',
      'Delicate floral aroma for drinks and desserts',
      'Fine, silky texture that mixes smoothly',
      'Versatile culinary ingredient for Indian sweets and teas',
    ],
    goalTags: ['Skin & Glow Care', 'Natural Food Colour', 'Daily Ritual Drinks'],
    bestForNote:
      'Beloved for rose milk, festive sweets, herbal teas, and traditional DIY skincare/ubtan blends (external use).',
    originNote: 'Fragrant rose petals gathered from dedicated flower farms at peak bloom.',
    traditionalMethod: 'Hand-sorted petals shade-dried gently and finely ground in small batches.',
    image: rosePetalAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 240 },
      { label: '250 g', weightGrams: 250, priceINR: 520 },
      { label: '500 g', weightGrams: 500, priceINR: 960 },
    ],
    featured: true,
    colourAccent: '#C96883',
    shelfLife: '12 months from packing',
    storage: 'Keep sealed in a cool, dry place away from strong kitchen spices.',
    preparation: {
      prepTime: '3 minutes',
      servings: '1 glass',
      whatYouNeed: [
        '1/2 teaspoon Amrutha Rose Petal Powder',
        '200 ml chilled or warm milk (or herbal tea)',
        '1 teaspoon sugar, mishri, or honey',
        'Crushed pistachios or cardamom (optional)',
      ],
      steps: [
        'Combine 1/2 teaspoon Rose Petal Powder with a tablespoon of warm milk in a glass.',
        'Stir into a smooth pink paste to release the floral fragrance.',
        'Add the remaining warm or chilled milk and sweetener, mixing well.',
        'Garnish with a pinch of cardamom or chopped pistachios and serve.',
      ],
      servingSuggestion: 'Wonderful in kheer, lassi, thandai, cookies, cakes, and evening herbal infusions.',
      tips: [
        'Infuse gently rather than boiling hard to keep the floral notes bright.',
        'Combine with beetroot powder for deeper pink frostings.',
      ],
    },
  },
  {
    slug: 'curry-leaf-powder',
    name: 'Curry Leaf Powder',
    shortName: 'Curry Leaf',
    category: 'Leaves',
    tagline: 'Aromatic South Indian kadi patta dried crisp for effortless seasoning.',
    description:
      'Fresh, aromatic curry leaves washed, gently shade-dried, and milled fine to bring unmistakable Indian tempering flavour to everyday dishes.',
    longDescription:
      'No Indian kitchen feels complete without the fragrance of curry leaves. Our curry leaf powder captures the crisp, citrusy-herb aroma of freshly picked leaves—ready to sprinkle straight into hot rice, buttermilk, chutneys, snacks, and curries without wilting or waste.',
    ingredients: ['100% Shade-Dried Curry Leaves (Murraya koenigii)'],
    highlights: [
      'Intense natural aroma of fresh kadi patta',
      '100% pure leaves with no salt or filler spices',
      'Ready-to-use seasoning for rice, soups, and buttermilk',
      'Saves prep time while retaining classic flavour',
    ],
    goalTags: ['Everyday Kitchen Spice', 'Light & Balanced Meals', 'Traditional Wellness Pantry'],
    bestForNote:
      'Easy way to add traditional green herbs to hot rice, idli podi, buttermilk, and light everyday meals.',
    originNote: 'Aromatic curry leaves sourced from family farms across South India.',
    traditionalMethod: 'Triple-washed, shade-dried to preserve volatile oils, and stone-milled fine.',
    image: curryLeafAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 175 },
      { label: '250 g', weightGrams: 250, priceINR: 380 },
      { label: '500 g', weightGrams: 500, priceINR: 690 },
    ],
    featured: false,
    colourAccent: '#3C5F29',
    shelfLife: '12 months from packing',
    storage: 'Store tightly closed in a cool, dry jar to lock in fresh fragrance.',
    preparation: {
      prepTime: '2 minutes',
      servings: '1 bowl / glass',
      whatYouNeed: [
        '1/2 teaspoon Amrutha Curry Leaf Powder',
        '1 glass spiced buttermilk or 1 bowl warm cooked rice',
        '1 teaspoon warm ghee (for rice)',
        'Salt to taste',
      ],
      steps: [
        'For buttermilk: whisk 1/2 teaspoon Curry Leaf Powder with salt into chilled buttermilk.',
        'For rice: spoon 1/2 to 1 teaspoon over steaming plain rice with warm ghee and a pinch of salt.',
        'Toss gently until every grain is lightly coated in fragrant green.',
        'Serve immediately alongside pickle, papad, or curd.',
      ],
      servingSuggestion: 'Sprinkle over roasted makhana, poha, upma, idlis, or blend into karivepaku podi.',
      tips: [
        'Add toward the end of cooking for the freshest aroma.',
        'Mix with roasted sesame and garlic powder for a quick homemade spice blend.',
      ],
    },
  },
  {
    slug: 'apple-powder',
    name: 'Apple Powder',
    shortName: 'Apple',
    category: 'Fruits',
    tagline: 'Delicate orchard sweetness from crisp, gently dehydrated apples.',
    description:
      'Naturally sweet, mildly fruity apple powder made from ripe apples with zero refined sugar, ideal for porridges, pancakes, baking, and smoothies.',
    longDescription:
      'Our apple powder brings mellow orchard sweetness in a convenient pantry form. Crisp apples are carefully washed, sliced, low-temperature dried, and milled fine so you can stir real fruit flavour into breakfasts, yogurts, and homemade bakes year-round.',
    ingredients: ['100% Dehydrated Whole Apples'],
    highlights: [
      'Pure fruit sweetness with zero added sugar',
      'Fine, pale cream texture that blends cleanly',
      'Great for porridge, oatmeal, pancakes, and muffins',
      'No artificial apple flavour or preservatives',
    ],
    goalTags: ['Nourishing Energy', 'Light & Balanced Meals', 'Skin & Glow Care'],
    bestForNote:
      'Gentle natural sweetness for breakfast oats, pancakes, smoothies, and balanced homemade snacks.',
    originNote: 'Selected crisp apples gently processed in small seasonal batches.',
    traditionalMethod: 'Sliced thin, dried at low heat to keep natural sweetness, and finely milled.',
    image: appleAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 240 },
      { label: '250 g', weightGrams: 250, priceINR: 540 },
      { label: '500 g', weightGrams: 500, priceINR: 980 },
    ],
    featured: false,
    colourAccent: '#B84B3E',
    shelfLife: '10 months from packing',
    storage: 'Keep tightly sealed in a cool, dry place; avoid humid spoons.',
    preparation: {
      prepTime: '3 minutes',
      servings: '1 bowl',
      whatYouNeed: [
        '1 to 2 teaspoons Amrutha Apple Powder',
        '1 bowl warm oatmeal, yogurt, or milk',
        'A pinch of cinnamon (optional)',
        'Chopped nuts or seeds for topping',
      ],
      steps: [
        'Cook or warm your oatmeal or milk as usual.',
        'Remove from direct heat and stir in 1 to 2 teaspoons of Apple Powder.',
        'Whisk until smoothly incorporated with a natural fruity aroma.',
        'Top with cinnamon, nuts, or fresh fruit and serve warm.',
      ],
      servingSuggestion: 'Ideal in breakfast bowls, smoothies, pancake batter, energy bites, and cakes.',
      tips: [
        'Pairs deliciously with banana powder and a touch of cinnamon.',
        'For smooth cold drinks, blend for 15 seconds rather than hand-stirring.',
      ],
    },
  },
  {
    slug: 'banana-powder',
    name: 'Banana Powder',
    shortName: 'Banana',
    category: 'Fruits',
    tagline: 'Creamy, mellow sweetness inspired by classic Indian home traditions.',
    description:
      'Wholesome banana powder milled from gently dried bananas—comforting, naturally mild, and easy to stir into porridges, milkshakes, and bakes.',
    longDescription:
      'Traditional Indian households have long turned to dried banana powder as a comforting pantry staple. We dry carefully chosen bananas cleanly and mill them into a soft, silky flour with a gentle fruity fragrance and no added sugars or thickeners.',
    ingredients: ['100% Dehydrated Banana'],
    highlights: [
      'Traditional pantry favourite for porridges and shakes',
      '100% banana—no added sugar, milk powder, or malt',
      'Soft, creamy texture when cooked with milk or water',
      'Naturally mild sweetness loved by all ages',
    ],
    goalTags: ['Nourishing Energy', 'Daily Ritual Drinks'],
    bestForNote:
      'Popular for wholesome calorie-rich milkshakes, comforting breakfast porridges, and homemade energy laddoos.',
    originNote: 'Selected bananas sourced from South Indian growers.',
    traditionalMethod: 'Peeled, thinly sliced, gently dehydrated, and milled into a velvety fine powder.',
    image: bananaAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 170 },
      { label: '250 g', weightGrams: 250, priceINR: 360 },
      { label: '500 g', weightGrams: 500, priceINR: 660 },
    ],
    featured: false,
    colourAccent: '#C9A83B',
    shelfLife: '10 months from packing',
    storage: 'Store airtight in a cool, dry place away from direct heat.',
    preparation: {
      prepTime: '5 minutes',
      servings: '1 bowl',
      whatYouNeed: [
        '2 teaspoons Amrutha Banana Powder',
        '1 cup milk or water (200 ml)',
        'A pinch of cardamom powder (optional)',
        'Jaggery or dates syrup to taste (optional)',
      ],
      steps: [
        'Whisk 2 teaspoons of Banana Powder into 2 tablespoons of cool water or milk to make a smooth slurry.',
        'Bring the remaining milk or water to a gentle simmer in a small pan.',
        'Pour in the slurry slowly while stirring continuously to prevent lumps.',
        'Simmer for 2–3 minutes until lightly thickened, flavour with cardamom, and serve warm.',
      ],
      servingSuggestion: 'Wonderful in morning porridge, cold banana milkshakes, pancakes, and soft cookies.',
      tips: [
        'Always mix in cool liquid first before heating for a silky finish.',
        'For infant or young-child meals, please follow your paediatrician’s guidance on introducing solids.',
      ],
    },
  },
  {
    slug: 'carrot-powder',
    name: 'Carrot Powder',
    shortName: 'Carrot',
    category: 'Vegetables',
    tagline: 'Bright saffron-orange warmth and gentle sweetness from whole carrots.',
    description:
      'Gently dehydrated carrot powder bursting with natural golden-orange hue for soups, flatbreads, batters, pasta dough, and smoothies.',
    longDescription:
      'Fresh carrots bring unmistakable warmth and colour to the kitchen. We wash, peel, slice, and gently dry crisp carrots before milling them into a bright orange powder that keeps natural sweetness on hand throughout the year.',
    ingredients: ['100% Dehydrated Carrots'],
    highlights: [
      'Radiant natural golden-orange hue',
      'No added sugar, food colouring, or starch',
      'Subtle sweet vegetable note for cooking and baking',
      'Easy way to enrich doughs, soups, and sauces',
    ],
    goalTags: ['Skin & Glow Care', 'Natural Food Colour', 'Light & Balanced Meals'],
    bestForNote:
      'Ideal for bright vegetable soups, colourful parathas, smoothies, and everyday balanced meals.',
    originNote: 'Sweet, crisp carrots sourced during peak harvest season.',
    traditionalMethod: 'Sliced thin, dehydrated gently, and milled fine for smooth blending.',
    image: carrotAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 185 },
      { label: '250 g', weightGrams: 250, priceINR: 395 },
      { label: '500 g', weightGrams: 500, priceINR: 730 },
    ],
    featured: false,
    colourAccent: '#D46E1B',
    shelfLife: '12 months from packing',
    storage: 'Store sealed in a cool, dark pantry to keep vibrant colour.',
    preparation: {
      prepTime: '3 minutes',
      servings: '1–2 servings',
      whatYouNeed: [
        '1 teaspoon Amrutha Carrot Powder',
        '1 cup warm soup, milk, or flour for dough',
        'A pinch of black pepper, ginger, or cinnamon',
      ],
      steps: [
        'For a quick drink or soup base: stir 1 teaspoon of Carrot Powder into a little warm water.',
        'Add the remaining liquid and whisk gently until smooth and bright orange.',
        'Season with ginger and black pepper (savoury) or cinnamon and honey (sweet).',
        'For breads and parathas, sift directly into wheat flour before kneading.',
      ],
      servingSuggestion: 'Enrich chapati dough, dosa batter, creamy soups, carrot cake, and morning smoothies.',
      tips: [
        'Add a tablespoon to orange-themed festive sweets for clean natural colour.',
        'Combine with tomato powder for rich pasta and curry sauces.',
      ],
    },
  },
  {
    slug: 'tomato-powder',
    name: 'Tomato Powder',
    shortName: 'Tomato',
    category: 'Vegetables',
    tagline: 'Rich, tangy sun-ripened tomato essence in a single spoonful.',
    description:
      'Concentrated, vibrant red tomato powder made from ripe Indian tomatoes—a time-saving secret for gravies, soups, rasam, chutneys, and snacks.',
    longDescription:
      'When fresh tomatoes are pricey or you want deep savoury depth in seconds, our tomato powder steps right in. Made purely from ripe red tomatoes dried slowly and milled fine, it brings lively tang and rich colour to curries, pastas, popcorn, and spice rubs.',
    ingredients: ['100% Dehydrated Tomatoes'],
    highlights: [
      'Concentrated savoury-tangy tomato flavour',
      'Zero salt, sugar, MSG, or artificial red dye',
      'Thickens and colours gravies, rasam, and soups effortlessly',
      'Brilliant dusting spice for fries, chips, and makhana',
    ],
    goalTags: ['Everyday Kitchen Spice', 'Natural Food Colour', 'Light & Balanced Meals'],
    bestForNote:
      'Handy for oil-free light soups, quick rasam, tangy snack seasonings, and everyday home cooking.',
    originNote: 'Vine-ripened Indian tomatoes chosen for rich red colour and balanced tang.',
    traditionalMethod: 'Slowly dehydrated to remove moisture and concentrate natural tomato goodness.',
    image: tomatoAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 185 },
      { label: '250 g', weightGrams: 250, priceINR: 395 },
      { label: '500 g', weightGrams: 500, priceINR: 740 },
    ],
    featured: false,
    colourAccent: '#B8341B',
    shelfLife: '12 months from packing',
    storage: 'Keep tightly capped in a cool, dry place; natural tomato powder clumps if exposed to steam.',
    preparation: {
      prepTime: '2 minutes',
      servings: '1 cup soup / gravy base',
      whatYouNeed: [
        '1 to 2 teaspoons Amrutha Tomato Powder',
        '1 cup warm water (200 ml)',
        'A pinch of salt, pepper, and garlic powder',
      ],
      steps: [
        'Stir 1 to 2 teaspoons of Tomato Powder with 2 tablespoons of warm water until smooth.',
        'Slowly add the remaining warm water to create a bright instant tomato base.',
        'Simmer briefly in your pan with spices, herbs, or tempering for soups, curries, or pasta.',
        'Or skip the water and dust directly over warm snacks for tangy seasoning.',
      ],
      servingSuggestion: 'Ideal for quick tomato rasam, sambar, masala fries, roasted nuts, and pizza sauces.',
      tips: [
        'Always close the pouch or jar right away away from cooking steam.',
        'Mix with a pinch of garlic and ginger powder for an instant flavour base.',
      ],
    },
  },
  {
    slug: 'lemon-powder',
    name: 'Lemon Powder',
    shortName: 'Lemon',
    category: 'Fruits',
    tagline: 'Crisp, zesty citrus brightness ready whenever fresh lemons run out.',
    description:
      'Pure, refreshing lemon powder crafted for instant coolers, teas, spice blends, salad dressings, and tangy dry rubs.',
    longDescription:
      'Bright, zesty, and endlessly handy, our lemon powder captures the lively tang of fresh Indian lemons without the mess of squeezing or peeling. Keep it beside your kettle or spice rack for instant citrus lift in drinks, poha, marinades, and desserts.',
    ingredients: ['100% Dehydrated Lemon'],
    highlights: [
      'Clean, zesty citrus tang on demand',
      'No artificial citric acid flavours or added sugar',
      'Perfect for iced teas, lemon rice, marinades, and dry rubs',
      'Lightweight, travel-friendly pantry essential',
    ],
    goalTags: ['Light & Balanced Meals', 'Daily Ritual Drinks', 'Everyday Kitchen Spice'],
    bestForNote:
      'Great for warm morning lemon water, refreshing zero-sugar coolers, and zesty salad dressings.',
    originNote: 'Sun-ripened yellow lemons chosen for crisp aroma and bright zest.',
    traditionalMethod: 'Gently dehydrated at low temperature to preserve fragrant citrus notes.',
    image: lemonAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 195 },
      { label: '250 g', weightGrams: 250, priceINR: 425 },
      { label: '500 g', weightGrams: 500, priceINR: 790 },
    ],
    featured: false,
    colourAccent: '#D8B735',
    shelfLife: '12 months from packing',
    storage: 'Store tightly sealed in a cool, dry place; keep spoons completely dry.',
    preparation: {
      prepTime: '1 minute',
      servings: '1 glass',
      whatYouNeed: [
        '1/2 teaspoon Amrutha Lemon Powder',
        '1 glass chilled or warm water (200 ml)',
        '1 to 2 teaspoons honey or sugar (optional)',
        'A pinch of salt and mint leaves (optional)',
      ],
      steps: [
        'Add 1/2 teaspoon of Lemon Powder to a glass.',
        'Pour in cool or warm water and stir for 10–15 seconds until dissolved.',
        'Add honey, salt, or crushed mint to taste.',
        'Serve immediately over ice or warm as a comforting citrus cup.',
      ],
      servingSuggestion: 'Wonderful in lemon tea, colour-changing butterfly pea coolers, poha, and roasted vegetable rubs.',
      tips: [
        'Adjust quantity to taste—start small for delicate teas.',
        'Blend into homemade chaat masala or spice rubs for bright citrus finish.',
      ],
    },
  },
  {
    slug: 'garlic-powder',
    name: 'Garlic Powder',
    shortName: 'Garlic',
    category: 'Roots & Aromatics',
    tagline: 'Bold, savoury aroma of dehydrated garlic cloves milled super fine.',
    description:
      'Pure, aromatic garlic powder made solely from peeled Indian garlic cloves—convenient, potent, and free from salt or anti-caking fillers.',
    longDescription:
      'We peel, slice, gently dry, and mill plump garlic cloves into a fine, richly aromatic powder with no salt, starch, or additives. A single pinch wakes up marinades, garlic bread, soups, stir-fries, dry chutneys, and roasted vegetables.',
    ingredients: ['100% Dehydrated Garlic Cloves'],
    highlights: [
      'Pure garlic—zero added salt or flow agents',
      'Clean, savoury aroma without peeling or chopping',
      'Blends smoothly into spice rubs, dips, and batters',
      'Potent flavour—a little goes a long way',
    ],
    goalTags: ['Everyday Kitchen Spice', 'Traditional Wellness Pantry'],
    bestForNote:
      'Essential savoury aromatic for everyday curries, light soups, marinades, roasted veggies, and spice rubs.',
    originNote: 'Selected aromatic garlic bulbs sourced from Indian farming regions.',
    traditionalMethod: 'Peeled, thinly sliced, gently dried to protect pungency, and milled fine.',
    image: garlicAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 170 },
      { label: '250 g', weightGrams: 250, priceINR: 365 },
      { label: '500 g', weightGrams: 500, priceINR: 680 },
    ],
    featured: false,
    colourAccent: '#C8B899',
    shelfLife: '12 months from packing',
    storage: 'Store tightly sealed in a cool, dry place away from stove steam.',
    preparation: {
      prepTime: '2 minutes',
      servings: '1 batch seasoning / butter',
      whatYouNeed: [
        '1/4 to 1/2 teaspoon Amrutha Garlic Powder',
        '2 tablespoons softened butter or olive oil (or curd for dip)',
        'Chopped coriander or herbs and a pinch of salt',
      ],
      steps: [
        'Combine 1/4 to 1/2 teaspoon Garlic Powder with softened butter, oil, or curd.',
        'Add herbs and a pinch of salt, mixing thoroughly until aromatic.',
        'Spread onto warm bread, toss with roasted vegetables, or serve as a savoury dip.',
      ],
      servingSuggestion: 'Essential for garlic butter, marinades, tadka, pasta, soups, and roasted snacks.',
      tips: [
        '1/4 teaspoon of powder roughly equals one fresh garlic clove in aroma.',
        'Stir into soups or stir-fries mid-way so the garlic blooms gently without scorching.',
      ],
    },
  },
  {
    slug: 'ginger-powder',
    name: 'Ginger Powder',
    shortName: 'Ginger',
    category: 'Roots & Aromatics',
    tagline: 'Warm, peppery dry ginger (sonth) milled fine for chai and cooking.',
    description:
      'Fragrant, warming ginger powder made from selected mature ginger rhizomes—classic in Indian masala chai, curries, baking, and warming drinks.',
    longDescription:
      'Known across India as sonth or shunti, dry ginger carries a distinct, rounded warmth different from fresh ginger. Our ginger rhizomes are cleaned, sliced, dried thoroughly, and finely milled so you can enjoy rich spice aroma in masala chai, soups, desserts, and everyday cooking.',
    ingredients: ['100% Dehydrated Ginger Rhizome (Sonth)'],
    highlights: [
      'Warm, fragrant, naturally spicy aroma',
      'Single-ingredient rhizome with no starches or fillers',
      'Classic companion for masala chai, kashayam, and baking',
      'Fine, even grind that dissolves smoothly',
    ],
    goalTags: ['Daily Ritual Drinks', 'Everyday Kitchen Spice', 'Traditional Wellness Pantry'],
    bestForNote:
      'Classic warming kitchen spice for morning masala chai, lemon-ginger infusions, soups, and seasonal cooking.',
    originNote: 'Mature, aromatic ginger rhizomes harvested in peak season.',
    traditionalMethod: 'Cleaned, thinly sliced, gently dried, and finely ground in small batches.',
    image: gingerAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 185 },
      { label: '250 g', weightGrams: 250, priceINR: 400 },
      { label: '500 g', weightGrams: 500, priceINR: 740 },
    ],
    featured: false,
    colourAccent: '#B5914F',
    shelfLife: '12 months from packing',
    storage: 'Keep airtight in a cool, dry place to lock in warm spicy notes.',
    preparation: {
      prepTime: '3 minutes',
      servings: '1 cup',
      whatYouNeed: [
        '1/4 to 1/2 teaspoon Amrutha Ginger Powder',
        '1 cup hot water or brewed masala chai',
        '1 teaspoon jaggery or honey (optional)',
        'A pinch of cardamom or black pepper (optional)',
      ],
      steps: [
        'Place 1/4 teaspoon of Ginger Powder into your mug or saucepan.',
        'Pour in hot water, tea, or warm milk and stir well.',
        'Simmer briefly for chai or let steep for 2 minutes for a simple ginger infusion.',
        'Sweeten with jaggery or honey and enjoy warm.',
      ],
      servingSuggestion: 'Wonderful in masala chai, ginger cookies, soups, stir-fries, pickles, and chutneys.',
      tips: [
        'Use sparingly—dry ginger is more concentrated in warmth than fresh ginger.',
        'Combine with lemon powder and honey for a soothing, fragrant warm cup.',
      ],
    },
  },
  {
    slug: 'ashwagandha-root-powder',
    name: 'Ashwagandha Root Powder',
    shortName: 'Ashwagandha',
    category: 'Roots & Aromatics',
    tagline: 'Earthy, traditional Indian root powder finely milled for evening milk cups.',
    description:
      'Pure, single-ingredient dried ashwagandha root milled into a soft, earthy powder—traditionally enjoyed stirred into warm milk with honey or cardamom.',
    longDescription:
      'Ashwagandha root has long been familiar in traditional Indian homes. We clean and sort dried roots carefully and mill them into a fine, smooth beige powder without fillers or starches—easy to blend into warm evening milk, spiced lattes, or energy laddoos.',
    ingredients: ['100% Dried Ashwagandha Root (Withania somnifera)'],
    highlights: [
      'Pure whole root—zero binders or starch fillers',
      'Classic warm, slightly earthy flavour',
      'Mixes smoothly into warm milk, ghee, or honey',
      'Small-batch milled for consistent fine texture',
    ],
    goalTags: ['Traditional Wellness Pantry', 'Daily Ritual Drinks', 'Nourishing Energy'],
    bestForNote:
      'Traditionally enjoyed in warm evening milk with cardamom, honey, or dates—part of calm everyday routines.',
    originNote: 'Mature ashwagandha roots sourced from Indian dry-land growers.',
    traditionalMethod: 'Cleaned, thoroughly dried, and finely ground in small controlled batches.',
    image: ashwagandhaAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 240 },
      { label: '250 g', weightGrams: 250, priceINR: 520 },
      { label: '500 g', weightGrams: 500, priceINR: 960 },
    ],
    featured: false,
    colourAccent: '#A68E68',
    shelfLife: '12 months from packing',
    storage: 'Keep tightly sealed in a cool, dry place away from moisture.',
    preparation: {
      prepTime: '3 minutes',
      servings: '1 warm cup',
      whatYouNeed: [
        '1/4 to 1/2 teaspoon Amrutha Ashwagandha Root Powder',
        '1 cup warm milk or plant milk (200 ml)',
        '1 teaspoon honey, jaggery, or dates syrup (optional)',
        'A pinch of cardamom or cinnamon',
      ],
      steps: [
        'Warm 1 cup of milk in a small pan until comfortably hot (not boiling hard).',
        'Stir 1/4 to 1/2 teaspoon of Ashwagandha Root Powder into a splash of milk to form a smooth paste.',
        'Whisk into the warm cup along with cardamom or cinnamon.',
        'Sweeten lightly with honey or jaggery once slightly cooled and enjoy.',
      ],
      servingSuggestion: 'Best enjoyed in calm evening milk drinks, spiced moon-milk blends, or homemade nut-and-date bites.',
      tips: [
        'Start with 1/4 teaspoon to get used to the distinct earthy root taste.',
        'If pregnant, nursing, or taking medication, please consult a qualified healthcare professional before use.',
      ],
    },
  },
  {
    slug: 'abc-apple-beetroot-carrot-powder',
    name: 'ABC Powder (Apple, Beetroot & Carrot)',
    shortName: 'ABC (Apple)',
    category: 'Blends',
    tagline: 'Vibrant ruby morning blend of sweet apple, beetroot, and carrot.',
    description:
      'A naturally sweet, jewel-toned trio of dehydrated apple, beetroot, and carrot—ready to stir into milk, water, smoothies, or batters in seconds.',
    longDescription:
      'Inspired by the beloved Indian ABC morning glass, this clean three-ingredient blend brings together crisp apple, ruby beetroot, and sweet carrot without juicing, chopping, or straining. Just a spoonful creates a vivid, naturally fruity drink, smoothie bowl, or colourful pancake batter.',
    ingredients: ['Dehydrated Apple', 'Dehydrated Beetroot', 'Dehydrated Carrot'],
    highlights: [
      'Pure 3-ingredient ABC blend with zero added sugar',
      'Brilliant magenta-pink natural colour',
      'Instant morning drink—no chopping or juicing cleanup',
      'Loved by both adults and kids in shakes and rotis',
    ],
    goalTags: ['Skin & Glow Care', 'Nourishing Energy', 'Daily Ritual Drinks'],
    bestForNote:
      'A customer favourite for morning glow-routine glasses, school-morning milk mixes, and vibrant smoothie bowls.',
    originNote: 'Blended from our own dehydrated seasonal apples, deep-red beetroots, and sweet carrots.',
    traditionalMethod: 'Each ingredient gently dried separately at low heat, finely milled, and balanced in small batches.',
    image: abcAppleAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 245 },
      { label: '250 g', weightGrams: 250, priceINR: 540 },
      { label: '500 g', weightGrams: 500, priceINR: 990 },
    ],
    featured: true,
    colourAccent: '#B51F4E',
    shelfLife: '10 months from packing',
    storage: 'Store tightly sealed in a cool, dark place; natural fruit and beet sugars absorb moisture quickly.',
    preparation: {
      prepTime: '2 minutes',
      servings: '1 glass',
      whatYouNeed: [
        '1 to 2 teaspoons Amrutha ABC (Apple, Beetroot & Carrot) Powder',
        '200 ml chilled water, warm milk, or smoothie base',
        '1 teaspoon honey or lemon juice (optional)',
      ],
      steps: [
        'Spoon 1 to 2 teaspoons of ABC Powder into a glass.',
        'Add 2 tablespoons of liquid first and stir into a smooth ruby paste.',
        'Top up with chilled water, warm milk, or blend with banana for a thicker smoothie.',
        'Brighten with a few drops of lemon juice or sweeten lightly to taste.',
      ],
      servingSuggestion: 'Wonderful in morning milk, yogurt parfaits, pink dosa batter, chapatis, and homemade popsicles.',
      tips: [
        'Reseal immediately after scooping with a dry spoon.',
        'Pairs nicely with a pinch of ginger powder for a zesty morning glass.',
      ],
    },
  },
  {
    slug: 'abc-amla-beetroot-carrot-powder',
    name: 'ABC Powder (Amla, Beetroot & Carrot)',
    shortName: 'ABC (Amla)',
    category: 'Blends',
    tagline: 'Zesty, tangy twist on the classic ABC blend with Indian gooseberry.',
    description:
      'A lively crimson blend of tangy amla, sweet beetroot, and crisp carrot—crafted for bright morning drinks, coolers, and colourful everyday dishes.',
    longDescription:
      'For those who prefer a refreshing tangy kick over extra sweetness, our Amla-Beetroot-Carrot edition brings the classic Indian orchard berry into the iconic ABC trio. Clean, vibrant, and additive-free—perfect in room-temperature water, buttermilk, or citrus smoothies.',
    ingredients: ['Dehydrated Indian Gooseberry (Amla)', 'Dehydrated Beetroot', 'Dehydrated Carrot'],
    highlights: [
      'Tangy-sweet 3-ingredient blend—no sugar or preservatives',
      'Deep crimson colour from whole beetroot and carrot',
      'Refreshing lighter flavour than sweetened juice mixes',
      'Quick stir-and-sip morning kitchen staple',
    ],
    goalTags: ['Skin & Glow Care', 'Light & Balanced Meals', 'Daily Ritual Drinks'],
    bestForNote:
      'Chosen by shoppers preferring a lighter, tangy morning ABC glass and everyday radiant-skin food routines.',
    originNote: 'Balanced from seasonal amla, cool-climate beetroots, and sweet carrots.',
    traditionalMethod: 'Each ingredient individually dehydrated at low temperature and blended finely in small lots.',
    image: abcAmlaAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 235 },
      { label: '250 g', weightGrams: 250, priceINR: 510 },
      { label: '500 g', weightGrams: 500, priceINR: 940 },
    ],
    featured: false,
    colourAccent: '#9F1735',
    shelfLife: '12 months from packing',
    storage: 'Keep airtight in a cool, dry cupboard away from steam and direct sunlight.',
    preparation: {
      prepTime: '2 minutes',
      servings: '1 glass',
      whatYouNeed: [
        '1 teaspoon Amrutha ABC (Amla, Beetroot & Carrot) Powder',
        '200 ml warm or room-temperature water',
        'A pinch of black salt or roasted cumin (optional)',
        '1 teaspoon honey (optional)',
      ],
      steps: [
        'Measure 1 teaspoon of ABC (Amla) Powder into a glass.',
        'Whisk in 2 tablespoons of water to make a smooth crimson paste.',
        'Pour in the remaining water and stir briskly.',
        'Season with a pinch of roasted cumin or a touch of honey and enjoy right away.',
      ],
      servingSuggestion: 'Ideal as a refreshing morning glass, chilled cooler with mint, or mixed into raita and chutneys.',
      tips: [
        'Add a pinch of ginger powder for an energizing spicy-tangy sip.',
        'Always scoop with a completely dry spoon.',
      ],
    },
  },
  {
    slug: 'mixed-fruits-powder',
    name: 'Mixed Fruits Powder',
    shortName: 'Mixed Fruits',
    category: 'Blends',
    tagline: 'Bright, sunny blend of real orchard and tropical fruits in every spoon.',
    description:
      'A cheerful, naturally sweet blend of gently dehydrated fruits—bringing vibrant colour and fruity taste to milkshakes, oats, yogurt, and bakes.',
    longDescription:
      'Crafted from real seasonal fruits such as pomegranate, orange, mango, banana, and cherry, our Mixed Fruits Powder turns plain milk, breakfast bowls, pancakes, and festive desserts into lively fruity treats—with zero refined sugar, artificial essence, or synthetic colours.',
    ingredients: ['Blend of Dehydrated Fruits (Pomegranate, Orange, Mango, Banana & Cherry)'],
    highlights: [
      'Real fruit medley—no refined sugar or artificial essence',
      'Cheerful natural golden-peach hue',
      'Instant fruity upgrade for shakes, oats, and baking',
      'Family-friendly pantry blend for all ages',
    ],
    goalTags: ['Nourishing Energy', 'Skin & Glow Care', 'Daily Ritual Drinks'],
    bestForNote:
      'Great for tasty nourishing milkshakes, kids’ breakfast oats, energy bites, and naturally sweet fruit drinks.',
    originNote: 'Selected ripe seasonal fruits gently dehydrated and blended in small lots.',
    traditionalMethod: 'Fruits peeled, sliced, gently dried to preserve bright aroma, finely milled, and balanced.',
    image: mixedFruitsAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 260 },
      { label: '250 g', weightGrams: 250, priceINR: 580 },
      { label: '500 g', weightGrams: 500, priceINR: 1080 },
    ],
    featured: false,
    colourAccent: '#E07D46',
    shelfLife: '10 months from packing',
    storage: 'Store tightly sealed in a cool, dry place; keep away from moisture.',
    preparation: {
      prepTime: '2 minutes',
      servings: '1 glass / bowl',
      whatYouNeed: [
        '1 to 2 teaspoons Amrutha Mixed Fruits Powder',
        '200 ml chilled milk, curd, or breakfast oatmeal',
        'Honey or jaggery to taste (optional)',
        'Chopped nuts or chia seeds for topping',
      ],
      steps: [
        'Add 1 to 2 teaspoons of Mixed Fruits Powder to a glass or blender.',
        'Whisk or blend with chilled milk, curd, or smoothie base until smooth and peachy.',
        'Or fold directly into warm oats, pancake batter, or cake mixes.',
        'Top with chopped nuts or fresh seeds and serve immediately.',
      ],
      servingSuggestion: 'Wonderful in fruit milkshakes, lassi, morning oats, frostings, and homemade energy laddoos.',
      tips: [
        'Blending briefly gives the silkiest texture for cold shakes.',
        'Keep the pouch tightly zipped between uses to preserve bright citrus-mango aroma.',
      ],
    },
  },
  {
    slug: 'neem-leaf-powder',
    name: 'Neem Leaf Powder',
    shortName: 'Neem Leaf',
    category: 'Leaves',
    tagline: 'Pure shade-dried neem leaves—a classic Indian household botanical.',
    description:
      'Carefully washed, shade-dried neem leaves milled into a silky olive-green powder with no additives, trusted in traditional Indian home routines.',
    longDescription:
      'Few leaves are as deeply rooted in Indian tradition as neem. We harvest clean, mature neem leaves, wash them thoroughly, dry them in the shade to keep their natural olive tone, and mill them super fine—ready for traditional kitchen pantry uses or DIY external skincare packs.',
    ingredients: ['100% Shade-Dried Neem Leaves (Azadirachta indica)'],
    highlights: [
      'Pure whole neem leaves—zero fillers or dyes',
      'Shade-dried to protect natural olive-green colour',
      'Silky, extra-fine grind ideal for smooth mixing',
      'Versatile traditional pantry and DIY external-care staple',
    ],
    goalTags: ['Skin & Glow Care', 'Traditional Wellness Pantry'],
    bestForNote:
      'Widely used in traditional Indian DIY face/hair packs (external use) and time-honoured household routines.',
    originNote: 'Clean, mature neem leaves gathered away from heavy urban roads.',
    traditionalMethod: 'Triple-washed, shade-dried cleanly, and finely milled in small batches.',
    image: neemLeafAsset,
    packSizes: [
      { label: '100 g', weightGrams: 100, priceINR: 165 },
      { label: '250 g', weightGrams: 250, priceINR: 350 },
      { label: '500 g', weightGrams: 500, priceINR: 640 },
    ],
    featured: false,
    colourAccent: '#5C6F2B',
    shelfLife: '12 months from packing',
    storage: 'Store tightly closed in a cool, dry place away from direct light.',
    preparation: {
      prepTime: '3 minutes',
      servings: '1 DIY paste / traditional preparation',
      whatYouNeed: [
        '1 teaspoon Amrutha Neem Leaf Powder',
        'Water or rose water to mix (for external DIY pack)',
        '1/2 teaspoon rose petal powder or besan (optional)',
      ],
      steps: [
        'Measure 1 teaspoon of Neem Leaf Powder into a clean small bowl.',
        'Add water or rose water slowly and stir into a smooth, spreadable paste.',
        'For a gentle DIY face pack, blend with a pinch of rose petal powder or besan.',
        'Always perform a small patch test on your inner wrist before external skin application.',
      ],
      servingSuggestion: 'Popular in traditional DIY skincare/hair-care masks (external use) or mixed lightly with rose petal powder.',
      tips: [
        'Neem leaves are naturally very bitter—use sparingly if preparing traditional culinary recipes.',
        'If pregnant, nursing, or under medical care, consult a qualified professional before internal use.',
      ],
    },
  },
]

export const productCategories: ProductCategory[] = [
  'Fruits',
  'Vegetables',
  'Leaves',
  'Flowers',
  'Roots & Aromatics',
  'Blends',
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function getRelatedProducts(slug: string, count = 3): Product[] {
  const current = getProductBySlug(slug)
  if (!current) return products.slice(0, count)
  const sameCategory = products.filter((p) => p.slug !== slug && p.category === current.category)
  const others = products.filter((p) => p.slug !== slug && p.category !== current.category)
  return [...sameCategory, ...others].slice(0, count)
}

export interface Testimonial {
  id: string
  name: string
  city: string
  rating: 4 | 5
  product: string
  text: string
}

// Placeholder customer feedback — replace with verified customer reviews as you collect them.
export const testimonials: Testimonial[] = [
  {
    id: 'r1',
    name: 'Lakshmi Narayanan',
    city: 'Hyderabad',
    rating: 5,
    product: 'Curry Leaf Powder',
    text: 'The aroma the moment you open the jar reminds me of freshly picked karivepaku from our backyard. I sprinkle it on hot rice with ghee and add it to buttermilk every afternoon.',
  },
  {
    id: 'r2',
    name: 'Ananya Deshmukh',
    city: 'Bengaluru',
    rating: 5,
    product: 'Beetroot Powder',
    text: 'Such a clean, vivid ruby colour without any artificial dye. My children love the pink dosas and chapatis I make with just a spoonful mixed into the batter.',
  },
  {
    id: 'r3',
    name: 'Raghavendra Rao',
    city: 'Vijayawada',
    rating: 5,
    product: 'Amla Powder',
    text: 'Finely ground, genuinely tangy, and no gritty residue. Ordering directly through WhatsApp was quick and the packing arrived neatly sealed.',
  },
  {
    id: 'r4',
    name: 'Meera Krishnan',
    city: 'Chennai',
    rating: 5,
    product: 'Butterfly Pea Flower Powder',
    text: 'Stunning royal blue colour for iced drinks when guests visit. Adding a few drops of lemon juice turns the glass violet—everyone asks where I bought it.',
  },
  {
    id: 'r5',
    name: 'Prashanth Kulkarni',
    city: 'Pune',
    rating: 4,
    product: 'Tomato Powder',
    text: 'Very handy pantry staple when cooking weeknight dals and rasam. Tangy and concentrated, with zero added salt so I can season dishes the way I like.',
  },
  {
    id: 'r6',
    name: 'Kavitha Reddy',
    city: 'Secunderabad',
    rating: 5,
    product: 'Moringa Leaf Powder',
    text: 'Fresh shade-dried green colour and mild earthy taste. I mix half a spoon into roti dough and soups without overpowering the rest of the meal.',
  },
]

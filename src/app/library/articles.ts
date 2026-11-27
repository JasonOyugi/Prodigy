/**
 * Health Library articles. Each article renders at /health-library/<slug>.
 * Images live in /public/library — replace a file to change an image everywhere.
 */

export interface ArticleImage {
  src: string
  alt: string
  /** CSS object-position, e.g. "center 30%" */
  position?: string
}

export interface ArticleSection {
  heading: string
  paragraphs: string[]
  list?: string[]
  /** Full-width image shown after this section */
  image?: ArticleImage & { caption?: string }
}

export interface Article {
  slug: string
  title: string
  category: "Nutrition" | "Skin care"
  excerpt: string
  readMinutes: number
  hero: ArticleImage
  intro: string
  pullQuote?: string
  sections: ArticleSection[]
  takeaways: string[]
  seeAProfessional: string[]
  shop?: { label: string; href: string }
}

export const articles: Article[] = [
  {
    slug: "gut-health-and-mood",
    title: "Gut health and mood: the daily nutrition link",
    category: "Nutrition",
    excerpt:
      "Simple food and supplement habits that can support digestive comfort, energy, and routine.",
    readMinutes: 5,
    hero: {
      src: "/library/gut-health-hero.webp",
      alt: "Bowls of chickpeas, grains and pomegranate seeds on a dark table",
    },
    intro:
      "Your gut is home to trillions of bacteria that help digest food, make some vitamins, and train your immune system. Researchers are also finding that these microbes talk to your brain through nerves, hormones and the immune system. The science is still young, but the everyday habits that keep your gut healthy are well established, and they tend to make you feel better overall.",
    pullQuote: "Variety is the single most useful thing you can give your gut.",
    sections: [
      {
        heading: "How your gut and brain talk to each other",
        paragraphs: [
          "The gut and brain are linked by the vagus nerve, a direct line that carries signals in both directions. Gut bacteria also produce substances, such as short-chain fatty acids, that affect inflammation and how the body handles stress.",
          "That's why stress can upset your stomach, and why a run of poor eating can leave you feeling flat. Studies link a more diverse gut microbiome with better wellbeing, though food is not a treatment for depression or anxiety on its own.",
        ],
      },
      {
        heading: "Feed the good bacteria: fibre first",
        paragraphs: [
          "Gut bacteria live on fibre that your body can't digest. Most adults should aim for about 25 to 30 grams a day, and most people eat less than that. Increase slowly and drink more water, or you may feel bloated at first.",
        ],
        list: [
          "Beans, ndengu (green grams), lentils and peas",
          "Whole grains such as oats, brown rice, millet and sorghum",
          "Leafy greens such as sukuma wiki, managu and terere",
          "Onions, garlic and bananas, which feed helpful bacteria directly",
          "Fruit with the skin on, where practical",
        ],
        image: {
          src: "/library/gut-health-greens.webp",
          alt: "A bowl of mixed leafy greens and seeds",
          caption: "Leafy greens, seeds and legumes all count towards your daily fibre.",
        },
      },
      {
        heading: "Add fermented foods",
        paragraphs: [
          "Fermented foods contain live bacteria and can increase the variety of microbes in your gut. You don't need anything exotic: mala and other fermented milks, natural yoghurt, and fermented uji all count.",
          "Choose plain versions where you can. Many flavoured yoghurts carry a lot of added sugar, which works against the benefit.",
        ],
      },
      {
        heading: "Habits that matter as much as food",
        paragraphs: [
          "Sleep, movement and stress all shape your gut. Regular meals help your digestion keep a rhythm. A daily walk helps keep bowel movements regular. Highly processed snacks, sugary drinks and heavy alcohol use tend to reduce microbial variety, so keep them occasional.",
        ],
      },
      {
        heading: "Do you need a probiotic supplement?",
        paragraphs: [
          "Probiotics can help in specific situations, such as some types of diarrhoea, including after a course of antibiotics. Their effects depend on the exact strain, and evidence for general wellbeing is mixed.",
          "If you want to try one, ask a pharmacist which strain suits your goal. Check with a doctor first if you have a weakened immune system or a serious illness.",
        ],
      },
    ],
    takeaways: [
      "Aim for 25 to 30 grams of fibre a day from beans, whole grains, greens and fruit.",
      "Eat a wide variety of plant foods. Variety feeds a more diverse gut.",
      "Include a fermented food such as mala or plain yoghurt most days.",
      "Sleep, movement and stress management support your gut too.",
    ],
    seeAProfessional: [
      "Blood in your stool, or black, tarry stools",
      "Unexplained weight loss",
      "A change in bowel habits that lasts more than three weeks",
      "Low mood that lasts more than two weeks or affects daily life",
    ],
    shop: { label: "Shop supplements", href: "/shop/wellness-products?category=vitamins-supplements" },
  },
  {
    slug: "meal-replacement-shakes",
    title: "Using meal replacement shakes well",
    category: "Nutrition",
    excerpt:
      "How to fit balanced shakes into a practical weight-management or recovery plan.",
    readMinutes: 4,
    hero: {
      src: "/images/article-meal-shakes.webp",
      alt: "A glass of mango smoothie beside fresh fruit",
    },
    intro:
      "Meal replacement shakes are drinks designed to stand in for a meal. They're made to provide a measured amount of calories, protein, vitamins and minerals. Used well, they're a convenient tool for managing weight or eating enough during recovery. Used badly, they can leave you hungry and short of the fibre and variety that whole food provides.",
    pullQuote: "A shake works best as one part of a plan, not the whole plan.",
    sections: [
      {
        heading: "Where they help",
        paragraphs: [
          "Studies of structured programmes show that replacing one or two meals a day with a shake can help people lose more weight than a standard diet alone. The main reason is simple: the portions are fixed, so it's easier to keep calories in check.",
          "Shakes can also help people who struggle to eat enough, such as older adults with small appetites or people recovering from illness, because they deliver nutrition in an easy form.",
        ],
      },
      {
        heading: "What to look for on the label",
        paragraphs: ["Not all shakes are built the same. Compare labels and look for:"],
        list: [
          "Protein of roughly 15 to 25 grams per serving, which helps keep you full",
          "A low amount of added sugar",
          "Some fibre, ideally 3 grams or more",
          "Added vitamins and minerals if the shake is replacing a meal",
          "Clear instructions on how many servings a day are intended",
        ],
      },
      {
        heading: "How to use them well",
        paragraphs: [
          "Replace one meal a day, usually breakfast or lunch, and keep at least one balanced meal of whole food. Fill half your plate at that meal with vegetables.",
          "Drink water through the day, and give yourself something to chew. A piece of fruit or a handful of nuts alongside a shake can make it far more satisfying. If you're using shakes to lose weight, plan how you'll move back to regular meals so the results last.",
        ],
      },
      {
        heading: "Who should check first",
        paragraphs: [
          "Talk to a doctor, dietitian or pharmacist before using meal replacements if you have diabetes, especially if you take insulin or tablets that lower blood sugar, because changing meals can change your glucose levels. The same applies if you have kidney disease, since protein and minerals may need limits, or if you are pregnant or breastfeeding. Pregnancy shakes are formulated differently from weight-loss shakes. Meal replacement shakes are not designed for children.",
        ],
      },
    ],
    takeaways: [
      "Shakes make portion control easier, which is why they can help with weight goals.",
      "Choose shakes with good protein, low added sugar and some fibre.",
      "Replace one meal, not all of them, unless a professional supervises you.",
      "Check with a professional first if you have diabetes or kidney disease, or are pregnant.",
    ],
    seeAProfessional: [
      "You have diabetes, kidney disease or another long-term condition",
      "You want to replace more than one meal a day for weeks at a time",
      "You feel dizzy, unwell or constantly hungry while using shakes",
    ],
    shop: { label: "Shop nutrition products", href: "/shop/wellness-products?category=vitamins-supplements" },
  },
  {
    slug: "pimples-and-oily-skin-routine",
    title: "A daily routine for pimples and oily skin",
    category: "Skin care",
    excerpt:
      "A simple, repeatable routine for cleansing, treatment, moisture and sun protection.",
    readMinutes: 5,
    hero: {
      src: "/images/article-oily-skin.webp",
      alt: "Hands being washed under splashing water",
      position: "center 40%",
    },
    intro:
      "Pimples form when oil and dead skin block a pore and bacteria multiply inside it. Oily skin makes this more likely, and hormones, stress and some products can all add to it. A good routine won't change your skin overnight, but a few steady steps every day can calm breakouts and stop new ones forming.",
    pullQuote: "Consistency beats strength. A gentle routine you keep is better than a harsh one you abandon.",
    sections: [
      {
        heading: "Morning: cleanse, treat, protect",
        paragraphs: [],
        list: [
          "Cleanse with a gentle, non-foaming or lightly foaming face wash. Skin that feels squeaky clean has been stripped.",
          "Treat with a light serum containing salicylic acid or niacinamide. Both help with oil and blocked pores.",
          "Moisturise with an oil-free product labelled non-comedogenic. Oily skin still needs moisture, and skipping it can make skin produce more oil.",
          "Apply a broad-spectrum sunscreen of SPF 30 or higher. It also stops healing spots turning into dark marks.",
        ],
      },
      {
        heading: "Evening: clean up and repair",
        paragraphs: [],
        list: [
          "Cleanse thoroughly to remove sunscreen, makeup and the day's oil. If you wear heavy makeup, cleanse twice.",
          "Apply your main treatment. Benzoyl peroxide reduces acne bacteria. Adapalene, a retinoid, keeps pores clear. Start every other night, because both can dry the skin at first.",
          "Finish with a light moisturiser.",
        ],
      },
      {
        heading: "Habits that make a difference",
        paragraphs: [
          "Change your pillowcase two or three times a week and wipe your phone screen often. Keep hair products off your forehead. Don't scrub: rough exfoliating beads and harsh brushes irritate the skin and can worsen breakouts.",
          "Most importantly, don't squeeze or pick. It pushes bacteria deeper and is the main cause of acne scars and the dark marks that linger long after a pimple has gone.",
        ],
      },
      {
        heading: "Give it time",
        paragraphs: [
          "Skin renews slowly. Most acne treatments take 8 to 12 weeks to show their full effect, and skin can look slightly worse in the first few weeks. Change one product at a time, so you can tell what's working and what's irritating your skin.",
          "Food plays a smaller role than many people think. For some people, sugary foods and large amounts of milk seem to make breakouts worse. If you notice a pattern, it's worth cutting back.",
        ],
      },
    ],
    takeaways: [
      "Morning: gentle cleanser, treatment, oil-free moisturiser and SPF 30 or higher.",
      "Evening: thorough cleanse, benzoyl peroxide or adapalene, then moisturiser.",
      "Don't pick or scrub. That's what causes scars and dark marks.",
      "Allow 8 to 12 weeks before judging a routine.",
    ],
    seeAProfessional: [
      "Deep, painful lumps or cysts under the skin",
      "Breakouts that leave scars",
      "No improvement after three months of a consistent routine",
      "Sudden adult acne with irregular periods or excess hair growth, which can be a sign of a hormonal condition",
    ],
    shop: { label: "Shop skin care", href: "/shop/wellness-products?category=skin-care" },
  },
  {
    slug: "dark-spots-scars-uneven-tone",
    title: "Dark spots, scars and uneven tone",
    category: "Skin care",
    excerpt:
      "What to consider when building a product routine for visible skin tone goals.",
    readMinutes: 5,
    hero: {
      src: "/skin2.jpg",
      alt: "Close-up of a smiling woman's face and skin",
      position: "center 30%",
    },
    intro:
      "Dark spots are among the most common skin concerns, especially for people with darker skin tones. Skin with more melanin reacts to irritation by making extra pigment. The good news is that most dark marks fade with time and the right care. The key is to protect the skin while it heals and avoid products that do more harm than good.",
    pullQuote: "Without daily sun protection, even the best treatment is fighting an uphill battle.",
    sections: [
      {
        heading: "Know what you're treating",
        paragraphs: ["Different marks need different approaches:"],
        list: [
          "Post-inflammatory hyperpigmentation: flat dark marks left after pimples, insect bites, cuts or rashes. This is the most common type and fades with time.",
          "Melasma: patchy brown areas, often on the cheeks, forehead and upper lip. It's linked to hormones, sun and pregnancy, and it tends to come back.",
          "Scars: raised scars or keloids grow beyond a wound, while depressed scars sink below the skin. These change the skin's texture, not just its colour.",
        ],
      },
      {
        heading: "Step one is always sunscreen",
        paragraphs: [
          "Sunlight darkens existing marks and triggers new pigment, which is why spots can seem to never fade. Use a broad-spectrum SPF 30 or higher every day, including indoors near windows, and reapply when you're outside.",
          "For melasma, a tinted sunscreen containing iron oxides helps more, because it also blocks visible light, which can darken pigment in deeper skin tones.",
        ],
      },
      {
        heading: "Ingredients that help fade marks",
        paragraphs: [
          "These ingredients can gradually even out tone. Use one or two at a time rather than layering everything:",
        ],
        list: [
          "Niacinamide: calms the skin and reduces pigment transfer. Gentle enough for most people.",
          "Azelaic acid: fades marks and also treats acne, so it's useful if you have both.",
          "Vitamin C: an antioxidant that brightens and works well under sunscreen in the morning.",
          "Retinoids such as adapalene: speed up skin renewal so pigmented cells shed sooner.",
          "Alpha arbutin, kojic acid and tranexamic acid: target pigment production directly.",
        ],
      },
      {
        heading: "Avoid harsh lightening products",
        paragraphs: [
          "Some unregulated lightening creams contain mercury or strong steroids. These can thin the skin, cause stretch marks and acne, damage the kidneys, and leave skin darker and blotchier than before. Read labels carefully, avoid products without clear ingredients, and buy from registered pharmacies.",
        ],
      },
      {
        heading: "Raised scars and keloids",
        paragraphs: [
          "Silicone gels and sheets are well supported for flattening and softening raised scars. They work best when used daily for at least two to three months, starting once a wound has fully closed. Keloids are more common in darker skin and can grow back if removed without specialist care, so see a doctor rather than treating them at home.",
        ],
      },
    ],
    takeaways: [
      "Use sunscreen every day. Without it, other treatments struggle.",
      "Choose one or two proven ingredients, such as niacinamide or azelaic acid, and use them consistently.",
      "Dark marks usually take three to twelve months to fade. Be patient.",
      "Avoid creams with mercury or unlabelled steroids.",
    ],
    seeAProfessional: [
      "A spot that changes in size, shape or colour, or bleeds",
      "Keloids or scars that are growing, itchy or painful",
      "Melasma that doesn't improve after three months of daily sunscreen and treatment",
      "Skin damage from lightening creams, such as thinning or stretch marks",
    ],
    shop: { label: "Shop skin care", href: "/shop/wellness-products?category=skin-care" },
  },
]

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug)
}

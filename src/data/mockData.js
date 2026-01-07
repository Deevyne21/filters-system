export const filterOptions = [
  {
    key: "category",
    label: "Category",
    type: "checkbox",
    options: [
      { value: "business", label: "Business", count: 45 },
      { value: "creative", label: "Creative", count: 32 },
      { value: "technology", label: "Technology", count: 28 },
      { value: "education", label: "Education", count: 19 },
    ],
  },
  {
    key: "price",
    label: "Price",
    type: "checkbox",
    options: [
      { value: "free", label: "Free" },
      { value: "paid", label: "Paid" },
    ],
  },
  {
    key: "sortBy",
    label: "Sort By",
    type: "dropdown",
    options: [
      { value: "popular", label: "Most Popular" },
      { value: "recent", label: "Recently Added" },
      { value: "price-low", label: "Price: Low to High" },
      { value: "price-high", label: "Price: High to Low" },
    ],
  },
];

export const features = [
  {
    id: 1,
    icon: "🚀",
    title: "Lightning Fast",
    description:
      "Built for speed with optimized performance and instant loading times.",
  },
  {
    id: 2,
    icon: "🎨",
    title: "Beautiful Design",
    description:
      "Carefully crafted interfaces that users love to interact with.",
  },
  {
    id: 3,
    icon: "🔒",
    title: "Secure by Default",
    description: "Enterprise-grade security features to protect your data.",
  },
  {
    id: 4,
    icon: "📱",
    title: "Fully Responsive",
    description: "Works seamlessly across all devices and screen sizes.",
  },
];

export const templates = [
  {
    id: 1,
    title: "Modern Business Dashboard",
    tags: ["business", "analytics", "dashboard"],
    author: "Sarah Chen",
    price: 0,
    category: "business",
    preview: "./img/dashboard.jpg",
  },
  {
    id: 2,
    title: "Creative Portfolio",
    tags: ["creative", "portfolio", "design"],
    author: "Sara Morgan",
    price: 29,
    category: "creative",
    preview: "./img/portfolio-img.jpg",
  },
  {
    id: 3,
    title: "E-commerce Store",
    tags: ["business", "e-commerce", "shop"],
    author: "David Kim",
    price: 49,
    category: "business",
    preview: "./img/e-commerce.jpg",
  },
  {
    id: 4,
    title: "Tech Startup Landing",
    tags: ["technology", "startup", "landing"],
    author: "Emma Wilson",
    price: 0,
    category: "technology",
    preview: "./img/market-agent.jpg",
  },
  {
    id: 5,
    title: "Online Course Platform",
    tags: ["education", "courses", "learning"],
    author: "Michael Brown",
    price: 39,
    category: "education",
    preview: "./img/online-learning.jpg",
  },
  {
    id: 6,
    title: "Marketing Agency",
    tags: ["business", "marketing", "agency"],
    author: "Lisa Anderson",
    price: 0,
    category: "business",
    preview: "./img/agency.jpg",
  },
];

export const testimonials = [
  {
    name: "Alex William",
    role: "CEO at TechCorp",
    quote:
      "This platform has transformed how we work. The templates are professional and easy to customize.",
    rating: 5,
    avatar: "/img/user1.jpg",
  },
  {
    name: "Jane Smith",
    role: "Designer at Creative Co",
    quote:
      "Amazing quality and attention to detail. Saved us weeks of development time!",
    rating: 5,
    avatar: "./img/user2.jpg",
  },
  {
    name: "Mike Johnson",
    role: "Founder at StartupXYZ",
    quote: "The best investment we made for our business. Highly recommended!",
    rating: 5,
    avatar: "./img/user3.jpg",
  },
];

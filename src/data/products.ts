export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  currency: string;
  image: string;
  description: string;
  features: string[];
  includes: string[];
  paymentLink: string;
  downloadLink: string;
  isBestseller?: boolean;
}

export const products: Product[] = [
  {
    id: "bookkeeping-excel-pro",
    title: "Bookkeeping Excel Pro",
    category: "Finance",
    price: 25000,
    currency: "TZS",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800",
    description: "A complete professional bookkeeping system for small to medium businesses. Track your sales, expenses, and taxes automatically.",
    features: [
      "Automated balance sheets",
      "Monthly profit & loss",
      "Easy expense tracking",
      "Tax calculation ready"
    ],
    includes: [
      "Excel Template (.xlsx)",
      "User Guide (PDF)",
      "Video Tutorial"
    ],
    paymentLink: "https://snippe.sh/bookkeeping-excel-pro",
    downloadLink: "https://drive.google.com/drive/u/0/folders/example1",
    isBestseller: true
  },
  {
    id: "social-media-pack-v1",
    title: "Modern Social Media Pack",
    category: "Graphic Design",
    price: 15000,
    currency: "TZS",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
    description: "50+ Premium social media templates for Instagram, Facebook, and LinkedIn. Boost your engagement today.",
    features: [
      "Fully editable in Canva",
      "High resolution",
      "Modern minimalist design",
      "Post & Story sizes"
    ],
    includes: [
      "Canva Access Links",
      "Icon Bundle",
      "Stock Photo Guide"
    ],
    paymentLink: "https://snippe.sh/social-pack-v1",
    downloadLink: "https://drive.google.com/drive/u/0/folders/example2"
  },
  {
    id: "premiere-pro-lut-pack",
    title: "Cinematic LUTs Bundle",
    category: "Video Creator",
    price: 35000,
    currency: "TZS",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&q=80&w=800",
    description: "Professional Color Grading presets for Premiere Pro, Final Cut, and DaVinci Resolve.",
    features: [
      "12 Unique Film looks",
      "Works with all cameras",
      "Simple installation",
      "Mobile compatible (.cube)"
    ],
    includes: [
      "12 LUT Files",
      "Installation Guide",
      "Cheat Sheet"
    ],
    paymentLink: "https://snippe.sh/lut-pack",
    downloadLink: "https://drive.google.com/drive/u/0/folders/example3",
    isBestseller: true
  },
  {
    id: "ai-prompt-mastery",
    title: "AI Business Prompt Pack",
    category: "AI + Content",
    price: 10000,
    currency: "TZS",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    description: "Master ChatGPT and Midjourney with 500+ high-converting prompts for marketing and sales.",
    features: [
      "Copy-paste ready",
      "Categorized by industry",
      "Updated for GPT-4",
      "Creative writing focus"
    ],
    includes: [
      "Digital Guide (PDF)",
      "Prompt Spreadsheet",
      "Bonus: Hook Book"
    ],
    paymentLink: "https://snippe.sh/ai-prompts",
    downloadLink: "https://drive.google.com/drive/u/0/folders/example4"
  },
  {
    id: "premium-saas-template",
    title: "Premium SaaS Landing Page",
    category: "Website Templates",
    price: 45000,
    currency: "TZS",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=800",
    description: "A high-converting React + Tailwind CSS landing page template for modern tech startups.",
    features: [
      "Fully Responsive Design",
      "SEO Optimized Structure",
      "Clean TypeScript Code",
      "Customizable Tailwind Theme"
    ],
    includes: [
      "React Source Files",
      "Figma Design Link",
      "Documentation PDF",
      "Bonus: Deployment Guide"
    ],
    paymentLink: "https://snippe.sh/saas-template",
    downloadLink: "https://drive.google.com/drive/u/0/folders/example5",
    isBestseller: true
  }
];

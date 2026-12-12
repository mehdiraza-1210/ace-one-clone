// PLACEHOLDER - replace all testimonial names, quotes, portraits, and reviews before launch.

export interface VideoTestimonialItem {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly company: string;
  readonly title: string;
  readonly resultBadge: string;
  readonly duration: string;
  readonly quote: string;
  readonly photoUrl: string;
  readonly videoSrc: string;
}

export const VIDEO_TESTIMONIALS_DATA = {
  eyebrow: "CLIENT STORIES",
  heading: "Hear directly from founders and growth leaders.",
  subtext:
    "Unfiltered stories on shipping faster, fixing conversion bottlenecks, and scaling pipeline with {{BRAND_NAME}}.",
  items: [
    {
      id: "vid-1",
      name: "Maya Lin",
      role: "VP of Marketing",
      company: "Northstar Labs",
      title: "Tripling qualified demo pipeline in one quarter",
      resultBadge: "+312% Pipeline",
      duration: "01:48",
      quote:
        "Replacing three disconnected vendors with {{BRAND_NAME}} cut our launch cycles from months to two-week sprints and tripled qualified demos.",
      photoUrl:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      videoSrc: "",
    },
    {
      id: "vid-2",
      name: "Daniel Brooks",
      role: "Co-Founder & COO",
      company: "Velora Health",
      title: "Rebuilding telehealth onboarding for 3.4x bookings",
      resultBadge: "3.4x Bookings",
      duration: "02:12",
      quote:
        "Their product designers observed real patient sessions, simplified our intake flow, and lifted completed appointments by 240% in eight weeks.",
      photoUrl:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
      videoSrc: "",
    },
    {
      id: "vid-3",
      name: "Tariq Al-Mansoor",
      role: "Head of Product",
      company: "Kestrel Pay",
      title: "Shipping interactive developer docs and brand v2",
      resultBadge: "+240% Activations",
      duration: "01:35",
      quote:
        "Our developer activation jumped immediately once {{BRAND_NAME}} shipped the live sandbox docs alongside a unified component system.",
      photoUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      videoSrc: "",
    },
    {
      id: "vid-4",
      name: "Elena Rostova",
      role: "Chief Digital Officer",
      company: "Lumina Retail",
      title: "Moving to headless commerce with sub-second loads",
      resultBadge: "4.8x Paid ROAS",
      duration: "02:04",
      quote:
        "Mobile checkout speed transformed our paid media economics—our ad teams finally had landing pages worthy of the creative.",
      photoUrl:
        "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80",
      videoSrc: "",
    },
    {
      id: "vid-5",
      name: "Marcus Vance",
      role: "Director of Operations",
      company: "Aether Robotics",
      title: "Automating quote workflows across ERP & CRM",
      resultBadge: "62% Time Saved",
      duration: "01:54",
      quote:
        "The AI quoting copilot paid for itself in the first 45 days. Reps now spend time closing accounts instead of wrestling spreadsheets.",
      photoUrl:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
      videoSrc: "",
    },
    {
      id: "vid-6",
      name: "Priya Nair",
      role: "Founder",
      company: "Solis Energy",
      title: "Launching a regional solar ROI calculator at scale",
      resultBadge: "2.9x Inquiries",
      duration: "01:41",
      quote:
        "{{BRAND_NAME}} treated our calculator like a core SaaS product—the SEO traffic and commercial lead quality exceeded every benchmark.",
      photoUrl:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
      videoSrc: "",
    },
  ] satisfies readonly VideoTestimonialItem[],
} as const;

export interface GoogleReviewItem {
  readonly id: string;
  readonly initials: string;
  readonly name: string;
  readonly company: string;
  readonly relativeDate: string;
  readonly rating: 5;
  readonly text: string;
  readonly avatarClass: string;
}

export const GOOGLE_REVIEWS_DATA = {
  eyebrow: "CLIENT REVIEWS",
  rating: "4.9",
  basedOnLabel: "Based on 120+ Google reviews",
  writeReviewLabel: "Write a Review",
  writeReviewHref: "https://business.google.com",
  reviews: [
    {
      id: "rev-1",
      initials: "ML",
      name: "Maya Lin",
      company: "Northstar Labs",
      relativeDate: "2 weeks ago",
      rating: 5,
      text: "Sharpest engineering and growth team we have ever partnered with. Zero handoff friction and transparent weekly reporting.",
      avatarClass: "bg-magenta text-white",
    },
    {
      id: "rev-2",
      initials: "DB",
      name: "Daniel Brooks",
      company: "Velora Health",
      relativeDate: "1 month ago",
      rating: 5,
      text: "They uncovered mobile checkout issues our internal team missed for months and shipped a cleaner UI in three weeks.",
      avatarClass: "bg-plum text-white",
    },
    {
      id: "rev-3",
      initials: "TA",
      name: "Tariq Al-Mansoor",
      company: "Kestrel Pay",
      relativeDate: "1 month ago",
      rating: 5,
      text: "From Figma tokens to Next.js production deployment, every milestone landed on schedule with exceptional code quality.",
      avatarClass: "bg-navy text-white",
    },
    {
      id: "rev-4",
      initials: "ER",
      name: "Elena Rostova",
      company: "Lumina Retail",
      relativeDate: "2 months ago",
      rating: 5,
      text: "Our Core Web Vitals went from red to 99 across mobile, and paid social conversion rates jumped right after launch.",
      avatarClass: "bg-grape text-white",
    },
    {
      id: "rev-5",
      initials: "MV",
      name: "Marcus Vance",
      company: "Aether Robotics",
      relativeDate: "2 months ago",
      rating: 5,
      text: "The AI workflow automation they built inside our CRM cut manual quoting turnaround from two days to two minutes.",
      avatarClass: "bg-magenta text-white",
    },
    {
      id: "rev-6",
      initials: "PN",
      name: "Priya Nair",
      company: "Solis Energy",
      relativeDate: "3 months ago",
      rating: 5,
      text: "Responsive communication, clean analytics tracking, and proactive SEO suggestions that continue compounding every month.",
      avatarClass: "bg-plum text-white",
    },
    {
      id: "rev-7",
      initials: "JH",
      name: "Jonas Hall",
      company: "Cinder Logistics",
      relativeDate: "4 months ago",
      rating: 5,
      text: "Finally an agency where designers understand engineering constraints and engineers care about visual polish.",
      avatarClass: "bg-navy text-white",
    },
    {
      id: "rev-8",
      initials: "SR",
      name: "Sophia Reyes",
      company: "Quarry Capital",
      relativeDate: "5 months ago",
      rating: 5,
      text: "Delivered full WCAG AA compliance across our portal redesign while doubling organic search signups.",
      avatarClass: "bg-grape text-white",
    },
  ] satisfies readonly GoogleReviewItem[],
} as const;

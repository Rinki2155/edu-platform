
export interface MenuItem {
  title: string;
  href?: string;
  description?: string;
  children?: MenuItem[];
}

export const navigation: MenuItem[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "About Us",
    href: "/about",
    children: [
      { title: "Company Overview", href: "/about" },
      { title: "Our Story", href: "/about/our-story" },
      { title: "Our Mission & Vision", href: "/about/mission-vision" },
      { title: "Leadership Team", href: "/about/leadership" },
      { title: "Why Choose Us", href: "/about/why-us" },
    ],
  },
  {
    title: "Products",
    href: "/products",
    children: [
      {
        title: "Online Shopping",
        href: "/products/online-shopping",
      },
      {
        title: "Health & Wellness",
        href: "/products/health-wellness",
      },
      {
        title: "FMCG Products",
        href: "/products/fmcg",
      },
      {
        title: "Gold Portfolios",
        href: "/products/gold-portfolios",
      },
      {
        title: "Real Estate",
        href: "/products/real-estate",
      },
      {
        title: "All Products",
        href: "/products",
      },
    ],
  },
  {
    title: "Services",
    href: "/services",
    children: [
      {
        title: "Mobile & DTH Recharge",
        href: "/services/mobile-recharge",
      },
      {
        title: "FASTag Recharge",
        href: "/services/fastag",
      },
      {
        title: "Kundali & Astrology",
        href: "/services/astrology",
      },
      {
        title: "Flight Booking",
        href: "/services/flight-booking",
      },
      {
        title: "Hotel Booking",
        href: "/services/hotel-booking",
      },
      {
        title: "Bus Booking",
        href: "/services/bus-booking",
      },
      {
        title: "Holiday Packages",
        href: "/services/holiday-packages",
      },
      {
        title: "GST, ITR & TDS Filing",
        href: "/services/tax-filing",
      },
    ],
  },
  {
    title: "Business Opportunity",
    href: "/business-opportunity",
    children: [
      {
        title: "Become a Partner",
        href: "/business-opportunity/partner",
      },
      {
        title: "Franchise Opportunity",
        href: "/business-opportunity/franchise",
      },
      {
        title: "Direct Selling",
        href: "/business-opportunity/direct-selling",
      },
      {
        title: "Referral Program",
        href: "/business-opportunity/referral",
      },
    ],
  },
  {
    title: "News & Events",
    href: "/news-events",
    children: [
      { title: "Latest News", href: "/news-events/news" },
      { title: "Upcoming Events", href: "/news-events/events" },
      { title: "Announcements", href: "/news-events/announcements" },
    ],
  },
  {
    title: "Gallery",
    href: "/gallery",
  },
  {
    title: "Contact Us",
    href: "/contact",
  },
];

// Footer columns
export const footerMenus = [
  {
    title: "Products",
    items: [
      { title: "Online Shopping", href: "/products/online-shopping" },
      { title: "Health & Wellness", href: "/products/health-wellness" },
      { title: "FMCG Products", href: "/products/fmcg" },
      { title: "Gold Portfolios", href: "/products/gold-portfolios" },
      { title: "Real Estate", href: "/products/real-estate" },
      { title: "All Products", href: "/products" },
    ],
  },
  {
    title: "Utility Services",
    items: [
      { title: "Mobile & DTH Recharge", href: "/services/mobile-recharge" },
      { title: "FASTag Recharge", href: "/services/fastag" },
      { title: "Kundali & Astrology", href: "/services/astrology" },
      { title: "Flight Booking", href: "/services/flight-booking" },
      { title: "Hotel Booking", href: "/services/hotel-booking" },
      { title: "Bus Booking", href: "/services/bus-booking" },
      { title: "Holiday Packages", href: "/services/holiday-packages" },
      { title: "GST, ITR & TDS Filing", href: "/services/tax-filing" },
    ],
  },
  {
    title: "Company & Policies",
    items: [
      { title: "About Us", href: "/about" },
      { title: "Terms & Conditions", href: "/terms" },
      { title: "Privacy Policy", href: "/privacy-policy" },
      { title: "Refund & Cancellation Policy", href: "/refund-policy" },
      { title: "Earnings & Risk Disclaimer", href: "/disclaimer" },
      { title: "KYC & AML Policy", href: "/kyc-policy" },
      { title: "Grievance Policy", href: "/grievance-policy" },
      { title: "Direct Seller Agreement", href: "/direct-seller-agreement" },
      { title: "Franchise Agreement", href: "/franchise-agreement" },
    ],
  },
];

// Header contact details
export const siteInfo = {
  name: "Education",
  tagline: "Learn. Grow. Achieve.",
  phone: "+91 9876543210",
  email: "contact@example.com",
  address: "Patna, Bihar, India",
  workingHours: "Mon - Sat: 9:00 AM - 6:30 PM",
};

// Social links
export const socialLinks = [
  { name: "Facebook", href: "https://facebook.com" },
  { name: "Instagram", href: "https://instagram.com" },
  { name: "YouTube", href: "https://youtube.com" },
  { name: "LinkedIn", href: "https://linkedin.com" },
  { name: "WhatsApp", href: "https://whatsapp.com" },
  { name: "X", href: "https://x.com" },
];

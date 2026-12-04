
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
      { title: "About EduPlatform", href: "/about" },
      { title: "Our Vision & Mission", href: "/about/mission-vision" },
      { title: "Our Teaching Approach", href: "/about/teaching-approach" },
      { title: "Why Choose Us", href: "/about/why-us" },
      { title: "Our Instructors", href: "/instructors" },
    ],
  },
  {
    title: "Courses",
    href: "/courses",
    children: [
      {
        title: "All Courses",
        href: "/courses",
      },
      {
        title: "Web Development",
        href: "/courses/web-development",
        description: "HTML, CSS, JavaScript, React and Next.js",
      },
      {
        title: "Programming",
        href: "/courses/programming",
        description: "C, C++, Java and Python",
      },
      {
        title: "Frontend Development",
        href: "/courses/frontend-development",
      },
      {
        title: "Backend Development",
        href: "/courses/backend-development",
      },
      {
        title: "Full Stack Development",
        href: "/courses/full-stack-development",
      },
      {
        title: "Database & SQL",
        href: "/courses/database",
      },
      {
        title: "Explore All Categories",
        href: "/course-categories",
      },
    ],
  },
  {
    title: "Master Classes",
    href: "/master-classes",
    children: [
      { title: "All Master Classes", href: "/master-classes" },
      { title: "Live Classes", href: "/master-classes/live" },
      { title: "Upcoming Classes", href: "/master-classes/upcoming" },
      { title: "Recorded Classes", href: "/master-classes/recorded" },
      { title: "Workshops", href: "/master-classes/workshops" },
    ],
  },
  {
    title: "Learning Resources",
    href: "/resources",
    children: [
      { title: "Study Materials", href: "/resources/study-materials" },
      { title: "Programming Notes", href: "/resources/notes" },
      { title: "E-Books & PDFs", href: "/resources/ebooks" },
      { title: "Practice Questions", href: "/resources/practice" },
      { title: "Coding Assignments", href: "/resources/assignments" },
      { title: "Projects", href: "/resources/projects" },
    ],
  },
  {
    title: "Tests & Exams",
    href: "/exams",
    children: [
      { title: "All Exams", href: "/exams" },
      { title: "Online Tests", href: "/exams/online-tests" },
      { title: "Mock Tests", href: "/exams/mock-tests" },
      { title: "Programming Quizzes", href: "/exams/quizzes" },
      { title: "Assignments", href: "/exams/assignments" },
      { title: "My Results", href: "/exams/results" },
    ],
  },
  {
    title: "IT Services",
    href: "/it-services",
    children: [
      { title: "All IT Services", href: "/it-services" },
      { title: "Web Development", href: "/it-services/web-development" },
      { title: "App Development", href: "/it-services/app-development" },
      { title: "Software Development", href: "/it-services/software-development" },
      { title: "UI/UX Design", href: "/it-services/ui-ux-design" },
      { title: "Technical Consulting", href: "/it-services/consulting" },
    ],
  },
  // {
  //   title: "Dashboard",
  //   href: "/dashboard",
  //   children: [
  //     { title: "Student Dashboard", href: "/student/dashboard" },
  //     { title: "Teacher Dashboard", href: "/teacher/dashboard" },
  //     { title: "Admin Dashboard", href: "/admin/dashboard" },
  //   ],
  // },
  {
    title: "Contact Us",
    href: "/contact",
  },
];

// Footer columns
export const footerMenus = [
  {
    title: "Popular Courses",
    items: [
      { title: "Web Development", href: "/courses/web-development" },
      { title: "JavaScript", href: "/courses/javascript" },
      { title: "React & Next.js", href: "/courses/react-nextjs" },
      { title: "Python Programming", href: "/courses/python" },
      { title: "Full Stack Development", href: "/courses/full-stack-development" },
      { title: "All Courses", href: "/courses" },
    ],
  },
  {
    title: "Learning Resources",
    items: [
      { title: "Study Materials", href: "/resources/study-materials" },
      { title: "Programming Notes", href: "/resources/notes" },
      { title: "E-Books & PDFs", href: "/resources/ebooks" },
      { title: "Practice Questions", href: "/resources/practice" },
      { title: "Coding Assignments", href: "/resources/assignments" },
      { title: "Projects", href: "/resources/projects" },
    ],
  },
  {
    title: "Explore EduPlatform",
    items: [
      { title: "About Us", href: "/about" },
      { title: "Master Classes", href: "/master-classes" },
      { title: "Tests & Exams", href: "/exams" },
      { title: "Our Instructors", href: "/instructors" },
      { title: "IT Services", href: "/it-services" },
      { title: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Policies",
    items: [
      { title: "Terms & Conditions", href: "/terms" },
      { title: "Privacy Policy", href: "/privacy-policy" },
      { title: "Refund Policy", href: "/refund-policy" },
      { title: "Disclaimer", href: "/disclaimer" },
    ],
  },
];

// Header contact details
export const siteInfo = {
  name: "EduPlatform",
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

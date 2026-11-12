// Real projects from the resume. The Work section renders this list in order;
// the entry with `defaultOpen: true` starts expanded.
// `image`, `liveUrl` and `repoUrl` are null when the project has none — the UI
// must hide those parts rather than render a broken link or image.

export const projects = [
  {
    slug: 'docappointments',
    title: 'Doctor Appointment Booking System',
    tag: 'Full stack',
    defaultOpen: true,
    summary:
      'A production doctor appointment platform with patient and doctor roles, transaction-safe slot booking and automated email notifications.',
    highlights: [
      'JWT authentication with role-based access for patients and doctors.',
      'Transaction-safe booking logic that prevents double booking of time slots.',
      'Booking and cancellation emails via Resend; deployed on Vercel, Render and Neon PostgreSQL.',
    ],
    stack: ['React', 'Vite', 'Flask', 'PostgreSQL', 'JWT', 'Resend'],
    image: null,
    liveUrl: 'https://www.docappointments.in',
    apiUrl: 'https://api.docappointments.in',
    repoUrl: 'https://github.com/noorat420/Doctor_Appoinment_Booking_System_backend',
  },
  {
    slug: 'mall-mira',
    title: 'Mall Mira',
    tag: 'Frontend',
    defaultOpen: false,
    summary:
      'An e-commerce storefront with product listings, a shopping cart and a responsive UI, built with Next.js and TypeScript.',
    highlights: [
      'Product listing and shopping cart flows built in Next.js with TypeScript.',
      'Reusable component library and Next.js image optimisation for fast navigation.',
      'Responsive interface that works across all device sizes; deployed on Vercel.',
    ],
    stack: ['Next.js', 'TypeScript', 'Vercel'],
    image: null,
    liveUrl: null,
    repoUrl: null, // TODO: github.com/noorat420/mall_mitra_next_ts returns 404 — make public or confirm none
  },
  {
    slug: 'cuteora',
    title: 'Cuteora',
    tag: 'Full stack',
    defaultOpen: false,
    summary:
      'A complete Django e-commerce application with product management, shopping cart, user authentication and a Bootstrap frontend.',
    highlights: [
      'Product management, shopping cart and user authentication built in Django.',
      'Admin dashboard with full CRUD for products, categories and users.',
      'Secure authentication workflows and a responsive Bootstrap frontend.',
    ],
    stack: ['Django', 'Python', 'Bootstrap'],
    image: null,
    liveUrl: null,
    repoUrl: null, // TODO: github.com/noorat420/cuteora_django_app returns 404 — make public or confirm none
  },
  {
    slug: 'admin-dashboard',
    title: 'Admin Dashboard',
    tag: 'Frontend',
    defaultOpen: false,
    summary:
      'A responsive admin dashboard built with Next.js and Material UI for day-to-day operations and data management.',
    // TODO: resume has one line on this project — confirm or replace these highlights
    highlights: [
      'Built with Next.js and Material UI (MUI) during the Upcode Software Labs internship.',
      'Responsive layout that works on desktop and mobile.',
      'Data management views that streamline operational workflows.',
    ],
    stack: ['Next.js', 'Material UI', 'React'],
    image: null,
    liveUrl: null,
    repoUrl: null,
  },
]

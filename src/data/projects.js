// Projects from the CV. The home page shows the `featured` ones (max 3,
// sorted by `featuredOrder`; numbering 01, 02, … comes from that order).
// /projects shows every entry; its filter categories come from `category`.
//
// To add the third featured project later: add an entry here with
// `featured: true, featuredOrder: 3`. Nothing else needs to change.
//
// `image`, `liveUrl` and `repoUrl` are null when missing; the UI hides those
// parts (an image slot shows a "TODO: Replace with project image" placeholder).
// `imagePosition` is the CSS object-position used when the image is cropped
// to the 16:10 card (default 'center'). Images: WebP, max 1600px wide, < 200KB,
// in public/projects/ (originals are kept in docs/source-images/).

export const projects = [
  {
    slug: 'meherzel',
    title: 'Meherzel',
    category: 'Full stack',
    categoryLines: ['Jewelry e-commerce', '& WhatsApp commerce'], // 2 short lines under the name
    featured: true,
    featuredOrder: 1,
    summary:
      'A full-stack jewelry e-commerce platform with a browser-based wishlist and automated WhatsApp order generation in place of a traditional cart and payment gateway.',
    highlights: [
      'Frictionless browser-based wishlist that turns into a ready-to-send WhatsApp order.',
      'Reactive catalog filtering with HTMX and Alpine.js; public endpoints protected by CSRF validation, honeypots and per-IP rate limiting (django-ratelimit).',
      'Customized Django Unfold admin with Owner/Staff RBAC, 2FA (django-otp), login lockout (django-axes) and stock deduction on order confirmation.',
    ],
    stack: ['Django 6', 'PostgreSQL', 'HTMX', 'Alpine.js', 'Tailwind CSS'],
    image: '/projects/meherzel.webp', // 1600×700 home-page screenshot
    imageAlt:
      'Meherzel home page: a jewelry box with a pendant and earrings beside the headline "Made to shine, made for you"',
    imagePosition: 'left center', // the wide shot is cropped to 16:10; keep logo and headline in frame
    liveUrl: 'https://meherzel.onrender.com/',
    repoUrl: null,
  },
  {
    slug: 'docappointment',
    title: 'DocAppointment',
    category: 'Full stack',
    categoryLines: ['Clinic appointment', 'booking platform'],
    featured: true,
    featuredOrder: 2,
    summary:
      'A full-stack clinic booking platform with three role-based portals: patients book and cancel visits, clinic managers run doctors, schedules and bookings, and doctors see a read-only schedule up to 30 days ahead.',
    highlights: [
      'Flask REST API with JWT auth and per-role route guards; booking is safe under concurrent requests and follows the clinic timezone.',
      'Per-IP rate limiting (Flask-Limiter), Alembic migrations and a pytest suite.',
      'Twilio WhatsApp confirmations and cancellations with signed delivery-status webhooks, plus OTP password resets that are hashed, expiring and attempt-limited.',
      'React 19 frontend with Tailwind CSS, React Hook Form and Zod, including a bulk slot generator and a weekly slot grid. Deployed on Render, Vercel and Neon.',
    ],
    stack: ['Flask', 'PostgreSQL (Neon)', 'React 19', 'Tailwind CSS', 'Twilio WhatsApp'],
    image: '/projects/docappointment.webp', // 1600×1000 patient home screenshot
    imageAlt:
      'DocAppointment patient home with a doctor search bar, specialty shortcuts and a next-appointment card',
    imagePosition: 'center top',
    liveUrl: 'https://doctor-appoinment-booking-system-blue.vercel.app/',
    repoUrl: 'https://github.com/noorat420/Doctor_Appoinment_Booking_System_backend',
  },
]

// Featured projects for the home page, in display order (max 3).
export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.featuredOrder - b.featuredOrder)
  .slice(0, 3)

// Filter categories for /projects, in first-seen order.
export const projectCategories = [...new Set(projects.map((project) => project.category))]

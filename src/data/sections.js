// Section copy for the warm editorial design, in page order.
// Lines marked DRAFT are placeholders written from CV facts; review the wording.

// Home split, left column: featured projects.
export const projectsSection = {
  id: 'projects',
  eyebrow: 'Selected',
  title: 'Projects',
  viewProjectLabel: 'View project',
  viewAllLabel: 'View all projects',
  imageTodo: 'TODO: Replace with project image',
}

// Home split, right column: the 10 core skills.
export const skillsSection = {
  id: 'skills',
  eyebrow: 'What I do',
  title: 'Skills',
}

// Quote band. Noora's own words; never a testimonial (see claude.md).
export const quote = {
  label: 'A note from Noora', // section name for screen readers
  // DRAFT
  text: "I build software the way I evaluate it: carefully, against the guideline, with the user's intent in mind.",
  attribution: 'Noora T',
}

// Experience, education and certifications.
export const journeySection = {
  id: 'journey',
  eyebrow: 'Experience & education',
  title: 'Journey',
  experienceTitle: 'Work experience',
  educationTitle: 'Education',
  certificationsTitle: 'Certifications',
}

// All Projects page ("/projects").
export const projectsPage = {
  eyebrow: 'Selected work',
  title: 'All projects',
  documentTitle: 'All projects',
  intro: 'Everything I have designed, built and shipped, from database to deployed product.', // DRAFT
  allLabel: 'All',
  filterLabel: 'Filter projects by category',
  liveLabel: 'Live site',
  repoLabel: 'Source code',
  stackLabel: 'tech stack', // screen-reader name for each card's tag list
  backLabel: '← Back to home',
  imageTodo: 'TODO: Replace with project image',
}

// Hero image placeholder caption.
export const heroImageTodo = 'TODO: Replace with hero image'

// Navbar and mobile menu. Hrefs start with "/" so they work from /projects too.
export const navigation = {
  links: [
    { id: 'projects', label: 'Projects', href: '/#projects' },
    { id: 'skills', label: 'Skills', href: '/#skills' },
    { id: 'journey', label: 'Journey', href: '/#journey' },
    { id: 'contact', label: 'Contact', href: '/#contact' },
  ],
  resumeLabel: 'Download CV',
  skipLabel: 'Skip to content',
  menuLabel: 'Menu',
  closeLabel: 'Close menu',
}

// Terracotta footer (id="contact").
export const footerContent = {
  id: 'contact',
  eyebrow: 'Get in touch',
  title: "Let's talk", // DRAFT
  invitation: 'Hiring for a full-stack or AI evaluation role, or have a project in mind? Email or call me.', // DRAFT
  contactHeading: 'Contact',
  connectHeading: 'Find me online',
  downloadCvLabel: 'Download CV',
  emailAria: 'Email Noora',
  phoneAria: 'Call Noora',
  copyright: 'Noora T. All rights reserved.', // the component prefixes "© <year>"
  backToTop: 'Back to top',
  newTab: '(opens in a new tab)', // appended to external link labels for screen readers
}

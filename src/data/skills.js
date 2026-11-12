// Toolkit section: six groups. Every item appears in the resume (Technical
// Skills or project/experience bullets). Icons: react-icons Simple Icons (`si`)
// for brands, Lucide (`lu`) where no brand icon exists. All names verified
// against react-icons 5.7.

export const skills = [
  {
    group: 'Frontend',
    items: [
      { name: 'React', icon: 'SiReact' },
      { name: 'Next.js', icon: 'SiNextdotjs' },
      { name: 'JavaScript (ES6+)', icon: 'SiJavascript' },
      { name: 'TypeScript', icon: 'SiTypescript' },
      { name: 'HTML5', icon: 'SiHtml5' },
    ],
  },
  {
    group: 'UI & Styling',
    items: [
      { name: 'Tailwind CSS', icon: 'SiTailwindcss' },
      { name: 'Material UI', icon: 'SiMui' },
      { name: 'Bootstrap', icon: 'SiBootstrap' },
      { name: 'CSS3', icon: 'SiCss' },
      { name: 'SCSS', icon: 'SiSass' },
    ],
  },
  {
    group: 'State',
    items: [
      { name: 'Redux', icon: 'SiRedux' },
      { name: 'Context API', icon: 'LuLayers' },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Python', icon: 'SiPython' },
      { name: 'Django', icon: 'SiDjango' },
      { name: 'Flask', icon: 'SiFlask' },
      { name: 'FastAPI', icon: 'SiFastapi' },
      { name: 'REST APIs', icon: 'LuNetwork' },
      { name: 'JWT Auth', icon: 'SiJsonwebtokens' },
    ],
  },
  {
    group: 'Data & Cloud',
    items: [
      { name: 'PostgreSQL', icon: 'SiPostgresql' },
      { name: 'Neon', icon: 'SiNeon' },
      { name: 'AWS', icon: 'LuCloud' },
      { name: 'Vercel', icon: 'SiVercel' },
      { name: 'Render', icon: 'SiRender' },
    ],
  },
  {
    group: 'Workflow',
    items: [
      { name: 'Git', icon: 'SiGit' },
      { name: 'GitHub', icon: 'SiGithub' },
      { name: 'Vite', icon: 'SiVite' },
      { name: 'Agile / Scrum', icon: 'LuIterationCw' },
    ],
  },
]

// Listed on the resume; not rendered as toolkit tiles.
export const softSkills = ['Problem-solving', 'Teamwork', 'Communication']

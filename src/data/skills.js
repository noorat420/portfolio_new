// Toolkit section. Groups and items come from the resume's Technical Skills.
// Icons: react-icons Simple Icons (`si`) for brands, Lucide (`lu`) where no
// brand icon exists. Every name here has been checked against react-icons 5.7.

export const skills = [
  {
    group: 'Frontend',
    items: [
      { name: 'React', icon: 'SiReact' },
      { name: 'Next.js', icon: 'SiNextdotjs' },
      { name: 'Material UI', icon: 'SiMui' },
      { name: 'Bootstrap', icon: 'SiBootstrap' },
      { name: 'Tailwind CSS', icon: 'SiTailwindcss' },
    ],
  },
  {
    group: 'State & data',
    items: [
      { name: 'Redux', icon: 'SiRedux' },
      { name: 'Context API', icon: 'LuLayers' },
    ],
  },
  {
    group: 'Backend & databases',
    items: [
      { name: 'Python', icon: 'SiPython' },
      { name: 'Django', icon: 'SiDjango' },
      { name: 'Flask', icon: 'SiFlask' },
      { name: 'FastAPI', icon: 'SiFastapi' },
      { name: 'PostgreSQL', icon: 'SiPostgresql' },
    ],
  },
  {
    group: 'Languages',
    items: [
      { name: 'JavaScript (ES6+)', icon: 'SiJavascript' },
      { name: 'HTML5', icon: 'SiHtml5' },
      { name: 'CSS3', icon: 'SiCss' },
      { name: 'SCSS', icon: 'SiSass' },
    ],
  },
  {
    group: 'Version control & cloud',
    items: [
      { name: 'Git', icon: 'SiGit' },
      { name: 'AWS', icon: 'LuCloud' },
    ],
  },
]

// Listed on the resume; not rendered as toolkit tiles.
export const softSkills = ['Problem-solving', 'Teamwork', 'Communication']

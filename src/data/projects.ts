import todo from '../assets/images/smart-to-do.png'
import team from '../assets/images/team.png'
import calculator from '../assets/images/calculator.png'
import finder from '../assets/images/profile-finder.png'
import gpa from '../assets/images/gpa-tracker.png'
import planner from '../assets/images/study-planner.png'
export const projects = [
  {
    title: 'Smart To-Do List',
    description: 'A simple web app for keeping track of daily tasks in one place.',
    image: todo,
    alt: 'Screenshot of the Smart To-Do List app showing a list of tasks',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Team Portfolio',
    description: 'A website that presents our team’s identity, work and projects. I built the complete user interface.',
    image: team,
    alt: 'Screenshot of the Team Portfolio website homepage',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'ClearCampus',
    status: 'concept stage',
    description: 'A digital clearance system idea for university students. Clearance today is slow and paper-based. The concept note and a student survey are done, and a minimum viable product is planned.',
    tags: ['Research', 'Product planning', 'User validation'],
  },
  {
    title: 'Budget Calculator',
    description: 'A simple calculator that takes monthly income and four expense types, then shows total expenses, remaining balance and a status.',
    image: calculator,
    alt: 'Screenshot of the Budget Calculator showing total expenses and remaining balance',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://tolera-g.github.io/BUDGET-CALCULATOR/',
    code: 'https://github.com/Tolera-G/BUDGET-CALCULATOR',
  },
    {
    title: 'GitHub Profile Finder',
    description: 'Search a GitHub username to see the public profile, with loading and error messages and recent searches.',
    image: finder,
    alt: 'Screenshot of the GitHub Profile Finder app',
    tags: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    demo: 'https://tolera-g.github.io/Github-profile-finder/',
    code: 'https://github.com/Tolera-G/Github-profile-finder',
  },
    {
    title: 'Grade and GPA Tracker',
    description: 'Lists courses with search, filtering and sorting, and calculates a credit-weighted GPA.',
    image: gpa,
    alt: 'Screenshot of the Grade and GPA Tracker app',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://tolera-g.github.io/Grade-GPA-Tracker/',
    code: 'https://github.com/Tolera-G/Grade-GPA-Tracker',
  },
    {
    title: 'Study Planner',
    description: 'Add, complete, delete and filter study tasks, which stay saved in the browser after a refresh.',
    image: planner,
    alt: 'Screenshot of the Study Planner app',
    tags: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    demo: 'https://tolera-g.github.io/Study-Planner/',
    code: 'https://github.com/Tolera-G/Study-Planner',
  },
    {
    title: 'PC Verification System',
    status: 'team project, in development',
    description: 'A system to register and verify students’ computers at a university. In our team, I worked on the database design and built the admin API with tests.',
    tags: ['JavaScript', 'Node.js', 'Express', 'MySQL', 'Teamwork'],
    code: 'https://github.com/SPEC-DEVELOPERS-ORG/pc-verification-system',
  },
]
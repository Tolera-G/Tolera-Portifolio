import todo from '../assets/images/smart-to-do.png'
import team from '../assets/images/team.png'
import calculator from '../assets/images/calculator.png'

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
]
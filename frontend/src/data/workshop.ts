import type { WorkshopSpec, LearningOutcome, FAQItem } from '../types';

export const workshopMeta = {
  eyebrow: 'Online Summer Workshop',
  title: 'AI & Robotics Summer Workshop',
  tagline:
    "A hands-on 4-week journey where kids build real robots, write their first AI-powered programs, and demo a working project they're proud of — all from a laptop at home.",
};

export const workshopSpecs: WorkshopSpec[] = [
  { label: 'Age Group', value: '8–14 Years', icon: 'age' },
  { label: 'Duration', value: '4 Weeks', icon: 'duration' },
  { label: 'Mode', value: 'Online', icon: 'mode' },
  { label: 'Fee', value: '₹2,999', icon: 'fee' },
  { label: 'Start Date', value: '15 July 2026', icon: 'date' },
];

export const learningOutcomes: LearningOutcome[] = [
  {
    title: 'Core robotics building blocks',
    description:
      'Understand sensors, actuators, and controllers, and how they work together inside any robot — from a toy car to a warehouse arm.',
  },
  {
    title: 'Visual & block-based programming',
    description:
      'Write logic using a block-based coding environment, then take the first steps into real Python syntax with confidence.',
  },
  {
    title: 'AI fundamentals kids can use',
    description:
      'Train a simple image-recognition model and see how machines "learn" from examples instead of fixed rules.',
  },
  {
    title: 'Building a simulated robot',
    description:
      'Assemble and program a virtual robot in a simulator — no hardware required — and watch it respond to sensor input in real time.',
  },
  {
    title: 'Debugging & problem-solving habits',
    description:
      'Learn to break a problem into smaller steps, test one change at a time, and read errors as clues instead of roadblocks.',
  },
  {
    title: 'A demo-ready final project',
    description:
      'Finish the workshop with one complete project — built from scratch — that they can show off to family and friends.',
  },
];

export const faqs: FAQItem[] = [
  {
    question: 'Does my child need any prior coding experience?',
    answer:
      "No prior experience is required. The first week starts from the basics and is designed for complete beginners aged 8–14.",
  },
  {
    question: 'What equipment or software is needed at home?',
    answer:
      'Just a laptop or desktop with a stable internet connection and Chrome installed. All tools used in class are browser-based, so no physical robotics kit is required to join.',
  },
  {
    question: 'How are the live online classes structured?',
    answer:
      'Classes run in small batches over 4 weeks, mixing short live instruction with hands-on building time. Sessions are recorded, so a missed class can always be watched later.',
  },
  {
    question: 'What will my child have to show at the end?',
    answer:
      'Every child completes one working final project — a simulated robot built and programmed by them — along with a certificate of completion.',
  },
  {
    question: 'Is the ₹2,999 fee a one-time payment?',
    answer:
      'Yes. ₹2,999 covers the full 4-week workshop, including all learning materials, project files, and the completion certificate. There are no hidden add-on charges.',
  },
];

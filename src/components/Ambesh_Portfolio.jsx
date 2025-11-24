/*
Ambesh_Portfolio.jsx
Personalised portfolio component for Ambesh.
Edit any text / links inside this file to personalise further.
*/

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const personal = {
  name: 'Ambesh',
  title: 'Java & Spring Boot Developer',
  location: 'Patna, India',
  experienceYears: 3.2,
  email: 'id-ambesh1feb@gmail.com',
  github: 'https://github.com/ambesh1202',
  linkedin: 'https://www.linkedin.com/in/ambesh1202',
  resumeLink: '/resume_ambesh.pdf'
};

const projects = [
  {
    id: 'cricy',
    title: 'Cricy — Mini Cricbuzz (LLD & Prototype)',
    description:
      'Low-level design and prototype of a Cricbuzz-like app: backend microservices in Spring Boot, WebSocket live-score feed, MySQL, caching and efficient pagination for match feeds.',
    tech: ['Java', 'Spring Boot', 'WebSocket', 'MySQL', 'Redis'],
    live: '#',
    repo: '#'
  },
  {
    id: 'chatbot',
    title: 'Real-time Chatbot (Spring Boot + WebSocket)',
    description:
      'Lightweight chat server using Spring Boot and WebSocket for bi-directional communication. Includes a basic client and message persistence; designed for integration with AI APIs.',
    tech: ['Spring Boot', 'WebSocket', 'Postgres', 'Docker'],
    live: '#',
    repo: '#'
  },
  {
    id: 'expense',
    title: 'Expense Tracker API',
    description:
      'Secure REST API for personal expense management with JWT authentication, role-based endpoints, and PostgreSQL persistence. Unit & integration tests included.',
    tech: ['Java', 'Spring Boot', 'Postgres', 'JWT'],
    live: '#',
    repo: '#'
  }
];

const experience = [
  {
    role: 'Backend Developer — Java & Spring Boot',
    org: 'Freelance / Personal Projects',
    period: '2023 - Present',
    bullets: [
      'Designed and implemented multiple microservices using Spring Boot.',
      'Built WebSocket-based real-time features and integrated external APIs.',
      'Focused on performance, caching, and database optimisation.'
    ]
  },
  {
    role: 'Software Developer',
    org: 'Previous Company (3.2 yrs total experience)',
    period: '2019 - 2023',
    bullets: [
      'Worked on backend systems, REST API design, and maintenance.',
      'Implemented automation tests and participated in code reviews.',
      'Collaborated with frontend teams to define API contracts.'
    ]
  }
];

const skills = [
  { name: 'Java', level: 90 },
  { name: 'Spring Boot', level: 88 },
  { name: 'Microservices', level: 82 },
  { name: 'SQL / Postgres / MySQL', level: 78 },
  { name: 'WebSocket', level: 75 },
  { name: 'Docker', level: 65 },
  { name: 'React (basic)', level: 60 }
];

export default function AmbeshPortfolio() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <header className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{personal.name} — {personal.title}</h1>
            <p className="text-sm opacity-80">{personal.location} • {personal.experienceYears} yrs experience</p>
          </div>
          <div className="flex gap-3 items-center">
            <a href={personal.resumeLink} download className="inline-flex items-center px-4 py-2 border rounded-lg shadow-sm text-sm font-medium hover:opacity-90 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">Download Resume</a>
            <button onClick={() => setDark(!dark)} aria-label="Toggle theme" className="px-3 py-2 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800">{dark ? 'Light' : 'Dark'}</button>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-6 pb-20">

          <section className="grid md:grid-cols-3 gap-8 items-center mb-10">
            <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: .4 }} className="md:col-span-2">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Hi, I’m {personal.name} 👋</h2>
              <p className="text-lg opacity-85 mb-4">I build reliable backend systems and scalable microservices using Java and Spring Boot. I enjoy clean architecture, performance tuning, and connecting systems through robust APIs. Open to backend roles and remote opportunities.</p>

              <div className="flex flex-wrap gap-3">
                <a href="#projects" className="px-4 py-2 rounded-lg border bg-white dark:bg-gray-800">View Projects</a>
                <a href="#contact" className="px-4 py-2 rounded-lg border bg-white dark:bg-gray-800">Contact Me</a>
              </div>
            </motion.div>

            <motion.div initial={{ scale: .95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: .35 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md">
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 mx-auto mb-4 flex items-center justify-center text-3xl font-bold">A</div>
              <p className="text-center opacity-80">Backend-first developer • Microservices • Performance</p>
              <div className="mt-4 flex justify-center gap-3 text-sm">
                <a href={`mailto:${personal.email}`} className="underline">Email</a>
                <a href={personal.github} target="_blank" rel="noreferrer" className="underline">GitHub</a>
                <a href={personal.linkedin} target="_blank" rel="noreferrer" className="underline">LinkedIn</a>
              </div>
            </motion.div>
          </section>

          <section id="projects" className="mb-12">
            <h3 className="text-2xl font-bold mb-4">Selected Projects</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((p) => (
                <motion.article key={p.id} whileHover={{ y: -6 }} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold">{p.title}</h4>
                      <p className="text-sm opacity-80 mt-1">{p.description}</p>
                    </div>
                    <div className="flex-shrink-0 flex flex-col gap-2 text-xs">
                      <a href={p.live} target="_blank" rel="noreferrer" className="px-3 py-1 border rounded">Live</a>
                      <a href={p.repo} target="_blank" rel="noreferrer" className="px-3 py-1 border rounded">Code</a>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tech.map((t, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 border rounded opacity-90">{t}</span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          <section id="experience" className="mb-12">
            <h3 className="text-2xl font-bold mb-4">Experience</h3>
            <div className="space-y-6">
              {experience.map((ex, idx) => (
                <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">{ex.role}</h4>
                      <div className="text-sm opacity-80">{ex.org} • <span className="italic">{ex.period}</span></div>
                    </div>
                  </div>
                  <ul className="mt-3 list-disc list-inside text-sm opacity-90">
                    {ex.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="skills" className="mb-12">
            <h3 className="text-2xl font-bold mb-4">Skills</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {skills.map((s, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
                  <div className="flex justify-between items-center mb-2">
                    <div className="font-medium">{s.name}</div>
                    <div className="text-sm opacity-80">{s.level}%</div>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden"> 
                    <div style={{ width: `${s.level}%` }} className="h-2 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="contact" className="mb-12">
            <h3 className="text-2xl font-bold mb-4">Contact</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <p className="mb-4">Prefer email? Send me a quick note — or use the contact form below to send a message (client-side only).</p>
                <form onSubmit={(e) => { e.preventDefault(); alert('This contact form is client-side only. Replace with server endpoint or integrate with Formspree.'); }} className="space-y-3">
                  <input required placeholder="Your name" className="w-full px-3 py-2 rounded border dark:border-gray-700 bg-white dark:bg-gray-900" />
                  <input required type="email" placeholder="Your email" className="w-full px-3 py-2 rounded border dark:border-gray-700 bg-white dark:bg-gray-900" />
                  <textarea required placeholder="Message" className="w-full px-3 py-2 rounded border dark:border-gray-700 bg-white dark:bg-gray-900" rows={4}></textarea>
                  <div className="flex gap-3">
                    <button type="submit" className="px-4 py-2 rounded bg-indigo-600 text-white">Send</button>
                    <a href={`mailto:${personal.email}`} className="px-4 py-2 rounded border">Email me</a>
                  </div>
                </form>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <h4 className="font-semibold mb-2">Quick info</h4>
                <div className="text-sm opacity-85 space-y-2">
                  <div><strong>Location:</strong> {personal.location}</div>
                  <div><strong>Availability:</strong> Open to interviews / remote</div>
                  <div><strong>Email:</strong> <a className="underline" href={`mailto:${personal.email}`}>{personal.email}</a></div>
                  <div><strong>LinkedIn:</strong> <a href={personal.linkedin} target="_blank" rel="noreferrer" className="underline">Profile</a></div>
                  <div><strong>GitHub:</strong> <a href={personal.github} target="_blank" rel="noreferrer" className="underline">github.com/ambesh1202</a></div>
                </div>

                <div className="mt-5">
                  <h5 className="font-medium mb-2">Hire-ready checklist</h5>
                  <ul className="text-sm list-disc list-inside opacity-90">
                    <li>Resume & portfolio links included</li>
                    <li>Relevant projects with live demos / code</li>
                    <li>Contact & availability clearly visible</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <footer className="text-center opacity-80 mt-12 pb-12">Made with ❤️ • Edit content in <code>src/components/Ambesh_Portfolio.jsx</code> and replace placeholder links to personalise.</footer>
        </main>
      </div>
    </div>
  );
}

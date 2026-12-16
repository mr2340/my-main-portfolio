import React, { useState } from 'react';
import {
  siReact, siJavascript, siNodedotjs, siPhp, siMysql, siPrisma, siRedis,
  siGooglegemini, siOpenai, siClaude, siFigma, siAdobephotoshop,
} from 'simple-icons';
import { SectionHeading } from './Kit';
import './Stack.css';

const tools = [
  [siReact, 'React', 'Component-based front ends: ExamOS, Crave, Catazet AI and this site.'],
  [siJavascript, 'JavaScript', 'The language I teach at GHD Learn, from the browser to the server.'],
  [siNodedotjs, 'Node.js', 'Express 5 APIs, background jobs and the ExamOS backend.'],
  [siPhp, 'PHP', 'Object-oriented PHP behind the TNGImpact platform.'],
  [siMysql, 'MySQL', 'Relational schemas for registrations, payments and content.'],
  [siPrisma, 'Prisma', 'Type-safe data access across the 63 ExamOS models.'],
  [siRedis, 'Redis', 'BullMQ queues and caching for the ExamOS code reviewer.'],
  [siGooglegemini, 'Gemini', 'Generates ExamOS quizzes, flashcards and study plans.'],
  [siOpenai, 'OpenAI', 'Embeddings for retrieval and function calling for admin tools.'],
  [siClaude, 'Claude', 'My coding partner for building and reviewing projects.'],
  [siFigma, 'Figma', 'UI/UX design and clickable prototypes, including Catazet AI.'],
  [siAdobephotoshop, 'Photoshop', 'Brand graphics, plus scripted automation in GHD Design Intelligence.'],
];

function ToolCard({ icon, name, text }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="gh-frame is-grey stack-frame">
      <button
        type="button"
        className={`stack-card ${flipped ? 'is-flipped' : ''}`}
        onClick={() => setFlipped(!flipped)}
        aria-pressed={flipped}
        aria-label={`${name}: ${text}`}
      >
        <span className="stack-face stack-front">
          <svg viewBox="0 0 24 24" className="stack-logo" style={{ color: `#${icon.hex}` }} aria-hidden="true">
            <path d={icon.path} fill="currentColor" />
          </svg>
          <span className="stack-name">{name}</span>
        </span>
        <span className="stack-face stack-back">
          <span className="stack-back-name">{name}</span>
          <span className="stack-back-text">{text}</span>
        </span>
        <span className="stack-hint">Tap to Flip</span>
      </button>
    </div>
  );
}

export default function Stack() {
  return (
    <section id="stack" className="stack-section">
      <SectionHeading>Stack</SectionHeading>
      <div className="stack-backdrop" aria-hidden="true">
        <img src="/images/purple_cube_15.png" alt="" />
      </div>
      <div className="stack-grid">
        {tools.map(([icon, name, text]) => <ToolCard key={name} icon={icon} name={name} text={text} />)}
      </div>
    </section>
  );
}

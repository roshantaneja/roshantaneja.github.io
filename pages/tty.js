import Head from 'next/head';
import { useState, useRef, useEffect } from 'react';
import Layout from '../components/Layout';
import footerPoemsData from '../data/footerPoems.json';

const PROMPT = 'roshan@roshan.codes:~$ ';

const POETRY_LINES = footerPoemsData.map((p) => p.line);

const HELP_TEXT = [
  'available commands:',
  '  whoami              — who is this person',
  '  ls                  — list pages',
  '  cat about.md        — short bio',
  '  top                 — current priorities',
  '  traceroute berkeley.edu',
  '  poetry --random     — random line from the blog',
  '  help                — this message',
  '  clear               — clear terminal',
];

function runCommand(raw) {
  const trimmed = raw.trim();
  const lower = trimmed.toLowerCase();

  if (!trimmed) return [];

  if (lower === 'whoami') {
    return ['roshan taneja — eecs @ berkeley. geospatial ml. two satellites.'];
  }

  if (lower === 'ls') {
    return ['tanzania/  icebergs/  star/  blog/  about/  projects/'];
  }

  if (lower === 'cat about.md') {
    return [
      'third-year EECS at Berkeley. working on satellite ML for water and ice.',
      'NeurIPS 2024. US patent pending.',
      'sometimes writes poetry.',
    ];
  }

  if (lower === 'top') {
    return [
      'PID   PROCESS                  CPU',
      '───────────────────────────────────',
      '1     icespy               [██████░░] 38%',
      '2     thesis_draft.md      [███░░░░░] 15%',
      '3     course_cs189         [██░░░░░░] 12%',
      '4     email_backlog        [█░░░░░░░]  8%',
    ];
  }

  if (lower === 'traceroute berkeley.edu') {
    return [
      'traceroute to berkeley.edu, 30 hops max',
      ' 1  dorm-router (192.168.1.1)         0.4 ms',
      ' 2  campus-core.berkeley.edu          1.2 ms',
      ' 3  calren.net (128.32.0.1)           2.1 ms',
      ' 4  esnet.net (198.128.60.1)          3.4 ms',
      ' 5  dc-core.berkeley.edu              4.2 ms',
      ' 6  berkeley.edu                      4.9 ms',
    ];
  }

  if (lower === 'poetry --random') {
    const line = POETRY_LINES[Math.floor(Math.random() * POETRY_LINES.length)];
    return [`"${line}"`, '— r'];
  }

  if (lower === 'help') {
    return HELP_TEXT;
  }

  if (lower === 'clear') {
    return null; // special sentinel handled in component
  }

  return [`${trimmed}: command not found. try: help`];
}

const WELCOME = [
  'roshan.codes terminal v1.0.0',
  "type 'help' for available commands.",
  '',
];

export default function Tty() {
  const [lines, setLines] = useState(WELCOME);
  const [input, setInput] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const result = runCommand(input);
    if (result === null) {
      setLines(WELCOME);
    } else {
      setLines((prev) => [...prev, PROMPT + input, ...result, '']);
    }
    setInput('');
  }

  return (
    <>
      <Head>
        <title>tty — roshan.codes</title>
        <meta name="robots" content="noindex" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <section id="tty">
          <div className="sec-label"><span>tty</span> <small>{"type 'help' for commands"}</small></div>
          <pre aria-live="polite" aria-label="Terminal output">{lines.join('\n')}</pre>
          <form onSubmit={handleSubmit}>
            <label htmlFor="tty-input">{PROMPT}</label>
            <input
              id="tty-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
            />
            {' '}
            <button type="submit">run →</button>
          </form>
        </section>
      </Layout>
    </>
  );
}

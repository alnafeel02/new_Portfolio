import { useState } from 'react';
import './CodeWindow.css';

const K = ({ children }) => <span className="tok-keyword">{children}</span>;
const S = ({ children }) => <span className="tok-string">{children}</span>;
const P = ({ children }) => <span className="tok-property">{children}</span>;
const F = ({ children }) => <span className="tok-function">{children}</span>;
const B = ({ children }) => <span className="tok-boolean">{children}</span>;
const C = ({ children }) => <span className="tok-comment">{children}</span>;

const DEV_LINES = [
  <><C>{'// Al Nafeel — MERN / Full Stack Developer'}</C></>,
  <><K>const</K> developer = {'{'}</>,
  <>  <P>name</P>: <S>'Al Nafeel'</S>,</>,
  <>  <P>role</P>: <S>'MERN / Full Stack Developer'</S>,</>,
  <>  <P>location</P>: <S>'Dubai, UAE'</S>,</>,
  <>  <P>experience</P>: <S>'2+ years'</S>,</>,
  <>  <P>education</P>: <S>'MCA'</S>,</>,
  <>  <P>stack</P>: [<S>'React'</S>, <S>'TypeScript'</S>, <S>'Next.js'</S>, <S>'Node.js'</S>],</>,
  <>  <P>backend</P>: [<S>'Express'</S>, <S>'MongoDB'</S>, <S>'MySQL'</S>, <S>'Supabase'</S>],</>,
  <>  <P>tools</P>: [<S>'GitHub Actions'</S>, <S>'CI/CD'</S>, <S>'Vercel'</S>],</>,
  <>  <P>immediateJoiner</P>: <B>true</B>,</>,
  <>  <P>openToWork</P>: <B>true</B>,</>,
  <>{'}'};</>,
  <>{' '}</>,
  <><K>function</K> <F>hireMe</F>() {'{'}</>,
  <>  <K>return</K> <S>'Let\'s build something great together!'</S>;</>,
  <>{'}'}</>,
];

const SKILL_LINES = [
  <>{'{'}</>,
  <>  <P>"frontend"</P>: [<S>"React"</S>, <S>"TypeScript"</S>, <S>"Next.js"</S>, <S>"Redux"</S>],</>,
  <>  <P>"frontendTools"</P>: [<S>"React Router"</S>, <S>"Material UI"</S>, <S>"Axios"</S>, <S>"Vite"</S>],</>,
  <>  <P>"styling"</P>: [<S>"Tailwind CSS"</S>, <S>"GSAP"</S>, <S>"HTML5"</S>, <S>"CSS3"</S>],</>,
  <>  <P>"backend"</P>: [<S>"Node.js"</S>, <S>"Express"</S>, <S>"REST APIs"</S>, <S>"JWT"</S>],</>,
  <>  <P>"backendTools"</P>: [<S>"Multer"</S>, <S>"Supabase"</S>, <S>"PHP"</S>, <S>"WordPress"</S>],</>,
  <>  <P>"database"</P>: [<S>"MongoDB"</S>, <S>"Mongoose"</S>, <S>"MySQL"</S>, <S>"SQL"</S>],</>,
  <>  <P>"mobile"</P>: [<S>"Flutter"</S>],</>,
  <>  <P>"devops"</P>: [<S>"GitHub Actions"</S>, <S>"CI/CD"</S>, <S>"Vercel"</S>, <S>"Render"</S>],</>,
  <>  <P>"tools"</P>: [<S>"Git"</S>, <S>"GitHub"</S>, <S>"Postman"</S>, <S>"Figma"</S>],</>,
  <>  <P>"availableNow"</P>: <B>true</B></>,
  <>{'}'}</>,
];

const TABS = {
  developer: { label: 'developer.js', lines: DEV_LINES, language: 'JavaScript' },
  skills: { label: 'skills.json', lines: SKILL_LINES, language: 'JSON' },
};

export default function CodeWindow() {
  const [activeTab, setActiveTab] = useState('developer');
  const tab = TABS[activeTab];

  return (
    <section className="code-section" aria-label="Developer profile in code">
      <div className="container">
        <div className="code-window">
          <div className="code-titlebar">
            <span className="code-dot red" />
            <span className="code-dot yellow" />
            <span className="code-dot green" />
            {Object.entries(TABS).map(([key, t]) => (
              <button
                key={key}
                type="button"
                className={`code-tab${activeTab === key ? ' active' : ''}`}
                onClick={() => setActiveTab(key)}
                aria-pressed={activeTab === key}
              >
                {t.label}
              </button>
            ))}
            <span className="code-window-title">Visual Studio Code</span>
          </div>

          <div className="code-body">
            <div className="code-lines" aria-hidden="true">
              {tab.lines.map((_, i) => (
                <span key={i} className="code-line-number">{i + 1}</span>
              ))}
            </div>
            <pre className="code-content" key={activeTab}>
              {tab.lines.map((line, i) => (
                <span key={i} className="code-line" style={{ animationDelay: `${i * 0.07}s` }}>
                  {line}
                  {'\n'}
                </span>
              ))}
              <span className="code-cursor" />
            </pre>
          </div>

          <div className="code-statusbar">
            <span>⎇ main</span>
            <span>Ln {tab.lines.length}, Col 2</span>
            <span>UTF-8</span>
            <span>{tab.language}</span>
            <span className="code-status-right">Dubai, UAE · Open to Work</span>
          </div>
        </div>
      </div>
    </section>
  );
}

import './CodeWindow.css';

const K = ({ children }) => <span className="tok-keyword">{children}</span>;
const S = ({ children }) => <span className="tok-string">{children}</span>;
const P = ({ children }) => <span className="tok-property">{children}</span>;
const F = ({ children }) => <span className="tok-function">{children}</span>;
const B = ({ children }) => <span className="tok-boolean">{children}</span>;
const C = ({ children }) => <span className="tok-comment">{children}</span>;

const LINES = [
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

export default function CodeWindow() {
  return (
    <section className="code-section" aria-label="Developer profile in code">
      <div className="container">
        <div className="code-window">
          <div className="code-titlebar">
            <span className="code-dot red" />
            <span className="code-dot yellow" />
            <span className="code-dot green" />
            <span className="code-tab active">developer.js</span>
            <span className="code-tab">skills.json</span>
            <span className="code-window-title">Visual Studio Code</span>
          </div>

          <div className="code-body">
            <div className="code-lines" aria-hidden="true">
              {LINES.map((_, i) => (
                <span key={i} className="code-line-number">{i + 1}</span>
              ))}
            </div>
            <pre className="code-content">
              {LINES.map((line, i) => (
                <span key={i} className="code-line" style={{ animationDelay: `${i * 0.12}s` }}>
                  {line}
                  {'\n'}
                </span>
              ))}
              <span className="code-cursor" />
            </pre>
          </div>

          <div className="code-statusbar">
            <span>⎇ main</span>
            <span>Ln {LINES.length}, Col 2</span>
            <span>UTF-8</span>
            <span>JavaScript</span>
            <span className="code-status-right">Dubai, UAE · Open to Work</span>
          </div>
        </div>
      </div>
    </section>
  );
}

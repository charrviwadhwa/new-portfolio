import { SmoothScroll, Reveal, Heading } from "../components/Motion";
import logos from "../lib/logos";
import Achievements from "../components/Achievements";
import Nav from "../components/Nav";
import Dock from "../components/Dock";
import Projects from "../components/Projects";
import Doodle from "../components/Doodles";
import Fireflies from "../components/Fireflies";
import { me, work, education, skills, praise } from "../lib/content";

const Ext = ({ href, children }) => <a href={href} target="_blank" rel="noopener">{children} ↗</a>;

function Section({ id, n, label, title, accent, children }) {
  return (
    <section id={id}>
      <p className="mono side">{n} &nbsp; {label}</p>
      <div>
        <Heading text={title} />
        <Heading as="p" text={accent} />
        <Doodle type="underline" className="rule" />
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <Dock />
      <main id="top">
        <header>
          <p className="mono">Hello, I’m Charvi Wadhwa · Software developer</p>
          <h1>
            <span className="line">I’m Charvi, a <span className="hand h-dev"><Doodle type="laptop" /><span className="dash">software developer</span></span></span>
            <span className="line">building <span className="hand h-ai"><Doodle type="bulb" /><span className="dash">AI-powered products</span></span></span>
            <span className="line">and useful <span className="hand h-web"><Doodle type="rocket" /><span className="dash">web experiences</span></span>.</span>
          </h1>
          <p className="lead">I turn curious ideas into practical products, from AI experiments and developer tools to web platforms people can actually use.</p>
          <p className="scrawl"><Doodle type="arrow" />have a look around</p>
        </header>

        <Section id="work" n="01" label="What I’ve done" title="A few things I’ve" accent="put into the world.">
          <Projects />
        </Section>

        <Section id="experience" n="02" label="Where I’ve worked" title="Learning by" accent="doing.">
          <div className="timeline">
            {work.map(([when, company, role, points, icon, logo]) => (
              <Reveal key={company} className="step">
                <span className="mark" aria-hidden={!logo}>
                  {logo ? <img src={logo} alt={`${company} logo`} /> : <span>{icon}</span>}
                </span>
                <span className="mono">{when}</span><h3>{role} <em>at {company}</em></h3><ul>{points.map((t) => <li key={t}>{t}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="education" n="03" label="Education" title="Curiosity, with" accent="a good foundation.">
          <div className="education-list">
            {education.map(([when, school, program, detail], index) => (
              <Reveal key={school} className="education-item">
                <span className="mono">{index === 0 ? "Education" : "Community"}</span>
                <div>
                  <h3>{school}</h3>
                  <p>{program}{when && ` · ${when}`}</p>
                </div>
                {detail && <span className="education-detail mono">{detail}</span>}
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="achievements" n="04" label="Achievements" title="Small wins," accent="worth remembering.">
          <Achievements />
        </Section>

        <Section id="toolkit" n="05" label="My toolkit" title="Tools I use to" accent="make things happen.">
          <Reveal className="skillbox">
            {skills.map(([group, list]) => (
              <div key={group} className="skillrow">
                <p className="mono">{group}</p>
                <div>{list.map((name, i) => (
                  <span key={name} className="chip" style={{ "--i": i }}>{logos[name] ? <img src={logos[name]} alt="" width="15" height="15" className={name === "Express" || name === "Next.js" ? "ink" : ""} /> : <b>✦</b>}{name}</span>
                ))}</div>
              </div>
            ))}
          </Reveal>
        </Section>

        {praise.length > 0 && (
          <Section id="words" n="06" label="Kind words" title="A little appreciation" accent="from the people I’ve worked with.">
            <div className="notes">{praise.map(([q, who, role]) => <Reveal key={role} className="note"><blockquote>“{q}”</blockquote><p><b>{who}</b><br />{role}</p></Reveal>)}</div>
          </Section>
        )}

        <Section id="contact" n={praise.length ? "07" : "06"} label="Let’s connect" title="Have something" accent="in mind?">
          <p className="quote">I’d love to hear about interesting problems, thoughtful teams and opportunities to build.</p>
          <a className="hello" href={me.links[1][1]} target="_blank" rel="noopener">Say hello ↗</a>
          <div className="actions">{me.links.map(([l, u]) => <Ext key={l} href={u}>{l}</Ext>)}<Ext href={me.resume}>Resume</Ext></div>
        </Section>
      </main>
      <Fireflies>
        <div className="outro">
          <h2>Shipping code by day.<br /><em>Chasing fireflies by night.</em></h2>
          <p>Move your cursor to call the fireflies.</p>
        </div>
        <footer><a className="logo" href="#top">charvi.</a><span className="mono">Made with curiosity</span><a className="mono" href="#top">Back to top ↑</a></footer>
      </Fireflies>
    </>
  );
}

import { SmoothScroll, Reveal, Heading } from "../components/Motion";
import logos from "../lib/Logos";
import Nav from "../components/Nav";
import Projects from "../components/Projects";
import Doodle from "../components/Doodles";
import Fireflies from "../components/Fireflies";
import { me, work, education, skills, beyond, praise, blogs } from "../lib/content";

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
          {work.map(([when, company, role, points]) => (
            <Reveal key={company} className="job"><span className="mono">{when}</span><div><h3>{role}</h3><p className="co">{company}</p><ol>{points.map((t) => <li key={t}>{t}</li>)}</ol></div></Reveal>
          ))}
          {education.slice(0, 1).map(([when, school, degree, grade]) => (
            <Reveal key={school} className="job"><span className="mono">{when}</span><div><h3>{school}</h3><p className="co">{degree}</p><p>{grade}</p></div></Reveal>
          ))}
        </Section>

        <Section id="toolkit" n="03" label="My toolkit" title="Tools I use to" accent="make things happen.">
          {skills.map(([group, list]) => (
            <Reveal key={group} className="skillbox">
              <p className="mono">{group}</p>
              <div>{list.map((name, i) => (
                <span key={name} className="chip" style={{ "--i": i }}>{logos[name] ? <img src={logos[name]} alt="" width="20" height="20" /> : <b>✦</b>}{name}</span>
              ))}</div>
            </Reveal>
          ))}
        </Section>

        <Section id="blog" n="04" label="Writing" title="Notes from" accent="the journey.">
          <div className="grid posts">
            {blogs.map(([date, title, note, url]) => (
              <Reveal key={url} className="post"><a href={url} target="_blank" rel="noopener"><span className="mono">{date} · Medium</span><h3>{title}</h3><p>{note}</p><span className="read">Read ↗</span></a></Reveal>
            ))}
          </div>
          <div className="actions"><Ext href="https://medium.com/@charviwadhwa06">All posts on Medium</Ext></div>
        </Section>

        <Section id="beyond" n="05" label="Beyond the build" title="The things that happen" accent="along the way.">
          <div className="three">{beyond.map(([t, d], i) => <Reveal key={t} className="box"><span className="mono">0{i + 1}</span><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
        </Section>

        {praise.length > 0 && (
          <Section id="words" n="06" label="Kind words" title="What people I’ve" accent="worked with say.">
            <div className="three">{praise.map(([q, who, role]) => <Reveal key={role} className="box"><h4>“{q}”</h4><p>{who}<br />{role}</p></Reveal>)}</div>
          </Section>
        )}

        <Section id="contact" n={praise.length ? "07" : "06"} label="Let’s connect" title="Have something" accent="in mind?">
          <p className="quote">I’d love to hear about interesting problems, thoughtful teams and opportunities to build.</p>
          <a className="hello" href={me.links[1][1]} target="_blank" rel="noopener">Say hello ↗</a>
          <div className="actions">{me.links.map(([l, u]) => <Ext key={l} href={u}>{l}</Ext>)}</div>
        </Section>
      </main>
      <Fireflies>
        <div className="outro">
          <h2>Shipped it? Lights out.<br /><em>Go touch some grass.</em></h2>
          <p>Move your cursor to call the fireflies.</p>
        </div>
        <footer><a className="logo" href="#top">charvi.</a><span className="mono">Made with curiosity</span><a className="mono" href="#top">Back to top ↑</a></footer>
      </Fireflies>
    </>
  );
}
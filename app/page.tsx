"use client";
import { useState, useEffect, useRef } from "react";
import {
  Copy,
  Download,
  Sun,
  Moon,
  Menu,
  X,
  Terminal,
  Layers3,
  CornerDownLeft,
  BookOpen,
  CodeXml,
  FileCode2,
  ChevronsUp,
  Mail,
  Star,
  GitCommitHorizontal,
  UserRound,
  Box,
  ChevronRight,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { gh, linked, projects, skills, stages } from "./data";
import snapshot from "./snapshot.json";
const links = [
  "Home",
  "About",
  "Tech Stack",
  "Projects",
  "Workflow",
  "GitHub",
  "Contact",
];
const slug = (x: string) => x.toLowerCase().replace(" ", "-");
const repo = (x: string) => gh + "/" + x;

function Icon({ name }: { name: string }) {
  const src = name === "AWS" ? "aws" : name.toLowerCase().replaceAll(" ", "");
  return (
    <img
      alt=""
      width="26"
      height="26"
      className={"tech " + src}
      src={"/icons/" + src + ".svg"}
    />
  );
}
function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Atmaram Korgaonkar home">
      <Terminal size={32} strokeWidth={3} />
      AK<span>.</span>
    </a>
  );
}
function CV({ small = false }: { small?: boolean }) {
  return (
    <a
      className={small ? "subLink" : "btn resume"}
      href="/resume.pdf"
      download="Atmaram-Korgaonkar-Resume.pdf"
      title="Download résumé (PDF)"
    >
      <Download size={17} />
      Download Resume
    </a>
  );
}
function Nav() {
  const [light, setLight] = useState(false),
    [active, setActive] = useState("Home"),
    [open, setOpen] = useState(false);
  useEffect(() => {
    function theme() {
      const isLight = localStorage.getItem("theme") === "light";
      document.documentElement.classList.toggle("light", isLight);
      setLight(isLight);
    }
    function scroll() {
      setActive(
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 5
          ? "Contact"
          : links
              .filter(
                (x) =>
                  (document.getElementById(slug(x))?.getBoundingClientRect()
                    .top ?? Infinity) < 145,
              )
              .pop() || "Home",
      );
    }
    function esc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    theme();
    scroll();
    window.addEventListener("scroll", scroll);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", esc);
    };
  }, []);
  return (
    <header>
      <div className="wrap nav">
        <Brand />
        <nav className={open ? "show" : ""}>
          {links.map((x) => (
            <a
              key={x}
              onClick={() => setOpen(false)}
              aria-current={active === x ? "location" : undefined}
              href={"#" + slug(x)}
            >
              {x}
            </a>
          ))}
        </nav>
        <div className="controls">
          <button
            className="theme"
            aria-label={"Switch to " + (light ? "dark" : "light") + " mode"}
            onClick={() => {
              document.documentElement.classList.toggle("light", !light);
              localStorage.setItem("theme", light ? "dark" : "light");
              setLight(!light);
            }}
          >
            {light ? <Moon size={21} /> : <Sun size={21} />}
          </button>
          <CV />
          <button
            className="menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
const commands: Record<string, string> = {
  "kubectl get pods":
    "NAME            READY    STATUS\nnginx           1/1      Running\ndjango          1/1      Running\nmysql           1/1      Running",
  "terraform plan":
    "EKS configuration\nWorker nodes: 2 desired · 3 maximum\nCapacity: Spot · Network: private",
  whoami: "Atmaram Korgaonkar · DevOps Engineer",
  ls: "terraform-eks-cluster/\nargocd-eks-config/\nkubernetes-practice/",
  help: "Try a command below or type whoami, ls or clear.",
};
function Console() {
  const [cmd, setCmd] = useState("kubectl get pods"),
    [answer, setAnswer] = useState("");
  function run(c: string) {
    setCmd(c);
    setAnswer(
      c === "clear"
        ? ""
        : Object.hasOwn(commands, c)
          ? commands[c]
          : "Unknown command. Type help to see examples.",
    );
  }
  return (
    <div className="console">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(cmd.trim());
        }}
      >
        <div className="dots">
          <i />
          <i />
          <i />
        </div>
        <span>$</span>
        <input
          aria-label="Simulated terminal command"
          autoComplete="off"
          spellCheck={false}
          value={cmd}
          onChange={(e) => setCmd(e.target.value)}
          onFocus={(e) => e.target.select()}
          onKeyDown={(e) => {
            if (e.key === "Escape") setAnswer("");
          }}
          style={{ width: Math.max(4, cmd.length + 0.3) + "ch" }}
        />
        <b />
        <button aria-label="Run sample command" title="Run sample command">
          <CornerDownLeft size={17} />
        </button>
      </form>
      {answer && (
        <div className="result">
          <div className="flex justify-between items-center">
            Terminal demo
            <button onClick={() => setAnswer("")} aria-label="Close output">
              <X size={16} />
            </button>
          </div>
          <pre aria-live="polite">{answer}</pre>
          <div className="flex flex-wrap gap-3">
            {Object.keys(commands)
              .slice(0, 3)
              .map((c) => (
                <button key={c} onClick={() => run(c)}>
                  {c}
                </button>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
function Hero() {
  return (
    <>
      <section id="home" className="hero">
        <div className="wrap heroInner">
          <div className="intro">
            <div className="identity">
              <i />
              Atmaram Korgaonkar<span>/</span>
              <strong>DevOps Engineer</strong>
            </div>
            <h1>
              Building Reliable
              <br />
              Infrastructure.
              <br />
              <em>Automating Everything.</em>
            </h1>
            <p>
              I build reliable cloud infrastructure and automate application
              delivery with Kubernetes, Terraform, and GitOps.
            </p>
            <div className="actions">
              <a className="btn primary" href="#projects">
                <Layers3 size={19} />
                Explore My Projects
              </a>
              <a href={gh} className="btn">
                <Icon name="GitHub" />
                View GitHub
              </a>
            </div>
            <div className="social">
              <a className="subLink" href={linked}>
                <Icon name="LinkedIn" />
                LinkedIn
              </a>
              <span />
              <CV small />
            </div>
          </div>
          <div className="visual">
            <div className="imageBox">
              <img
                className="art"
                fetchPriority="high"
                src="/cloud.webp"
                width="1024"
                height="1024"
                alt="Kubernetes cloud connected to AWS, Docker, GitHub and Terraform"
              />
              {[20, 39, 62, 80].map((x, i) => (
                <i
                  key={x}
                  style={{ left: x + "%", animationDelay: -i * 1.35 + "s" }}
                />
              ))}
            </div>
            <Console />
          </div>
        </div>
      </section>
      <div className="belt">
        <div className="wrap">
          {[
            "AWS",
            "Docker",
            "Kubernetes",
            "Terraform",
            "Jenkins",
            "Argo CD",
            "Prometheus",
          ].map((t) => (
            <a href="#tech-stack" key={t} aria-label={t + " in tech stack"}>
              <Icon name={t} />
              {t === "AWS" ? null : t}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
function Title({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="label">{label}</div>
      <h2>{children}</h2>
    </>
  );
}
function About() {
  return (
    <>
      <section id="about" className="wrap blockSection about">
        <div>
          <Title label="About me">Atmaram Korgaonkar</Title>
          <p>
            I’m a DevOps engineer based in Pune, India. I like working on the
            steps between a Git commit and a running application.
          </p>
          <p>
            In my labs, I trace how a request reaches a container, what happens
            when a database starts late, and why a monitoring target might
            disappear after a configuration change.
          </p>
        </div>
        <div className="timeline">
          {[
            [
              "2026",
              "B.E. in Information Technology",
              "International Institute of Information Technology, Pune",
            ],
            [
              "November 2026",
              "Container delivery",
              "Docker Compose and Jenkins with a Django notes app",
            ],
            [
              "December 2026",
              "Cloud infrastructure and GitOps",
              "AWS networking, Amazon EKS, Argo CD and Prometheus labs",
            ],
          ].map(([date, title, text]) => (
            <div key={date}>
              <small>{date}</small>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap blockSection" id="tech-stack">
        <Title label="Tech stack">Tools I work with</Title>
        <div className="skillList">
          {skills.map(([k, ...list]) => (
            <div key={k}>
              <h3>{k}</h3>
              <div>
                {list.map((n) => (
                  <span key={n}>
                    <Icon name={n} />
                    {n}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
function Projects() {
  const [filter, setFilter] = useState("All"),
    [idx, setIdx] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null),
    p = projects[idx];
  return (
    <section id="projects" className="wrap blockSection">
      <Title label="Projects">Featured DevOps projects</Title>
      <div className="filters">
        {[
          "All",
          "Cloud",
          "Kubernetes",
          "CI/CD",
          "GitOps",
          "Automation",
          "Monitoring",
        ].map((f) => (
          <button
            key={f}
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="cards">
        {projects.map((p, i) =>
          filter === "All" || p.tags.includes(filter) ? (
            <motion.article
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key={p.repo}
            >
              <div className="flex justify-between items-center">
                <div className="flex gap-3">
                  {p.tools.map((n) => (
                    <Icon key={n} name={n} />
                  ))}
                </div>
                <small>{p.kind}</small>
              </div>
              <h3>{p.title}</h3>
              <p>{p.intro}</p>
              <div className="tools">{p.tools.join("  ·  ")}</div>
              <div className="cardFoot">
                <button
                  onClick={() => {
                    setIdx(i);
                    dialog.current?.showModal();
                    dialog.current?.scrollTo(0, 0);
                  }}
                >
                  <BookOpen size={16} />
                  Case study
                </button>
                <a href={repo(p.repo)}>
                  <Icon name="GitHub" />
                  Repository
                </a>
              </div>
            </motion.article>
          ) : null,
        )}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="caseTitle"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="case">
          <button
            className="close"
            aria-label="Close case study"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <small>
            {p.kind} · {p.tags.join(" / ")}
          </small>
          <h2 id="caseTitle">{p.title}</h2>
          <div className="flow">
            {p.flow.map((n, i) => (
              <span key={n}>
                {i > 0 && <ChevronRight size={14} />}
                {n}
              </span>
            ))}
          </div>
          <h3>Problem</h3>
          <p>{p.problem}</p>
          <h3>Approach</h3>
          <p>{p.solution}</p>
          <h3>Implementation</h3>
          <ul>
            {p.details.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <div className="cardFoot">
            <a href={repo(p.repo)}>
              <Icon name="GitHub" />
              Repository
            </a>
            <a href={repo(p.repo) + "/blob/" + p.file}>
              <FileCode2 size={16} />
              Configuration
            </a>
            {p.docs && <a href={repo(p.repo) + "#readme"}>README</a>}
          </div>
        </div>
      </dialog>
    </section>
  );
}
const coords = [
  [29, 19],
  [10, 32],
  [10, 68],
  [29, 81],
  [71, 19],
  [90, 32],
  [90, 68],
  [71, 81],
];
const pipeline = [
  [
    "Developer",
    "Start with a change to the application or its infrastructure.",
  ],
  ["GitHub", "Push the change to a versioned repository."],
  ["Jenkins", "Build a Docker image using the pipeline stages."],
  [
    "Docker Hub",
    "Publish the image to the registry and reference its tag in the deployment manifest.",
  ],
  [
    "Argo CD",
    "Reconcile the manifests in Git with the target Kubernetes cluster.",
  ],
  ["Kubernetes", "Roll out the requested image to the workload."],
  ["Prometheus", "Scrape metrics from services selected by a ServiceMonitor."],
];
function Workflow() {
  const [step, choose] = useState(0),
    [node, pick] = useState(0);
  return (
    <section id="workflow" className="wrap blockSection">
      <Title label="DevOps workflow">From plan to production</Title>
      <div className="workflow">
        <div className="loop">
          <svg viewBox="0 0 600 300" aria-hidden="true">
            <path
              id="loopPath"
              d="M300 150 C180 -35 43 11 43 150 S180 335 300 150 S557 -35 557 150 S420 335 300 150Z"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
            />
            <circle fill="currentColor" r="6">
              <animateMotion dur="10s" repeatCount="indefinite">
                <mpath href="#loopPath" />
              </animateMotion>
            </circle>
          </svg>
          {stages.map(([s], i) => (
            <button
              key={s}
              style={{ left: coords[i][0] + "%", top: coords[i][1] + "%" }}
              aria-pressed={step === i}
              onClick={() => choose(i)}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="stage" aria-live="polite">
          <Icon name={stages[step][1]} />
          <h3>
            {stages[step][0]} with {stages[step][1]}
          </h3>
          <p>{stages[step][2]}</p>
        </div>
      </div>
      <h3>Delivery architecture</h3>
      <p>A walkthrough that combines steps from my separate labs.</p>
      <div className="pipeline">
        {pipeline.map(([s], i) => (
          <button aria-pressed={node === i} key={s} onClick={() => pick(i)}>
            {i === 0 ? <UserRound /> : i === 3 ? <Box /> : <Icon name={s} />}
            {s}
          </button>
        ))}
      </div>
      <p className="node" aria-live="polite">
        <b>{pipeline[node][0]}</b> {pipeline[node][1]}
      </p>
    </section>
  );
}
type Feed = {
  repos: typeof snapshot;
  at: number;
  events: { repo: string; date: string; type: string }[] | null;
};
const date = (s: string | number) =>
  new Date(s).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
function Activity() {
  const [feed, setFeed] = useState<Feed>({
      repos: snapshot,
      at: 0,
      events: null,
    }),
    [status, setStatus] = useState("Checking GitHub…");
  const area = useRef<HTMLElement>(null);
  useEffect(() => {
    const ac = new AbortController();
    async function load() {
      const key = "devops-github-v1";
      try {
        const cached = JSON.parse(localStorage.getItem(key) || "null");
        if (cached && Date.now() - cached.at < 900000) {
          setFeed(cached);
          setStatus("Cached from GitHub");
          return;
        }
      } catch {}
      const get = async (path: string) => {
        const r = await fetch(
          "https://api.github.com/users/viraj0510/" + path,
          { signal: AbortSignal.any([ac.signal, AbortSignal.timeout(8000)]) },
        );
        if (!r.ok) throw Error();
        return r.json();
      };
      try {
        const [all, events]: [
          typeof snapshot,
          { repo: { name: string }; created_at: string; type: string }[] | null,
        ] = await Promise.all([
          get("repos?per_page=100&sort=pushed"),
          get("events/public?per_page=100").catch(() => null),
        ]);
        const repos = all
          .filter((r) => projects.some((p) => p.repo === r.name))
          .map(({ name, pushed_at, stargazers_count, language }) => ({
            name,
            pushed_at,
            stargazers_count,
            language,
          }));
        if (!repos.length) throw Error();
        const result = {
          repos,
          at: Date.now(),
          events:
            events
              ?.filter((e) =>
                repos.some((r) => "viraj0510/" + r.name === e.repo.name),
              )
              .slice(0, 4)
              .map((e) => ({
                repo: e.repo.name.split("/")[1],
                date: e.created_at,
                type: e.type
                  .replace(/Event$/, "")
                  .replace(/([a-z])([A-Z])/g, "$1 $2"),
              })) ?? null,
        };
        setFeed(result);
        setStatus("Updated from GitHub");
        try {
          localStorage.setItem(key, JSON.stringify(result));
        } catch {}
      } catch {
        if (!ac.signal.aborted)
          setStatus("GitHub unavailable · saved on 30 Dec 2026");
      }
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: "400px" },
    );
    if (area.current) io.observe(area.current);
    return () => {
      ac.abort();
      io.disconnect();
    };
  }, []);
  return (
    <section ref={area} id="github" className="wrap blockSection">
      <Title label="GitHub">Repository activity</Title>
      <div className="feed">
        <div>
          <a className="profile" href={gh}>
            <Icon name="GitHub" />
            @viraj0510
          </a>
          <p>
            {status}
            {feed.at ? " · " + date(feed.at) : ""}
          </p>
          <h3>Recent public activity</h3>
          {feed.events?.length ? (
            feed.events.map((x, i) => (
              <a key={i} className="activity" href={repo(x.repo)}>
                <GitCommitHorizontal size={17} />
                <span>
                  {x.type} · {x.repo}
                  <small>{date(x.date)}</small>
                </span>
              </a>
            ))
          ) : (
            <a className="subLink" href={gh + "?tab=overview"}>
              View contributions on GitHub
            </a>
          )}
        </div>
        <div>
          <small>Featured repositories by last push</small>
          {[...feed.repos]
            .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
            .map((r) => (
              <a className="repo" key={r.name} href={repo(r.name)}>
                <span>
                  <CodeXml size={17} />
                  {r.name}
                </span>
                <span>{r.language || "YAML"}</span>
                <span>
                  <Star size={14} />
                  {r.stargazers_count}
                </span>
                <span>{date(r.pushed_at)}</span>
              </a>
            ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [state, change] = useState("");
  const [sending, setSending] = useState(false);

  const accessKey =
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "";

  const ready = Boolean(accessKey.trim());

  async function prepare(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const fields = new FormData(form);

    if (!ready) {
      change("Contact form is unavailable. Please connect on LinkedIn.");
      return;
    }

    if (fields.get("botcheck")) return;

    fields.append("access_key", accessKey);
    fields.append("subject", "New DevOps Portfolio Inquiry");
    fields.append("from_name", "Atmaram Portfolio");

    setSending(true);
    change("Sending your message...");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: fields,
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        change("Message sent successfully! Thank you for reaching out.");
        form.reset();
      } else {
        change("Unable to send your message. Please try again.");
      }
    } catch {
      change("Network error. Please try again later.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="wrap blockSection contact">
      <div>
        <Title label="Contact">Let’s connect.</Title>

        <p>
          Have a DevOps role in mind or a question about one of
          my projects? Email me here or connect on LinkedIn.
        </p>

        <div className="actions">
          <a className="subLink" href={linked}>
            <Icon name="LinkedIn" />
            LinkedIn
          </a>

          <a className="subLink" href={gh}>
            <Icon name="GitHub" />
            GitHub
          </a>
        </div>

        <CV />
      </div>

      <form onSubmit={prepare}>
        <label>
          Name
          <input
            autoComplete="name"
            name="name"
            required
            maxLength={90}
          />
        </label>

        <label>
          Email
          <input
            autoComplete="email"
            name="email"
            required
            type="email"
            maxLength={200}
          />
        </label>

        <label>
          Message
          <textarea
            name="message"
            required
            rows={4}
            maxLength={1200}
          />
        </label>

        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          hidden
        />

        <button
          type="submit"
          className="btn primary"
          disabled={sending || !ready}
        >
          <Mail size={17} />
          {sending ? "Sending..." : "Send Message"}
        </button>

        <div role="status" aria-live="polite">
          {state || (!ready ? "Please connect on LinkedIn." : "")}
        </div>
      </form>
    </section>
  );
}

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Workflow />
        <Activity />
        <Contact />
      </main>
      <footer className="wrap">
        <Brand />
        <small>© 2026 Atmaram Korgaonkar</small>
        <a href={gh} aria-label="GitHub">
          <Icon name="GitHub" />
        </a>
        <a href={linked} aria-label="LinkedIn">
          <Icon name="LinkedIn" />
        </a>
        <a href="#home">
          <ChevronsUp size={18} />
          Back to top
        </a>
      </footer>
    </MotionConfig>
  );
}

"use client";

import { useEffect } from "react";
import Image from "next/image";

export default function Page() {
  useEffect(() => {
    const header = document.querySelector("header.site");
    const onScroll = () => {
      const y = window.scrollY;
      if (header) {
        header.style.borderBottomColor = y > 10 ? "rgba(0,0,0,0.1)" : "rgba(0,0,0,0.08)";
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="site">
        <div className="container nav">
          <div className="brand">
            <span className="brand-dot" />
            <span>RemoteAgent</span>
          </div>
          <nav className="links">
            <a className="cta" href="#get-started">Talk to an expert</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="container">
            <div className="eyebrow">Runtime OS for AI Agents</div>
            <h1 className="mono" style={{ fontWeight: 700 }}>
              Hardware-level Orchestration for AI Agents
            </h1>
            <p className="muted">
              Run AI agents like processes - persistent, isolated, and instantly resumable.
            </p>
            <div className="hero-ctas">
              <a className="button primary" href="#get-started">Talk to an expert</a>
              <a className="button" href="#whitepaper">View Docs</a>
            </div>
          </div>
        </section>

        {/* Brands */}
         <section id="brands" className="section brands">
          <div className="container">
            <h2 className="mono">Engineered By A World-Class Team</h2>
            <div className="brand-grid">
              <div className="brand-cell"><Image src="/images/META1.webp" alt="Meta" className="brand-img" width={260} height={80} /></div>
              <div className="brand-cell"><Image src="/images/mit.png" alt="MIT" className="brand-img" width={180} height={80} /></div>
              <div className="brand-cell"><Image src="/images/amazonblakc.png" alt="Amazon" className="brand-img" width={200} height={80} /></div>
              <div className="brand-cell"><Image src="/images/micorsoft.png" alt="Microsoft" className="brand-img" width={220} height={100} /></div>
              <div className="brand-cell"><Image src="/images/salesforceblackpng.png" alt="Salesforce" className="brand-img" width={200} height={80} /></div>
            </div>
          </div>
        </section>


        {/* Features */}
        <section id="features" className="section perf">
          <div className="container">
            <h2 className="mono">Engineered for Performance</h2>
            <div className="cards">
              <div className="card">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                  <path d="M9 9h6v6H9z" />
                </svg>
                <h4>Built in Rust</h4>
                <p>Performance and safety from the metal up.</p>
              </div>
              <div className="card">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <h4>Security Sandbox</h4>
                <p>Strict isolation and capability-based access.</p>
              </div>
              <div className="card">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M3 3h6v6H3z" />
                  <path d="M15 15h6v6h-6z" />
                  <path d="M9 9l6 6" />
                </svg>
                <h4>Instant Snapshots</h4>
                <p>Clone and resume stateful workloads instantly.</p>
              </div>
              <div className="card">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
                </svg>
                <h4>Low Latency</h4>
                <p>Under 150ms cold starts and higher throughput.</p>
              </div>
            </div>
          </div>
        </section>



        {/* Get started */}
        <section id="get-started" className="section">
          <div className="container two-col">
            <div>
              <h2 className="mono">Get Started</h2>
              <p className="muted">Drop-in runtime APIs for sessions, messaging, cloning, and cleanup.</p>
              <ul className="list">
                <li><span className="dot" /><div>Run any framework (LangChain, AutoGen, CrewAI, custom).</div></li>
                <li><span className="dot" /><div>Self-host anywhere: on-prem, cloud, or hybrid.</div></li>
                <li><span className="dot" /><div>Observability via structured per-call audit logs.</div></li>
              </ul>
              <div className="hero-ctas">
                <a className="button primary" href="#">Talk to an expert</a>
                <a className="button" href="#whitepaper">Download Whitepaper</a>
              </div>
            </div>
            <div>
              <div className="panel">
                <h3>Quick API sketch</h3>
                <pre style={{ whiteSpace: 'pre-wrap', color: 'var(--muted)' }}>
POST /sessions           # create agent session
POST /sessions/:id/msg   # send message / event
POST /sessions/:id/clone # safe clone (no secrets)
DELETE /sessions/:id     # cleanup
                </pre>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container grid">
          <div>
            <div className="brand"><span className="brand-dot" /><span>RemoteAgent</span></div>
            <p style={{ marginTop: 10 }}>Runtime OS for orchestrating AI agents at scale.</p>
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Resources</div>
            <div><a id="whitepaper" href="/RemoteAgent Whitepaper.pdf" target="_blank" rel="noopener">Whitepaper</a></div>
            <div><a href="/Raworc_ A Runtime OS for Orchestrating AI Agents at Scale (1).pdf" target="_blank" rel="noopener">Raworc Paper</a></div>
          </div>
        </div>
      </footer>
    </>
  );
}

import React, {useEffect, useRef} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './home.module.css';

const START_PROJECT = 'https://thompsonsoftware.org/#contact';
const ESTIMATE = 'https://thompsonsoftware.org/estimate';
const STUDIO = 'https://thompsonsoftware.org';
const LINKEDIN = 'https://www.linkedin.com/in/tylerjamesthompson';
const GITHUB = 'https://github.com/tylerthompson';

const PROJECTS = [
  {
    name: 'LiveFromWisco',
    href: 'https://www.livefromwisco.com',
    status: 'live',
    runsOn: 'Web, iOS, Android',
    links: [
      {
        label: 'Website',
        href: 'https://www.livefromwisco.com',
        icon: 'globe',
      },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/live-from-wisco/id6762004757',
        badge: 'appStore',
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.livefromwisco.app',
        badge: 'googlePlay',
      },
    ],
  },
  {
    name: 'Luna',
    href: 'https://lunaapp.org',
    status: 'live',
    runsOn: 'iOS, Android',
    links: [
      {
        label: 'Website',
        href: 'https://lunaapp.org',
        icon: 'globe',
      },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/luna-private-cycle-tracker/id6769168539',
        badge: 'appStore',
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=me.tylerthompson.apps.luna',
        badge: 'googlePlay',
      },
    ],
  },
  {
    name: 'Julian Suite',
    href: `${STUDIO}/#projects`,
    status: 'progress',
    runsOn: 'iOS, Android, Web',
    links: [{label: 'Thompson Software', href: `${STUDIO}/#projects`}],
  },
  {
    name: 'IconForge',
    href: 'https://chromewebstore.google.com/detail/iconforge/gjmldlopocodgjkofpbkmeopmjfgngeg',
    status: 'live',
    runsOn: 'Chrome, Firefox, Safari, Edge',
    links: [
      {
        label: 'Chrome Web Store',
        href: 'https://chromewebstore.google.com/detail/iconforge/gjmldlopocodgjkofpbkmeopmjfgngeg',
      },
    ],
  },
  {
    name: 'Daycare Cost Calculator',
    href: 'https://chromewebstore.google.com/detail/daycare-cost-calculator/hhnbegodboonhnlflpdiemobmpofiole',
    status: 'live',
    runsOn: 'Chrome, Firefox, Safari, Edge',
    links: [
      {
        label: 'Chrome Web Store',
        href: 'https://chromewebstore.google.com/detail/daycare-cost-calculator/hhnbegodboonhnlflpdiemobmpofiole',
      },
    ],
  },
];

const SERVICES = [
  {
    name: 'Web apps and SaaS',
    detail:
      'Dashboards, platforms, and products with real backends, auth, and room to grow.',
    proof: 'Julian Suite · LiveFromWisco',
  },
  {
    name: 'iOS and Android apps',
    detail:
      'Native-feel mobile apps shipped to both stores, built once where it makes sense.',
    proof: 'Luna · LiveFromWisco',
  },
  {
    name: 'Browser extensions',
    detail:
      'Small, focused tools that respect browser conventions and user privacy.',
    proof: 'IconForge · Daycare Cost Calculator',
  },
  {
    name: 'Websites',
    detail: 'Fast marketing sites and portals that load quickly and read cleanly.',
    proof: 'thompsonsoftware.org',
  },
  {
    name: 'Ongoing support',
    detail:
      'Update plans and retainers for the work that keeps software healthy after launch: fixes, dependencies, new features.',
    proof: 'Monthly retainers',
  },
  {
    name: 'Consulting',
    detail:
      'Architecture reviews and technical strategy for teams that need senior judgment.',
    proof: '15+ years in enterprise engineering',
  },
];

const EXPERIENCE = [
  {
    org: 'Northwestern Mutual',
    role: 'Senior engineering, enterprise observability',
    detail:
      'Fortune 500 financial services company — led monitoring and observability deployments across HP BSM, New Relic, Dynatrace, Splunk, and Elastic, from initial setup to full coverage.',
  },
  {
    org: 'Thompson Software',
    role: 'Founder',
    detail:
      'Independent software studio in Evansville, Wisconsin. Custom web and mobile apps, SaaS products, browser extensions, and ongoing support.',
  },
  {
    org: 'SocialFlare',
    role: 'Founder, 6+ years',
    detail:
      'Founded and operated a social networking platform for more than six years, across architecture, infrastructure, product, and support — supported primarily by advertising.',
  },
  {
    org: 'Grubhub',
    role: 'QA Engineer',
    detail:
      'Quality assurance engineering for a national food-delivery marketplace.',
  },
  {
    org: 'Rakuten',
    role: 'Software Engineer',
    detail:
      'Product engineering on consumer web platforms within a Fortune Global 500 internet services group.',
  },
  {
    org: 'Ebates',
    role: 'Software Engineer',
    detail:
      'Engineering on the cash-back shopping platform through its acquisition by Rakuten.',
  },
  {
    org: 'FatWallet',
    role: 'Software Engineer',
    detail:
      'Joined as a junior engineer, promoted to level 1 after about six months, and stayed on through the company\u2019s acquisition by Ebates.',
  },
  {
    org: 'Open source',
    role: 'Developer tools · design systems · upstream contributions',
    detail:
      'Open-source projects include google-play-console-mcp, Dovetail, Stacker, WebWrangler, Codesmith, and Veya, alongside a merged SVG fix in apexcharts.js and test-coverage work proposed for LibreTranslate.',
  },
];

const BADGES = {
  appStore: {
    src: '/img/badges/app-store.svg',
    alt: 'Download on the App Store',
    w: 120,
    h: 40,
  },
  googlePlay: {
    src: '/img/badges/google-play.png',
    alt: 'Get it on Google Play',
    w: 564,
    h: 168,
  },
};

const SUITE_APPS = [
  {
    name: 'Julian Notes',
    href: `${STUDIO}/projects/julian-notes`,
    desc: 'Encrypted note-taking, built for meetings and everyday thinking.',
    logo: '/img/apps/julian-notes.png',
  },
  {
    name: 'Julian Meetings',
    href: `${STUDIO}/projects/julian-meetings`,
    desc: 'Encrypted, peer-to-peer video meetings.',
    logo: '/img/apps/julian-meetings.png',
  },
  {
    name: 'Julian Chat',
    href: `${STUDIO}/#projects`,
    desc: 'Encrypted messaging for private conversations.',
  },
  {
    name: 'Julian Storage',
    href: `${STUDIO}/projects/julian-storage`,
    desc: 'Encrypted cloud storage.',
    logo: '/img/apps/julian-storage.png',
    website: 'https://julianstorage.com',
    stores: [
      {
        badge: 'appStore',
        href: 'https://apps.apple.com/us/app/julian-storage/id6798050487',
      },
      {
        badge: 'googlePlay',
        href: 'https://play.google.com/store/apps/details?id=com.julianstorage.app',
      },
    ],
  },
  {
    name: 'Julian Auth',
    href: `${STUDIO}/projects/julian-auth`,
    desc: 'A standalone two-factor authentication service.',
    logo: '/img/apps/julian-auth.png',
    website: 'https://julianauth.com',
    stores: [
      {
        badge: 'googlePlay',
        href: 'https://play.google.com/store/apps/details?id=com.julianauth.app',
      },
    ],
  },
  {
    name: 'Julian Vault',
    href: `${STUDIO}/projects/julian-vault`,
    desc: 'A standalone password manager with strong client-side encryption.',
    logo: '/img/apps/julian-vault.png',
    website: 'https://julianvault.com',
    stores: [
      {
        badge: 'googlePlay',
        href: 'https://play.google.com/store/apps/details?id=com.julianvault.app',
      },
    ],
  },
];

const INVOKE_SNIPPET = [
  '  const parts = trimmed.split(".").filter(Boolean);',
  '  if (parts.length < 2) {',
  '    throw new Error(',
  '      "operation must be resource.path.to.method with at least two segments (e.g. edits.insert, purchases.subscriptionsv2.get)"',
  '    );',
  '  }',
  '',
  '  for (const p of parts) {',
  '    if (!SEGMENT_RE.test(p) || BLOCKED_SEGMENTS.has(p)) {',
  '      throw new Error(`Invalid path segment: ${p}`);',
  '    }',
  '  }',
  '',
  '  const root = parts[0];',
  '  if (!ROOT_RESOURCES.has(root)) {',
  '    throw new Error(',
  '      `Unknown API root "${root}". Allowed roots: ${[...ROOT_RESOURCES].sort().join(", ")}`',
  '    );',
  '  }',
].join('\n');

const INVOKE_SOURCE =
  'https://github.com/tylerthompson/google-play-console-mcp/blob/main/src/api/android-publisher-invoke.ts';

const OSS_GROUPS = [
  {
    label: 'Projects',
    entries: [
      {
        name: 'google-play-console-mcp',
        href: 'https://github.com/tylerthompson/google-play-console-mcp',
        desc: 'MCP server for querying Play Console analytics and reporting from AI tooling.',
      },
      {
        name: 'Dovetail',
        href: 'https://github.com/Thompson-Software/DoveTail',
        desc: 'Design tokens, React components, blocks, templates, and agent skills for consistent interfaces.',
      },
      {
        name: 'Stacker',
        href: 'https://github.com/TylerThompson/Stacker',
        desc: 'Cleans Node.js stack traces by removing internals and shortening file paths.',
      },
      {
        name: 'WebWrangler',
        href: 'https://github.com/Thompson-Software/WebWrangler',
        desc: 'Node library and CLI for scraping websites with Puppeteer.',
      },
      {
        name: 'Codesmith',
        href: 'https://github.com/Thompson-Software/Codesmith',
        desc: 'Runs single-file Node scripts with dependencies declared in script comments.',
      },
      {
        name: 'Veya',
        href: 'https://github.com/tylerthompson',
        desc: 'IPTV media player focused on clean UX and broad format support.',
      },
    ],
  },
  {
    label: 'Upstream contributions',
    entries: [
      {
        name: 'apexcharts.js',
        href: 'https://github.com/apexcharts/apexcharts.js/pull/4319',
        desc: 'Merged fix using createElementNS instead of createElement for SVG elements.',
      },
      {
        name: 'LibreTranslate',
        href: 'https://github.com/LibreTranslate/LibreTranslate/pull/1015',
        desc: 'Test coverage expansion and backend bug fixes proposed upstream.',
      },
    ],
  },
];

function Reveal({children, className, delay = 0}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible');
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
            io.disconnect();
          }
        });
      },
      {threshold: 0.12},
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={clsx('tt-reveal', className)}
      style={delay ? {transitionDelay: `${delay}ms`} : undefined}>
      {children}
    </div>
  );
}

function ArrowIcon({dir = 'ext', className}) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      {dir === 'ext' ? (
        <>
          <path d="M3.2 8.8l5.6-5.6" />
          <path d="M5.6 3.2h3.2" />
          <path d="M8.8 3.2v3.2" />
        </>
      ) : (
        <>
          <path d="M2.5 6h7" />
          <path d="M6.5 3l3 3-3 3" />
        </>
      )}
    </svg>
  );
}

function GlobeIcon({className}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function ExtLink({href, children, className, label, arrow = true}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={label}>
      {children}
      {arrow ? <ArrowIcon className={styles.linkArrow} /> : null}
    </a>
  );
}

function ChatIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={styles.suiteAppIconGlyph}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function StoreBadges({stores}) {
  return (
    <span className={styles.storeBadges}>
      {stores.map(({badge, href}) => {
        const b = BADGES[badge];
        return (
          <a
            key={badge}
            href={href}
            target="_blank"
            rel="noopener noreferrer">
            <img
              className={styles.storeBadge}
              src={b.src}
              alt={b.alt}
              width={b.w}
              height={b.h}
            />
          </a>
        );
      })}
    </span>
  );
}

function StatusTag({status}) {
  const live = status === 'live';
  return (
    <span className={styles.status} data-status={status}>
      <span className={styles.statusDot} aria-hidden="true" />
      {live ? 'Live' : 'In progress'}
    </span>
  );
}

function SectionShell({id, title, intro, children}) {
  return (
    <section className={styles.section} id={id}>
      <div className={styles.container}>
        <Reveal className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{title}</h2>
          {intro ? <p className={styles.sectionIntro}>{intro}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Hero() {
  const titleWords = 'I ship software, and it’s still running.'.split(' ');
  return (
    <header className={styles.hero}>
      <div className={styles.heroField} aria-hidden="true">
        <svg
          viewBox="0 0 1440 720"
          preserveAspectRatio="xMidYMid slice">
          <g
            className={styles.heroFieldDrift}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5">
            <rect x="1010" y="-140" width="560" height="440" rx="48" />
            <circle cx="150" cy="600" r="210" />
            <rect x="1160" y="470" width="190" height="130" rx="26" />
          </g>
        </svg>
      </div>
      <div className={styles.container}>
        <Reveal>
          <h1 className={styles.heroTitle}>
            {titleWords.map((word, i) => (
              <React.Fragment key={i}>
                <span className={styles.heroWordMask}>
                  <span
                    className={styles.heroWord}
                    style={{'--i': i}}>
                    {word}
                  </span>
                </span>
                {i < titleWords.length - 1 ? ' ' : null}
              </React.Fragment>
            ))}
          </h1>
        </Reveal>
        <Reveal delay={80}>
          <p className={styles.heroSub}>
            I&rsquo;m Tyler Thompson, a senior software engineer and the founder
            of Thompson Software. I design and build web and mobile products,
            from first prototype to apps with real users. The same person
            scopes the work, writes the code, and answers your email.
          </p>
        </Reveal>
        <Reveal delay={160} className={styles.heroActions}>
          <ExtLink href={START_PROJECT} className={clsx(styles.btn, styles.btnPrimary)}>
            Start a project
          </ExtLink>
          <a href="#work" className={clsx(styles.btn, styles.btnGhost)}>
            See the work
          </a>
        </Reveal>

        <Reveal delay={240} className={styles.indexWrap}>
          <table className={styles.index}>
            <thead>
              <tr>
                <th scope="col">Project</th>
                <th scope="col">Status</th>
                <th scope="col">Runs on</th>
                <th scope="col">
                  <span className={styles.srOnly}>Links</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {PROJECTS.map((p) => (
                <tr key={p.name}>
                  <td>
                    <ExtLink
                      href={p.href}
                      className={styles.indexName}
                      arrow={false}>
                      {p.name}
                    </ExtLink>
                  </td>
                  <td>
                    <StatusTag status={p.status} />
                  </td>
                  <td className={styles.indexRuns}>{p.runsOn}</td>
                  <td className={styles.indexLinks}>
                    {p.links.map((l) => (
                      <ExtLink
                        key={l.label}
                        href={l.href}
                        className={styles.indexLink}
                        label={l.icon || l.badge ? l.label : undefined}
                        arrow={!(l.icon || l.badge)}>
                        {l.badge ? (
                          <img
                            className={styles.indexBadge}
                            src={BADGES[l.badge].src}
                            alt={BADGES[l.badge].alt}
                            width={BADGES[l.badge].w}
                            height={BADGES[l.badge].h}
                          />
                        ) : l.icon === 'globe' ? (
                          <GlobeIcon className={styles.indexIcon} />
                        ) : (
                          l.label
                        )}
                      </ExtLink>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </header>
  );
}

export function Services() {
  return (
    <SectionShell
      id="services"
      title="What Thompson Software builds"
      intro="One engineer from first call to final deploy. The person who scopes the work writes the code and supports it after launch.">
      <Reveal>
        <div className={styles.svcList}>
          {SERVICES.map((s) => (
            <div key={s.name} className={styles.svcRow}>
              <div className={styles.svcName}>{s.name}</div>
              <div className={styles.svcDetail}>{s.detail}</div>
              <div className={styles.svcProof}>{s.proof}</div>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal delay={120}>
        <p className={styles.svcFoot}>
          Engagements run as scoped builds, update plans, or monthly retainers.
          Most projects start with a conversation and a ballpark estimate.{''}
          <ExtLink href={ESTIMATE} className={styles.footLink}>
            Get an estimate
          </ExtLink>
        </p>
      </Reveal>
    </SectionShell>
  );
}

export function Work() {
  return (
    <SectionShell
      id="work"
      title="Selected work"
      intro="Products I've designed and built — live apps, and the Julian Suite in progress.">
      <Reveal>
        <article className={styles.workItem}>
          <div className={styles.workHead}>
            <h3 className={styles.workTitle}>
              Julian Suite <StatusTag status="progress" />
            </h3>
            <p className={styles.workBlurb}>
              Six apps in one suite, each a standalone service — encrypted
              notes, peer-to-peer video meetings, encrypted messaging, cloud
              storage, two-factor auth, and a password manager.
            </p>
          </div>
          <div className={styles.suiteApps}>
            {SUITE_APPS.map((app) => (
              <div key={app.name} className={styles.suiteAppRow}>
                <div className={styles.suiteAppMain}>
                  <ExtLink
                    href={app.href}
                    className={styles.suiteAppName}
                    arrow={false}>
                    <span className={styles.suiteAppIconWrap} aria-hidden="true">
                      {app.logo ? (
                        <img src={app.logo} alt="" width="22" height="22" />
                      ) : (
                        <ChatIcon />
                      )}
                    </span>
                    {app.name}
                  </ExtLink>
                  {app.website || app.stores ? (
                    <span className={styles.suiteAppLinks}>
                      {app.website ? (
                        <a
                          href={app.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.storeWebLink}
                          aria-label={`${app.name} website`}
                          title="Website">
                          <GlobeIcon className={styles.storeWebIcon} />
                        </a>
                      ) : null}
                      {app.stores ? <StoreBadges stores={app.stores} /> : null}
                    </span>
                  ) : null}
                </div>
                <span className={styles.suiteAppDesc}>{app.desc}</span>
              </div>
            ))}
          </div>
          <div className={styles.workLinks}>
            <ExtLink
              href={`${STUDIO}/#projects`}
              className={clsx(styles.btn, styles.btnGhost, styles.btnSm)}>
              Suite overview
            </ExtLink>
          </div>
        </article>
      </Reveal>

      <div className={styles.workGrid}>
        <Reveal delay={60}>
          <article className={styles.workItem}>
            <div className={styles.workHead}>
              <h3 className={styles.workTitle}>
                <span className={styles.workIconWrap} aria-hidden="true">
                  <img
                    src="/img/apps/livefromwisco.png"
                    alt=""
                    width="30"
                    height="30"
                  />
                </span>
                LiveFromWisco <StatusTag status="live" />
              </h3>
              <div className={clsx(styles.workLinks, styles.workLinksTight)}>
                <a
                  href="https://www.livefromwisco.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={clsx(
                    styles.btn,
                    styles.btnGhost,
                    styles.btnSm,
                    styles.btnIcon,
                  )}
                  aria-label="Website"
                  title="Website">
                  <GlobeIcon className={styles.btnIconGlyph} />
                </a>
                <StoreBadges
                  stores={[
                    {
                      badge: 'appStore',
                      href: 'https://apps.apple.com/us/app/live-from-wisco/id6762004757',
                    },
                    {
                      badge: 'googlePlay',
                      href: 'https://play.google.com/store/apps/details?id=com.livefromwisco.app',
                    },
                  ]}
                />
              </div>
              <p className={styles.workBlurb}>
                A moderated live feed where Wisconsinites share wild local
                moments. Grew to 28,000+ users across web, iOS, and Android,
                supporting local events, media, and small businesses.
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={120}>
          <article className={styles.workItem}>
            <div className={styles.workHead}>
              <h3 className={styles.workTitle}>
                <span className={styles.workIconWrap} aria-hidden="true">
                  <img
                    src="/img/apps/luna.png"
                    alt=""
                    width="30"
                    height="30"
                  />
                </span>
                Luna <StatusTag status="live" />
              </h3>
              <div className={clsx(styles.workLinks, styles.workLinksTight)}>
                <a
                  href="https://lunaapp.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={clsx(
                    styles.btn,
                    styles.btnGhost,
                    styles.btnSm,
                    styles.btnIcon,
                  )}
                  aria-label="Website"
                  title="Website">
                  <GlobeIcon className={styles.btnIconGlyph} />
                </a>
                <StoreBadges
                  stores={[
                    {
                      badge: 'appStore',
                      href: 'https://apps.apple.com/us/app/luna-private-cycle-tracker/id6769168539',
                    },
                    {
                      badge: 'googlePlay',
                      href: 'https://play.google.com/store/apps/details?id=me.tylerthompson.apps.luna',
                    },
                  ]}
                />
              </div>
              <p className={styles.workBlurb}>
                A private cycle and period tracker. Logging, symptoms, and
                predictions stored on your device, with no account required.
              </p>
            </div>
          </article>
        </Reveal>
      </div>

      <Reveal delay={80}>
        <article className={styles.workItem}>
          <div className={styles.workHead}>
            <h3 className={styles.workTitle}>
              Browser extensions <StatusTag status="live" />
            </h3>
            <p className={styles.workBlurb}>
              Small tools that run entirely in the browser. IconForge converts
              and resizes images with no uploads. The Daycare Cost Calculator
              reads calendar attendance and turns it into a monthly cost
              breakdown. Both are privacy-first and live in the Chrome Web
              Store, with builds for Firefox, Safari, and Edge.
            </p>
          </div>
          <div className={styles.workLinks}>
            <ExtLink
              href="https://chromewebstore.google.com/detail/iconforge/gjmldlopocodgjkofpbkmeopmjfgngeg"
              className={clsx(styles.btn, styles.btnGhost, styles.btnSm)}>
              IconForge
            </ExtLink>
            <ExtLink
              href="https://chromewebstore.google.com/detail/daycare-cost-calculator/hhnbegodboonhnlflpdiemobmpofiole"
              className={clsx(styles.btn, styles.btnGhost, styles.btnSm)}>
              Daycare Cost Calculator
            </ExtLink>
          </div>
        </article>
      </Reveal>

      <Reveal delay={120}>
        <article className={styles.workItem}>
          <div className={styles.workHead}>
            <h3 className={styles.workTitle}>
              Open source <StatusTag status="live" />
            </h3>
            <p className={styles.workBlurb}>
              Open-source utilities, design infrastructure, and upstream
              contributions, with the code and pull requests linked directly.
            </p>
          </div>
          <div className={styles.ossGroups}>
            {OSS_GROUPS.map((group) => (
              <div key={group.label} className={styles.ossGroup}>
                <div className={styles.ossGroupLabel}>{group.label}</div>
                <div className={styles.ossList}>
                  {group.entries.map((project) => (
                    <div key={project.name} className={styles.ossRow}>
                      <ExtLink href={project.href} className={styles.ossName}>
                        {project.name}
                      </ExtLink>
                      <span className={styles.ossDesc}>{project.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className={styles.codeCard}>
            <div className={styles.codeHead}>
              <span className={styles.codeFile}>
                google-play-console-mcp / src/api/android-publisher-invoke.ts
              </span>
              <ExtLink href={INVOKE_SOURCE} className={styles.codeLink}>
                View source
              </ExtLink>
            </div>
            <pre className={styles.codeBlock}>
              <code>{INVOKE_SNIPPET}</code>
            </pre>
          </div>
          <div className={styles.workLinks}>
            <ExtLink
              href="https://thompson-software.github.io/DoveTail/"
              className={clsx(styles.btn, styles.btnGhost, styles.btnSm)}>
              Dovetail docs
            </ExtLink>
            <ExtLink
              href="https://github.com/tylerthompson"
              className={clsx(styles.btn, styles.btnGhost, styles.btnSm)}>
              TylerThompson on GitHub
            </ExtLink>
            <ExtLink
              href="https://github.com/Thompson-Software"
              className={clsx(styles.btn, styles.btnGhost, styles.btnSm)}>
              Thompson Software on GitHub
            </ExtLink>
          </div>
        </article>
      </Reveal>
    </SectionShell>
  );
}

export function Experience() {
  return (
    <SectionShell
      id="experience"
      title="Background"
      intro="Fifteen years of engineering, most of it keeping systems alive.">
      <Reveal>
        <div className={styles.expList}>
          {EXPERIENCE.map((e) => (
            <div key={e.org} className={styles.expRow}>
              <div className={styles.expOrg}>{e.org}</div>
              <div className={styles.expRole}>{e.role}</div>
              <div className={styles.expDetail}>{e.detail}</div>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal delay={120}>
        <p className={styles.svcFoot}>
          <strong>How I work:</strong> equally comfortable on a team or
          flying solo — test-driven development, CI/CD pipelines, and AWS
          are standard practice, not exceptions. I communicate clearly,
          own projects end to end, and write code the next engineer can
          pick up.
        </p>
      </Reveal>
    </SectionShell>
  );
}

export function Writing() {
  return (
    <SectionShell
      id="writing"
      title="Writing"
      intro="Notes on building software that lasts.">
      <Reveal>
        <Link href="/blog/building-with-depth" className={styles.postCard}>
          <div className={styles.postMeta}>
            April 8, 2026 · Engineering, architecture, product
          </div>
          <h3 className={styles.postTitle}>
            Building Products With Enterprise Discipline
          </h3>
          <p className={styles.postExcerpt}>
            Great products come from a balance of speed and rigor. Clear
            boundaries, production observability, pragmatic testing, and
            thoughtful iteration — the habits that ship in enterprise and
            founder environments alike.
          </p>
          <span className={styles.postMore}>
            Read the post <ArrowIcon dir="right" className={styles.linkArrow} />
          </span>
        </Link>
      </Reveal>
      <Reveal delay={100}>
        <p className={styles.svcFoot}>
          <Link to="/blog" className={styles.footLink}>
            All writing
          </Link>
        </p>
      </Reveal>
    </SectionShell>
  );
}

export function Contact() {
  return (
    <section className={styles.cta} id="contact">
      <div className={styles.container}>
        <Reveal>
          <h2 className={styles.ctaTitle}>Have something to build?</h2>
          <p className={styles.ctaSub}>
            Tell me what you&rsquo;re making. I&rsquo;ll get back to you,
            usually within a business day, with honest advice on scope, stack,
            and whether I&rsquo;m the right fit.
          </p>
        </Reveal>
        <Reveal delay={120} className={styles.heroActions}>
          <ExtLink
            href={START_PROJECT}
            className={clsx(styles.btn, styles.btnPrimary)}>
            Start a project
          </ExtLink>
          <ExtLink href={LINKEDIN} className={clsx(styles.btn, styles.btnGhost)}>
            LinkedIn
          </ExtLink>
          <ExtLink href={GITHUB} className={clsx(styles.btn, styles.btnGhost)}>
            GitHub
          </ExtLink>
        </Reveal>
      </div>
    </section>
  );
}

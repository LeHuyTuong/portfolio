import { useState, useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo } from '../data/portfolioData';
import { freelanceContent } from '../data/freelanceContent';
import './Freelance.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
const LANG_STORAGE_KEY = 'freelance_lang_pref';

function getBrowserTimezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return '';
  }
}

function detectBrowserLikelyForeign() {
  if (typeof window === 'undefined') return false;
  const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']).map((l) =>
    String(l).toLowerCase()
  );
  const hasViLang = langs.some((l) => l === 'vi' || l.startsWith('vi-'));
  const tz = getBrowserTimezone();
  const isVnTz = tz === 'Asia/Ho_Chi_Minh' || tz === 'Asia/Saigon';
  return !hasViLang && !isVnTz;
}

function ArrowUpRightIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
    </svg>
  );
}

function ArrowDownIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 3.5v9M4 8.5l4 4 4-4" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 8h9M8.5 4l4 4-4 4" />
    </svg>
  );
}

export default function Freelance({ defaultLang = 'vi' }) {
  const pageRef = useRef(null);
  const modalRef = useRef(null);
  const closeModalBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const manualSwitchRef = useRef(false);

  const [lang, setLang] = useState(defaultLang === 'en' ? 'en' : 'vi');
  const t = freelanceContent[lang];

  const [activeCategory, setActiveCategory] = useState('all');
  const [previewArchiveId, setPreviewArchiveId] = useState(freelanceContent.vi.projects.archive[0].id);
  const [activeVideoId, setActiveVideoId] = useState(null);

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [scopeIdx, setScopeIdx] = useState(1);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  // Auto-detect visitor region/language unless pinned via /en/freelance, ?lang=, or user choice
  useEffect(() => {
    let cancelled = false;
    const applyLang = (next) => {
      if (!cancelled && !manualSwitchRef.current) {
        setLang(next);
      }
    };

    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang');
    if (queryLang === 'en' || queryLang === 'vi') {
      queueMicrotask(() => applyLang(queryLang));
      return () => {
        cancelled = true;
      };
    }

    if (defaultLang === 'en') {
      return undefined;
    }

    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'vi') {
        queueMicrotask(() => applyLang(saved));
        return () => {
          cancelled = true;
        };
      }
    } catch {
      // Ignore storage access errors in private mode
    }

    if (detectBrowserLikelyForeign()) {
      queueMicrotask(() => applyLang('en'));
    }

    const controller = new AbortController();
    fetch('/api/geo', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.country) return;
        applyLang(data.country === 'VN' ? 'vi' : 'en');
      })
      .catch(() => {
        // Fallback already handled by browser language/timezone detection
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [defaultLang]);

  const handleLangSwitch = (nextLang) => {
    manualSwitchRef.current = true;
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors
    }
  };

  const visibleArchive = useMemo(() => {
    const list = t.projects.archive;
    if (activeCategory === 'all') return list;
    return list.filter((item) => item.category === activeCategory);
  }, [t, activeCategory]);

  const previewArchive = useMemo(() => {
    return t.projects.archive.find((item) => item.id === previewArchiveId) || t.projects.archive[0];
  }, [t, previewArchiveId]);

  const activeVideo = useMemo(() => {
    if (!activeVideoId) return null;
    return t.projects.archive.find((item) => item.id === activeVideoId) || null;
  }, [t, activeVideoId]);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const first =
      catId === 'all'
        ? t.projects.archive[0]
        : t.projects.archive.find((item) => item.category === catId);
    if (first) setPreviewArchiveId(first.id);
  };

  const openVideoModal = (item) => {
    lastTriggerRef.current = document.activeElement;
    setActiveVideoId(item.id);
  };

  const closeVideoModal = () => {
    setActiveVideoId(null);
    const trigger = lastTriggerRef.current;
    if (trigger && typeof trigger.focus === 'function') {
      requestAnimationFrame(() => trigger.focus());
    }
  };

  const zaloUrl = `https://zalo.me/${personalInfo.phone}`;
  const facebookUrl = personalInfo.social.facebook || 'https://www.facebook.com/huytuongcoder/';
  const githubUrl = personalInfo.social.github || 'https://github.com/LeHuyTuong';

  useEffect(() => {
    const prevTitle = document.title;
    const prevLang = document.documentElement.lang;
    document.title = t.docTitle;
    document.documentElement.lang = t.htmlLang;
    return () => {
      document.title = prevTitle;
      document.documentElement.lang = prevLang;
    };
  }, [t.docTitle, t.htmlLang]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!activeVideo) return undefined;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeModalBtnRef.current?.focus();
    });

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeVideoModal();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll(
          'button, [href], video[controls], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !modalRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !modalRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeVideo]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.ed-fade', {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        gsap.utils.toArray('.ed-reveal').forEach((el) => {
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });
      }, pageRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const selectedScopeLabel =
    scopeIdx === t.services.scopes.length
      ? t.contact.form.extraScope
      : t.services.scopes[scopeIdx]?.id || t.services.scopes[1].id;

  const handleSelectScope = (idx) => {
    setScopeIdx(idx);
    const el = document.getElementById('lien-he');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const composedBrief = useMemo(() => {
    const f = t.contact.form;
    return [
      f.briefHeading,
      `- ${f.briefName}: ${name.trim() || f.notEntered}`,
      `- ${f.briefContact}: ${contact.trim() || f.notEntered}`,
      `- ${f.briefScope}: ${selectedScopeLabel}`,
      `- ${f.briefMessage}: ${message.trim() || f.discussLater}`,
    ].join('\n');
  }, [t, name, contact, selectedScopeLabel, message]);

  const handleMailSubmit = (e) => {
    e.preventDefault();
    const subject = `${t.contact.form.mailSubjectPrefix} ${selectedScopeLabel}${name.trim() ? ` — ${name.trim()}` : ''}`;
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composedBrief)}`;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(composedBrief);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = composedBrief;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  return (
    <div className="ed-page" ref={pageRef}>
      {/* MINIMAL EDITORIAL HEADER */}
      <header className="ed-header" id="top">
        <div className="ed-wrap ed-header-in">
          <a href="#top" className="ed-wordmark">
            {lang === 'en' ? 'Le Huy Tuong' : 'Lê Huy Tường'}
          </a>
          <nav className="ed-nav" aria-label={t.navAria}>
            <a href="#gioi-thieu">{t.nav.about}</a>
            <a href="#du-an">{t.nav.work}</a>
            <a href="#dich-vu">{t.nav.services}</a>
            <a href="#lien-he">{t.nav.contact}</a>
          </nav>
          <div className="ed-header-actions">
            <div className="ed-lang-switch" role="group" aria-label={t.langSwitchAria}>
              <button
                type="button"
                aria-pressed={lang === 'vi'}
                className={`ed-lang-btn ${lang === 'vi' ? 'is-active' : ''}`}
                onClick={() => handleLangSwitch('vi')}
              >
                VI
              </button>
              <button
                type="button"
                aria-pressed={lang === 'en'}
                className={`ed-lang-btn ${lang === 'en' ? 'is-active' : ''}`}
                onClick={() => handleLangSwitch('en')}
              >
                EN
              </button>
            </div>
            <a href="#lien-he" className="ed-header-cta">
              <span>{t.headerCta}</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 1. EDITORIAL OPENING BANNER */}
        <section className="ed-banner">
          <div className="ed-wrap">
            <div className="ed-meta-bar ed-fade">
              {t.banner.meta.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="ed-hero-split">
              <h1 className="ed-fade">
                {t.banner.titlePrefix} <em>{t.banner.titleEm}</em> {t.banner.titleSuffix}
              </h1>
              <div className="ed-hero-aside ed-fade">
                <p>{t.banner.aside}</p>
                <div className="ed-hero-links">
                  <a href="#lien-he" className="ed-btn-solid">
                    <span>{t.banner.ctaPrimary}</span>
                    <ArrowUpRightIcon />
                  </a>
                  <a href="#gioi-thieu" className="ed-link-under">
                    <span>{t.banner.ctaSecondary}</span>
                    <ArrowDownIcon />
                  </a>
                </div>
              </div>
            </div>

            <div className="ed-banner-strip ed-fade" aria-label={t.banner.pillarsAria}>
              {t.banner.pillars.map((item) => (
                <div key={item.num} className="ed-banner-cell">
                  <span className="ed-mono ed-accent">{item.num}</span>
                  <strong>{item.title}</strong>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT ME — PERSONAL INTRODUCTION */}
        <section className="ed-section ed-section-rule" id="gioi-thieu" aria-labelledby="heading-about">
          <div className="ed-wrap ed-about-layout">
            <div className="ed-about-lead ed-reveal">
              <img
                src={asset('profile-viettel.jpg')}
                alt={t.about.avatarAlt}
                className="ed-avatar-img"
              />
              <div className="ed-avatar-meta">
                <strong>{lang === 'en' ? 'Le Huy Tuong' : 'Lê Huy Tường'}</strong>
                <span>{t.about.location}</span>
              </div>
            </div>

            <div className="ed-about-copy ed-reveal">
              <span className="ed-mono ed-accent">{t.about.eyebrow}</span>
              <h2 id="heading-about">{t.about.heading}</h2>
              <p>{t.about.bio}</p>

              <dl className="ed-dl">
                {t.about.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="ed-mono">{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="ed-about-links">
                <a href="#du-an" className="ed-btn-solid">
                  <span>{t.about.cta}</span>
                  <ArrowDownIcon />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. REAL PROJECTS SHOWCASE & ARCHIVE */}
        <section className="ed-section ed-section-rule" id="du-an">
          <div className="ed-wrap">
            <div className="ed-sec-header">
              <span className="ed-mono ed-accent">{t.projects.eyebrow}</span>
              <h2>{t.projects.heading}</h2>
            </div>

            <div className="ed-spreads">
              {t.projects.featured.map((work, index) => (
                <article
                  key={work.id}
                  className={`ed-spread ed-reveal ${index % 2 === 1 ? 'is-reversed' : ''}`}
                >
                  <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-spread-media"
                    aria-label={`${t.projects.openAriaPrefix} ${work.name}`}
                  >
                    {work.video ? (
                      <video
                        src={asset(work.video)}
                        poster={asset(work.image)}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className={work.contain ? 'is-contain' : undefined}
                        aria-label={`${t.projects.imgAltPrefix} ${work.name}`}
                      />
                    ) : (
                      <img
                        src={asset(work.image)}
                        alt={`${t.projects.imgAltPrefix} ${work.name}`}
                        className={work.contain ? 'is-contain' : undefined}
                      />
                    )}
                  </a>

                  <div className="ed-spread-copy">
                    <div className="ed-spread-top">
                      <span className="ed-mono">{work.num}</span>
                      <span className="ed-spread-sector">
                        {work.sector} · {work.year} · {work.status}
                      </span>
                    </div>
                    <h3>{work.name}</h3>
                    <p>{work.summary}</p>
                    <ul className="ed-tag-list" aria-label={`${t.projects.techAriaPrefix} ${work.name}`}>
                      {work.tags.map((tag) => (
                        <li key={tag} className="ed-tag">
                          {tag}
                        </li>
                      ))}
                      {work.extraTags > 0 && (
                        <li className="ed-tag is-count">+{work.extraTags}</li>
                      )}
                    </ul>
                    <div className="ed-spread-foot">
                      <a
                        href={work.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ed-link-under"
                      >
                        <span>{t.projects.openLinkPrefix} {work.domain}</span>
                        <ArrowUpRightIcon />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="ed-archive-subhead">
              <span className="ed-mono ed-accent">{t.projects.archiveEyebrow}</span>
              <h3>{t.projects.archiveHeading}</h3>
              <div className="ed-filter-row" role="group" aria-label={t.projects.filterAria}>
                {t.projects.categories.map((cat) => {
                  const count =
                    cat.id === 'all'
                      ? t.projects.archive.length
                      : t.projects.archive.filter((item) => item.category === cat.id).length;
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={isActive}
                      className={`ed-filter-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => handleCategoryChange(cat.id)}
                    >
                      <span>{cat.label}</span>
                      <span className="ed-mono">· {count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ed-archive-layout ed-reveal">
              <div className="ed-archive-list">
                {visibleArchive.map((item) => {
                  const isActive = previewArchive.id === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`ed-archive-row ${isActive ? 'is-active' : ''}`}
                      onMouseEnter={() => setPreviewArchiveId(item.id)}
                      onFocus={() => setPreviewArchiveId(item.id)}
                    >
                      <span className="ed-mono ed-row-num">{item.num}</span>
                      <div className="ed-row-main">
                        <strong>{item.name}</strong>
                        <span>{item.note}</span>
                      </div>
                      <span className="ed-row-sector">
                        {item.sector} · {item.year}
                      </span>
                      <div className="ed-row-action">
                        {item.live ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ed-link-under"
                          >
                            <span>{t.projects.openWeb}</span>
                            <ArrowUpRightIcon />
                          </a>
                        ) : (
                          <button
                            type="button"
                            className="ed-link-btn"
                            onClick={() => openVideoModal(item)}
                          >
                            <span>{t.projects.watchVideo}</span>
                            <ArrowUpRightIcon />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <aside className="ed-archive-preview" aria-label={t.projects.previewAria}>
                <div className="ed-preview-box">
                  <div className="ed-preview-media">
                    {previewArchive.video ? (
                      <video
                        key={previewArchive.video}
                        src={asset(previewArchive.video)}
                        poster={asset(previewArchive.image)}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-label={`${t.projects.previewAltPrefix} ${previewArchive.name}`}
                      />
                    ) : (
                      <img
                        src={asset(previewArchive.image)}
                        alt={`${t.projects.previewAltPrefix} ${previewArchive.name}`}
                      />
                    )}
                  </div>
                  <div className="ed-preview-meta">
                    <div>
                      <strong>{previewArchive.name}</strong>
                      <span>{previewArchive.domain}</span>
                    </div>
                    {previewArchive.live ? (
                      <a
                        href={previewArchive.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ed-link-under"
                      >
                        <span>{t.projects.openShort}</span>
                        <ArrowUpRightIcon />
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="ed-link-btn"
                        onClick={() => openVideoModal(previewArchive)}
                      >
                        {t.projects.playVideo}
                      </button>
                    )}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* SERVICES & WORKING STYLE */}
        <section className="ed-section ed-section-rule" id="dich-vu">
          <div className="ed-wrap ed-scope-layout">
            <div className="ed-scope-sticky">
              <span className="ed-mono ed-accent">{t.services.eyebrow}</span>
              <h2>{t.services.heading}</h2>
              <p>{t.services.lead}</p>
            </div>

            <div className="ed-scope-rows ed-reveal">
              {t.services.scopes.map((item, idx) => (
                <div key={item.num} className="ed-scope-row">
                  <div className="ed-scope-head">
                    <span className="ed-mono">{item.num}</span>
                    <h3>{item.title}</h3>
                    <span className="ed-mono ed-scope-eta">{item.timeline}</span>
                  </div>
                  <p>{item.desc}</p>
                  <button
                    type="button"
                    className="ed-link-btn"
                    onClick={() => handleSelectScope(idx)}
                  >
                    <span>{t.services.cta}</span>
                    <ArrowRightIcon />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CLIENT PROOF */}
        <section className="ed-section ed-section-rule" id="phan-hoi" aria-labelledby="heading-proof">
          <div className="ed-wrap ed-scope-layout">
            <div className="ed-scope-sticky">
              <span className="ed-mono ed-accent">{t.proof.eyebrow}</span>
              <h2 id="heading-proof">{t.proof.heading}</h2>
              <p>{t.proof.lead}</p>
            </div>

            <div className="ed-proof-grid ed-reveal">
              {t.proof.items.map((item) => (
                <figure key={item.id} className="ed-proof-card">
                  <div className="ed-proof-media">
                    <img src={asset(item.image)} alt={item.alt} />
                  </div>
                  <figcaption className="ed-proof-meta">
                    <span className="ed-mono">{item.date}</span>
                    <strong>{item.label}</strong>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CONNECT & EMAIL BRIEF */}
        <section className="ed-section ed-contact-section" id="lien-he">
          <div className="ed-wrap ed-contact-layout">
            <div className="ed-contact-left">
              <span className="ed-mono ed-accent">{t.contact.eyebrow}</span>
              <h2>
                {t.contact.titlePrefix} <em>{t.contact.titleEm}</em>{t.contact.titleSuffix}
              </h2>
              <p>{t.contact.lead}</p>

              <dl className="ed-dl">
                <div>
                  <dt className="ed-mono">{t.contact.channels.email}</dt>
                  <dd>
                    <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                  </dd>
                </div>
                <div>
                  <dt className="ed-mono">{t.contact.channels.phoneLabel}</dt>
                  <dd>
                    <a href={zaloUrl} target="_blank" rel="noopener noreferrer">
                      {personalInfo.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="ed-mono">{t.contact.channels.facebook}</dt>
                  <dd>
                    <a href={facebookUrl} target="_blank" rel="noopener noreferrer">
                      fb.com/huytuongcoder
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="ed-mono">{t.contact.channels.github}</dt>
                  <dd>
                    <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                      github.com/LeHuyTuong
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <form className="ed-form" onSubmit={handleMailSubmit}>
              <div className="ed-form-grid">
                <label className="ed-input-group">
                  <span className="ed-mono">{t.contact.form.nameLabel}</span>
                  <input
                    type="text"
                    required
                    placeholder={t.contact.form.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>

                <label className="ed-input-group">
                  <span className="ed-mono">{t.contact.form.contactLabel}</span>
                  <input
                    type="text"
                    required
                    placeholder={t.contact.form.contactPlaceholder}
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                  />
                </label>
              </div>

              <label className="ed-input-group">
                <span className="ed-mono">{t.contact.form.scopeLabel}</span>
                <select value={scopeIdx} onChange={(e) => setScopeIdx(Number(e.target.value))}>
                  {t.services.scopes.map((s, idx) => (
                    <option key={s.num} value={idx}>
                      {s.id}
                    </option>
                  ))}
                  <option value={t.services.scopes.length}>
                    {t.contact.form.extraScope}
                  </option>
                </select>
              </label>

              <label className="ed-input-group">
                <span className="ed-mono">{t.contact.form.messageLabel}</span>
                <textarea
                  rows="4"
                  placeholder={t.contact.form.messagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>

              <div className="ed-form-foot">
                <button type="submit" className="ed-btn-solid">
                  <span>{t.contact.form.submitBtn}</span>
                  <ArrowUpRightIcon />
                </button>
                <button
                  type="button"
                  className="ed-link-btn"
                  onClick={handleCopyBrief}
                >
                  {copied ? t.contact.form.copiedBtn : t.contact.form.copyBtn}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* STUDIO FOOTER WITH WARRANTY & DIRECT LINKS */}
      <footer className="ed-footer">
        <div className="ed-wrap">
          <div className="ed-footer-grid">
            <div className="ed-footer-brand">
              <strong className="ed-footer-title">{t.footer.title}</strong>
              <p>{t.footer.desc}</p>
            </div>

            <div className="ed-footer-cols">
              <div>
                <span className="ed-mono ed-footer-label">{t.footer.navTitle}</span>
                <ul className="ed-footer-list">
                  {t.footer.navItems.map((nav) => (
                    <li key={nav.href}>
                      <a href={nav.href}>{nav.label}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="ed-mono ed-footer-label">{t.footer.directTitle}</span>
                <ul className="ed-footer-list">
                  <li><a href={`mailto:${personalInfo.email}`}>Email</a></li>
                  <li><a href={zaloUrl} target="_blank" rel="noopener noreferrer">{t.footer.phoneLabel} ({personalInfo.phone})</a></li>
                  <li><a href={facebookUrl} target="_blank" rel="noopener noreferrer">Facebook</a></li>
                  <li><a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="ed-footer-bottom">
            <span>{t.footer.copyright}</span>
            <span>{t.footer.warranty}</span>
          </div>
        </div>
      </footer>

      {/* VIDEO MODAL (ONLY FOR ONEWORLD LMS) */}
      {activeVideo && (
        <div
          className="ed-modal-bg"
          role="dialog"
          aria-modal="true"
          aria-label={`Video ${activeVideo.name}`}
          onClick={closeVideoModal}
        >
          <div className="ed-modal" ref={modalRef} onClick={(e) => e.stopPropagation()}>
            <div className="ed-modal-top">
              <span>{activeVideo.name} — {activeVideo.sector}</span>
              <button
                type="button"
                ref={closeModalBtnRef}
                className="ed-modal-close"
                onClick={closeVideoModal}
                aria-label={t.modal.closeAria}
              >
                {t.modal.close}
              </button>
            </div>
            <video
              key={activeVideo.video}
              src={asset(activeVideo.video)}
              poster={asset(activeVideo.image)}
              controls
              autoPlay
              playsInline
              muted
              loop
            />
          </div>
        </div>
      )}
    </div>
  );
}

import { Fragment, useEffect, useRef, type RefObject } from 'react';
import { ArrowRight, ArrowDown, Handshake } from 'lucide-react';
import { defaultCover, mediationPath, mediationContactPath, mediationMail, mailCtaLabel } from './data/site';
import { ResponsiveImage } from './components/ResponsiveImage';
import { BlogCard } from './components/BlogCard';
import { CopyEmailButton } from './components/CopyEmailButton';
import { Envelope, MailSendLink } from './components/MailSend';
import { useRevealOnce } from './components/useRevealOnce';
import { blogPosts } from './data/blogPosts';
import { mediationSteps, firstContactNote, mediationFormats } from './data/mediation';
import { Entrance } from './components/Entrance';
import { ScrollReveal } from './components/ScrollReveal';

const faq = [
  { question: 'Czy mediacja jest dobrowolna?', answer: 'Tak. Do mediacji potrzebna jest zgoda stron. Każda z nich może zrezygnować z dalszego udziału, a spotkanie nie musi zakończyć się ugodą.' },
  { question: 'Na czym polega rola mediatora?', answer: 'Pomagam obu stronom przeprowadzić rozmowę. Nie rozstrzygam sporu i nie staję po żadnej ze stron.' },
  { question: 'Czy mogę zgłosić sprawę samodzielnie?', answer: 'Tak, pierwsze zapytanie może wysłać jedna ze stron. Do rozpoczęcia mediacji potrzebna jest zgoda wszystkich stron.' },
  { question: 'Czy mediacja może odbyć się online?', answer: mediationFormats },
  { question: 'Ile kosztuje mediacja?', answer: 'Koszt zależy od zakresu i organizacji spotkań. Przed rozpoczęciem uzgadniamy cenę, zasady płatności, termin i formę spotkania.' },
];

const latestPosts = () => [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3);

// The hero animates with CSS so it is visible before the script loads.
export function AnimatedHero() {
  return <section className="home-hero">
    <div className="home-slash" aria-hidden="true" />
    <div className="home-hero-inner selection-boundary">
      <p className="home-eyebrow">Mediacje pozasądowe</p>
      <h1 className="home-title">{['Pismo', 'w Sprawie'].map((line, index) => <span key={line} className="home-title-mask">{index > 0 && ' '}<span style={{ animationDelay: `${index * 0.13}s` }}>{line}</span></span>)}</h1>
      <div className="home-rule" aria-hidden="true" />
      <Entrance className="relative selection-boundary" delay={0.35} y={12}>
        <h2 className="home-tagline">Mediacje z Karoliną Zdrojek</h2>
        <p className="home-intro relative">Pomagam stronom rozmawiać i szukać własnego porozumienia. Dobrowolnie, poufnie i bez opowiadania się po żadnej ze stron.</p>
        <div className="home-actions"><a className="home-button" href={mediationContactPath}>{mailCtaLabel} <ArrowRight size={20} /></a><a className="home-text-link" href={mediationPath}>Poznaj rodzaje mediacji <ArrowRight size={20} /></a></div>
      </Entrance>
      <a href="#przebieg-mediacji" className="home-scroll">Jak przebiega mediacja? <ArrowDown size={17} /></a>
    </div>
  </section>;
}

// The three blocks straighten as the sheet scrolls in: tilted while its top is at 90% of the screen,
// straight once its middle reaches 45%. Without JavaScript or with reduced motion they stay straight.
function useAssemblyProgress(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const start = window.innerHeight * 0.9;
      const distance = start - (window.innerHeight * 0.45 - rect.height / 2);
      const progress = Math.min(1, Math.max(0, (start - rect.top) / distance));
      element.style.setProperty('--assembly', progress.toFixed(3));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      element.style.removeProperty('--assembly');
    };
  }, [ref]);
}

function DocumentAssembly() {
  const target = useRef<HTMLDivElement>(null);
  useAssemblyProgress(target);
  const [paper, written] = useRevealOnce<HTMLDivElement>(0.3);
  return <div ref={target} className="document-scene relative selection-boundary" aria-label="Trzy etapy mediacji">
    <ScrollReveal className="document-sheet relative selection-boundary" x={52} y={24} scale={0.96} delay={0.12} duration={0.75}>
      <div ref={paper} className="document-paper" data-reveal={written}>
      <div className="document-top"><span>PISMO W SPRAWIE</span><span>01 / 01</span></div>
      <div className="document-meta"><span className="document-date">Termin do uzgodnienia</span><span className="document-to">Strony i mediator</span><span className="document-subject"><span>Cel: rozmowa i porozumienie</span></span></div>
      <h3>Jak przebiega<br />mediacja?</h3>
      <p className="document-caption">Dobrowolna i poufna rozmowa</p>
      {mediationSteps.map(({ title, description }, index) => <div key={title} className={`document-block${index === 1 ? ' document-block-right' : index === 2 ? ' document-conclusion' : ''}`}><span>0{index + 1} — {title}</span><p>{description}</p></div>)}
      <div className="document-sign" aria-hidden="true"><svg viewBox="0 0 220 64" fill="none"><path pathLength={1} d="M10 46c8-22 22-34 20-12s-14 28 4 16 18-30 26-20-4 26 8 20 14-24 22-18 0 18 10 14 12-20 20-16-6 18 6 16 14-18 22-16-6 16 6 14 16-12 30-10" /><path pathLength={1} className="document-sign-line" d="M40 56c50-4 110 2 170-6" /></svg></div>
      <div className="document-bottom">Decyzja należy do stron.<span>Pismo w Sprawie</span></div>
      </div>
    </ScrollReveal>
  </div>;
}

export function HomeSections() {
  return <>
    <section id="przebieg-mediacji" className="home-process home-band relative selection-boundary">
      <ScrollReveal className="home-section-copy relative selection-boundary" y={38} duration={0.7}><p className="home-eyebrow">Jak przebiega mediacja?</p><h2>Trudna sprawa.<br /><span>Miejsce na rozmowę.</span></h2><p>Każda ze stron ma przestrzeń, by opowiedzieć, co jest dla niej ważne. Pomagam uporządkować rozmowę i szukać punktów wspólnych.</p><p>Nie rozstrzygam sporu. To strony decydują, czy i na jakich warunkach chcą się porozumieć.</p><a href={mediationPath} className="home-text-link">Zobacz przebieg mediacji <ArrowRight size={20} /></a></ScrollReveal>
      <DocumentAssembly />
    </section>
    <section className="home-practice home-wide" aria-labelledby="home-practice-title">
      <div className="home-section-copy home-wide-head"><p className="home-eyebrow">Oferta</p><h2 id="home-practice-title">Obszary mediacji</h2></div>
      <a href={mediationPath} className="home-practice-tile group">
        <span className="home-practice-top"><Handshake size={26} strokeWidth={1.7} aria-hidden="true" /><ArrowRight size={20} aria-hidden="true" /></span>
        <h3>Mediacje</h3><p>Szkolne, cywilne, rodzinne, gospodarcze, medyczne i pracownicze. Zobacz, jakie sprawy możesz zgłosić i jak wygląda spotkanie.</p>
      </a>
    </section>
    <section className="home-about home-band relative selection-boundary">
      <ScrollReveal as="figure"><ResponsiveImage src={defaultCover} alt="Karolina Zdrojek, założycielka Pismo w Sprawie" width="600" height="750" loading="lazy" sizes="(min-width: 761px) 410px, 270px" /></ScrollReveal>
      <div className="home-section-copy relative selection-boundary"><p className="home-eyebrow">O mnie</p><h2>Karolina Zdrojek</h2><p className="home-about-lead">Prowadzę mediacje pozasądowe.</p><p>Założyłam Pismo w Sprawie. W mediacji dbam o to, żeby obie strony mogły zabrać głos i samodzielnie zdecydować o dalszych krokach.</p><a href="/o-mnie/" className="home-button">Poznaj mnie <ArrowRight size={20} /></a></div>
    </section>
    <section className="home-blog home-wide" aria-labelledby="home-blog-title">
      <div className="home-section-copy home-wide-head"><p className="home-eyebrow">Z bloga</p><h2 id="home-blog-title">Prawo w życiu codziennym</h2><p>Analizy prawdziwych sytuacji: od praw pacjenta, przez RODO w firmie, po zakup używanego auta.</p></div>
      <div className="home-blog-grid">{latestPosts().map(post => <Fragment key={post.slug}><BlogCard post={post} headingLevel="h3" /></Fragment>)}</div>
      <a href="/blog/" className="home-text-link">Wszystkie artykuły <ArrowRight size={20} /></a>
    </section>
    <section className="home-faq home-wide" aria-labelledby="home-faq-title">
      <div className="home-section-copy"><p className="home-eyebrow">Najczęstsze pytania</p><h2 id="home-faq-title">Zanim napiszesz</h2></div>
      <div className="home-faq-list">{faq.map(item => <details key={item.question}><summary><h3>{item.question}</h3><span className="home-faq-icon" aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div>
    </section>
    <section className="home-contact"><div className="relative selection-boundary"><p className="home-eyebrow">Zacznijmy od rozmowy</p><h2>Pierwszy kontakt w sprawie mediacji</h2><p>{firstContactNote}</p><CopyEmailButton className="home-copy" /></div><MailSendLink className="home-button" href={mediationMail}>{mailCtaLabel} <Envelope className="home-envelope" /></MailSendLink></section>
  </>;
}

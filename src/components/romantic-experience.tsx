import { useEffect, useRef, useState, type ReactNode, type FormEvent } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, Heart, Menu, Music2, Pause, Settings2, Sparkles, X, Flower2, MapPin, Sun, Gift, Coffee, Users, Stars } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { anniversaryGift, couple, galleryFilters, journey, memories, photos } from '@/lib/couple';
import { calculateAnniversary } from '@/lib/anniversary';

const navItems = [['Home', 'home'], ['Our Journey', 'journey'], ['Memories', 'memories'], ['Together', 'together'], ['Anniversary', 'anniversary'], ['Dreams', 'dreams']] as const;
function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.8 }}>{children}</motion.div>;
}
function Ornament() {
  return <div className="ornament" aria-hidden="true"><span /><Flower2 size={20} strokeWidth={1} /><span /></div>;
}
function SectionHeading({ eyebrow, title, accent, description }: { eyebrow: string; title: string; accent: string; description?: string }) {
  return <Reveal className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}<br /><em>{accent}</em></h2><Ornament />{description && <p className="section-description">{description}</p>}</Reveal>;
}
function Petals({ active = true }: { active?: boolean }) {
  return <div className={`petals ${active ? '' : 'paused'}`} aria-hidden="true">{Array.from({ length: 13 }, (_, i) => <span key={i} className={i % 3 === 0 ? 'gold-particle' : 'petal'} style={{ left: `${(i * 17 + 9) % 100}%`, animationDelay: `${-i * 2.7}s`, animationDuration: `${16 + (i % 5) * 3}s` }} />)}</div>;
}
const littleMessages = ['A lifetime of shared smiles.', 'Happiness in the simplest moments.', 'Holding hands through every season.', 'Celebrating every little achievement.', 'Building beautiful dreams together.', 'Creating memories that last forever.'];
const worldCards = [
  { title: 'Happiness in Little Things', photo: photos.studioSmiles, icon: Coffee },
  { title: 'Adventures Together', photo: photos.dancing, icon: MapPin },
  { title: 'Celebrations and Smiles', photo: photos.studioStanding, icon: Sun },
  { title: 'Precious Family Moments', photo: photos.studioTender, icon: Users },
  { title: 'Beautiful Everyday Memories', photo: photos.walking, icon: Heart },
  { title: 'Dreams for Tomorrow', photo: photos.nightEmbrace, icon: Stars },
];

export function RomanticExperience({ musicUrl = '' }: { musicUrl?: string }) {
  const [details, setDetails] = useState(couple);
  const [hydrated, setHydrated] = useState(false);
  const [menu, setMenu] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [personalize, setPersonalize] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [galleryFilter, setGalleryFilter] = useState('All memories');
  const [letterOpen, setLetterOpen] = useState(false);
  const [surprise, setSurprise] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState('');
  const [animations, setAnimations] = useState(true);
  const [now, setNow] = useState<Date | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    setHydrated(true);
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAnimations(false);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id);
    }, { rootMargin: '-15% 0px -65% 0px' });
    navItems.forEach(([, id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => { window.clearInterval(timer); observer.disconnect(); };
  }, []);
  const anniversary = now ? calculateAnniversary(details.weddingDate, now) : null;
  const dateText = details.weddingDate ? new Date(`${details.weddingDate}T00:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Your wedding date';
  const shownMemories = memories.map((memory, index) => ({ ...memory, index })).filter(memory => galleryFilter === 'All memories' || (galleryFilter === 'Wedding' ? memory.category.includes('Wedding') || memory.category.includes('Couple') : galleryFilter === 'Travel' ? memory.category.includes('Travel') : memory.category.includes('celebrations') || memory.category.includes('occasions')));
  const currentMemory = lightbox === null ? null : memories[lightbox];
  function previewDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setDetails({ husband: String(form.get('husband') || couple.husband), wife: String(form.get('wife') || couple.wife), weddingDate: String(form.get('weddingDate') || ''), letter: String(form.get('letter') || couple.letter) });
    setPersonalize(false);
  }
  async function toggleMusic() {
    if (!audio.current) return;
    if (playing) { audio.current.pause(); setPlaying(false); }
    else { try { await audio.current.play(); setPlaying(true); setAudioError(''); } catch { setAudioError('Music could not play. Please try again.'); } }
  }
  return <MotionConfig reducedMotion="user"><div className={`experience ${animations ? '' : 'still'}`}>
    <header className="site-header">
      <a href="#home" className="wordmark" aria-label="Forever Together home"><span>Forever Together</span><small>A BEAUTIFUL JOURNEY OF TWO HEARTS</small></a>
      <nav className="desktop-nav" aria-label="Main navigation">{navItems.map(([label, id]) => <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''}>{label}</a>)}</nav>
      <div className="header-actions">{hydrated && <button className="icon-button personalize-button" aria-label="Personalize our story" onClick={() => setPersonalize(true)}><Settings2 size={17} strokeWidth={1.4} /></button>}<button className="mobile-menu icon-button" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={22} /> : <Menu size={22} />}</button></div>
    </header>
    {menu && <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.map(([label, id]) => <a href={`#${id}`} key={id} onClick={() => setMenu(false)}>{label}</a>)}</nav>}
    <main>
      <section id="home" className="hero">
        <img className="hero-photo" src={photos.hero.src} alt={photos.hero.alt} style={{ objectPosition: photos.hero.position }} fetchPriority="high" />
        <div className="hero-shade" /><Petals active={animations} />
        <motion.div className="hero-content" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
          <p className="eyebrow hero-eyebrow"><span /> A SIX-MONTH ANNIVERSARY GIFT, FROM MOHAN TO KEERTHANA</p>
          <h1>Two Souls,<br />One Beautiful<br /><em>Journey.</em></h1>
          <p className="hero-description">{anniversaryGift.title}</p>
          <div className="hero-names">{details.husband}<Heart size={16} strokeWidth={1} />{details.wife}</div>
          <p className="hero-date">{anniversaryGift.range.toUpperCase()}</p>
          <a className="gold-button" href="#journey">ENTER OUR WORLD <ArrowRight size={17} strokeWidth={1.3} /></a>
        </motion.div>
        <div className="hero-bottom"><span>OUR FOREVER, ONE MOMENT AT A TIME</span><a href="#journey" aria-label="Scroll to our journey"><ArrowDown size={18} /></a><span>MADE OF MOMENTS. MEANT FOR A LIFETIME.</span></div>
      </section>
      <div className="intro-strip"><span>Two hearts.</span><Flower2 size={18} strokeWidth={1} /><span>One shared world.</span><Flower2 size={18} strokeWidth={1} /><span>A lifetime of beautiful moments.</span></div>
      <section id="journey" className="section journey-section">
        <SectionHeading eyebrow="THE CHAPTERS OF US" title="Every Moment Becomes" accent="a Beautiful Memory" description="The grand celebrations. The quiet joys. The little moments that make our life together extraordinary." />
        <div className="journey-grid">{journey.map((item, index) => <Reveal key={item.title} className="journey-card"><div className="journey-image"><img src={item.photo.src} alt={item.photo.alt} style={{ objectPosition: item.photo.position }} loading="lazy" /><span className="chapter-number">0{index + 1}</span></div><div className="timeline-dot" /><p className="eyebrow chapter-date">{`CHAPTER ${['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE'][index]}`}</p><h3>{item.title}</h3><p>{item.caption}</p></Reveal>)}</div>
        <p className="sample-note">Five chapters of Mohan and Keerthana’s togetherness.</p>
      </section>
      <section id="memories" className="section memories-section">
        <SectionHeading eyebrow="MOMENTS, FOREVER HELD" title="The Memories We" accent="Keep Close" description="A collection of joy, celebration, and all the beauty in between." />
        <div className="gallery-filters" aria-label="Filter memories">{galleryFilters.map(filter => <button key={filter} className={galleryFilter === filter ? 'selected' : ''} aria-pressed={galleryFilter === filter} onClick={() => setGalleryFilter(filter)}>{filter}</button>)}</div>
        <div className="memory-grid">{shownMemories.map(memory => <Reveal key={memory.index} className={`memory-item memory-${memory.index}`}><button className="memory-button" onClick={() => setLightbox(memory.index)} aria-label={`View ${memory.title}`}><img src={memory.photo.src} alt={memory.photo.alt} style={{ objectPosition: memory.photo.position }} loading="lazy" /><div className="memory-caption"><p className="eyebrow">{memory.category}</p><h3>{memory.title}</h3><span>VIEW MEMORY <ArrowRight size={14} /></span></div></button></Reveal>)}</div>
        <p className="sample-note">A collection of moments, Mohan and Keerthana, together.</p>
      </section>
      <section id="together" className="section together-section">
        <SectionHeading eyebrow="OUR WORLD TOGETHER" title="Life Is Beautiful" accent="When Shared Together" description="Not just the occasions we celebrate, but the life we create every day." />
        <div className="world-grid">{worldCards.map(card => <Reveal key={card.title} className="world-card"><img src={card.photo.src} alt={card.photo.alt} style={{ objectPosition: card.photo.position }} loading="lazy" /><div><card.icon size={21} strokeWidth={1} /><h3>{card.title}</h3></div></Reveal>)}</div>
      </section>
      <section className="section letter-section" id="letter">
        <div className="letter-layout"><Reveal className="letter-copy"><p className="eyebrow">A NOTE FOR YOU</p><h2>A Little Message<br /><em>From the Heart</em></h2><p>Some words are too precious to leave unsaid.<br />This little note is just for you.</p><span className="script">With all my heart</span></Reveal>
        <Reveal className="envelope-area">{letterOpen ? <motion.div className="open-letter" initial={{ opacity: 0, y: 40, rotate: -3 }} animate={{ opacity: 1, y: 0, rotate: 0 }}><Flower2 size={25} strokeWidth={1} /><p>{details.letter}</p><span className="script">Forever, together.</span><button className="text-button" onClick={() => setLetterOpen(false)}>Fold the letter <ArrowDown size={14} /></button></motion.div> : <button className="envelope-button" aria-label="Open a little message from the heart" onClick={() => setLetterOpen(true)}><div className="envelope"><div className="envelope-flap" /><div className="wax-seal"><Heart size={24} strokeWidth={1} /></div><span className="envelope-writing">For you, always</span></div><span className="envelope-hint">A LITTLE LOVE, SEALED JUST FOR YOU <ArrowRight size={14} /></span></button>}</Reveal></div>
      </section>
      <section id="anniversary" className="section anniversary-section">
        <SectionHeading eyebrow="EVERY DAY, A LITTLE MORE" title="A Lifetime of" accent="Togetherness" description="Every passing moment adds another beautiful page to our story." />
        {anniversary ? <>{anniversary.months >= 6 && anniversary.years < 1 && <div className="milestone"><Sparkles size={20} strokeWidth={1} /><p className="eyebrow">A SPECIAL MILESTONE</p><h3>{anniversaryGift.title}</h3><p>{anniversaryGift.range}</p><p className="milestone-names">{details.husband} ♡ {details.wife}</p></div>}<div className="together-counter">{[...(anniversary.years > 0 ? [[anniversary.years, 'YEARS OF TOGETHERNESS']] : []), [anniversary.months, 'MONTHS OF TOGETHERNESS'], [anniversary.days, 'BEAUTIFUL DAYS']].map(([value, label]) => <div key={label} className="counter-card"><span>{value}</span><p>{label}</p></div>)}</div><p className="anniversary-label">{anniversary.isToday ? 'Happy anniversary! Here’s to your beautiful journey.' : 'UNTIL OUR NEXT BEAUTIFUL ANNIVERSARY'}</p><div className="countdown" aria-live="off">{[[anniversary.remainingDays, 'Days'], [anniversary.hours, 'Hours'], [anniversary.minutes, 'Minutes'], [anniversary.seconds, 'Seconds']].map(([value, label]) => <div key={label}><span>{String(value).padStart(2, '0')}</span><small>{label}</small></div>)}</div><p className="sample-note">Anniversary counted in your local time.</p></> : <div className="date-prompt"><Heart size={32} strokeWidth={1} /><h3>Every beautiful journey has a special date.</h3><p>Add your actual wedding date to see your years, months, days,<br />and a live countdown to your next anniversary.</p><button className="outline-button" onClick={() => setPersonalize(true)}>ADD OUR WEDDING DATE <ArrowRight size={16} /></button></div>}
      </section>
      <section className="section little-section"><SectionHeading eyebrow="LITTLE THINGS THAT MATTER" title="Small Moments." accent="Infinite Meaning." description="Six little reminders of the beautiful life we share. Touch a card to uncover a thought." /><div className="little-grid">{littleMessages.map((message, index) => <button key={message} className={`little-card ${revealed.includes(index) ? 'revealed' : ''}`} aria-label={`Reveal little reminder ${index + 1}`} aria-expanded={revealed.includes(index)} onClick={() => setRevealed(previous => previous.includes(index) ? previous.filter(i => i !== index) : [...previous, index])}><Flower2 size={23} strokeWidth={1} />{revealed.includes(index) ? <p>{message}</p> : <><span className="little-number">0{index + 1}</span><span className="eyebrow">A LITTLE REMINDER</span></>}</button>)}</div></section>
      <section id="dreams" className="section dreams-section"><div className="dream-layout"><Reveal className="dream-photo"><img src={photos.dreams.src} alt={photos.dreams.alt} style={{ objectPosition: photos.dreams.position }} loading="lazy" /><span className="photo-caption">A WORLD OF POSSIBILITIES, WITH YOU.</span></Reveal><Reveal className="dream-copy"><p className="eyebrow">OUR DREAMS AHEAD</p><h2>The Most Beautiful<br />Chapters Are<br /><em>Yet to Come</em></h2><p>There is so much beauty still waiting for us.<br />And no one we’d rather share it with.</p><div className="dream-list">{[['01', 'Places to explore together'], ['02', 'Dreams to achieve, side by side'], ['03', 'Celebrations to experience'], ['04', 'New memories to create'], ['05', 'A lifetime of happiness']].map(([n, text]) => <div key={n}><span>{n}</span><h3>{text}</h3><ArrowRight size={15} strokeWidth={1} /></div>)}</div></Reveal></div></section>
      <section className="surprise-section"><Sparkles size={26} strokeWidth={1} /><p className="eyebrow">JUST A LITTLE SOMETHING</p><h2>Because you make life <em>beautiful.</em></h2><button className="gold-button" onClick={() => setSurprise(true)}>OPEN A LITTLE SURPRISE <Gift size={17} strokeWidth={1.3} /></button></section>
      <section className="final-section"><img src={photos.final.src} alt={photos.final.alt} style={{ objectPosition: photos.final.position }} loading="lazy" /><div className="final-shade" /><Reveal className="final-content"><p className="eyebrow">TODAY. TOMORROW. ALWAYS.</p><h2>Together Is a Beautiful<br /><em>Place to Be.</em></h2><p>May the days ahead be filled with endless happiness, countless smiles,<br />beautiful adventures, and memories that become more precious<br />with every passing year.</p><span className="final-names">{details.husband} <em>&</em> {details.wife}</span><span className="final-six">{anniversaryGift.title}</span><span className="script">Forever Together ♡</span><small>{anniversaryGift.range}</small></Reveal></section>
    </main>
    <footer><div className="wordmark"><span>Forever Together</span><small>A BEAUTIFUL JOURNEY OF TWO HEARTS</small></div><p>A celebration of our shared life, and all that is yet to come.</p><a href="#home">BACK TO THE BEGINNING <ArrowUpIcon /></a></footer>
    <div className="floating-controls">{musicUrl && <><audio ref={audio} src={musicUrl} loop preload="none" onError={() => { setPlaying(false); setAudioError('Music is unavailable. Please try again.'); }} /><button className="music-control" aria-label={playing ? 'Pause background music' : 'Play background music'} aria-pressed={playing} onClick={() => void toggleMusic()}>{playing ? <Pause size={16} /> : <Music2 size={16} strokeWidth={1.4} />}<span>{playing ? 'Pause the music' : 'A little music'}</span><span className={`music-bars ${playing ? 'playing' : ''}`}><i /><i /><i /></span></button></>}<button className="animation-control" aria-label={animations ? 'Pause decorative animations' : 'Resume decorative animations'} onClick={() => setAnimations(!animations)}>{animations ? <Pause size={13} /> : <Sparkles size={13} />}</button>{audioError && <p role="status">{audioError}</p>}</div>
    <Dialog open={personalize} onOpenChange={setPersonalize}><DialogContent className="personalize-dialog"><DialogTitle className="dialog-heading">Make this story yours</DialogTitle><DialogDescription>Preview your names, wedding date, and letter. These changes last for this visit only; share your details to make them permanent.</DialogDescription><form onSubmit={previewDetails}><label>Husband’s name<input name="husband" defaultValue={details.husband === couple.husband ? '' : details.husband} placeholder="Husband’s name" maxLength={40} required /></label><label>Wife’s name<input name="wife" defaultValue={details.wife === couple.wife ? '' : details.wife} placeholder="Wife’s name" maxLength={40} required /></label><label>Wedding date<input name="weddingDate" type="date" defaultValue={details.weddingDate} max={now ? `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}` : undefined} /></label><label>A note from the heart<textarea name="letter" defaultValue={details.letter} rows={5} required maxLength={2000} /></label><button type="submit" className="gold-button">PREVIEW OUR STORY <ArrowRight size={16} /></button></form></DialogContent></Dialog>
    <Dialog open={lightbox !== null} onOpenChange={open => { if (!open) setLightbox(null); }}><DialogContent className="lightbox-dialog">{currentMemory && <><DialogTitle className="sr-only">{currentMemory.title}</DialogTitle><DialogDescription className="sr-only">{currentMemory.category}. Use the arrows to browse memories.</DialogDescription><img src={currentMemory.photo.src} alt={currentMemory.photo.alt} /><div className="lightbox-bottom"><button aria-label="Previous memory" onClick={() => setLightbox(((lightbox ?? 0) - 1 + memories.length) % memories.length)}><ArrowLeft size={22} /></button><div><p className="eyebrow">{currentMemory.category}</p><h3>{currentMemory.title}</h3><small>{(lightbox ?? 0) + 1} / {memories.length}</small></div><button aria-label="Next memory" onClick={() => setLightbox(((lightbox ?? 0) + 1) % memories.length)}><ArrowRight size={22} /></button></div></>}</DialogContent></Dialog>
    <Dialog open={surprise} onOpenChange={setSurprise}><DialogContent className="surprise-dialog"><Petals active={animations} /><div className="surprise-inner"><Heart className="golden-heart" size={76} strokeWidth={0.8} /><p className="eyebrow">A LITTLE MAGIC, JUST FOR YOU</p><DialogTitle>You are my<br /><em>beautiful everyday.</em></DialogTitle><DialogDescription>In the little moments and the grand adventures,<br />in every season and every tomorrow —<br />life is more beautiful with you by my side.</DialogDescription><span className="script">Here’s to our forever.</span></div></DialogContent></Dialog>
  </div></MotionConfig>;
}
function ArrowUpIcon() { return <ArrowDown size={14} className="rotate-180" />; }

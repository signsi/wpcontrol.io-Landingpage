import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import BrowserFrame from '../components/cloud/BrowserFrame'
import { breadcrumbLd } from '../lib/jsonld'

const crumbs = [{ label: 'Neu in 1.26', path: '/neu' }]

interface Item {
  title: string
  detail: string
  tag?: string
}

/** Neuerungen der App (Mac). Quelle: Release-Notes 1.26.0. */
const appItems: Item[] = [
  {
    title: 'MCP-Server',
    detail: 'KI-Assistenten können deine Projekte und Aktionen in WPorbit nutzen. Eine Liste zeigt, welche Aktionen verfügbar sind.',
  },
  {
    title: 'Plugins aus dem Assistenten aktualisieren',
    detail: 'Die Aktion «Plugins aktualisieren» kennt jetzt auch Eltern-Themes und Drop-ins.',
  },
  {
    title: 'Härtungsprofil «Standard»',
    tag: 'Erster Teil',
    detail: 'Die App liest den Härtungszustand einer Website. Änderungen daran folgen in einer späteren Version.',
  },
  {
    title: 'Auto-Updates im Blick',
    detail: 'Der Server-Agent zeigt, wer auf dem Server wirklich über Auto-Updates entscheidet. Dafür den Lesezugang des Kunden-Servers einmal erneuern.',
  },
]

/** Neuerungen der Cloud (Dashboard). */
const cloudItems: Item[] = [
  {
    title: 'Suche & Traffic',
    tag: 'Beta',
    detail: 'Search Console und Analytics, nur lesend verbunden. Klicks, Impressionen, Sitzungen und Key Events täglich, dazu Alarme bei Fehlerseiten und Einbrüchen.',
  },
  {
    title: 'Kurzbericht',
    detail: 'Eine Ampel mit Begründung, vier Zahlen mit Veränderung zur Vorperiode und höchstens drei Auffälligkeiten. Zum Lesen reicht ein Blick.',
  },
  {
    title: 'Monatsbericht',
    detail: 'Am 4. des Monats legt WPorbit je Projekt einen unveränderlichen Bericht des Vormonats an: Summen, Wochenverlauf, wichtigste Seiten, Alarme.',
  },
  {
    title: 'Link für Kunden',
    detail: 'Ein Link mit Ablaufdatum zeigt deinem Kunden den neuesten Bericht, ohne Anmeldung. Jederzeit widerrufbar.',
  },
]

function SectionHead({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <div className="reveal-up mb-10 max-w-[46rem]">
      <p className="mb-3 text-[0.67rem] font-bold uppercase tracking-[0.13em] text-accent">{kicker}</p>
      <h2 className="font-heading text-[clamp(1.75rem,3.4vw,2.125rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
        {title}
      </h2>
      {lead && <p className="mt-3 text-[0.95rem] leading-[1.75] text-secondary">{lead}</p>}
    </div>
  )
}

function ItemList({ items }: { items: Item[] }) {
  return (
    <dl className="stagger-group grid grid-cols-1 gap-x-10 gap-y-7 md:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.title} className="border-t border-line pt-4">
          <dt className="flex items-center gap-2 font-heading text-[1rem] font-semibold text-primary">
            {item.title}
            {item.tag && (
              <span className="rounded-full bg-accent-tint px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-accent-strong">
                {item.tag}
              </span>
            )}
          </dt>
          <dd className="mt-1.5 text-[0.86rem] leading-[1.65] text-secondary">{item.detail}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function NeuPage() {
  return (
    <>
      <Seo
        title="Neu in WPorbit 1.26: MCP-Server und Auto-Updates im Blick"
        description="WPorbit 1.26: MCP-Server für KI-Assistenten, Plugin-Updates aus dem Assistenten und Auto-Updates im Blick. Im Dashboard: Suche & Traffic, Monatsbericht, Kunden-Link."
        path="/neu"
        image="/og/default.jpg"
        jsonLd={breadcrumbLd(crumbs)}
      />

      <PageHero
        kicker="Version 1.26"
        title={<>Dein Assistent kann mitarbeiten.<br />Du behältst den Überblick.</>}
        lead="Über den MCP-Server nutzen KI-Assistenten deine Projekte und Aktionen in WPorbit, auch für Plugin-Updates. Der Server-Agent zeigt, wer über Auto-Updates entscheidet. Das Team-Dashboard erzählt zusätzlich, wie die Seiten in der Suche laufen, und schreibt den Monatsbericht für deine Kunden."
        crumbs={crumbs}
        actions={
          <>
            <Link to="/testen" className="btn btn-primary btn-md">10 Tage gratis testen</Link>
            <Link to="/changelog" className="btn btn-secondary btn-md">Alle Änderungen</Link>
          </>
        }
      />

      <section className="border-b border-line px-6 pb-16">
        <div className="hero-image">
          <img
            src="/home/app-1280.webp"
            srcSet="/home/app-800.webp 800w, /home/app-1280.webp 1280w, /home/app-1920.webp 1920w"
            sizes="(min-width: 1280px) 1200px, 100vw"
            alt="WPorbit-App auf dem Mac mit Projektliste und Projektansicht"
            className="block h-auto w-full rounded-panel border border-line shadow-card"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="border-b border-line px-6 py-16">
        <SectionHead
          kicker="Die App"
          title="Der Assistent arbeitet mit, WPorbit zeigt, was passiert"
          lead="Für alle, die viele Projekte betreuen: Aufgaben an einen Assistenten geben und dabei wissen, wer auf dem Server entscheidet."
        />
        <ItemList items={appItems} />
      </section>

      <section className="border-b border-line bg-raised px-6 py-16">
        <SectionHead
          kicker="Die Cloud"
          title="Das Dashboard für das ganze Team"
          lead="Ein Ort für alle Kundenseiten: Erreichbarkeit, Updates, Sicherheitslücken, Mail-Zustellung, und neu die Sichtbarkeit in der Suche. Ohne Plugin auf der Kundenseite, gehostet in der Schweiz."
        />
        <div className="mb-12">
          <BrowserFrame>
            <img
              src="/cloud/hero.webp"
              alt="Team-Dashboard: alle Kundenseiten mit Zustand, offenen Updates, SSL, Antwortzeit, Verfügbarkeit und Performance"
              width={2400}
              height={933}
              loading="lazy"
              className="block h-auto w-full"
            />
          </BrowserFrame>
        </div>
        <p className="mb-6 text-[0.67rem] font-bold uppercase tracking-[0.13em] text-accent">Neu im Dashboard</p>
        <ItemList items={cloudItems} />
        <p className="mt-8 max-w-[62ch] text-[0.86rem] leading-[1.65] text-tertiary">
          Suche & Traffic ist in der Beta und wird je Team von Hand freigeschaltet.{' '}
          <Link to="/kontakt" className="font-semibold text-primary hover:text-accent">Schreib uns</Link>, wenn du es ausprobieren willst. Gespeichert werden Tageswerte nur 60 Tage lang, Google bleibt die Quelle.
        </p>
      </section>

      <section className="border-b border-line px-6 py-16">
        <SectionHead
          kicker="Sicherheit"
          title="Zugangsdaten im Data-Protection-Schlüsselbund"
          lead="Beim Wechsel zwischen App-Versionen fragt macOS nicht mehr für jeden Eintrag einzeln nach. Vorhandene Zugangsdaten werden beim ersten Start übernommen. Passwörter bleiben auf deinem Mac, und das Dashboard überwacht ohne Plugin auf der Kundenseite."
        />
        <Link to="/sicherheit" className="font-semibold text-primary hover:text-accent">So schützen wir Zugänge</Link>
      </section>

      <section className="border-b border-line bg-raised px-6 py-12">
        <p className="max-w-[62ch] text-[0.9rem] leading-[1.7] text-secondary">
          <strong className="text-primary">Update:</strong> Die App aktualisiert sich selbst. WPorbit 1.26 braucht macOS 26 oder neuer. Für die Anzeige der Auto-Updates den Lesezugang eines Kunden-Servers einmal erneuern.
        </p>
      </section>

      <CTABand
        title="Probiere 1.26 mit deinem Team"
        text="10 Tage gratis, ohne Kreditkarte. Die App für den Mac, das Dashboard dazu, Server in der Schweiz."
        secondary={{ label: 'Cloud ansehen', to: '/cloud' }}
      />
    </>
  )
}

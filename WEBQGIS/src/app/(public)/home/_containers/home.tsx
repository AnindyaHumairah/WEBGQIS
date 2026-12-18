'use client';

import {
  Activity,
  Building2,
  Factory,
  Layers3,
  MapPinned,
  Menu,
  Network,
  UserRound,
  X,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { BrandMark } from '@/components/brand/BrandMark';

const navigation = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Tentang', href: '#tentang' },
];

const features = [
  {
    title: 'Peta infrastruktur',
    description: 'Jelajahi lokasi gardu induk, pembangkit, dan jaringan transmisi di Aceh.',
    icon: MapPinned,
  },
  {
    title: 'Jaringan transmisi',
    description: 'Lihat jalur interkoneksi serta klasifikasi SUTT 150 kV dan SUTET 275 kV.',
    icon: Network,
  },
  {
    title: 'Pemantauan data',
    description: 'Kelola dan pantau informasi infrastruktur melalui dashboard berbasis peran.',
    icon: Activity,
  },
];

const assetTypes = [
  { label: 'Gardu Induk', icon: Building2 },
  { label: 'Pembangkit', icon: Factory },
  { label: 'Jalur Transmisi', icon: Network },
];

function Brand() {
  return (
    <Link
      href="#beranda"
      className="flex shrink-0 items-center gap-3"
      aria-label="Aceh Power Map, beranda"
    >
      <span className="flex items-center gap-2">
        <BrandMark type="pln" size={44} priority />
        <span className="leading-none">
          <span className="block text-xl font-black tracking-[0.16em] text-primary">PLN</span>
          <span className="mt-1 block text-xs font-semibold text-foreground">UID Aceh</span>
        </span>
      </span>
      <span className="mx-1 hidden h-11 w-px bg-border sm:block" aria-hidden="true" />
      <span className="hidden items-center gap-2 sm:flex">
        <BrandMark type="power-map" size={42} />
        <span className="max-w-32 text-sm font-extrabold leading-tight tracking-tight text-foreground">
          ACEH
          <br />
          POWER MAP
        </span>
      </span>
    </Link>
  );
}

export default function ContainerHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#beranda');

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting)?.target;
        if (visibleSection instanceof HTMLElement) {
          setActiveSection(`#${visibleSection.id}`);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen w-full min-w-0 max-w-none overflow-x-clip bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:gap-5 sm:px-8 xl:h-[88px] xl:px-12">
          <Brand />

          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 xl:flex">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={activeSection === item.href ? 'location' : undefined}
                onClick={() => setActiveSection(item.href)}
                className={`rounded-2xl px-4 py-3 text-base font-semibold transition-colors hover:bg-secondary hover:text-primary ${
                  activeSection === item.href ? 'bg-secondary text-primary' : 'text-foreground'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden items-center gap-2 rounded-2xl border border-primary px-5 py-3 font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground xl:inline-flex"
            >
              <UserRound className="size-5" />
              Masuk
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-card text-foreground xl:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Navigasi seluler"
            className="border-t border-border bg-background px-4 py-3 sm:px-8 xl:hidden"
          >
            <div className="mx-auto grid max-w-[1440px] gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={activeSection === item.href ? 'location' : undefined}
                  onClick={() => {
                    setActiveSection(item.href);
                    setMenuOpen(false);
                  }}
                  className={`rounded-xl px-4 py-3 font-semibold hover:bg-secondary hover:text-primary ${
                    activeSection === item.href ? 'bg-secondary text-primary' : 'text-foreground'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="mt-1 flex items-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground"
              >
                <UserRound className="size-5" /> Masuk
              </Link>
            </div>
          </nav>
        )}
      </header>

      <section
        id="beranda"
        className="relative isolate w-full scroll-mt-16 overflow-hidden bg-background xl:min-h-[calc(100svh_-_88px)]"
      >
        <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-background via-background/80 via-35% to-transparent to-60% xl:block" />
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 px-4 py-10 sm:px-8 sm:py-12 xl:min-h-[calc(100svh_-_88px)] xl:grid-cols-[0.92fr_1.08fr] xl:gap-0 xl:px-12 xl:py-16">
          <div className="min-w-0 xl:max-w-[650px]">
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-bold text-primary sm:mb-6 sm:px-5 sm:text-base">
              <Layers3 className="size-5 shrink-0" />
              Sistem Informasi Geospasial
            </div>
            <h1 className="font-black leading-[0.94] tracking-[-0.055em]">
              <span className="flex items-center gap-2 whitespace-nowrap text-[clamp(2.75rem,10vw,4rem)] text-foreground sm:gap-3 sm:text-[clamp(3.25rem,8vw,5rem)] xl:text-[clamp(4.3rem,5.4vw,5.75rem)]">
                ACEH
              </span>
              <span className="mt-1 block whitespace-nowrap text-[clamp(2.4rem,8.5vw,3.55rem)] text-primary sm:mt-2 sm:text-[clamp(3rem,7.2vw,4.6rem)] xl:text-[clamp(3.6rem,5.1vw,5.4rem)]">
                POWER MAP
              </span>
            </h1>
            <p className="mt-5 max-w-[590px] text-base leading-relaxed text-foreground/90 sm:mt-6 sm:text-lg xl:text-xl">
              Pemetaan dan monitoring infrastruktur kelistrikan PT PLN (Persero) UID Aceh berbasis
              WebGIS.
            </p>
            <div className="mt-7 grid max-w-[560px] grid-cols-3 divide-x divide-border border-y border-border/80 py-3 sm:mt-8 sm:py-4">
              {assetTypes.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex min-w-0 flex-col items-center gap-1.5 px-1 text-center text-primary sm:flex-row sm:justify-center sm:gap-2 sm:px-3"
                >
                  <Icon className="size-6 shrink-0 sm:size-7" />
                  <span className="text-[11px] font-semibold leading-tight sm:text-sm">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div aria-hidden="true" className="hidden xl:block" />
        </div>
        <figure className="relative z-0 mx-4 mb-7 aspect-[1.42] overflow-hidden rounded-2xl border border-border/80 shadow-lg shadow-primary/10 sm:mx-8 sm:mb-10 sm:aspect-[1.72] xl:absolute xl:inset-0 xl:-z-20 xl:m-0 xl:aspect-auto xl:rounded-none xl:border-0 xl:shadow-none">
          <Image
            src="/illustrations/aceh-power-map-hero.png"
            alt="Laptop menampilkan peta jaringan listrik Aceh dengan latar pegunungan dan menara transmisi"
            fill
            priority
            sizes="(max-width: 1279px) 90vw, 100vw"
            className="object-cover object-[67%_center] xl:object-center"
          />
        </figure>
      </section>

      <section
        id="fitur"
        className="scroll-mt-24 border-t border-border bg-background px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Fitur</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Infrastruktur kelistrikan dalam satu peta
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Kenali sebaran aset dan konektivitas jaringan kelistrikan Aceh melalui informasi
              geospasial yang terintegrasi.
            </p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {features.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-7"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="tentang"
        className="scroll-mt-24 border-t border-border bg-secondary/60 px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Tentang</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Aceh Power Map
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Sistem informasi geografis untuk membantu melihat lokasi gardu induk, pembangkit, dan
              jalur transmisi PT PLN (Persero) UID Aceh.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-background px-5 py-6 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span className="font-bold text-foreground">ACEH POWER MAP</span>
          <span>Pemetaan infrastruktur kelistrikan PT PLN (Persero) UID Aceh.</span>
        </div>
      </footer>
    </main>
  );
}

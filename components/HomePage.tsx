'use client';

import {
  IconApps,
  IconArrowRight,
  IconArrowUpRight,
  IconBrandCss3,
  IconBrandGithub,
  IconBrandHtml5,
  IconBrandJavascript,
  IconBrandReact,
  IconBrandVue,
  IconPlayerPause,
  IconPlayerPlay,
  IconSearch,
  type TablerIcon,
} from '@tabler/icons-react';
import BoringAvatar from 'boring-avatars';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import Link from 'next/link';
import { useState } from 'react';
import { resourceUrls } from '@/lib/navigation';
import { repositoryUrl } from '@/lib/site';

type Topic = {
  title: string;
  description: string;
  href: string;
  Icon: TablerIcon;
  /** The technology's own colour, kept as it is on its dark tile. */
  color: string;
};

const topics: Topic[] = [
  {
    title: 'General',
    description: 'Design tools, fonts, illustrations, UI references, AI tools, readings and free hosting.',
    href: resourceUrls.general,
    Icon: IconApps,
    color: '#8FC7F0',
  },
  {
    title: 'HTML',
    description: 'Animations, scroll and hover effects, text effects, charts and HTML utilities.',
    href: resourceUrls.html,
    Icon: IconBrandHtml5,
    color: '#E34F26',
  },
  {
    title: 'CSS',
    description: 'Generators for art and fonts, plus box and text shadows.',
    href: resourceUrls.css,
    Icon: IconBrandCss3,
    color: '#33A9F2',
  },
  {
    title: 'JavaScript',
    description: 'Libraries and tools for TypeScript, code quality, builds, forms and payments.',
    href: resourceUrls.javascript,
    Icon: IconBrandJavascript,
    color: '#F7DF1E',
  },
  {
    title: 'React',
    description: 'CSS frameworks, utilities, state and general frameworks, React Native and readings.',
    href: resourceUrls.react,
    Icon: IconBrandReact,
    color: '#61DAFB',
  },
  {
    title: 'Vue',
    description: 'UI frameworks, data visualisation, inputs and utilities.',
    href: resourceUrls.vue,
    Icon: IconBrandVue,
    color: '#41B883',
  },
];

const facts = [
  { value: '500+', label: 'links' },
  { value: '6', label: 'topics' },
  { value: 'Free', label: 'no sign-up' },
];

type Shot = {
  /** File name of the screenshot in public/img/hero, without the size suffix. */
  src: string;
  name: string;
  /** Height of the 680px-wide image, so the tile keeps its size while the image loads. */
  height: number;
};

/** Screenshots of sites listed in the directory, taken from public/img. */
const shots: Shot[] = [
  { src: 'canva', name: 'Canva', height: 332 },
  { src: 'dribbble', name: 'Dribbble', height: 319 },
  { src: 'deviantart', name: 'DeviantArt', height: 319 },
  { src: 'pixeltrue', name: 'Pixeltrue', height: 332 },
  { src: 'google-fonts', name: 'Google Fonts', height: 332 },
  { src: 'behance', name: 'Behance', height: 319 },
  { src: 'humaaans', name: 'Humaaans', height: 332 },
  { src: 'materialui', name: 'Material UI', height: 319 },
  { src: 'ac-illust', name: 'AC Illust', height: 332 },
  { src: 'mixkit', name: 'Mixkit', height: 332 },
  { src: 'drawkit', name: 'DrawKit', height: 332 },
  { src: 'css-scan', name: 'CSS Scan', height: 332 },
  { src: 'irasutoya', name: 'Irasutoya', height: 332 },
  { src: 'undraw', name: 'unDraw', height: 332 },
  { src: 'nickkolenda', name: 'Nick Kolenda', height: 332 },
];

const wallColumns = [shots.slice(0, 8), shots.slice(8)];

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-primary focus-visible:ring-offset-2 focus-visible:ring-offset-fd-background';

const buttonBase = `inline-flex h-12 items-center justify-center gap-2.5 rounded-lg px-6 text-base font-medium transition-[background-color,border-color,transform] duration-150 hover:-translate-y-px active:translate-y-px ${focusRing}`;

const cardLink = `group flex flex-col rounded-xl border bg-fd-card p-5 transition-[transform,border-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:border-fd-primary/40 hover:shadow-lg ${focusRing}`;

/**
 * A one-time fade on load, staggered by a delay in ms; nothing moves when reduced motion is on.
 * Each value is written out in full because Tailwind only generates classes it can find as text.
 */
const fadeIn = {
  now: 'motion-safe:animate-[fd-fade-in_600ms_ease_both]',
  120: 'motion-safe:animate-[fd-fade-in_600ms_ease_120ms_both]',
  240: 'motion-safe:animate-[fd-fade-in_600ms_ease_240ms_both]',
  360: 'motion-safe:animate-[fd-fade-in_600ms_ease_360ms_both]',
} as const;

function TopicIcon({ Icon, color }: Pick<Topic, 'Icon' | 'color'>) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-neutral-900" style={{ color }}>
      <Icon size={22} aria-hidden />
    </span>
  );
}

/** One screenshot as a small browser window. */
function Shot({ shot }: { shot: Shot }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-fd-card shadow-sm">
      <div className="flex h-7 items-center gap-1.5 border-b px-2.5">
        <span className="size-2 rounded-full bg-fd-muted-foreground/30" />
        <span className="size-2 rounded-full bg-fd-muted-foreground/30" />
        <span className="size-2 rounded-full bg-fd-muted-foreground/30" />
        <span className="ms-1.5 text-[13px] text-fd-muted-foreground">{shot.name}</span>
      </div>
      {/* every screenshot is a few kilobytes, so they all load at once and none ever shows an empty frame */}
      <img
        src={`/img/hero/${shot.src}-680.webp`}
        srcSet={`/img/hero/${shot.src}-340.webp 340w, /img/hero/${shot.src}-680.webp 680w`}
        sizes="(max-width: 1023px) 46vw, 274px"
        width={680}
        height={shot.height}
        alt=""
        decoding="async"
        className="block h-auto w-full"
      />
    </div>
  );
}

export default function HomePage() {
  const { enabled: searchEnabled, hotKey, setOpenSearch } = useSearchContext();
  const [wallPaused, setWallPaused] = useState(false);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 -left-24 h-[30rem] w-[40rem] rounded-full bg-[#0977AE]/15 blur-3xl motion-safe:animate-[home-glow_18s_ease-in-out_infinite] dark:bg-[#8FC7F0]/10" />
          <div className="absolute -bottom-32 left-1/4 h-[24rem] w-[32rem] rounded-full bg-[#D4AF37]/15 blur-3xl motion-safe:animate-[home-glow_24s_ease-in-out_infinite_reverse] dark:bg-[#D4AF37]/10" />
        </div>

        <div className="mx-auto grid min-h-[calc(100svh-3.5rem)] w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 xl:px-0">
          <div className="flex flex-col justify-center py-8 sm:py-16 lg:col-span-6 lg:py-24">
            <h1
              className={`text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[44px] xl:text-[52px] ${fadeIn.now}`}
            >
              Front-end references for designers and developers
            </h1>
            <p
              className={`mt-4 max-w-xl text-pretty text-lg leading-relaxed text-fd-foreground/80 sm:mt-6 sm:text-xl ${fadeIn[120]}`}
            >
              A curated directory of libraries, tools and sites for building websites. Each entry comes with a short
              note on what it does.
            </p>

            <div className={`mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row ${fadeIn[240]}`}>
              {searchEnabled && (
                <button
                  type="button"
                  onClick={() => setOpenSearch(true)}
                  className={`${buttonBase} bg-fd-primary text-fd-primary-foreground hover:bg-fd-primary/80 sm:w-72 sm:justify-start`}
                >
                  <IconSearch size={20} aria-hidden />
                  Find a reference
                  {hotKey.length > 0 && (
                    <span className="ms-auto hidden items-center gap-0.5 sm:inline-flex">
                      {hotKey.map((key, index) => (
                        <kbd
                          key={index}
                          className="rounded bg-black/15 px-1.5 py-0.5 text-[13px] leading-none font-medium"
                        >
                          {key.display}
                        </kbd>
                      ))}
                    </span>
                  )}
                </button>
              )}
              <Link href="#topics" className={`${buttonBase} border border-fd-border hover:bg-fd-accent`}>
                Browse topics
              </Link>
            </div>

            <ul
              className={`mt-8 grid grid-cols-3 gap-4 sm:mt-10 sm:flex sm:flex-wrap sm:gap-x-12 sm:gap-y-6 ${fadeIn[360]}`}
            >
              {facts.map(({ value, label }) => (
                <li key={label} className="flex flex-col">
                  <span className="text-[28px] font-semibold tracking-tight sm:text-3xl">{value}</span>
                  <span className="mt-1 text-sm text-fd-muted-foreground">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative pb-8 lg:col-span-6 lg:pb-0">
            <div
              aria-hidden="true"
              className={`h-56 overflow-hidden sm:h-72 lg:absolute lg:inset-0 lg:h-auto ${fadeIn[240]} hover:[&_ul]:[animation-play-state:paused] ${wallPaused ? '[&_ul]:[animation-play-state:paused]' : ''}`}
              style={{
                maskImage: 'linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)',
              }}
            >
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {wallColumns.map((column, columnIndex) => (
                  <ul
                    key={columnIndex}
                    className={`flex flex-col ${
                      columnIndex === 0
                        ? 'motion-safe:animate-[home-wall-up_50s_linear_infinite]'
                        : 'motion-safe:animate-[home-wall-down_64s_linear_-20s_infinite]'
                    }`}
                  >
                    {/* the list is drawn twice so the drift can loop without a jump */}
                    {[0, 1].map((copy) =>
                      column.map((shot) => (
                        <li key={`${copy}-${shot.src}`} className="pb-3 sm:pb-4">
                          <Shot shot={shot} />
                        </li>
                      )),
                    )}
                  </ul>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setWallPaused((paused) => !paused)}
              aria-label={wallPaused ? 'Play the screenshot wall' : 'Pause the screenshot wall'}
              className={`absolute top-3 right-3 flex size-11 items-center justify-center rounded-full border bg-fd-background/80 text-fd-muted-foreground backdrop-blur transition-colors hover:text-fd-foreground motion-reduce:hidden lg:top-auto lg:right-4 lg:bottom-6 ${focusRing}`}
            >
              {wallPaused ? <IconPlayerPlay size={18} aria-hidden /> : <IconPlayerPause size={18} aria-hidden />}
            </button>
          </div>
        </div>
      </section>

      <section id="topics" className="scroll-mt-14">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 xl:px-0">
          <h2 className="text-3xl font-semibold tracking-tight">Browse by topic</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-fd-foreground/80">
            Each topic holds a set of pages that list the links by what they do.
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map(({ title, description, href, Icon, color }) => (
              <li key={href}>
                <Link href={href} className={`${cardLink} h-full`}>
                  <div className="flex items-center gap-3">
                    <TopicIcon Icon={Icon} color={color} />
                    <h3 className="text-lg font-medium">{title}</h3>
                    <IconArrowRight
                      size={18}
                      aria-hidden
                      className="ms-auto shrink-0 text-fd-muted-foreground transition-transform duration-150 group-hover:translate-x-[3px]"
                    />
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-fd-foreground/80">{description}</p>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col gap-4 rounded-xl border bg-fd-card p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
            <div aria-hidden="true" className="size-12 shrink-0 overflow-hidden rounded-full">
              <BoringAvatar
                size={48}
                name="Reemo Mitchell"
                variant="beam"
                colors={['#92A1C6', '#146A7C', '#F0AB3D', '#C271B4', '#C20D90']}
              />
            </div>
            <div>
              <h3 className="text-lg font-medium">About Reeodev</h3>
              <p className="mt-1 text-base leading-relaxed text-fd-foreground/80">
                Maintained by Reemo Mitchell. Open source: read the source or report a broken link on GitHub.
              </p>
              <p className="mt-1 text-[13px] text-fd-muted-foreground">
                Screenshots and product names belong to the sites shown.
              </p>
            </div>
            <a
              href={repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonBase} shrink-0 border border-fd-border hover:bg-fd-accent sm:ms-auto`}
            >
              <IconBrandGithub size={20} aria-hidden />
              View on GitHub
              <IconArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

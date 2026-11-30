'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, LayoutDashboard, Server, Smartphone } from 'lucide-react';
import Heading from '@/components/ui/Heading';
import LivePreview from '@/components/ui/LivePreview';
import { STARTUP } from '@/lib/constants';
import { RESUME } from '@/lib/resume';

const job = RESUME.experience[0];

const METRICS = [
  { value: '131', label: 'REST endpoints shipped' },
  { value: '1,000+', label: 'backend tests' },
  { value: '100+', label: 'front-end test files' },
  { value: '3', label: 'CI pipelines' },
];

const APPS = [
  {
    Icon: LayoutDashboard,
    name: 'Admin dashboard',
    stack: 'React · Vite · Tailwind',
    text: 'The web dashboard schools use to run the platform.',
  },
  {
    Icon: Smartphone,
    name: 'Parent & driver app',
    stack: 'React Native (Expo)',
    text: 'Driver trip flow with a stop sheet, a speed lock above 10 km/h and offline handling.',
  },
  {
    Icon: Server,
    name: 'Backend',
    stack: 'FastAPI · Supabase PostgreSQL',
    text: 'Phone-OTP auth, Row-Level Security, live bus updates via Realtime, push alerts via FCM.',
  },
];

export default function NowBuilding() {
  return (
    <section id="startup" className="section-shell">
      <div className="section-container">
        <Heading
          eyebrow="Now building"
          title={
            <>
              {STARTUP.name}: not just where the bus is,{' '}
              <span className="text-hl">where your child is.</span>
            </>
          }
          lede={`${job.role} at ${STARTUP.company} since ${job.dates.split(' –')[0]}. I lead a 4-member engineering team building a school-bus journey safety platform across three apps.`}
        />

        <div className="grid gap-3 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-3"
          >
            <LivePreview url={STARTUP.url} poster="/previews/baalkavach.png" title={STARTUP.name} />
          </motion.div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-2">
            {METRICS.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: 0.06 * i }}
                className="tile flex flex-col justify-end p-5"
              >
                <p className="font-display text-4xl font-bold tracking-tight text-fg">{m.value}</p>
                <p className="mt-1 text-sm text-muted">{m.label}</p>
              </motion.div>
            ))}
            <a
              href={STARTUP.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tile tile-hover group col-span-2 flex items-center justify-between gap-4 bg-accent p-5"
            >
              <span>
                <span className="block font-display text-xl font-bold text-ink">{STARTUP.domain}</span>
                <span className="text-sm text-ink/75">See the product</span>
              </span>
              <ArrowUpRight
                size={24}
                className="text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {APPS.map(({ Icon, name, stack, text }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: 0.08 * i }}
              className="tile p-6"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full border border-line text-hl">
                <Icon size={20} />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-fg">{name}</h3>
              <p className="mt-1 font-mono text-xs text-subtle">{stack}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

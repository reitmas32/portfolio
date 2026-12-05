import { useEffect, useRef, useState } from 'react';

const LINES = [
  { t: '$ whoami', c: 'text-ink-50' },
  { t: 'rafael-zamora · full stack dev', c: 'text-ink-400' },
  { t: '$ cat stack.yaml', c: 'text-ink-50' },
  { t: 'backend:  [go, python, rust]', c: 'text-ink-300' },
  { t: 'frontend: [typescript, react, flutter]', c: 'text-ink-300' },
  { t: 'infra:    [docker, aws, dokploy]', c: 'text-ink-300' },
  { t: '$ git push origin main', c: 'text-ink-50' },
  { t: '✓ ci passed · deployed', c: 'text-ink-200' },
];

/** Ventana de terminal en 3D con efecto parallax al mover el mouse. */
export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = LINES.reduce((n, l) => n + l.t.length, 0);
    if (reduce) {
      setTyped(total);
      return;
    }
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setTyped(n);
      if (n >= total) window.clearInterval(id);
    }, 38);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      setTilt({ x, y });
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  let remaining = typed;
  const rendered = LINES.map((line) => {
    const shown = line.t.slice(0, Math.max(0, remaining));
    remaining -= line.t.length;
    return { ...line, shown, done: remaining >= 0 };
  });
  const activeIdx = rendered.findIndex((l) => !l.done);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[520px]" style={{ perspective: '1200px' }}>
      {/* Halo */}
      <div className="absolute inset-[-15%] -z-10 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.09),transparent_62%)]" />

      <div
        className="transition-transform duration-300 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateY(${-14 + tilt.x * 16}deg) rotateX(${8 - tilt.y * 12}deg)`,
        }}
      >
        {/* Tarjeta trasera */}
        <div
          className="absolute -top-8 right-0 h-40 w-56 sm:-right-6 rounded-xl border border-ink-700 bg-ink-850/80 p-4 font-mono text-[11px] text-ink-500 shadow-2xl"
          style={{ transform: 'translateZ(-80px)' }}
          aria-hidden="true"
        >
          <p>func main() {'{'}</p>
          <p className="pl-4">srv := api.New()</p>
          <p className="pl-4">srv.Run(":8080")</p>
          <p>{'}'}</p>
        </div>

        {/* Terminal */}
        <div
          className="relative overflow-hidden rounded-xl border border-ink-600 bg-ink-950 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)]"
          style={{ transform: 'translateZ(40px)' }}
        >
          <div className="flex items-center gap-2 border-b border-ink-800 bg-ink-900 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-ink-500" />
            <span className="h-3 w-3 rounded-full bg-ink-600" />
            <span className="h-3 w-3 rounded-full bg-ink-700" />
            <span className="ml-3 font-mono text-xs text-ink-500">~/rafa — zsh</span>
          </div>
          <pre className="min-h-[260px] p-5 font-mono text-[13px] leading-7 sm:text-sm" aria-label="Terminal con mi stack">
            {rendered.map((l, i) =>
              i <= (activeIdx === -1 ? LINES.length : activeIdx) ? (
                <div key={i} className={l.c}>
                  {l.shown}
                  {i === activeIdx && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-ink-50" />}
                </div>
              ) : null,
            )}
            {activeIdx === -1 && (
              <div className="text-ink-50">
                $ <span className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-ink-50" />
              </div>
            )}
          </pre>
        </div>

        {/* Chip flotante */}
        <div
          className="absolute -bottom-6 left-3 rounded-lg sm:-left-6 border border-ink-600 bg-ink-50 px-4 py-2 font-mono text-xs font-semibold text-ink-950 shadow-xl"
          style={{ transform: 'translateZ(90px)' }}
        >
          ● deploy: ok
        </div>
      </div>
    </div>
  );
}

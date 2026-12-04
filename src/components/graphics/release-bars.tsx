import * as motion from "motion/react-client";

import { RELEASES } from "@/content/changelog";

const KIND_STYLE = {
  New: "bg-azure",
  Improved: "bg-ink",
  Fixed: "border border-ink/50 bg-paper",
} as const;

/** One column per release, one square per change, oldest on the left. */
export function ReleaseBars() {
  const releases = [...RELEASES].reverse();
  return (
    <section aria-label="Changes per release" className="pad border-line border-t py-8">
      <div className="flex items-end gap-6">
        {releases.map((r, col) => (
          <div key={r.version} className="flex flex-col items-center gap-2">
            <div className="flex flex-col-reverse gap-1">
              {r.changes.map((c, i) => (
                <motion.i
                  key={c.text}
                  title={c.text}
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: col * 0.07 + i * 0.05 }}
                  className={`block size-4 ${KIND_STYLE[c.kind]}`}
                />
              ))}
            </div>
            <span className="text-graphite font-mono text-xs">{r.version}</span>
          </div>
        ))}
        <ul className="text-graphite ml-auto grid gap-1.5 text-xs">
          {Object.entries(KIND_STYLE).map(([kind, style]) => (
            <li key={kind} className="flex items-center gap-2">
              <i className={`size-3 ${style}`} />
              {kind}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

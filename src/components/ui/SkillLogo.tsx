/* eslint-disable @next/next/no-img-element -- small remote SVG logos; next/image does not optimize SVG */

// skillicons.dev draws each logo on its own dark rounded tile.
const SKILLICONS: Record<string, string> = {
  Java: 'java',
  Python: 'py',
  TypeScript: 'ts',
  JavaScript: 'js',
  C: 'c',
  SQL: 'mysql',
  'React.js': 'react',
  React: 'react',
  'React Native (Expo)': 'react',
  HTML5: 'html',
  HTML: 'html',
  CSS3: 'css',
  CSS: 'css',
  'Tailwind CSS': 'tailwind',
  Vite: 'vite',
  FastAPI: 'fastapi',
  Flask: 'flask',
  Supabase: 'supabase',
  PostgreSQL: 'postgres',
  MySQL: 'mysql',
  'GitHub Actions (CI/CD)': 'githubactions',
  Docker: 'docker',
  Git: 'git',
  Linux: 'linux',
  Maven: 'maven',
  'Scikit-learn': 'sklearn',
  'REST APIs': 'postman',
};

// Simple Icons (brand colour) for logos skillicons lacks; shown on a white tile.
const SIMPLE_ICONS: Record<string, string> = {
  Pandas: 'pandas',
  NumPy: 'numpy',
  pytest: 'pytest',
  Render: 'render',
  'JWT Auth': 'jsonwebtokens',
  SQLAlchemy: 'sqlalchemy',
  Pydantic: 'pydantic',
};

function monogram(name: string) {
  const words = name.replace(/\(.*?\)/g, '').trim().split(/\s+/);
  return (words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2)).toUpperCase();
}

/** The logo for a skill name from the resume, as a rounded square of `size` px. */
export default function SkillLogo({ name, size = 20 }: { name: string; size?: number }) {
  const box = { width: size, height: size };
  const radius = Math.round(size * 0.22);

  if (SKILLICONS[name]) {
    return (
      <img
        src={`https://skillicons.dev/icons?i=${SKILLICONS[name]}`}
        alt=""
        aria-hidden
        width={size}
        height={size}
        loading="lazy"
        className="shrink-0"
        style={{ ...box, borderRadius: radius }}
      />
    );
  }

  if (SIMPLE_ICONS[name]) {
    return (
      <span
        aria-hidden
        className="grid shrink-0 place-items-center bg-white ring-1 ring-black/10"
        style={{ ...box, borderRadius: radius }}
      >
        <img
          src={`https://cdn.simpleicons.org/${SIMPLE_ICONS[name]}`}
          alt=""
          width={Math.round(size * 0.62)}
          height={Math.round(size * 0.62)}
          loading="lazy"
        />
      </span>
    );
  }

  // Concepts without a logo (RAG, Embeddings, pgvector...) get a matching monogram tile.
  return (
    <span
      aria-hidden
      className="grid shrink-0 place-items-center bg-accent font-mono font-bold text-ink"
      style={{ ...box, borderRadius: radius, fontSize: Math.max(8, Math.round(size * 0.36)) }}
    >
      {monogram(name)}
    </span>
  );
}

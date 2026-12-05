import type { ReactNode } from 'react';
import { Award, ArrowUpRight, CodeXml, Cpu, Sparkles, Database } from 'lucide-react';
import {
  skillsData,
  certifiedSkillsMap,
  type SkillCategory,
} from '../data/mockData';
import { useRole, type Role } from '../context/RoleContext';

interface CategoryMeta {
  id: SkillCategory;
  label: string;
  subtitle: string;
  icon: ReactNode;
}

const CATEGORIES: CategoryMeta[] = [
  {
    id: 'sde-webd',
    label: 'SDE & Web Dev',
    subtitle: 'Full-Stack · APIs · Databases · DevOps',
    icon: <CodeXml className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />,
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    subtitle: 'Deep Learning · Computer Vision · Edge AI',
    icon: <Cpu className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />,
  },
  {
    id: 'genai',
    label: 'Generative AI & LLMs',
    subtitle: 'Local & Cloud LLMs · RAG · NLP',
    icon: <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />,
  },
  {
    id: 'data-science',
    label: 'Data Science & Analytics',
    subtitle: 'Data Pipelines · Modeling · Spatial & SQL',
    icon: <Database className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />,
  },
];

const ROLES: { id: Role; label: string }[] = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'ai-ml', label: 'AI & Machine Learning' },
  { id: 'genai', label: 'Generative AI & LLMs' },
  { id: 'data-science', label: 'Data Science & Analytics' },
  { id: 'sde-webd', label: 'SDE & Web Dev' },
];

const MARQUEE_ICONS = [
  { icon: 'devicon-python-plain', name: 'Python' },
  { icon: 'devicon-cplusplus-plain', name: 'C++' },
  { icon: 'devicon-typescript-plain', name: 'TypeScript' },
  { icon: 'devicon-javascript-plain', name: 'JavaScript' },
  { icon: 'devicon-react-original', name: 'React.js' },
  { icon: 'devicon-nextjs-plain', name: 'Next.js' },
  { icon: 'devicon-vitejs-plain', name: 'Vite' },
  { icon: 'devicon-nodejs-plain', name: 'Node.js' },
  { icon: 'devicon-express-original', name: 'Express.js' },
  { icon: 'devicon-fastapi-plain', name: 'FastAPI' },
  { icon: 'devicon-kotlin-plain', name: 'Kotlin' },
  { icon: 'devicon-android-plain', name: 'Android' },
  { icon: 'devicon-gradle-original', name: 'Gradle' },
  { icon: 'devicon-php-plain', name: 'PHP' },
  { icon: 'devicon-qt-original', name: 'PyQt6' },
  { icon: 'devicon-threejs-original', name: 'Three.js' },
  { icon: 'devicon-html5-plain', name: 'HTML5' },
  { icon: 'devicon-css3-plain', name: 'CSS3' },
  { icon: 'devicon-tailwindcss-plain', name: 'Tailwind CSS' },
  { icon: 'devicon-bootstrap-plain', name: 'Bootstrap' },
  { icon: 'devicon-postgresql-plain', name: 'PostgreSQL' },
  { icon: 'devicon-mongodb-plain', name: 'MongoDB' },
  { icon: 'devicon-mysql-plain', name: 'MySQL' },
  { icon: 'devicon-sqlite-plain', name: 'SQLite' },
  { icon: 'devicon-redis-plain', name: 'Redis' },
  { icon: 'devicon-sqlalchemy-plain', name: 'SQLAlchemy' },
  { icon: 'devicon-supabase-plain', name: 'Supabase' },
  { icon: 'devicon-docker-plain', name: 'Docker' },
  { icon: 'devicon-nginx-original', name: 'Nginx' },
  { icon: 'devicon-pytest-plain', name: 'Pytest' },
  { icon: 'devicon-git-plain', name: 'Git' },
  { icon: 'devicon-github-original', name: 'GitHub' },
  { icon: 'devicon-googlecloud-plain', name: 'Google Cloud' },
  { icon: 'devicon-azure-plain', name: 'Microsoft Azure' },
  { icon: 'devicon-pytorch-original', name: 'PyTorch' },
  { icon: 'devicon-tensorflow-original', name: 'TensorFlow' },
  { icon: 'devicon-scikitlearn-plain', name: 'Scikit-learn' },
  { icon: 'devicon-pandas-plain', name: 'Pandas' },
  { icon: 'devicon-numpy-plain', name: 'NumPy' },
  { icon: 'devicon-opencv-plain', name: 'OpenCV' },
  { icon: 'devicon-vscode-plain', name: 'VS Code' },
  { icon: 'devicon-jupyter-plain', name: 'Jupyter' },
];

export default function Skills() {
  const { currentRole, setCurrentRole } = useRole();

  const visibleCategories = currentRole === 'all'
    ? CATEGORIES
    : CATEGORIES.filter((cat) => cat.id === currentRole);

  const uniqueSkillCount = new Set(
    visibleCategories.flatMap((cat) => skillsData[cat.id])
  ).size;

  return (
    <section id="skills" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>

      {/* Section Header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Tech Stack</div>
        <h2 className="section-title">Technical Arsenal</h2>
        <div className="section-underline"></div>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1rem', marginTop: '-2rem' }}>Tools, frameworks, and technologies I work with.</p>
      </div>

      {/* Tech Stack Marquee */}
      <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', marginTop: '0.5rem', padding: '3.25rem 0 1.5rem 0' }}>
        <div className="marquee-track" style={{ gap: '4rem' }}>
          {[1, 2].map((group) => (
            <div key={group} style={{ display: 'flex', gap: '4rem', alignItems: 'center' }}>
              {MARQUEE_ICONS.map((tech, i) => (
                <div key={`${group}-${i}`} className="skill-icon-wrap" title={tech.name}>
                  <div className="skill-icon">
                    <i className={`${tech.icon} colored`}></i>
                  </div>
                  <div className="skill-tooltip">{tech.name}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Role-Filtered Skill Matrix (from skillsData) */}
      <div className="skills-matrix-wrap">
        <div className="skills-matrix-header">
          <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-gray-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
            <span>Categorized Skill Matrix</span>
          </div>
          <div className="skills-count-pill font-mono text-xs text-cyan-400 bg-cyan-950/30 border border-cyan-500/20 rounded-full">
            Showing {visibleCategories.length} of {CATEGORIES.length} categories · {uniqueSkillCount} skills
          </div>
        </div>

        {/* Interactive Role Filtering Tabs (synced with RoleContext) */}
        <div className="skills-filter-row" role="group" aria-label="Filter skills by discipline">
          {ROLES.map((role) => (
            <button
              key={role.id}
              type="button"
              onClick={() => setCurrentRole(role.id)}
              aria-pressed={currentRole === role.id}
              className={`skills-filter-btn ${
                currentRole === role.id
                  ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                  : 'bg-white/[0.03] text-gray-400 border border-white/10 hover:bg-white/[0.07] hover:text-white'
              }`}
            >
              {role.label}
            </button>
          ))}
        </div>

        {/* Visual Legend */}
        <div className="skills-legend">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-400">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400/70" />
              <span>Core &amp; Domain Skills</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
              <span className="skills-cert-badge">Cert</span>
              <span>Certification-backed (click tag to view credential)</span>
            </span>
          </div>
          <a
            href="#honours"
            className="text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            All verified certificates ↓
          </a>
        </div>

        {/* Categorized Skills Grid */}
        <div className={`grid grid-cols-1 ${visibleCategories.length > 1 ? 'md:grid-cols-2' : ''} gap-6`}>
          {visibleCategories.map((category) => {
            const skills = skillsData[category.id];
            const certCount = skills.filter((skill) => Boolean(certifiedSkillsMap[skill])).length;

            return (
              <div key={category.id} className="skills-category-card">
                <div className="skills-category-header">
                  <div>
                    <div className="flex items-center gap-2">
                      {category.icon}
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        {category.label}
                      </h3>
                    </div>
                    <p className="text-xs font-mono text-gray-500" style={{ marginTop: '0.25rem' }}>
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="skills-category-meta-pill font-mono text-[11px] text-cyan-300 bg-cyan-950/30 border border-cyan-500/20">
                      {skills.length} skills
                    </span>
                    {certCount > 0 && (
                      <span className="skills-category-meta-pill font-mono text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/25">
                        {certCount} cert-backed
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {skills.map((skill) => {
                    const cert = certifiedSkillsMap[skill];
                    if (cert) {
                      return (
                        <a
                          key={`${category.id}-${skill}`}
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="skills-tag-cert group"
                          title={`Certification-backed (${cert.issuer}: ${cert.name}) — Click to verify`}
                          aria-label={`${skill} — Certification-backed via ${cert.issuer}: ${cert.name}. Opens verified certificate in a new tab.`}
                        >
                          <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                          <span>{skill}</span>
                          <span className="skills-cert-badge">Cert</span>
                          <ArrowUpRight
                            className="w-3 h-3 text-amber-400/75 group-hover:text-amber-300 transition-colors shrink-0"
                            aria-hidden="true"
                          />
                          <span role="tooltip" className="skills-cert-tooltip">
                            <span className="text-amber-300 font-semibold">Certification-backed</span>
                            <span className="text-white/30"> · </span>
                            <span>{cert.issuer}: {cert.name}</span>
                          </span>
                        </a>
                      );
                    }

                    return (
                      <span key={`${category.id}-${skill}`} className="skills-tag">
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}

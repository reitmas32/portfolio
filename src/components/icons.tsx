import type { IconType } from 'react-icons';
import {
  SiAstro,
  SiCplusplus,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGo,
  SiLinux,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiRust,
  SiTerraform,
  SiTypescript,
  SiX,
} from 'react-icons/si';
import { FaAws, FaLinkedinIn } from 'react-icons/fa';

export const skillIcons: Record<string, IconType> = {
  Go: SiGo,
  Python: SiPython,
  Rust: SiRust,
  TypeScript: SiTypescript,
  'C++': SiCplusplus,
  Flutter: SiFlutter,
  React: SiReact,
  Astro: SiAstro,
  FastAPI: SiFastapi,
  Django: SiDjango,
  PostgreSQL: SiPostgresql,
  Redis: SiRedis,
  Docker: SiDocker,
  AWS: FaAws,
  Terraform: SiTerraform,
  Linux: SiLinux,
  Git: SiGit,
  GitHub: SiGithub,
};

/** Color de marca que aparece solo en hover (en reposo todo es gris). */
export const brandColors: Record<string, string> = {
  Go: '#00ADD8',
  Python: '#FFD43B',
  Rust: '#DEA584',
  TypeScript: '#3178C6',
  'C++': '#659AD2',
  Flutter: '#54C5F8',
  React: '#61DAFB',
  Astro: '#FF5D01',
  FastAPI: '#009688',
  Django: '#44B78B',
  PostgreSQL: '#699ECA',
  Redis: '#FF4438',
  Docker: '#2496ED',
  AWS: '#FF9900',
  Terraform: '#844FBA',
  Linux: '#FCC624',
  Git: '#F05032',
  GitHub: '#FAFAFA',
  'GitHub Actions': '#2088FF',
  Gin: '#00ADD8',
  RabbitMQ: '#FF6600',
  WebSockets: '#C9C9C9',
  Embeddings: '#A78BFA',
  Auth: '#22C55E',
  Infraestructura: '#38BDF8',
  Liderazgo: '#F59E0B',
  Comunidad: '#F472B6',
  // redes
  github: '#FAFAFA',
  linkedin: '#0A66C2',
  x: '#FAFAFA',
};

export const socialIcons: Record<string, IconType> = {
  github: SiGithub,
  linkedin: FaLinkedinIn,
  x: SiX,
};

export function Icon({ name, set, className }: { name: string; set: 'skill' | 'social'; className?: string }) {
  const Cmp = (set === 'skill' ? skillIcons : socialIcons)[name];
  return Cmp ? <Cmp className={className} aria-hidden="true" /> : null;
}

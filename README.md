# Portfolio — Rafael Zamora

Portafolio personal hecho con **Astro**, **React** y **Tailwind CSS**, en blanco, negro y escala de grises.
Diseño inspirado en [Developer's Portfolio Landing Page](https://dribbble.com/shots/16075179-Developer-s-Portfolio-Landing-Page).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Editar contenido

Todo el texto (proyectos, experiencia, skills, redes, correo) vive en `src/data/site.ts`.

## Estructura

- `src/pages/index.astro`: arma la página
- `src/components/`: secciones (`Hero`, `About`, `Projects`, `Skills`, `Experience`, `Contact`)
- Componentes React interactivos: `Header` (menú), `HeroScene` (terminal 3D), `Projects` (carrusel), `ContactForm`
- `src/styles/global.css`: paleta en grises (`ink-*`), marco degradado y cubos 3D

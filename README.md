# Portafolio personal — Argenis Alain Gustavo Padilla Córdoba

Portafolio web personal en Jekyll, publicado con GitHub Pages en
<https://argenispadill.github.io>.

Repo: `ArgenisPadill/ArgenisPadill.github.io`, rama `main`.

## Qué es y qué no es

Este portafolio **no es una copia del CV**. El CV afirma y pasa el ATS;
el portafolio prueba con estudios de caso: problema, responsabilidad
personal, decisiones y compromisos, resultados cuantificados y reflexión.

Todos los datos vienen del CV Maestro
(`workspace/goals/conseguir-un-trabajo-nuevo-de-preferencia-remoto/files/cv-maestro-base-de-datos.md`)
y de la nota técnica de Geek del 2026-11-19. No se inventan
certificaciones, niveles de inglés ni metodologías.

Reglas que se aplican en todo el sitio:

- Sin certificaciones verificadas: no se listan PMP, Scrum, ITIL ni otras.
- Inglés: comprensión lectora y escrita, sin conversación hablada,
  sin certificación.
- Experiencia remota formal: no hay. La única experiencia de trabajo
  remoto fue en SESVER durante la pandemia, por VPN.
- Forma de trabajo: por fases y por tareas (ciclos operativos de 10 días
  en SESVER; 3–4 tareas por semana por persona en Registro Civil).
  No se usan nombres de metodologías que Argenis no usó.
- SineOS, Xalapa Events y Learn English se presentan como proyecto
  personal / home lab / académico. Nunca como producción empresarial,
  ni como trabajo con cliente, ni como producto comercial.
- No se publican el domicilio completo ni la fecha de nacimiento.

## Estructura

```text
_config.yml            Configuración, tema minima, colección projects
index.md               Inicio: presentación, métricas, casos destacados
about.md               Sobre mí, forma de trabajar, educación y formación
projects.md            Todos los estudios de caso + otros proyectos
experience.md          Línea de experiencia (de más reciente a más antigua)
contact.md             Contacto
_layouts/              default.html, home.html, project.html
_includes/             header.html, footer.html, project-card.html
_projects/             Un archivo Markdown por estudio de caso
_data/                 skills.yml, experience.yml
assets/css/main.scss   Estilos sobre el tema minima (temas claro/oscuro)
assets/js/theme.js     Interruptor claro/oscuro (localStorage)
assets/images/         Foto de perfil del hero
assets/files/          Aquí va el CV en PDF cuando Argenis lo apruebe
```

## Diseño visual — B "Clara corporativa" con modo oscuro (4 dic 2026)

Claro corporativo por defecto; el botón del header cambia a oscuro.
Paleta de Sine: azul #1B6B7A, carbón #0F3D47, naranja solo para
acciones principales. Foto de perfil en `assets/images/profile.jpg`
(240x240 px, copia de `workspace/profile-images/`; una foto más
grande se vería mejor en el hero). El tema se guarda en
localStorage (`portfolio-theme`); sin preferencia guardada se usa
`prefers-color-scheme` del sistema. Sin plugins nuevos, sin
dependencias externas: solo CSS propio y `assets/js/theme.js`.

## Cómo probar en local

Requisitos: Ruby, Bundler y Jekyll
(ver <https://docs.github.com/es/pages/setting-up-a-github-pages-site-with-jekyll>).

```bash
bundle install
bundle exec jekyll serve
```

El sitio queda en <http://localhost:4000>.

## Cómo publicar

1. Copiar estos archivos a la rama `main` del repo
   `ArgenisPadill/ArgenisPadill.github.io`.
2. En el repo: Settings → General → Default branch: `main`.
3. En el repo: Settings → Pages → Build and deployment →
   Source: Deploy from a branch → Branch: `main`, Folder: `/ (root)`.
4. El sitio queda en <https://argenispadill.github.io>.

## CV en PDF

`assets/files/cv.pdf` **no existe todavía a propósito**: no se inventa un
PDF de CV. Cuando Argenis apruebe el CV que se ofrece para descargar,
se guarda ahí con ese nombre y los enlaces del sitio empiezan a funcionar.
Ver `assets/files/README.md`.

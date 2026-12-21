# Política central de Renovate de GUNDO

Este repositorio define el comportamiento común de Renovate para los repositorios activos de GUNDO.

La política prioriza tres objetivos:

- los avisos de seguridad abren PR en la siguiente corrida de Renovate, sin esperar la ventana semanal ni los 3 días de `minimumReleaseAge`, y sin mergear solos. Conservan los grupos de lockstep (NestJS, OpenTelemetry, Vite…) para no romper peers, y `scripts/comprobar-politica.mjs` lo comprueba en CI;
- las actualizaciones rutinarias se agrupan y se ejecutan una vez por semana;
- los cambios mayores requieren aprobación explícita desde el Dependency Dashboard.

Los repositorios de la organización adoptan `default.json` automáticamente al incorporarse a Renovate. Los repositorios personales de JP lo heredan mediante `jplannnou/renovate-config`.

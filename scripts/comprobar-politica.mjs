// Guarda de la política: los avisos de seguridad deben abrir PR y respetar los grupos de lockstep.
import fs from 'node:fs';

const config = JSON.parse(fs.readFileSync(new URL('../default.json', import.meta.url), 'utf8'));
const errores = [];
const vuln = config.vulnerabilityAlerts ?? {};

if (vuln.enabled !== true) errores.push('vulnerabilityAlerts.enabled debe ser true');
if ('schedule' in vuln) errores.push('vulnerabilityAlerts no debe tener schedule: un aviso no espera la ventana semanal');
if (vuln.minimumReleaseAge) errores.push('vulnerabilityAlerts no debe esperar minimumReleaseAge');
if (vuln.automerge === true) errores.push('vulnerabilityAlerts no debe mergear solo');

const grupos = new Set((vuln.packageRules ?? []).map((r) => r.groupName).filter(Boolean));
for (const g of ['nestjs (familia completa)', 'opentelemetry (familia completa)', 'vite (familia completa)']) {
  if (!grupos.has(g)) errores.push(`falta el grupo de lockstep «${g}» en vulnerabilityAlerts`);
}

if (errores.length) {
  for (const e of errores) console.error(`::error::${e}`);
  process.exit(1);
}
console.log(`Política correcta: avisos activos y ${grupos.size} grupos de lockstep.`);

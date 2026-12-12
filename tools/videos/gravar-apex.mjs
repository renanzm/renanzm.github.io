// APEX ARMORY: painel → quadro da bancada (arrasta uma OS) → OS → relatório técnico.
// Roda numa cópia dos dados de demonstração (apex-demo.mjs); os dados reais da oficina não são lidos.
import { join } from 'node:path';
import { abrirEdge, montarVideo } from './gravador.mjs';
import { subirApex } from './apex-demo.mjs';
import { SAIDA, TEMP, espera, poster } from './config.mjs';

const app = await subirApex(8790);
try {
  const b = await abrirEdge({ perfil: join(TEMP, 'perfil-apex'), porta: 9401, cookies: [app.staff] });
  await b.ir(`${app.base}/painel`, 2500);
  await b.mover(980, 620, 10);
  await b.mover(980, 620, 10);
  await b.gravar();

  // 1. Painel: passa pelo gráfico de faturamento e abre o quadro da bancada
  await espera(700);
  await b.mover(760, 480, 900);
  await b.mover(1220, 470, 800);
  await espera(400);
  const quadro = await b.centro('a, button', 'Quadro da bancada');
  await b.mover(quadro.x, quadro.y, 800);
  await espera(150);
  await b.clicar();
  await espera(1500);

  // 2. Quadro: arrasta a OS do Lucas da bancada para "Pronto"
  const cartao = await b.avaliar(`(() => { const c = [...document.querySelectorAll('[data-drop="bancada"] .kcard')].find(e => e.textContent.includes('Lucas Andrade')); const r = c.getBoundingClientRect(); return { x: r.left + r.width * 0.45, y: r.top + 40 }; })()`);
  const destino = await b.avaliar(`(() => { const r = document.querySelector('[data-drop="pronto"]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.bottom - 60 }; })()`);
  await b.mover(cartao.x, cartao.y, 900);
  await espera(250);
  await b.arrastar(destino.x, destino.y, 1300);
  await espera(1300);

  // 3. Abre a OS da Carla, que já está pronta
  const carla = await b.avaliar(`(() => { const c = [...document.querySelectorAll('[data-drop="pronto"] .kcard')].find(e => e.textContent.includes('Carla Mendes')); const r = c.getBoundingClientRect(); return { x: r.left + r.width * 0.5, y: r.top + 60 }; })()`);
  await b.mover(carla.x, carla.y, 900);
  await espera(200);
  await b.clicar();
  await espera(1700);

  // 4. Relatório técnico com a prévia do PDF
  const aba = await b.centro('a, button, [role="tab"]', 'Relatório técnico');
  await b.mover(aba.x, aba.y, 800);
  await espera(150);
  await b.clicar();
  await espera(1500);
  await b.mover(1100, 560, 1400);
  await espera(1600);

  const quadros = await b.parar();
  b.fechar();
  const video = join(SAIDA, 'apex-armory.mp4');
  const dur = montarVideo(quadros, video, { pasta: join(TEMP, 'quadros-apex'), cortarInicio: 0.2, velocidade: 1.25, minimo: 13 });
  poster(video, join(SAIDA, 'apex-armory.webp'), 0.8);
  console.log(`apex-armory: ${dur.toFixed(1)} s`);
} finally {
  app.parar();
}

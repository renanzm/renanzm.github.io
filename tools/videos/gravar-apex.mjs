// APEX ARMORY: painel → tema claro (com a tinta) → quadro da bancada (arrasta uma OS) → OS →
// relatório técnico → tema escuro, que é como o vídeo começa.
// Roda numa cópia dos dados de demonstração (apex-demo.mjs); os dados reais da oficina não são lidos.
import { join } from 'node:path';
import { abrirEdge, montarVideo } from './gravador.mjs';
import { subirApex } from './apex-demo.mjs';
import { SAIDA, TEMP, espera, poster } from './config.mjs';

const VELOCIDADE = 1.25; // do vídeo inteiro, menos a tinta
const LENTO = 0.25; // velocidade da tinta durante a captura, para o screencast pegar todos os quadros

const app = await subirApex(8790);
try {
  const b = await abrirEdge({ perfil: join(TEMP, 'perfil-apex'), porta: 9401, cookies: [app.staff] });
  await b.ir(`${app.base}/painel`, 2500);
  // O tema novo se espalha como tinta a partir do botão do topo, em 1 s. A tinta é gravada em
  // câmera lenta e volta à velocidade real na montagem (noRitmo)
  const tintas = [];
  const trocarTema = async (tema) => {
    const botao = await b.centro('[data-theme-toggle]');
    await b.mover(botao.x, botao.y, 800);
    await espera(200);
    await b.cdp('Animation.setPlaybackRate', { playbackRate: LENTO });
    const inicio = Date.now() / 1000;
    await b.clicar();
    await espera(1000 / LENTO + 300);
    tintas.push([inicio, Date.now() / 1000]);
    await b.cdp('Animation.setPlaybackRate', { playbackRate: 1 });
    await espera(700);
    const atual = await b.avaliar('document.documentElement.dataset.theme');
    if (atual !== tema) throw new Error(`o tema não trocou: ${atual}`);
  };
  const noRitmo = (t) => tintas.reduce((r, [inicio, fim]) => r - Math.max(0, Math.min(t, fim) - inicio) * (1 - LENTO * VELOCIDADE), t);
  await b.cdp('Animation.enable');
  await b.mover(980, 620, 10);
  await b.mover(980, 620, 10);
  await b.gravar();

  // 1. Painel: passa pelo gráfico de faturamento, troca para o tema claro e abre o quadro da bancada
  await espera(700);
  await b.mover(760, 480, 900);
  await espera(200);
  await trocarTema('light');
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
  await b.mover(1100, 560, 1000);
  await espera(700);

  // 5. Volta para o tema escuro: o relatório acompanha
  await trocarTema('dark');
  await espera(900);

  const quadros = (await b.parar()).map((q) => ({ ...q, t: noRitmo(q.t) }));
  b.fechar();
  const video = join(SAIDA, 'apex-armory.mp4');
  const dur = montarVideo(quadros, video, { pasta: join(TEMP, 'quadros-apex'), cortarInicio: 0.2, velocidade: VELOCIDADE, minimo: 16 });
  poster(video, join(SAIDA, 'apex-armory.webp'), 0.8);
  console.log(`apex-armory: ${dur.toFixed(1)} s`);
} finally {
  app.parar();
}

// APEX ARMORY: imagens da página do projeto, em src/assets/projetos/apex-armory.
// Telas da oficina e do site: cópia dos prints do README do app (docs/telas, feitos com dados fictícios).
// Área do cliente: capturada aqui, na cópia dos dados de demonstração (apex-demo.mjs).
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { abrirEdge } from './gravador.mjs';
import { subirApex } from './apex-demo.mjs';
import { SITE, TEMP, repo, espera } from './config.mjs';

const DESTINO = join(SITE, 'src', 'assets', 'projetos', 'apex-armory');
mkdirSync(DESTINO, { recursive: true });

const TELAS = repo('rz-airsoft') + '/docs/telas';
for (const [arquivo, nome] of [
  ['site-inicio.jpg', 'site'],
  ['site-pecas.jpg', 'pecas'],
  ['painel.png', 'painel'],
  ['ordens-quadro.png', 'quadro'],
  ['ordem.png', 'os'],
  ['agenda.png', 'agenda'],
]) copyFileSync(join(TELAS, arquivo), join(DESTINO, nome + arquivo.slice(arquivo.lastIndexOf('.'))));

const app = await subirApex(8792);
try {
  const b = await abrirEdge({ perfil: join(TEMP, 'perfil-apex-print'), porta: 9402, cursor: false, cookies: [app.cliente] });
  const foto = async (caminho, nome, prep = '') => {
    await b.ir(app.base + caminho, 2200);
    if (prep) { await b.avaliar(prep); await espera(600); }
    const { data } = await b.cdp('Page.captureScreenshot', { format: 'webp', quality: 90 });
    writeFileSync(join(DESTINO, `${nome}.webp`), Buffer.from(data, 'base64'));
    console.log(`  ${nome}`);
  };
  await foto('/conta', 'conta');
  await foto('/conta/servicos/o_demo0000000000000039', 'conta-os');
  await foto('/agendar', 'agendar');
  b.fechar();
} finally {
  app.parar();
}
console.log(`imagens em ${DESTINO}`);

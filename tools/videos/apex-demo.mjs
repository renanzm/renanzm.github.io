// APEX ARMORY (antes RZ Airsoft): sobe o servidor do app numa cópia dos dados de demonstração.
// A pasta dados/demo do repositório tem clientes e OS fictícios; a cópia fica no TEMP, então
// nem ela nem os dados reais da oficina (dados/cloud) são alterados.
import { spawn } from 'node:child_process';
import { cpSync, existsSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { TEMP, repo, espera } from './config.mjs';

const ORIGEM = join(repo('rz-airsoft'), 'dados', 'demo');

/** Sobe o servidor e devolve { base, staff, cliente, parar }: staff e cliente são cookies prontos para o Edge. */
export async function subirApex(porta = 8790) {
  if (!existsSync(join(ORIGEM, '.credenciais-demo.json'))) throw new Error(`faltam os dados de demonstração em ${ORIGEM}`);
  const dados = join(TEMP, 'apex-dados');
  rmSync(dados, { recursive: true, force: true });
  cpSync(ORIGEM, dados, { recursive: true });

  const base = `http://127.0.0.1:${porta}`;
  const servidor = spawn(process.env.PYTHON || 'python', ['server/app.py', '--data-dir', dados, '--port', String(porta), '--no-browser', '--quiet'], { cwd: repo('rz-airsoft'), stdio: 'ignore' });
  const parar = () => servidor.kill();
  try {
    let pronto = false;
    for (let i = 0; i < 50 && !pronto; i++) {
      await espera(200);
      try { pronto = (await fetch(`${base}/api/v1/health`)).ok; } catch {}
    }
    if (!pronto) throw new Error('o servidor do APEX ARMORY não subiu');

    const json = { 'Content-Type': 'application/json', Origin: base };
    const cookieDe = (r) => {
      const c = r.headers.getSetCookie().map((v) => v.split(';')[0]).find((v) => v.startsWith(`rz_session_${porta}=`));
      if (!c) throw new Error(`sem cookie de sessão (${r.status})`);
      const [name, value] = c.split('=');
      return { name, value, domain: '127.0.0.1', path: '/', httpOnly: true };
    };

    // Oficina: usuário de demonstração
    const cred = JSON.parse(readFileSync(join(dados, '.credenciais-demo.json'), 'utf8'));
    const login = await fetch(`${base}/api/v1/auth/login`, { method: 'POST', headers: json, body: JSON.stringify(cred) });
    const staff = cookieDe(login);

    // Cliente: convite para a Carla Mendes (fictícia), aceito com uma senha aleatória
    const cabStaff = { ...json, Cookie: `${staff.name}=${staff.value}` };
    const tudo = await (await fetch(`${base}/api/v1/data`, { headers: cabStaff })).json();
    const clientes = (tudo.collections || tudo).clients.map((c) => c.doc || c);
    const carla = clientes.find((c) => c.name === 'Carla Mendes');
    const link = await (await fetch(`${base}/api/v1/clients/${carla.id}/access-link`, { method: 'POST', headers: cabStaff, body: '{}' })).json();
    const senha = crypto.randomUUID() + crypto.randomUUID();
    const aceite = await fetch(`${base}/api/v1/public/access`, { method: 'POST', headers: json, body: JSON.stringify({ token: link.token, email: 'carla.demo@example.com', password: senha }) });
    const cliente = cookieDe(aceite);

    return { base, staff, cliente, parar };
  } catch (erro) {
    parar();
    throw erro;
  }
}

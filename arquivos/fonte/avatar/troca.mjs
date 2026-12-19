// Cambia el personaje del pozo por otro avatar de Microsoft Rocketbox (licencia MIT, 117 personas listas,
// con piel, huesos y animación de respiración en reposo).
// Uso (desde la raíz del proyecto):  node fonte/avatar/troca.mjs Female_Adult_05
//                                    node fonte/avatar/troca.mjs Business_Male_02 --nome ana
// Nombres: las carpetas de https://github.com/microsoft/Microsoft-Rocketbox/tree/master/Assets/Avatars
// (Adults/Female_Adult_01…, Adults/Male_Adult_01…, Professions/Business_Female_01, Nurse_…, Chef_… etc.).
//
// Necesita Blender (gratis, blender.org) instalado. Si no está en el lugar de siempre, di dónde:
//   BLENDER_BIN="/ruta/de/blender" node fonte/avatar/troca.mjs <Nombre>
//
// Qué hace: descarga el avatar y dos animaciones de respiración (las de mujer para Female_*, las de hombre para el resto),
// arma el .glb en Blender (fonte/avatar/monta.py), lo comprime en public/modelo/<nombre>.glb y <nombre>-celular.glb y
// dice qué poner en src/config.js. Descarga unos 100 MB la primera vez (guardados en fonte/avatar/baixados/).
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const RAIZ = join(import.meta.dirname, '../..');
const REPO = 'microsoft/Microsoft-Rocketbox';
const API = `https://api.github.com/repos/${REPO}/contents/`;
const RAW = `https://raw.githubusercontent.com/${REPO}/master/`;
const ANIM = 'Assets/Animations/all_animations_max_motextr_static/';
const GRUPOS = ['Adults', 'Professions', 'Children'];

const args = process.argv.slice(2);
const avatar = args.find(a => !a.startsWith('--'));
const iNome = args.indexOf('--nome');
const nome = iNome >= 0 ? args[iNome + 1] : 'caio';
if (!avatar) {
  console.error('Uso: node fonte/avatar/troca.mjs <Nombre_del_avatar> [--nome archivo]   (ej.: Female_Adult_05)');
  process.exit(1);
}

const lista = async caminho => {
  const r = await fetch(API + caminho, { headers: { 'User-Agent': 'troca-avatar' } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`GitHub respondió ${r.status} en ${caminho}${r.status === 403 ? ' (límite de solicitudes: espera una hora)' : ''}`);
  return r.json();
};
const baixa = async (caminho, destino) => {
  if (existsSync(destino)) return;
  const r = await fetch(RAW + caminho);
  if (!r.ok) throw new Error(`no se pudo descargar ${caminho} (${r.status})`);
  await writeFile(destino, Buffer.from(await r.arrayBuffer()));
};

function blender() {
  if (process.env.BLENDER_BIN) return process.env.BLENDER_BIN;
  const fixos = [
    '/Applications/Blender.app/Contents/MacOS/Blender',
    ...['5.1', '5.0', '4.5', '4.4', '4.3', '4.2'].map(v => `C:\\Program Files\\Blender Foundation\\Blender ${v}\\blender.exe`),
    '/snap/bin/blender',
    '/usr/bin/blender',
  ];
  const achado = fixos.find(existsSync);
  if (achado) return achado;
  const r = spawnSync(process.platform === 'win32' ? 'where' : 'which', ['blender'], { encoding: 'utf8' });
  if (r.status === 0) return r.stdout.split(/\r?\n/)[0].trim();
  console.error('No encontré Blender. Instálalo desde blender.org o corre con BLENDER_BIN="/ruta/de/blender".');
  process.exit(1);
}

// 1. dónde está el avatar en Rocketbox
let base = null;
for (const g of GRUPOS) {
  const c = `Assets/Avatars/${g}/${avatar}`;
  if (await lista(`${c}/Export`)) { base = c; break; }
}
if (!base) {
  console.error(`No existe "${avatar}" en Rocketbox. Mira los nombres en https://github.com/${REPO}/tree/master/Assets/Avatars`);
  process.exit(1);
}

// 2. descarga el .fbx, las texturas y las animaciones
const pasta = join(RAIZ, 'fonte/avatar/baixados', avatar);
await mkdir(join(pasta, 'tex'), { recursive: true });
await mkdir(join(pasta, 'anim'), { recursive: true });
console.log(`Descargando ${base}…`);
await baixa(`${base}/Export/${avatar}.fbx`, join(pasta, `${avatar}.fbx`));
const texturas = (await lista(`${base}/Textures`)).filter(f => f.name.toLowerCase().endsWith('.tga'));
for (const t of texturas) await baixa(`${base}/Textures/${t.name}`, join(pasta, 'tex', t.name));
const sexo = /female|girl/i.test(avatar) ? 'f' : 'm';
const clipes = { parado: `${sexo}_idle_neutral_01`, olhando: `${sexo}_idle_neutral_02` };
for (const a of Object.values(clipes)) await baixa(`${ANIM}${a}.max.fbx`, join(pasta, 'anim', `${a}.fbx`));

// 3. arma en Blender
const bruto = join(pasta, `${nome}-bruto.glb`);
console.log('Armando en Blender…');
const b = spawnSync(blender(), [
  '--background', '--factory-startup', '--python-exit-code', '1',
  '--python', join(RAIZ, 'fonte/avatar/monta.py'), '--',
  pasta, bruto, ...Object.entries(clipes).map(([n, a]) => `${n}=${a}.fbx`),
], { stdio: ['ignore', 'pipe', 'inherit'], encoding: 'utf8' });
const relato = (b.stdout || '').split('\n').filter(l => /^(AVATAR|CLIPE|ALTURA|SALVO)/.test(l));
console.log(relato.join('\n'));
if (b.status !== 0 || !existsSync(bruto)) {
  console.error('Blender falló (la salida completa está arriba).');
  process.exit(1);
}

// 4. comprime las dos versiones (texturas 2048 en la computadora, 1024 en el celular)
await mkdir(join(RAIZ, 'public/modelo'), { recursive: true });
for (const [arquivo, lado] of [[`${nome}.glb`, 2048], [`${nome}-celular.glb`, 1024]]) {
  const c = spawnSync('npx', [
    '-y', '@gltf-transform/cli@4.5.1', 'optimize', bruto, join(RAIZ, 'public/modelo', arquivo),
    '--compress', 'meshopt', '--texture-compress', 'webp', '--texture-size', String(lado), '--simplify', 'false',
  ], { stdio: 'inherit', shell: process.platform === 'win32' });
  if (c.status !== 0) process.exit(1);
}

console.log(`
Listo: public/modelo/${nome}.glb y public/modelo/${nome}-celular.glb.
En src/config.js, en AVATAR:  arquivo: '${nome}.glb', celular: '${nome}-celular.glb', clipes: ['parado', 'olhando']
(y la altura de la persona en metros). La carpeta fonte/avatar/baixados/ se puede borrar.`);

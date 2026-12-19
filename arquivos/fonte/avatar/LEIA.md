# El personaje de la sala

`public/modelo/caio.glb` (computadora, texturas 2048) y `public/modelo/caio-celular.glb` (celular, texturas 1024),
conectados en `src/config.js` (`AVATAR`).

## Cambiar

Tres caminos, del más fácil al más libre:

1. **Otra persona de Rocketbox** (117 avatares listos, con respiración en reposo). Con Blender instalado (gratis,
   blender.org):

   ```sh
   node fonte/avatar/troca.mjs Female_Adult_05
   ```

   Los nombres son las carpetas de https://github.com/microsoft/Microsoft-Rocketbox/tree/master/Assets/Avatars
   (`Adults/Female_Adult_01` a `_19`, `Adults/Male_Adult_01` a `_21`, `Professions/Business_Female_01` etc.). El
   script descarga, arma, comprime y dice qué poner en `src/config.js`. Solo la altura (`AVATAR.altura`) queda a cargo
   de quien cambia.

2. **Un `.glb` propio** (Mixamo, un avatar hecho a partir de una selfie, un escaneo, cualquier modelo con o sin animación). Ponerlo en
   `public/modelo/` y apuntar `AVATAR.arquivo` (y `AVATAR.celular`, que puede ser el mismo) hacia él. El sitio escala el
   modelo a `AVATAR.altura`, pone los pies en la piedra y lo centra; `AVATAR.giro` corrige un modelo que llega de espaldas
   (180) o de lado (90). Si las animaciones del archivo tienen otros nombres, `AVATAR.clipes` lista las que se turnan;
   si no coincide ninguna, se turnan todas; sin animación, el modelo queda quieto. Antes de ponerlo en el sitio, comprimir:

   ```sh
   npx -y @gltf-transform/cli@4.5.1 optimize entrada.glb public/modelo/pessoa.glb \
     --compress meshopt --texture-compress webp --texture-size 2048 --simplify false
   ```

   (y otra vez con `--texture-size 1024` para la versión del celular). Más de 3 MB en la computadora ya pesa en la apertura.

3. **Sin personaje**: `AVATAR.arquivo: null`. La sala queda con la piedra vacía en el centro.

## Origen y licencia de Caio

Microsoft Rocketbox, https://github.com/microsoft/Microsoft-Rocketbox, licencia MIT (texto en `LICENCA-ROCKETBOX.txt`,
que acompaña al `.glb` en cualquier copia). Avatar `Adults/Male_Adult_11`; clips `parado` =
`m_idle_neutral_01.max.fbx` y `olhando` = `m_idle_neutral_02.max.fbx`.

## Qué hace el `monta.py`

Importa el FBX y arma los materiales por los nombres de los slots (`<prefixo>_body`, `_head` y `_opacity`, comunes a todo
avatar de Rocketbox): color, normal, rugosidad sacada del specular, metal 0; pelo en máscara y de dos caras. Copia la
rotación de cada hueso de las animaciones en el espacio del mundo (las poses de reposo de los FBX de animación difieren
de las del avatar) y hornea a 30 fps, llevando los últimos 20 cuadros de vuelta al primero (loop sin tirón). Escala a
1.78 m, pies en y = 0, mirando hacia +Z, un clip por pista NLA. El `troca.mjs` lo llama; a mano, un clip acepta corte
(`nome=arquivo.fbx:ini:fim`, en cuadros del FBX).

Revisar un modelo solo: con el `npm run dev` corriendo, abrir
`/fonte/avatar/teste.html?m=caio.glb&clip=parado&cam=frente` (`cam` = frente, cima, lado, costas, rosto; `t` fija el
tiempo en segundos).

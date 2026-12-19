#!/bin/sh
# Comprime un .glb en bruto en las dos versiones del sitio (el troca.mjs ya lo hace solo).
# Uso (desde la raíz del proyecto): sh fonte/avatar/comprime.sh <bruto.glb> [nombre]   → public/modelo/<nombre>.glb y <nombre>-celular.glb
# Sin --simplify: la malla tiene piel, simplificar rompe los pesos.
set -e
BRUTO="$1"
NOME="${2:-caio}"
npx -y @gltf-transform/cli@4.5.1 optimize "$BRUTO" "public/modelo/$NOME.glb" \
  --compress meshopt --texture-compress webp --texture-size 2048 --simplify false
npx -y @gltf-transform/cli@4.5.1 optimize "$BRUTO" "public/modelo/$NOME-celular.glb" \
  --compress meshopt --texture-compress webp --texture-size 1024 --simplify false
ls -la "public/modelo/$NOME.glb" "public/modelo/$NOME-celular.glb"

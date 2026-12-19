// Lo que se cambia sin tocar el resto del código. El texto, los proyectos y los colores están en sus lugares (la guía
// del proyecto, en "Personalizar", dice dónde); aquí va el personaje 3D de la sala.

export const AVATAR = {
  // el .glb en public/modelo/: la versión de la computadora y la del celular (texturas más chicas). Las dos pueden ser el
  // mismo archivo. null en `arquivo` quita el personaje de la escena: la sala queda con la piedra vacía.
  arquivo: 'juan.glb',
  celular: 'juan-celular.glb',
  // altura en metros, de la suela a lo alto de la cabeza: cualquier modelo se escala a ella, con los pies en la piedra,
  // centrado en ella y de frente a la cámara de la sala
  altura: 1.80,
  // giro extra alrededor del eje vertical (grados), para un modelo que no llega mirando hacia +Z
  giro: 0,
  // los clips de respiración que se turnan (nombres de las animaciones dentro del .glb); si no existe ninguno, se turnan
  // todos los clips del archivo; sin ningún clip, el modelo queda quieto en la pose en que vino
  clipes: ['parado', 'olhando'],
};

// el fondo alrededor de los anillos en lo alto de la página: 'escuro' apaga la pared de luz mientras se ve el home (se
// vuelve a encender al bajar a la sala); 'claro' la deja encendida todo el tiempo, como en la demo
export const FUNDO_HOME = 'escuro';

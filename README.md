# Culos de Culos: la odisea uwu

Juego cooperativo 3D para dos en el navegador: un cerdito uwu y su león de mascota contra el Gran Durazno. 40 niveles, 5 jefes, reto infinito, online por enlace, pantalla dividida y modo solo.

- `npm install && npm run build` genera `dist/`; `node tools/serve.mjs` lo sirve en `http://127.0.0.1:8123`.
- `npm test` hace que dos bots jueguen los 40 niveles con las físicas reales. `node tools/bots.mjs endless` prueba el reto infinito.
- `src/sim.js` contiene las físicas y los jefes, `src/modules.js` los 24 tipos de reto, `src/levels.js` los niveles, `src/view.js` y `src/gfx.js` los gráficos, `src/net.js` el online.

El online usa WebRTC entre los dos navegadores. Unos servidores MQTT públicos los presentan y hacen de respaldo, con los mensajes cifrados mediante el código de sala.

En móvil y tableta hay controles táctiles: pulgar izquierdo para moverse, arrastrar a la derecha para la cámara y botones para saltar, habilidades y lanzar.

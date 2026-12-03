# 💌 Carta para Lore

Una carta animada, hecha con HTML, CSS y JavaScript puro, para dar las gracias a Lore, que me abrió las puertas de su casa y me hizo parte de su familia.

## Qué hace
- Un sobre que se abre al tocarlo.
- Pétalos que caen suavemente.
- Los párrafos aparecen poco a poco al hacer scroll.
- Botón «Enviar un abrazo» con lluvia de corazones.
- Diseño adaptado a móvil, tablet y ordenador.

## Personalizar
Abre `script.js` y cambia los textos de `CONFIG`:

```js
const CONFIG = {
  saludo: "Querida Lore:",
  firma: "Tu Yesenia",
};
```

## Desplegar en Netlify
1. Entra en [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
2. Elige **GitHub** y selecciona este repositorio.
3. Deja **Build command** vacío y **Publish directory** como `/`.
4. Pulsa **Deploy**. ¡Listo!

# Paquete: sección «Medicinas» (solo consulta)

Esta sección muestra con fotos qué medicinas toma Mamá en cada momento del día y para qué sirve cada una. No registra nada, no necesita Supabase y no usa librerías.

## Qué hay dentro

```
demo.html                 ← ábrelo con doble clic para ver la sección suelta
INSTRUCCIONES.md          ← este archivo
medicinas/
  datos.js                ← la lista de medicinas (lo único que se edita)
  medicinas.js            ← el código de la sección
  img/                    ← 10 fotos: caja y pastilla de cada medicina
```

## Cómo meterlo en tu app

1. Copia la carpeta `medicinas/` entera en la raíz de tu app, junto a su `index.html`.
2. Abre el chat donde trabajas tu app, adjunta los archivos `medicinas/medicinas.js` y `medicinas/datos.js`, y pega este mensaje:

---

> Quiero añadir a mi app una sección nueva llamada **«Medicinas»**, solo de consulta. Ya tengo el código hecho y te adjunto `medicinas.js` y `datos.js`. Están en la carpeta `medicinas/` de la raíz del proyecto, con las fotos en `medicinas/img/`.
>
> Integra la sección así:
> 1. En el `index.html`, antes del script principal, carga:
>    `<script src="medicinas/datos.js"></script>` y `<script src="medicinas/medicinas.js"></script>`
> 2. Añade un botón o pestaña **«💊 Medicinas»** en el menú, con el mismo estilo que las demás secciones.
> 3. Cuando se abra esa sección, crea un contenedor vacío (por ejemplo `<div id="seccion-medicinas"></div>`) y llama a:
>    `Medicinas.montar(document.getElementById('seccion-medicinas'), { ruta: 'medicinas/' })`
> 4. No cambies `medicinas.js`. Si el color principal no encaja con mi app, ajusta solo las variables `--mdx-pri` y `--mdx-acc` de la clase `.mdx`.
> 5. Si la app tiene service worker, añade a la caché `medicinas/datos.js`, `medicinas/medicinas.js` y las imágenes de `medicinas/img/`, para que la sección funcione sin conexión.
> 6. La sección no guarda datos ni necesita login ni Supabase. No crees tablas.
>
> Devuélveme los archivos que cambies.

---

3. Sube a GitHub la carpeta `medicinas/` junto con los archivos que te devuelva ese chat.

## Qué hace la sección

- **Por momento:** pestañas para En ayunas, Desayuno, Almuerzo, Cena y Dormir. Al abrirla se selecciona sola la toma que toca, marcada como «Ahora». Cada medicina aparece como una caja grande con su nombre y, en una o dos palabras, para qué es.
- **Todo el día:** muestra las 5 tomas de un vistazo, con miniaturas.
- **Al tocar una caja:** se ve la foto de la caja, la foto de la pastilla, la explicación y a qué hora se toma.

## Cómo cambiar medicinas u horas

Todo se cambia en `medicinas/datos.js`:
- **Horas:** cambia `hora` en `momentos`.
- **Añadir una medicina:** copia un bloque `{ ... }` de `medicinas`, cambia los datos y pon sus dos fotos en `medicinas/img/`.
- **`momentos` de cada medicina:** escribe uno o varios de estos: `'ayunas'`, `'desayuno'`, `'almuerzo'`, `'cena'`, `'dormir'`.

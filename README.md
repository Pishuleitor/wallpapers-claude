# Fondo biblioteca

Un mod para la pestaña Code de la app de escritorio de Claude: pone detrás de la conversación una biblioteca cálida, con libreros de madera y lámparas que brillan suave. El centro, donde va el texto, es más oscuro para que se lea bien, y cada mensaje lleva su propio fondo oscuro.

## Instalar

En la terminal, dentro de una sesión de Claude Code:

```
/plugin install fondo-biblioteca --marketplace pishuleitor/fondo-biblioteca
```

Responde `y` para agregar el marketplace y luego elige dónde instalarlo (con Enter queda para tu usuario).

Desde la línea de comandos:

```
claude plugin install fondo-biblioteca --marketplace pishuleitor/fondo-biblioteca
```

En la app de escritorio, donde `/plugin` no funciona: haz clic en **+** junto al cuadro de mensaje, luego en **Plugins**, después en **Add marketplace** con `pishuleitor/fondo-biblioteca` y por último en **Add plugin**.

## Usar

- `/fondo`: muestra el fondo actual y las opciones.
- `/fondo biblioteca`: pone la biblioteca.
- `/fondo tren`: un vagón de tren de noche mirando pasar la ciudad bajo la lluvia.
- `/fondo ninguno`: quita la imagen y deja solo los colores cálidos.

La elección se recuerda entre sesiones. El fondo se ve en la app de escritorio y en la móvil; la terminal no dibuja fondos.

## Agregar otro fondo

En `hooks/fondos.ts`, agrega otra entrada a `FONDOS` con un nombre y un dibujo SVG (solo vectores, sin fotos incrustadas). Aparece solo en `/fondo`.

En Windows, los fondos solo se ven con *Configuración → Personalización → Colores → Efectos de transparencia* activado.

## Créditos

El fondo `tren` es "Night Train" de [ClaudeFolio](https://github.com/claudefoliothemes/claude-code-themes), con licencia MIT. Su aviso de licencia está al principio de `hooks/escena-tren.js`.

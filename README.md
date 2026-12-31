# Fondos-claude

Un mod para la pestaña Code de la app de escritorio de Claude: permite utilizar fondos personalizados de distintos tipos, animados y no animados, se iran agregando fondos con el tiempo

## Instalar

En la terminal, dentro de una sesión de Claude Code:

```
/plugin install fondo-biblioteca --marketplace Pishuleitor/wallpapers-claude
```

Responde `y` para agregar el marketplace y luego elige dónde instalarlo (con Enter queda para tu usuario).

Desde la línea de comandos:

```
claude plugin install fondo-biblioteca --marketplace Pishuleitor/wallpapers-claude
```

En la app de escritorio, donde `/plugin` no funciona: haz clic en **+** junto al cuadro de mensaje, luego en **Plugins**, después en **Add marketplace** con `Pishuleitor/wallpapers-claude` y por último en **Add plugin**.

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

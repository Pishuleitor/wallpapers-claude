import type { EngineInterface, Register, ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { FONDOS, FONDO_INICIAL } from './fondos.js'

// Colores cálidos (madera y luz de lámpara) para el modo oscuro.
const { theme, problems } = makeColors({
  label: 'Biblioteca cálida',
  only: 'dark',
  roles: { accent: '#d98a3d', danger: '#c8503c', success: '#7f9b4a', warning: '#d9a441', pro: '#a77bb0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1a110b',
        'surface-1': '#22170f',
        'surface-2': '#2a1d13',
        'surface-3': '#2f2116',
        'text-primary': '#f3e6d2',
        'text-secondary': '#d6c3a8',
        'text-muted': '#b39f85',
      },
    },
  },
})

// Los mensajes llevan un fondo oscuro casi opaco: así el texto se lee bien
// aunque detrás haya libros y luces.
const ESTILO: ThemeStyle = {
  UserMessage: { backgroundColor: '#3a2414f2', color: '#f7ead6', radius: 14, padding: 14 },
  AssistantMessage: { backgroundColor: '#140c07eb', color: '#f3e6d2', radius: 14, padding: 16 },
  ToolUse: { backgroundColor: '#140c07e6', color: '#d6c3a8', radius: 8, paddingX: 8 },
}

function tema(fondo: string): ThemeSetArgs {
  const base: ThemeSetArgs = { colors: theme, overrideColorScheme: 'dark' }
  if (fondo === 'ninguno') {
    return base
  }
  return { ...base, backdrop: { scene: fondo, glass: { blur: 0, tint: '#140c07', opacity: 0.4 } } }
}

async function aplicar($: EngineInterface, fondo: string) {
  const args = tema(fondo)
  try {
    return await $.theme.set({ ...args, style: ESTILO })
  } catch (error) {
    $.ui.log(String(error))
    return await $.theme.set(args)
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const malo = problems.find(line => line.startsWith("Desktop won't paint"))
    if (malo !== undefined) {
      $.ui.toast(malo)
    }
    const guardado = await $.store.get('fondo')
    const fondo = typeof guardado === 'string' && (guardado === 'ninguno' || guardado in FONDOS) ? guardado : FONDO_INICIAL
    const set = await aplicar($, fondo)
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    await $.command.register({
      name: 'fondo',
      description: 'Cambia el fondo de la conversación',
      argumentHint: [...Object.keys(FONDOS), 'ninguno'].join(' | '),
    })
    return next(e)
  })

  // /fondo            -> muestra los fondos disponibles
  // /fondo biblioteca -> pone ese fondo (y lo recuerda para la próxima vez)
  on('command.run', { command: 'fondo' }, async ($, e) => {
    const opciones = [...Object.keys(FONDOS), 'ninguno']
    const pedido = e.args.trim().toLowerCase()
    if (pedido === '') {
      const actual = (await $.store.get('fondo')) ?? FONDO_INICIAL
      return { text: `Fondo actual: ${String(actual)}. Opciones: ${opciones.join(', ')}. Ejemplo: /fondo biblioteca` }
    }
    if (!opciones.includes(pedido)) {
      return { text: `No conozco el fondo "${pedido}". Opciones: ${opciones.join(', ')}` }
    }
    await $.store.set('fondo', pedido)
    await aplicar($, pedido)
    return { text: `Listo, fondo cambiado a: ${pedido}` }
  })

  // Dibuja el fondo elegido detrás de la conversación.
  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    const elegido = FONDOS[e.props.scene]
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || elegido === undefined) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={elegido.svg} alt={elegido.descripcion} />
  })
}

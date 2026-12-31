// Her kategorinin kendi renk cifti ve ikonu. Ozgun cizimler; 24x24 cizgi ikon.
export interface Theme {
  from: string
  to: string
  icon: string
}

const THEMES: Record<string, Theme> = {
  code: { from: '#34d399', to: '#0ea5a4', icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16' },
  brain: {
    from: '#c084fc',
    to: '#ec4899',
    icon: 'M12 5v14M12 6a3 3 0 00-6 1 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 1M12 6a3 3 0 016 1 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 1',
  },
  cpu: {
    from: '#38bdf8',
    to: '#6366f1',
    icon: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  },
  circuit: { from: '#fbbf24', to: '#f97316', icon: 'M13 2L4 14h7l-1 8 10-13h-7z' },
  atom: {
    from: '#fb7185',
    to: '#e11d48',
    icon: 'M12 12h.01M12 3c4 0 4 18 0 18S8 3 12 3zM4 7.5c2-3.5 18 6 16 9s-18-5.500-16-9zM20 7.500c2 3-14 12.500-16 9s14-12.500 16-9z',
  },
}

const SLUG_ICON: Record<string, string> = {
  yazilim: 'code',
  'yapay-zeka': 'brain',
  'bilgisayar-muh': 'cpu',
  'elektronik-muh': 'circuit',
  fizik: 'atom',
}

export const themeByIcon = (icon: string): Theme => THEMES[icon] ?? THEMES.code!
export const themeBySlug = (slug: string): Theme => themeByIcon(SLUG_ICON[slug] ?? 'code')
export const themeVars = (theme: Theme) => ({ '--c1': theme.from, '--c2': theme.to })

import tr from './tr.json'

export const t = tr

export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key) => String(values[key]))

export const errorText = (code: string) =>
  (tr.errors as Record<string, string>)[code] ?? tr.errors.network

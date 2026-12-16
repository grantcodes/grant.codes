/// <reference types="astro/client" />

declare module '@grantcodes/themer' {
  export interface Theme {
    main: string
    mainAlt: string
    complementary: string
    gradient: string[]
    contrast: string
    border: string
    glass: string
    isDark: boolean
  }
  export function daily(): Theme
  export function random(): Theme
}

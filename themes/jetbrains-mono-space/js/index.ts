/// <reference types="@valenced/themes-api" />

const F = 'assets/fonts/'

const REGULAR = F + 'JetBrainsMono-Regular.ttf'
const REGULAR_ITALIC = F + 'JetBrainsMono-Italic.ttf'
const SEMIBOLD = F + 'JetBrainsMono-SemiBold.ttf'
const SEMIBOLD_ITALIC = F + 'JetBrainsMono-SemiBoldItalic.ttf'
const BOLD = F + 'JetBrainsMono-Bold.ttf'
const BOLD_ITALIC = F + 'JetBrainsMono-BoldItalic.ttf'

const variant = (upright: string, italic: string, weight: number) => [
    { path: upright, weight },
    { path: italic, weight, italic: true },
]

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('specific-fonts', { name: 'Specific Fonts' })

        themes.registerFontPack('specific-fonts', 'jetbrains-mono-code', {
            name: 'JetBrains Mono-(Space))',
            families: {
                'ggmono-Normal': variant(REGULAR, REGULAR_ITALIC, 400),
                'ggmono-Bold': variant(BOLD, BOLD_ITALIC, 700),
                SourceCodePro: variant(SEMIBOLD, SEMIBOLD_ITALIC, 600),
            },
        })
    },
})

/// <reference types="@valenced/themes-api" />

const F = 'assets/fonts/'

const REGULAR = F + 'JetBrainsMono-Regular.ttf'
const REGULAR_ITALIC = F + 'JetBrainsMono-Italic.ttf'
const MEDIUM = F + 'JetBrainsMono-Medium.ttf'
const MEDIUM_ITALIC = F + 'JetBrainsMono-MediumItalic.ttf'
const SEMIBOLD = F + 'JetBrainsMono-SemiBold.ttf'
const SEMIBOLD_ITALIC = F + 'JetBrainsMono-SemiBoldItalic.ttf'
const BOLD = F + 'JetBrainsMono-Bold.ttf'
const BOLD_ITALIC = F + 'JetBrainsMono-BoldItalic.ttf'
const EXTRABOLD = F + 'JetBrainsMono-ExtraBold.ttf'
const EXTRABOLD_ITALIC = F + 'JetBrainsMono-ExtraBoldItalic.ttf'

const variant = (upright: string, italic: string, weight: number) => [
    { path: upright, weight },
    { path: italic, weight, italic: true },
]

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('specific-fonts', { name: 'Specific Fonts' })

        themes.registerFontPack('specific-fonts', 'jetbrains-mono', {
            name: 'JetBrains Mono',
            families: {
                'ABCGintoNord-ExtraBold': variant(EXTRABOLD, EXTRABOLD_ITALIC, 800),

                'ggsans-Normal': variant(REGULAR, REGULAR_ITALIC, 400),
                'ggsans-Medium': variant(MEDIUM, MEDIUM_ITALIC, 500),
                'ggsans-Semibold': variant(SEMIBOLD, SEMIBOLD_ITALIC, 600),
                'ggsans-Bold': variant(BOLD, BOLD_ITALIC, 700),
                'ggsans-ExtraBold': variant(EXTRABOLD, EXTRABOLD_ITALIC, 800),

                'NotoSans-Normal': variant(REGULAR, REGULAR_ITALIC, 400),
                'NotoSans-Medium': variant(MEDIUM, MEDIUM_ITALIC, 500),
                'NotoSans-Semibold': variant(SEMIBOLD, SEMIBOLD_ITALIC, 600),
                'NotoSans-Bold': variant(BOLD, BOLD_ITALIC, 700),
                'NotoSans-ExtraBold': variant(EXTRABOLD, EXTRABOLD_ITALIC, 800),

                // Monospace families: added so code blocks also use JetBrains Mono
                'ggmono-Normal': variant(REGULAR, REGULAR_ITALIC, 400),
                'ggmono-Bold': variant(BOLD, BOLD_ITALIC, 700),
                SourceCodePro: variant(SEMIBOLD, SEMIBOLD_ITALIC, 600),
            },
        })
    },
})

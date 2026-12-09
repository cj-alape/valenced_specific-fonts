/// <reference types="@valenced/themes-api" />

const F = 'assets/fonts/'

const EXTRA_LIGHT = F + 'Monocraft-ExtraLight.ttf'
const EXTRA_LIGHT_ITALIC = F + 'Monocraft-ExtraLight-Italic.ttf'
const LIGHT = F + 'Monocraft-Light.ttf'
const LIGHT_ITALIC = F + 'Monocraft-Light-Italic.ttf'
const REGULAR = F + 'Monocraft.ttf'
const REGULAR_ITALIC = F + 'Monocraft-Italic.ttf'
const SEMIBOLD = F + 'Monocraft-SemiBold.ttf'
const SEMIBOLD_ITALIC = F + 'Monocraft-SemiBold-Italic.ttf'
const BOLD = F + 'Monocraft-Bold.ttf'
const BOLD_ITALIC = F + 'Monocraft-Bold-Italic.ttf'
const BLACK = F + 'Monocraft-Black.ttf'
const BLACK_ITALIC = F + 'Monocraft-Black-Italic.ttf'

const variant = (upright: string, italic: string, weight: number) => [
    { path: upright, weight },
    { path: italic, weight, italic: true },
]

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('specific-fonts', { name: 'Specific Fonts' })

        themes.registerFontPack('specific-fonts', 'monocraft', {
            name: 'Monocraft',
            families: {
                'ABCGintoNord-ExtraBold': variant(BLACK, BLACK_ITALIC, 800),

                'ggsans-Normal': variant(REGULAR, REGULAR_ITALIC, 400),
                'ggsans-Medium': variant(LIGHT, LIGHT_ITALIC, 500),
                'ggsans-Semibold': variant(SEMIBOLD, SEMIBOLD_ITALIC, 600),
                'ggsans-Bold': variant(BOLD, BOLD_ITALIC, 700),
                'ggsans-ExtraBold': variant(BLACK, BLACK_ITALIC, 800),

                'NotoSans-Normal': variant(REGULAR, REGULAR_ITALIC, 400),
                'NotoSans-Medium': variant(LIGHT, LIGHT_ITALIC, 500),
                'NotoSans-Semibold': variant(SEMIBOLD, SEMIBOLD_ITALIC, 600),
                'NotoSans-Bold': variant(BOLD, BOLD_ITALIC, 700),
                'NotoSans-ExtraBold': variant(BLACK, BLACK_ITALIC, 800),

                // Monospace families: added so code blocks also use Monocraft
                'ggmono-Normal': variant(REGULAR, REGULAR_ITALIC, 400),
                'ggmono-Bold': variant(BOLD, BOLD_ITALIC, 700),
                SourceCodePro: variant(SEMIBOLD, SEMIBOLD_ITALIC, 600),
            },
        })
    },
})
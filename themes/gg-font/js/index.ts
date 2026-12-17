/// <reference types="@valenced/themes-api" />

const F = 'assets/fonts/'
const BOLD = F + 'Roboto-Bold.ttf'
const BOLD_ITALIC = F + 'Roboto-BoldItalic.ttf'
const MEDIUM = F + 'Roboto-Medium.ttf'
const REGULAR = F + 'Roboto-Regular.ttf'

// Each family gets an upright and an italic variant, like the original theme.
const regular = (weight: number) => [
    { path: REGULAR, weight },
    { path: REGULAR, weight, italic: true },
]
const bold = (weight: number) => [
    { path: BOLD, weight },
    { path: BOLD_ITALIC, weight, italic: true },
]
const medium = (weight: number) => [
    { path: MEDIUM, weight },
    { path: MEDIUM, weight, italic: true },
]

export default plugin({
    preInit({ themes }) {

        themes.registerGroup('specific-fonts', { name: 'Specific Fonts' })

        themes.registerFontPack('specific-fonts', 'aetheris', {
            name: 'Aetheris',
            families: {
                'ABCGintoNord-ExtraBold': bold(800),

                'ggsans-Normal': regular(400),
                'ggsans-Medium': regular(500),
                'ggsans-Semibold': regular(600),
                'ggsans-Bold': bold(700),
                'ggsans-ExtraBold': bold(800),

                'NotoSans-Normal': regular(400),
                'NotoSans-Medium': regular(500),
                'NotoSans-Semibold': medium(600),
                'NotoSans-Bold': regular(700),
                'NotoSans-ExtraBold': regular(800),

                'SourceCodePro': medium(600),
            },
        })
    },
})

/// <reference types="@valenced/themes-api" />

const DIR = 'assets/fonts/'
const REGULAR = `${DIR}GlacialIndifference-Regular.ttf`
const BOLD = `${DIR}GlacialIndifference-Bold.ttf`

const pair = (path: string, weight: number) => [
    { path, weight },
    { path, weight, italic: true },
]

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('specific-fonts', { name: 'Specific Fonts' })

        themes.registerFontPack('specific-fonts', 'glacial-indifference', {
            name: 'Glacial Indifference',
            families: {
                'ABCGintoNord-ExtraBold': pair(BOLD, 800),

                'ggsans-Normal': pair(REGULAR, 400),
                'ggsans-Medium': pair(REGULAR, 500),
                'ggsans-Semibold': pair(REGULAR, 600),
                'ggsans-Bold': pair(BOLD, 700),
                'ggsans-ExtraBold': pair(BOLD, 800),

                'NotoSans-Normal': pair(REGULAR, 400),
                'NotoSans-Medium': pair(REGULAR, 500),
                'NotoSans-Semibold': pair(REGULAR, 600),
                'NotoSans-Bold': pair(BOLD, 700),
                'NotoSans-ExtraBold': pair(BOLD, 800),

                SourceCodePro: pair(REGULAR, 600),
            },
        })
    },
})
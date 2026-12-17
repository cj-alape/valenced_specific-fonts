/// <reference types="@valenced/themes-api" />

const DIR = 'assets/fonts/'
const BOLD = `${DIR}Roboto-Bold.ttf`
const MEDIUM = `${DIR}Roboto-Medium.ttf`
const REGULAR = `${DIR}Roboto-Regular.ttf`

const face = (path: string, weight: number) => [
    { path, weight },
    { path, weight, italic: true },
]

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('specific-fonts', { name: 'Specific Fonts' })

        themes.registerFontPack('specific-fonts', 'aetheris', {
            name: 'Aetheris',
            families: {
                'ABCGintoNord-ExtraBold': face(BOLD, 800),

                'ggsans-Normal': face(REGULAR, 400),
                'ggsans-Medium': face(REGULAR, 500),
                'ggsans-Semibold': face(REGULAR, 600),
                'ggsans-Bold': face(BOLD, 700),
                'ggsans-ExtraBold': face(BOLD, 800),

                'NotoSans-Normal': face(REGULAR, 400),
                'NotoSans-Medium': face(REGULAR, 500),
                'NotoSans-Semibold': face(MEDIUM, 600),
                'NotoSans-Bold': face(REGULAR, 700),
                'NotoSans-ExtraBold': face(REGULAR, 800),

                'SourceCodePro': face(MEDIUM, 600),
            },
        })
    },
})
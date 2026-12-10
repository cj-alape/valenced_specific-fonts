/// <reference types="@valenced/themes-api" />

const DIR = 'assets/fonts/'
const PREFIX = 'AlegreyaSans'

const FILES = {
    thin: ['Thin', 'ThinItalic'],
    light: ['Light', 'LightItalic'],
    regular: ['Regular', 'Italic'],
    medium: ['Medium', 'MediumItalic'],
    bold: ['Bold', 'BoldItalic'],
    extrabold: ['ExtraBold', 'ExtraBoldItalic'],
    black: ['Black', 'BlackItalic'],
} as const

const WEIGHT = {
    thin: 100, light: 300, regular: 400, medium: 500,
    bold: 700, extrabold: 800, black: 900,
} as const


type Style = keyof typeof FILES

const font = (style: Style, weight: number = WEIGHT[style]) => {
    const [upright, italic] = FILES[style]
    return [
        { path: `${DIR}${PREFIX}-${upright}.ttf`, weight },
        { path: `${DIR}${PREFIX}-${italic}.ttf`, weight, italic: true },
    ]
}


export default plugin({
    preInit({ themes }) {
        themes.registerGroup('specific-fonts', { name: 'Specific Fonts' })

        themes.registerFontPack('specific-fonts', 'alegreya-sans', {
            name: 'Alegreya Sans',
            families: {
                'ABCGintoNord-ExtraBold': font('black', 800),

                'ggsans-Normal': font('regular', 400),
                'ggsans-Medium': font('medium', 500),
                'ggsans-Semibold': font('bold', 600),
                'ggsans-Bold': font('bold', 700),
                'ggsans-ExtraBold': font('extrabold', 800),

                'NotoSans-Normal': font('regular', 400),
                'NotoSans-Medium': font('medium', 500),
                'NotoSans-Semibold': font('bold', 600),
                'NotoSans-Bold': font('bold', 700),
                'NotoSans-ExtraBold': font('extrabold', 800),

                'SourceCodePro': font('medium', 600),
            },
        })
    },
})
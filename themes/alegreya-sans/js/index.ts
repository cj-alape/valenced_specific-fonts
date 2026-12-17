/// <reference types="@valenced/themes-api" />

const DIR = 'assets/fonts/AlegreyaSans-'

const font = (upright: string, italic: string, weight: number) => [
    { path: `${DIR}${upright}.ttf`, weight },
    { path: `${DIR}${italic}.ttf`, weight, italic: true },
]

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('specific-fonts', { name: 'Specific Fonts' })

        themes.registerFontPack('specific-fonts', 'alegreya-sans', {
            name: 'Alegreya Sans',
            families: {
                'ABCGintoNord-ExtraBold': font('Black', 'BlackItalic', 800),

                'ggsans-Normal': font('Regular', 'Italic', 400),
                'ggsans-Medium': font('Medium', 'MediumItalic', 500),
                'ggsans-Semibold': font('Bold', 'BoldItalic', 600),
                'ggsans-Bold': font('Bold', 'BoldItalic', 700),
                'ggsans-ExtraBold': font('ExtraBold', 'ExtraBoldItalic', 800),

                'NotoSans-Normal': font('Regular', 'Italic', 400),
                'NotoSans-Medium': font('Medium', 'MediumItalic', 500),
                'NotoSans-Semibold': font('Bold', 'BoldItalic', 600),
                'NotoSans-Bold': font('Bold', 'BoldItalic', 700),
                'NotoSans-ExtraBold': font('ExtraBold', 'ExtraBoldItalic', 800),

                SourceCodePro: font('Medium', 'MediumItalic', 600),
            },
        })
    },
})
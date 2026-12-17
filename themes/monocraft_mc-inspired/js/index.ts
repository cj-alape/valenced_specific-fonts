/// <reference types="@valenced/themes-api" />

const weights = (file: string, weight: number) => {
    const base = `assets/fonts/Monocraft${file}`
    const italic = `assets/fonts/Monocraft${file || '-Regular'}-Italic.ttf`
    return [
        { path: `${base}.ttf`, weight },
        { path: italic, weight, italic: true },
    ]
}

const r = weights('', 400)
const m = weights('', 500)
const sb = weights('-SemiBold', 600)
const b = weights('-Bold', 700)
const blk = weights('-Black', 800)

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('specific-fonts', { name: 'Specific Fonts' })

        themes.registerFontPack('specific-fonts', 'monocraft', {
            name: 'Monocraft',
            families: {
                'ABCGintoNord-ExtraBold': blk,

                'ggsans-Normal': r,
                'ggsans-Medium': m,
                'ggsans-Semibold': sb,
                'ggsans-Bold': b,
                'ggsans-ExtraBold': blk,

                'NotoSans-Normal': r,
                'NotoSans-Medium': m,
                'NotoSans-Semibold': sb,
                'NotoSans-Bold': b,
                'NotoSans-ExtraBold': blk,

                'ggmono-Normal': r,
                'ggmono-Bold': b,
                SourceCodePro: sb,
            },
        })
    },
})
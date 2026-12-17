/// <reference types="@valenced/themes-api" />

const weight = (name: string, w: number) => {
    const base = `assets/fonts/JetBrainsMono-${name}`
    const italic = name === 'Regular' ? 'assets/fonts/JetBrainsMono-Italic.ttf' : `${base}Italic.ttf`
    return [
        { path: `${base}.ttf`, weight: w },
        { path: italic, weight: w, italic: true },
    ]
}

const r = weight('Regular', 400)
const m = weight('Medium', 500)
const sb = weight('SemiBold', 600)
const b = weight('Bold', 700)
const eb = weight('ExtraBold', 800)

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('specific-fonts', { name: 'Specific Fonts' })

        themes.registerFontPack('specific-fonts', 'jetbrains-mono', {
            name: 'JetBrains Mono',
            families: {
                'ABCGintoNord-ExtraBold': eb,

                'ggsans-Normal': r,
                'ggsans-Medium': m,
                'ggsans-Semibold': sb,
                'ggsans-Bold': b,
                'ggsans-ExtraBold': eb,

                'NotoSans-Normal': r,
                'NotoSans-Medium': m,
                'NotoSans-Semibold': sb,
                'NotoSans-Bold': b,
                'NotoSans-ExtraBold': eb,

                'ggmono-Normal': r,
                'ggmono-Bold': b,
                SourceCodePro: sb,
            },
        })
    },
})
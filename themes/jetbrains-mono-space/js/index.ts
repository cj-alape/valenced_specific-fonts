/// <reference types="@valenced/themes-api" />

const F = 'assets/fonts/'

const variant = (file: string, weight: number) => [
    { path: `${F}${file}.ttf`, weight },
    { path: `${F}${file}-Italic.ttf`, weight, italic: true },
]

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('specific-fonts', { name: 'Specific Fonts' })

        themes.registerFontPack('specific-fonts', 'monocraft', {
            name: 'Monocraft',
            families: {
                'ggmono-Normal': variant('Monocraft', 400),
                'ggmono-Bold': variant('Monocraft-Bold', 700),
                SourceCodePro: variant('Monocraft-SemiBold', 600),
            },
        })
    },
})
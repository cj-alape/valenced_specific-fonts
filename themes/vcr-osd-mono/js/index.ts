/// <reference types="@valenced/themes-api" />

const vcr = (weight: number) => [
    { path: 'assets/fonts/VCR_OSD_MONO_1.001.ttf', weight },
]

const r = vcr(400)
const m = vcr(500)
const sb = vcr(600)
const b = vcr(700)
const eb = vcr(800)

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('specific-fonts', { name: 'Specific Fonts' })

        themes.registerFontPack('specific-fonts', 'vcr-osd-mono', {
            name: 'VCR OSD Mono',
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
            },
        })
    },
})
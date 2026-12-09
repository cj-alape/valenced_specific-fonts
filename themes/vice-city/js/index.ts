/// <reference types="@valenced/themes-api" />

const viceCity = {
    LEGACY_ANDROID_BLUR_OVERLAY_DEFAULT: '#f89a03',
    BACKGROUND_BASE_LOWER: '#f89a03',
    BACKGROUND_SURFACE_HIGH: '#af01f3',
}

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('viceCity', { name: 'Vice City' })

        themes.registerTheme('viceCity', 'viceCity', {
            name: 'Vice City',
            // Overrides selected semantic surface/overlay tokens while keeping Discord's defaults for the rest.
            getColors: () => ({
                semantic: {
                    dark: viceCity,
                    darker: viceCity,
                    midnight: viceCity,
                    light: viceCity,
                },
            }),
            background: {
                path: 'assets/background.png',
                opacity: 1,
                blur: 0,
                dimming: 0.6,
            },
        })
    },
})
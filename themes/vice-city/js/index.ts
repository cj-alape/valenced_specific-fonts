/// <reference types="@valenced/themes-api" />

const viceCity = {
    BACKGROUND_BASE_LOWER: '#1d0b1b',
    BACKGROUND_SURFACE_HIGH: '#3b1636b3',
}

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('viceCity', { name: 'Vice City' })

        themes.registerTheme('viceCity', 'viceCity', {
            name: 'Pick the colors of Vice City',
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
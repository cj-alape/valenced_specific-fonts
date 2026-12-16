/// <reference types="@valenced/themes-api" />

const viceCity = {
    BACKGROUND_BASE_LOWER: '#583701',
}

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('viceCity', { name: 'Vice City' })

        themes.registerTheme('viceCity', 'viceCity', {
            name: 'Pick the colors of Vice City',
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
                dimming: 0,
            },
        })
    },
})
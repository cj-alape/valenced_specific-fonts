//Made with the Valenced theme studio


/// <reference types="@valenced/themes-api" />

import type { ThemeColors } from '@valenced/themes-api/types'

const dark: Record<string, string> = {
    BACKGROUND_BASE_LOW: '#111423',
    BACKGROUND_BASE_LOWER: '#111423',
    BACKGROUND_BASE_LOWEST: '#111423',
    BACKGROUND_BRAND: '#111423',
    CHANNEL_ICON: '#193a5f',
    CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#111423',
    INTERACTIVE_TEXT_ACTIVE: '#4b93e4',
    MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#0b0e1a',
    REDESIGN_CHANNEL_NAME_TEXT: '#4b93e4',
    STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#19195c',
    TEXT_MUTED: '#2678d6',
    USER_PROFILE_GRADIENT_BACKGROUND: '#732851',
}

const light: Record<string, string> = {
    BACKGROUND_BASE_LOW: '#e8f0fb',
    BACKGROUND_BASE_LOWER: '#e8f0fb',
    BACKGROUND_BASE_LOWEST: '#dbe7f8',
    BACKGROUND_BRAND: '#e8f0fb',
    CHANNEL_ICON: '#5a8fd0',
    CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#e8f0fb',
    INTERACTIVE_TEXT_ACTIVE: '#1a66c2',
    MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#d3e2f7',
    REDESIGN_CHANNEL_NAME_TEXT: '#1a66c2',
    STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#cfd8f5',
    TEXT_MUTED: '#1f64b5',
    USER_PROFILE_GRADIENT_BACKGROUND: '#e8b6d1',
}

const colors: ThemeColors = {
    semantic: {
        dark,
        darker: dark,
        midnight: dark,
        light,
    },
}

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('clearVision', {
            name: 'Clear Vision',
        })

        themes.registerTheme('clearVison', 'clearVision', {
            name: 'Clear Vision',
            description: 'Clear Vision paints serenity across the canvas of our Discord realm.',
            getColors: () => colors,
            background: {
                path: 'https://raw.githubusercontent.com/jamlotrasoiaf/ThemesCorrected/refs/heads/main/ClearVision/Vendetta/dark.jpg',
                opacity: 1,
                blur: 0,
                dimming: 0,
            },
        })
    },
})
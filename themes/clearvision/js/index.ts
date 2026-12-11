/**
 * Pick the colors of Vice City
 * Made with the Valenced theme studio. Goes in the plugin template's `themes/` folder next to manifest.json.
 * Light is left out and keeps Discord's colours.
 */

/// <reference types="@valenced/themes-api" />

import type { ThemeColors } from '@valenced/themes-api/types'

// @studio-appearance {"background":{"path":"https://raw.githubusercontent.com/jamlotrasoiaf/ThemesCorrected/refs/heads/main/ClearVision/Vendetta/dark.jpg","opacity":1,"blur":0,"dimming":0}}


const colors: ThemeColors = {
    semantic: {
        dark: {
            BACKGROUND_BASE_LOW: '#111423', // colours the Inbox header and list, the Username and...
            BACKGROUND_BASE_LOWER: '#111423', // colours the fades behind the server profile bar and...
            BACKGROUND_BASE_LOWEST: '#111423', // colours the outer app canvas behind the server rail and...
            BACKGROUND_BRAND: '#111423', // colours the selected Messages button in the server sidebar
            CHANNEL_ICON: '#193a5f', // colours channel icons for read channels and Channels & Roles
            CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#111423', // colours the fill of secondary overlay buttons
            INTERACTIVE_TEXT_ACTIVE: '#4b93e4', // colours unread channel icons and unread indicators
            MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#0b0e1a', // colours the profile bar backing when a nameplate is active
            REDESIGN_CHANNEL_NAME_TEXT: '#4b93e4', // colours unread channel names in the server list
            STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#19195c', // colours the channel header and status-bar backdrop
            TEXT_MUTED: '#2678d6', // colours trailing Settings details, the chat composer...
            USER_PROFILE_GRADIENT_BACKGROUND: '#732851', // your profile (the You page) background when you have no...
        },
        darker: {
            BACKGROUND_BASE_LOW: '#111423', // colours the Inbox header and list, the Username and...
            BACKGROUND_BASE_LOWER: '#111423', // colours the fades behind the server profile bar and...
            BACKGROUND_BASE_LOWEST: '#111423', // colours the outer app canvas behind the server rail and...
            BACKGROUND_BRAND: '#111423', // colours the selected Messages button in the server sidebar
            CHANNEL_ICON: '#193a5f', // colours channel icons for read channels and Channels & Roles
            CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#111423', // colours the fill of secondary overlay buttons
            INTERACTIVE_TEXT_ACTIVE: '#4b93e4', // colours unread channel icons and unread indicators
            MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#0b0e1a', // colours the profile bar backing when a nameplate is active
            REDESIGN_CHANNEL_NAME_TEXT: '#4b93e4', // colours unread channel names in the server list
            STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#19195c', // colours the channel header and status-bar backdrop
            TEXT_MUTED: '#2678d6', // colours trailing Settings details, the chat composer...
            USER_PROFILE_GRADIENT_BACKGROUND: '#732851', // your profile (the You page) background when you have no...
        },
        midnight: {
            BACKGROUND_BASE_LOW: '#111423', // colours the Inbox header and list, the Username and...
            BACKGROUND_BASE_LOWER: '#111423', // colours the fades behind the server profile bar and...
            BACKGROUND_BASE_LOWEST: '#111423', // colours the outer app canvas behind the server rail and...
            BACKGROUND_BRAND: '#111423', // colours the selected Messages button in the server sidebar
            CHANNEL_ICON: '#193a5f', // colours channel icons for read channels and Channels & Roles
            CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#111423', // colours the fill of secondary overlay buttons
            INTERACTIVE_TEXT_ACTIVE: '#4b93e4', // colours unread channel icons and unread indicators
            MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#0b0e1a', // colours the profile bar backing when a nameplate is active
            REDESIGN_CHANNEL_NAME_TEXT: '#4b93e4', // colours unread channel names in the server list
            STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#19195c', // colours the channel header and status-bar backdrop
            TEXT_MUTED: '#2678d6', // colours trailing Settings details, the chat composer...
            USER_PROFILE_GRADIENT_BACKGROUND: '#732851', // your profile (the You page) background when you have no...
        },
    },
}

export default plugin({
    // Registering in preInit means a picked theme is ready before Discord draws anything
    preInit({ themes }) {
        themes.registerGroup('viceCity', {
            name: 'Vice City',
        })

        themes.registerTheme('viceCity', 'viceCity', {
            name: 'Pick the colors of Vice City',
            description: '',
            getColors: () => colors,
            background: { "path": "https://raw.githubusercontent.com/jamlotrasoiaf/ThemesCorrected/refs/heads/main/ClearVision/Vendetta/dark.jpg", "opacity": 1, "blur": 0, "dimming": 0 },
        })
    },
})

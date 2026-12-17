/// <reference types="@valenced/themes-api" />

import type { ThemeColors } from '@valenced/themes-api/types'

const BASE = '#080228'
const SURFACE = '#51398e'

const onyx = {
	BACKGROUND_BASE_LOWER: BASE,
	BACKGROUND_BASE_LOWEST: BASE,
	BACKGROUND_FEEDBACK_NOTIFICATION: '#794eff',
	BACKGROUND_SURFACE_HIGH: SURFACE,
	BORDER_SUBTLE: SURFACE,
	CHANNEL_BACKGROUND_DEFAULT: '#000000',
	CHANNEL_ICON: SURFACE,
	INTERACTIVE_ICON_DEFAULT: '#841bff',
	MOBILE_ACTIONSHEET_BACKGROUND: '#000000',
	MOBILE_CHATINPUT_BACKGROUND_DEFAULT: '#54118a',
	MOBILE_KEYBOARD_GAP_BACKGROUND: BASE,
	MOBILE_TEXT_HEADING_PRIMARY: '#2e0098',
	MOBILE_TOAST_BACKGROUND_DEFAULT: '#4c00ff',
	PANEL_BG: '#000000',
	STANDALONE_CHANNEL_CONTENT_BACKGROUND: BASE,
	TEXT_MUTED: '#bba5ff',
	USER_PROFILE_GRADIENT_BACKGROUND: '#0d001f',
	WHITE: '#4800ff',
}

const colors: ThemeColors = {
	semantic: {
		dark: onyx,
		darker: onyx,
		midnight: { ...onyx, TEXT_MUTED: SURFACE },
	},
}

export default plugin({
	preInit({ themes }) {
		themes.registerGroup('onyx-themes', {
			name: 'Onyx Themes',
			description: 'Dark purple and void-black themes',
		})

		themes.registerTheme('onyx-themes', 'purple-onyx', {
			name: 'Purple Onyx',
			description: 'Deep purple and onyx palette for dark, darker, and midnight modes',
			getColors: () => colors,
		})
	},
})
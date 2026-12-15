/// <reference types="@valenced/themes-api" />

import type { ThemeColors } from '@valenced/themes-api/types'

const VOID_BLACK = '#000000'
const ONYX_BASE = '#080228'
const ONYX_HEADING = '#0a0022'
const ONYX_PROFILE = '#0d001f'
const ONYX_COMPOSER = '#1c072d'
const ONYX_SURFACE = '#51398e'
const ONYX_ACCENT_DARK = '#4800ff'
const ONYX_ACCENT_MID = '#4c00ff'
const ONYX_NEON = '#794eff'
const ONYX_ICON = '#841bff'
const ONYX_MUTED = '#bba5ff'

const createPalette = (muted: string) => ({
	BACKGROUND_BASE_LOWER: ONYX_BASE,
	BACKGROUND_BASE_LOWEST: ONYX_BASE,
	BACKGROUND_FEEDBACK_NOTIFICATION: ONYX_NEON,
	BACKGROUND_SURFACE_HIGH: ONYX_SURFACE,
	BORDER_SUBTLE: ONYX_SURFACE,
	CHANNEL_BACKGROUND_DEFAULT: VOID_BLACK,
	CHANNEL_ICON: ONYX_SURFACE,
	INTERACTIVE_ICON_DEFAULT: ONYX_ICON,
	MOBILE_ACTIONSHEET_BACKGROUND: VOID_BLACK,
	MOBILE_CHATINPUT_BACKGROUND_DEFAULT: ONYX_COMPOSER,
	MOBILE_KEYBOARD_GAP_BACKGROUND: ONYX_BASE,
	MOBILE_TEXT_HEADING_PRIMARY: ONYX_HEADING,
	MOBILE_TOAST_BACKGROUND_DEFAULT: ONYX_ACCENT_MID,
	PANEL_BG: VOID_BLACK,
	STANDALONE_CHANNEL_CONTENT_BACKGROUND: ONYX_BASE,
	TEXT_MUTED: muted,
	USER_PROFILE_GRADIENT_BACKGROUND: ONYX_PROFILE,
	WHITE: ONYX_ACCENT_DARK,
})

const darkPalette = createPalette(ONYX_MUTED)
const midnightPalette = createPalette(ONYX_SURFACE)

const colors: ThemeColors = {
	semantic: {
		dark: darkPalette,
		darker: darkPalette,
		midnight: midnightPalette,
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
import {
	callNativeMethod,
	callNativeMethodSync,
} from '@valenced/modules/native'
import {
	existsSync,
	getConstants,
	readFileSync,
	writeFileSync,
} from '@valenced/modules/native/fs'

/**
 * The look options. The wallpaper is given to Valenced when the theme registers, before plugin
 * storage is ready, so the options live in a small file read at startup; changes need a restart.
 */

/** The wallpaper, bundled with the theme. */
export const wallpaperPath = 'assets/background.jpg'

export type Look = {
	wallpaper: boolean
	/** Wallpaper blur radius. */
	blur: number
	/** How opaque the surfaces over the wallpaper are. */
	dimming: number
	/** Wallpaper brightness (opacity). */
	brightness: number
}

export const DefaultLook: Look = {
	wallpaper: true,
	blur: 0,
	dimming: 0.1,
	brightness: 1,
}

export const Limits = {
	blur: { min: 0, max: 20, step: 2 },
	dimming: { min: 0, max: 0.95, step: 0.05 },
	brightness: { min: 0.2, max: 1, step: 0.1 },
} as const

const clamp = (
	value: unknown,
	{ min, max }: { min: number; max: number },
	fallback: number,
) =>
	typeof value === 'number' && Number.isFinite(value)
		? Math.min(max, Math.max(min, value))
		: fallback

function file() {
	const { data } = getConstants()
	return `${data.replace(/\/$/, '')}/ccp-look.json`
}

export function readLook(): Look {
	try {
		const path = file()
		if (!existsSync(path)) return { ...DefaultLook }
		const saved = JSON.parse(readFileSync(path)) as Partial<Look>
		return {
			wallpaper: saved.wallpaper !== false,
			blur: clamp(saved.blur, Limits.blur, DefaultLook.blur),
			dimming: clamp(saved.dimming, Limits.dimming, DefaultLook.dimming),
			brightness: clamp(
				saved.brightness,
				Limits.brightness,
				DefaultLook.brightness,
			),
		}
	} catch {
		return { ...DefaultLook }
	}
}

export function writeLook(look: Look) {
	writeFileSync(file(), JSON.stringify(look))
}

/**
 * Valenced keeps the colors a theme had when it was picked, so a new palette would only show
 * after picking the theme again. This rewrites the saved colors while this theme is the selected
 * one; Discord shows them after its next restart.
 */
export async function refreshColors(
	id: string,
	palette: { semantic: Record<string, Record<string, string>> },
) {
	try {
		const state = JSON.parse(
			(
				callNativeMethodSync as unknown as (
					name: string,
					args: unknown[],
				) => string
			)('valenced.themes.getState', []),
		)
		const colors = state?.colors
		if (colors?.plugin !== id) return
		if (JSON.stringify(colors.values) === JSON.stringify(palette)) return
		await (
			callNativeMethod as unknown as (
				name: string,
				args: unknown[],
			) => Promise<unknown>
		)('valenced.themes.setColors', [
			JSON.stringify({ ...colors, values: palette }),
		])
	} catch {
		// The colors stay as they were picked.
	}
}

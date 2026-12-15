import { before } from '@valenced/patcher'
import { ReactJSXRuntime } from '@valenced/react'
import { createElement } from 'react'
import { Image, View, type ImageStyle } from 'react-native'

const CHANNEL_COMPONENT = 'TextChannel'
const EMOJI_SIZE = 20
const EMOJI_OFFSET = EMOJI_SIZE * 0.25
const EMOJI_ALIGN: 'transform' | 'margin' | 'view' | 'none' = 'transform'

const BASE =
    '[\\u{1F300}-\\u{1FAFF}\\u{2300}-\\u{23FF}\\u{2600}-\\u{27BF}\\u{2B00}-\\u{2BFF}]'
const EMOJI = new RegExp(
    `[\\u{1F1E6}-\\u{1F1FF}]{2}|${BASE}[\\u{1F3FB}-\\u{1F3FF}]?\\uFE0F?(?:\\u200D${BASE}[\\u{1F3FB}-\\u{1F3FF}]?\\uFE0F?)*`,
    'gu',
)

function emojiUri(emoji: string) {
    let cps = [...emoji].map(c => c.codePointAt(0)!)
    if (!cps.includes(0x200d)) cps = cps.filter(c => c !== 0xfe0f)
    return `asset:///emoji-${cps.map(c => c.toString(16)).join('-')}.png`
}

function emojiElement(key: string, uri: string) {
    const baseStyle: ImageStyle = { width: EMOJI_SIZE, height: EMOJI_SIZE }

    if (EMOJI_ALIGN === 'margin') {
        return createElement(Image, {
            key,
            source: { uri },
            style: { ...baseStyle, marginBottom: -EMOJI_OFFSET },
        })
    }

    const imageStyle: ImageStyle =
        EMOJI_ALIGN === 'transform' || EMOJI_ALIGN === 'view'
            ? { ...baseStyle, transform: [{ translateY: EMOJI_OFFSET }] }
            : baseStyle

    const image = createElement(Image, {
        key: EMOJI_ALIGN === 'view' ? 'i' : key,
        source: { uri },
        style: imageStyle,
    })

    return EMOJI_ALIGN === 'view'
        ? createElement(View, { key, style: baseStyle }, image)
        : image
}

function withEmojiImages(text: string) {
    const parts: unknown[] = []
    let last = 0
    for (const m of text.matchAll(EMOJI)) {
        const at = m.index!
        if (at > last) parts.push(text.slice(last, at))
        parts.push(emojiElement(`e${at}`, emojiUri(m[0])))
        last = at + m[0].length
    }
    if (last < text.length) parts.push(text.slice(last))
    return parts
}

function patchChannelText(args: any[]) {
    const props = args[1]
    const text = props?.children

    if (typeof text !== 'string' || !('experimental_useNativeText' in props)) return args

    EMOJI.lastIndex = 0
    if (!EMOJI.test(text)) return args

    if (!new Error().stack?.includes(`at ${CHANNEL_COMPONENT} `)) return args

    EMOJI.lastIndex = 0
    args[1] = { ...props, children: withEmojiImages(text) }
    return args
}

export default plugin({
    start({ cleanup }) {
        const jsxRuntime = ReactJSXRuntime as any
        cleanup(before(jsxRuntime, 'jsx', patchChannelText))
        cleanup(before(jsxRuntime, 'jsxs', patchChannelText))
    },
})
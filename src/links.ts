import { PHONE } from './content'

export const wa = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`

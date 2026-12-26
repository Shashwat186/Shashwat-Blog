// Turns whatever you type into one consistent, URL-safe form,
// so "System Design" and "system-design" count as the same tag.
export function toTag(text: string): string {
	return text
		.trim()
		.toLowerCase()
		.replace(/#/g, '-sharp')
		.replace(/\+/g, '-plus')
		.replace(/[^\p{L}\p{N}]+/gu, '-')
		.replace(/^-+|-+$/g, '');
}

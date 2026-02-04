/* eslint-disable no-useless-escape */
/* eslint-disable prefer-promise-reject-errors */
export default function copyWithSource (message, source = 'app') {
  if (!message) {
    return Promise.reject('No message provided')
  }

  if (source === 'default') {
    return navigator.clipboard.writeText(message).then(() => message)
  }

  const linkRegex = /(https:\/\/[^\/\s]+\/payment[^\s]*)/g

  const updatedText = message.replace(linkRegex, (match) => {
    try {
      const url = new URL(match)
      url.searchParams.set('source', source)
      return url.toString()
    } catch {
      return match
    }
  })

  return navigator.clipboard.writeText(updatedText).then(() => updatedText)
}

export function addSourceToLinks (text, source = 'app') {
  if (!text) { return text }

  // regex cari semua link http/https
  return text.replace(
    /(https?:\/\/[^\s)]+)/g,
    (url) => {
      try {
        const parsed = new URL(url)
        parsed.searchParams.set('source', source)
        return parsed.toString()
      } catch (err) {
        // kalau bukan URL valid, biarkan apa adanya
        return url
      }
    }
  )
}

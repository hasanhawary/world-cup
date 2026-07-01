export function useShare() {
  async function copyToClipboard(text: string): Promise<boolean> {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = text
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
        return true
      } catch {
        return false
      }
    }
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = text
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
        return true
      } catch {
        return false
      }
    }
  }

  async function nativeShare(data: { title: string; text: string; url: string }): Promise<boolean> {
    if (typeof navigator === 'undefined' || !navigator.share) return false
    try {
      await navigator.share(data)
      return true
    } catch (e: any) {
      if (e.name === 'AbortError') return false
      return false
    }
  }

  function getMatchShareUrl(matchId: string): string {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/matches/${matchId}`
    }
    return `/matches/${matchId}`
  }

  function getTeamShareUrl(slug: string): string {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/teams/${slug}`
    }
    return `/teams/${slug}`
  }

  async function shareMatch(matchId: string, title: string, explicitUrl?: string) {
    const url = explicitUrl || getMatchShareUrl(matchId)
    const shared = await nativeShare({ title, text: title, url })
    if (!shared) {
      await copyToClipboard(url)
    }
  }

  return {
    copyToClipboard,
    nativeShare,
    getMatchShareUrl,
    getTeamShareUrl,
    shareMatch
  }
}
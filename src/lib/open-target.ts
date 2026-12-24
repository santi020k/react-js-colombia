/**
 * Links to a meetup inside the folded years open the fold first, so the browser can scroll to it.
 * Current browsers do this on their own for a new address. This covers older ones, and a second
 * visit to the same link after the fold was closed.
 */
const openFold = (hash: string) => {
  const fold = document.getElementById(decodeURIComponent(hash.slice(1)))?.closest('details')
  if (!fold || fold.open) return false
  fold.open = true
  return true
}

const openCurrent = () => {
  if (openFold(location.hash)) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
}

document.addEventListener('click', event => {
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
  if (link) openFold(link.hash)
})
window.addEventListener('hashchange', openCurrent)
openCurrent()

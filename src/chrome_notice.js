// Cartel a pantalla completa para quien entra con un navegador que no es
// Chrome. Script clásico y al principio del <body>: así tapa la página antes
// del primer paint. Los estilos viven en style.css (no en Tailwind) para no
// depender de que cargue el CDN.
(() => {
  const STORAGE_KEY = "chromeNoticeDismissed"

  // Edge, Opera, Samsung, Brave y los navegadores embebidos (Instagram, etc.)
  // también dicen "Chrome" en el user agent, por eso se miran primero los
  // brands y, si no existen (iOS, http), se descartan a mano.
  function isChrome() {
    const brands = navigator.userAgentData?.brands
    if (brands?.length) return brands.some((b) => b.brand === "Google Chrome")
    const ua = navigator.userAgent
    if (/CriOS\//.test(ua)) return true
    return /Chrome\//.test(ua) && !/Edg|OPR\/|SamsungBrowser|YaBrowser|Vivaldi|; wv\)/.test(ua)
  }

  if (isChrome() || localStorage.getItem(STORAGE_KEY)) return

  const notice = document.createElement("dialog")
  notice.id = "chrome-notice"
  notice.className = "coral-pixels-regular"
  notice.setAttribute("aria-labelledby", "chrome-notice-text")
  notice.innerHTML = `
    <p id="chrome-notice-text">este blog está pensado para ser abierto en chrome</p>
    <button type="button">entrar igual</button>`

  const dismiss = () => {
    notice.remove()
    localStorage.setItem(STORAGE_KEY, "1")
  }
  notice.querySelector("button").addEventListener("click", dismiss)
  notice.addEventListener("close", dismiss) // Escape

  document.body.appendChild(notice)
  // Navegadores viejos sin <dialog>: se muestra igual, solo por CSS.
  if (notice.showModal) notice.showModal()
  else notice.setAttribute("open", "")
})()

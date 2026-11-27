// Gera o QR code da plaquinha: node scripts/qr.mjs
import QRCode from 'qrcode'

const url = 'https://bernardo-vignatti.github.io/arroio-curuzu/'
const opts = { errorCorrectionLevel: 'H', margin: 4, color: { dark: '#05110f', light: '#ffffff' } }
await QRCode.toFile('docs/qr/qr-arroio-curuzu.svg', url, { ...opts, type: 'svg' })
await QRCode.toFile('docs/qr/qr-arroio-curuzu.png', url, { ...opts, width: 2000 })
console.log('QR gerado para', url)

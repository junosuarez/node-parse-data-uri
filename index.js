var toBuffer = require('data-uri-to-buffer')

function parseDataUri (dataUri) {
  var data = toBuffer(dataUri)
  var mime = dataUri.substring(5, dataUri.indexOf(',')).split(';')[0]

  return {
    mimeType: mime ? normalizeMimeType(mime) : 'text/plain;charset=' + data.charset,
    data: data
  }
}

var prefix = /^(\w+\/)+/
function normalizeMimeType(mime) {
  mime = mime.toLowerCase()
  var once = mime.match(prefix)
  if (!once || !(once = once[1])) {
    return mime
  }
  return mime.replace(prefix, once)

}

module.exports = parseDataUri

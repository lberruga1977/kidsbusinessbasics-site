/* Signup buttons carry site-default UTM tags in their href. If the visitor arrived with their own UTM tags
   (an ad, a post, an email), pass those on to the signup page instead, so the signup can be tied to its source.
   Only letters, numbers, hyphen and underscore are passed (max 40), matching A1. Default utm_content stays unless the visitor sends a valid utm_content. No cookies, no storage. */
(function () {
  var incoming = {}, has = false
  location.search.replace(/^\?/, '').split('&').forEach(function (p) {
    var i = p.indexOf('=')
    if (i < 1) return
    var k = p.slice(0, i).toLowerCase(), v = p.slice(i + 1)
    if (!/^utm_(source|medium|campaign|term|content)$/.test(k) || !v) return
    try { v = decodeURIComponent(v.replace(/\+/g, ' ')) } catch (e) {}
    if (!/^[A-Za-z0-9_-]{1,40}$/.test(v)) return
    incoming[k] = v; has = true
  })
  if (!has) return
  var links = document.querySelectorAll('a[href*="subscribepage.io"]')
  for (var n = 0; n < links.length; n++) {
    try {
      var u = new URL(links[n].getAttribute('href'), location.href)
      for (var k in incoming) u.searchParams.set(k, incoming[k])
      links[n].setAttribute('href', u.toString())
    } catch (e) {}
  }
})()

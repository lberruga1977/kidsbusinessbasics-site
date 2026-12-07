/* Signup buttons carry site-default UTM tags in their href. If the visitor arrived with their own UTM tags
   (an ad, a post, an email), pass those on to the signup page instead, so the signup can be tied to its source. */
(function () {
  var incoming = {}, has = false
  location.search.replace(/^\?/, '').split('&').forEach(function (p) {
    var i = p.indexOf('=')
    if (i < 1) return
    var k = p.slice(0, i).toLowerCase(), v = p.slice(i + 1)
    if (/^utm_(source|medium|campaign|term|content)$/.test(k) && v) { incoming[k] = v; has = true }
  })
  if (!has) return
  var links = document.querySelectorAll('a[href*="subscribepage.io"]')
  for (var n = 0; n < links.length; n++) {
    try {
      var u = new URL(links[n].getAttribute('href'), location.href)
      for (var k in incoming) {
        var v = incoming[k]
        try { v = decodeURIComponent(v.replace(/\+/g, ' ')) } catch (e) {}
        u.searchParams.set(k, v)
      }
      links[n].setAttribute('href', u.toString())
    } catch (e) {}
  }
})()

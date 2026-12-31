// Loaded before the app, and apart from it. Now and then one of the app's files does not arrive (seen in Chrome with the service worker
// running, about once in 600 starts), and the browser then never asks for it again: the screen stays empty. Loading the page again cures it.
(function () {
  var KEY = 'shoreline-start', done = false
  var empty = function () { var app = document.getElementById('app'); return !!app && !app.firstElementChild }
  // Safari's engine remembers that a file failed, also on the page loaded next, and does not ask for it again until something fetches it past
  // the cache. Ten seconds at most, for a line that hangs.
  function reload() {
    var parts = [].map.call(document.querySelectorAll('link[rel=modulepreload], script[type=module]'), function (el) {
      return fetch(el.href || el.src, { cache: 'reload' }).catch(function () { /* the next page will show it */ })
    })
    Promise.race([Promise.all(parts), new Promise(function (ok) { setTimeout(ok, 10000) })]).then(function () { location.reload() })
  }
  function again() {
    if (done || !empty()) return
    done = true
    try {
      // At most twice in a minute, so a page that really is broken does not spin.
      var last = JSON.parse(sessionStorage.getItem(KEY) || '[]').filter(function (t) { return Date.now() - t < 60000 })
      if (last.length < 2) { sessionStorage.setItem(KEY, JSON.stringify(last.concat(Date.now()))); reload(); return }
    } catch (e) { /* no storage to count in, so only by hand */ }
    var box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button')
    box.className = 'nostart'
    p.textContent = 'האפליקציה לא נטענה.'
    b.className = 'btn main'; b.type = 'button'; b.textContent = 'נסו שוב'
    b.addEventListener('click', function () { try { sessionStorage.removeItem(KEY) } catch (e) { /* nothing to forget */ } b.disabled = true; reload() })
    box.append(p, b)
    document.getElementById('app').append(box)
  }
  // The browser reports a file that did not come at the script that needs it, also when it is a part of a part.
  document.addEventListener('error', function (e) { if (e.target instanceof HTMLScriptElement && e.target.type === 'module') setTimeout(again, 0) }, true)
  addEventListener('load', function () { setTimeout(again, 8000) })
})()

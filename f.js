/* The app loads this when a page is complete. t.js is there already (the app's start script loads it first); if that
   did not get through, it is loaded now. */
if (!window.erikOn) {
  (function (me) {
    var s = document.createElement('script'), url = me.src.replace(/\/f\.js.*$/, '/t.js');
    s.src = window.trustedTypes ? trustedTypes.createPolicy('erik', { createScriptURL: function (u) { return u; } }).createScriptURL(url) : url;
    (document.head || document.documentElement).appendChild(s);
  })(document.currentScript);
}

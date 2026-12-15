// ==UserScript==
// @name         OAuth callback tab closer
// @namespace    http://odell.sh/tampermonkey
// @version      2026.12.15
// @description  Close the local OAuth callback tabs that CLI logins leave behind
// @author       michael.odell
// @match        http://127.0.0.1/callback*
// @match        http://localhost/callback*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        window.close
// @downloadURL  https://raw.githubusercontent.com/michael-odell/tampermonkey/main/oauth-callback-closer.user.js
// @updateURL    https://raw.githubusercontent.com/michael-odell/tampermonkey/main/oauth-callback-closer.user.js
// ==/UserScript==

(function() {
    'use strict';

    // Matches e.g. `http://127.0.0.1:56454/callback?code=...&state=...`.  A host without a port in
    // `@match` matches any port.  Requiring `code` and `state` avoids closing unrelated local dev pages.
    const params = new URLSearchParams(location.search);
    if (!params.has("code") || !params.has("state")) {
        return;
    }

    // Give the CLI's local server time to receive the code before closing.
    console.log("OAuth callback detected. Closing tab.");
    setTimeout(function() {
        window.close();
    }, 3000);

})();

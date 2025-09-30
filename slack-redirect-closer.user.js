// ==UserScript==
// @name         Slack redirection tab closer
// @namespace    http://odell.sh/tampermonkey
// @version      2025.09.30
// @description  Close the "redirecting..." pages slack opens when you click a slack link
// @author       michael.odell
// @match        https://*.slack.com/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        window.close
// @downloadURL  https://raw.githubusercontent.com/michael-odell/tampermonkey/main/slack-redirect-closer.user.js
// @updateURL    https://raw.githubusercontent.com/michael-odell/tampermonkey/main/slack-redirect-closer.user.js
// ==/UserScript==

(function() {
    'use strict';

    // Check periodically for this my target title until it turns up (or doesn't)
    const interval = setInterval(function() {
       if (document.title.includes("Redirecting")) {
            console.log("Slack redirector detected. Closing tab.");
            // Stop checking, we found it.
            clearInterval(interval);
            // Close window after giving it a moment to launch the Slack app.
            setTimeout(function(){
                window.close();
            }, 1000);
        }
    }, 200); // Check every 200 milliseconds

    // As a fallback, stop checking after 5 seconds to prevent it from running forever.
    setTimeout(function() {
        clearInterval(interval);
    }, 5000);

})();

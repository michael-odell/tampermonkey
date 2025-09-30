# Tampermonkey userscripts

I like to keep as much of my system configuration as code as possible, and tampermonkey falls within
that for me.  In this repo, I keep my tampermonkey scripts.

Nothing fancy for installation right now.  I just point tampermonkey at the scripts individually.
Yes, I have to add each one manually on any machine I'm interested in, but once it's added,
tampermonkey will keep it updated for me.

## Adding one of these to tampermonkey

To add the script to a tampermonkey-equipped browser, just open the `@downloadURL` directly.
Tampermonkey will detect it is a script and as long as updates are configured, will periodically
check for updates

**MAKE SURE** to change the version string in the tampermonkey script if you want it to notice and do
the updates, though!

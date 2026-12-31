# Squint

Sixteen hospital signs drawn from the blur backwards. Live page: https://hwiery.github.io/squint/

`glyphs.js` holds three sets of the same signs: a thin outline (A), the same outline made heavy (M), and Squint (B).
`raster.mjs` turns them into 100 px masks (needs Playwright), and `measure.py` runs the model observer: blur, small shift, noise, nearest template.

The observer is a program. It measures whether signs can be told apart, not whether people understand them, and the set has not been tested with people who have low vision.

Designed with Claude Code. Signs: CC BY 4.0. Scripts: MIT.

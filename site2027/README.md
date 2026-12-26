# MXSG homepage 2027 (Squarespace embed)

Files: loader.js (entry), mxsg.css, mxsg.html, mxsg.js, assets/.
Served through jsDelivr pinned to a commit. Embed in a Squarespace Code Block:

    <div id="mxsg-root"></div><script src="https://cdn.jsdelivr.net/gh/MXSG26/mxsg26.github.io@COMMIT/site2027/loader.js"></script>

loader.js reads its own URL, so mxsg.css, mxsg.html and mxsg.js load from the same commit.
Image URLs inside mxsg.html are pinned to the commit that added assets/.
To update: change files, push, then swap COMMIT in the Code Block.

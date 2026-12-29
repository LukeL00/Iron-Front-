#!/bin/sh
# Builds index.html (the playable game) from src/: inlines the sound engine, sprite art and map data into template.html.
set -e
cd "$(dirname "$0")/src"
cat sprites_base.js towns.js landmarks.js hq.js ships.js planes.js > /tmp/iron-front-sprites.js
python3 -c "
s=open('template.html').read()
s=s.replace('/*SFX*/',open('sfx.js').read()).replace('/*SPRITES*/',open('/tmp/iron-front-sprites.js').read()).replace('/*MAPDATA*/',open('map.json').read()).replace('/*MOTION*/',open('motion.js').read()+open('motion_ui.js').read())
open('../index.html','w').write(s)"
echo "built index.html"

#!/bin/sh
# src 폴더의 조각들을 이어 붙여서 index.html 하나로 만들어요.
cd "$(dirname "$0")/src"
cat p1_head.html p5_css.html p2_words.js p2b_content.js p2c_levels.js p2d_more.js p3_art.js p3b_art2.js p4_mons.js p3c_3d.js p3d_creatures.js p3e_gen.js p3f_world.js p3g_player.js p3h_evo.js p6_app.js p7_game.js > ../index.html
echo '</script></body></html>' >> ../index.html
echo "index.html 완성!"

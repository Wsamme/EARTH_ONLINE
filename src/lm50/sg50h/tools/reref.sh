#!/bin/bash
SC=/tmp/claude-0/-home-claude/bad1757d-5741-5c42-90f7-67ab565b955b/scratchpad
cd $SC
for a in 'sg50h_1|sgchangiprison|1.356417|103.969628|190' 'sg50h_2|sgsitpunggol|1.412300|103.909100|230'; do
  g=${a%%|*}; REREF="$a" REF_OUT=$SC/lm50/sg50h/ bash lm33/kit/heavy.sh python3 /home/claude/earth_online/src/lm50/s50_refs_sg.py $g > $SC/lm50/sg50h/reref_$g.log 2>&1
done
echo done > $SC/lm50/sg50h/reref.done

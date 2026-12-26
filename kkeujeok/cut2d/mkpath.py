# 그전 장면에서 뽑은 카메라 길(말_장면.json)을 campath_말.js 로 묶는다
import json,sys,glob
B='/tmp/claude-0/s/260731527490/scratchpad/path/'
for L in sys.argv[1:]:
    o={i:json.load(open(f'{B}{L}_{i}.json')) for i in range(1,32)}
    open(f'/home/user/-/kkeujeok/cut2d/campath_{L}.js','w').write('window.CAMP='+json.dumps(o,separators=(',',':'))+';')

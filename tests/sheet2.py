import sys
from PIL import Image
tag=sys.argv[1]; ids=[int(x) for x in sys.argv[2].split(',')]; sc=float(sys.argv[3]); out=sys.argv[4]
rows=[]
for n in ids:
    ims=[Image.open('cam-%s-%d-%d.png'%(tag,n,j)).convert('RGB') for j in range(8)]
    w,h=ims[0].size; W,H=int(w*sc),int(h*sc)
    m=Image.new('RGB',(W*8,H),'white')
    for j,im in enumerate(ims): m.paste(im.resize((W,H),Image.LANCZOS),(j*W,0))
    rows.append(m)
M=Image.new('RGB',(rows[0].size[0],sum(r.size[1]+4 for r in rows)),'white');y=0
for r in rows: M.paste(r,(0,y)); y+=r.size[1]+4
M.save(out,quality=82)

import os
from PIL import Image,ImageDraw
os.makedirs('assets',exist_ok=True)
for name,size in [('icon.png',1024),('adaptive-icon.png',1024),('splash.png',1024)]:
    img=Image.new('RGB',(size,size),(11,20,26));d=ImageDraw.Draw(img);s=size/100
    d.ellipse([34*s,14*s,66*s,46*s],fill=(0,168,132))
    d.pieslice([14*s,44*s,86*s,104*s],180,360,fill=(0,168,132))
    img.save('assets/'+name)
print('icons ok')

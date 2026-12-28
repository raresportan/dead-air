from PIL import Image,ImageDraw
import io,struct
im=Image.new('RGBA',(1024,1024))
d=ImageDraw.Draw(im)
red='#c62421'
white='#f6ead7'
black='#0c1015'
d.rounded_rectangle((76,76,948,948),195,black)
d.ellipse((139,139,885,885),red)
d.rectangle((474,600,550,902),black)
d.rounded_rectangle((272,229,752,785),205,black)
d.rounded_rectangle((313,153,711,724),157,white,black,24)
for y in range(290,609,53):
 d.rounded_rectangle((344,y,680,y+27),13,black)
d.rectangle((483,235,541,660),white)
for x in [423,473,523,573]:d.rounded_rectangle((x,202,x+23,263),10,black)
d.ellipse((478,404,546,472),red)
d.rounded_rectangle((335,855,689,887),14,white)
b=b''
for size,tag in [(16,'icp4'),(32,'icp5'),(64,'icp6'),(128,'ic07'),(256,'ic08'),(512,'ic09'),(1024,'ic10')]:
 o=io.BytesIO();im.resize((size,size),Image.Resampling.LANCZOS).save(o,format='PNG');p=o.getvalue()
 b+=tag.encode()+struct.pack('>I',len(p)+8)+p
open('src/DeadAir.icns','wb').write(b'icns'+struct.pack('>I',len(b)+8)+b)

from PIL import Image, ImageDraw, ImageFont
img = Image.open(r"water-mark\color.jpg")
draw=ImageDraw.Draw(img)
text="Credit:Pexels"
font=ImageFont.truetype("arial.ttf",250)
# textwidth, textheight = draw.textsize(text, font)
# width,height = img.size
# x=width/2-textwidth/2
# y=height/2-textheight-50
draw.text((20,30),text,font=font)
print(img.size, img.width, img.height, img.mode)
# print(img.info)
img.save("new.png")
Image.open("new.png")

# img.save('/water-mark/new_color.jpg')
# Image.open('/water-mark/new_color.jpg')
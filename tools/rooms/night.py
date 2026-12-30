# a room at night: a deep green wall, one lamp on the painting
wall=mat('wall',(.135,.215,.195),.82,noise_amt=.13); back(wall,3.3); ceil(mat('ceil',(.10,.14,.13),.9),3.5); floor(mat('floor',rough=.34,tex='wood_floor',scale=.45,uv=True,nor=.5,sat=.75,val=.42,rot=math.pi/2)); run([(0,.13),(.014,.13),(.016,.12),(.016,0)],wall,-6,6)
e,s=place('modern_wooden_cabinet',0,-.30,0,0,1.0); top=s[2]
place('brass_vase_01',-1.02,-.28,top,0,.72); place('wooden_bowl_01',.98,-.30,top,.4,.8)
place('mid_century_lounge_chair',1.66,-1.05,0,-.62,.96)
brass=mat('brass',(.78,.62,.36),.25,1); z=AZ+AH/2   # the picture lamp
box(-.24,.24,-.235,-.205,z+.135,z+.165,brass,.012); box(-.008,.008,-.215,0,z+.168,z+.182,brass,.003); lathe([(0,0),(.03,0),(.03,.012),(0,.012)],brass,0,-.004,z+.169)
warm=(1,.80,.56); spot(0,-1.75,2.93,(0,0,AZ-.05),170,58,1,warm,.05); spot(0,-2.3,2.93,(0,0,1.1),190,96,1,warm,.12); area(0,-.215,z+.13,(0,-.03,AZ-.1),.42,.02,1.6,warm,spread=150)
area(-2.6,-3.2,2.2,(.3,-.4,.6),1.2,2.0,24,(.70,.80,1)); area(2.8,-5.5,2.2,(1.2,-.6,.7),1.5,1.5,75,(1,.80,.60)); world((.6,.7,.9),.05)
rg=box(-1.5,1.1,-3.4,-1.0,0,.016,mat('wool',rough=1,tex='curly_teddy_natural',scale=1.6,sat=.3,val=.9,tint=(.27,.24,.20),bump=1,sheen=.2),.006)
LOOK='AgX - Medium High Contrast'; EXPO=1.0

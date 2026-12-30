# a calm modern home: a plain warm white wall, a low linen sofa, daylight through thin curtains
wall=mat('wall',(.88,.87,.845),.9,noise_amt=.16); back(wall,3.3); ceil(mat('ceil',(.93,.92,.90),.95),2.86); floor(mat('floor',rough=.5,tex='wood_floor',scale=.42,uv=True,nor=.5,sat=.45,val=1.7,rot=math.pi/2))
box(-6,6,-.012,0,0,.07,wall)
lin_=mat('linen',rough=.95,tex='rough_linen',scale=2.2,sat=0,val=1.38,tint=(.86,.83,.76),nor=1,sheen=.15); clay=mat('clay',rough=.95,tex='rough_linen',scale=2.2,sat=0,val=1.3,tint=(.50,.49,.42),nor=1,sheen=.15); dark=mat('dark',(.12,.11,.10),.5)
Y=-.62; box(-1.10,1.10,Y-.36,Y+.40,.0,.10,dark,.01)
cushion(0,Y,.205,2.34,.92,.21,lin_,.02,0,seed=1,wr=.002)
for i,x in enumerate((-.515,.515)): sewn(x,Y-.045,.405,1.025,.87,.17,lin_,.45,.0092,seed=2+i,r=.03); sewn(x,Y+.27,.66,1.0,.20,.44,lin_,.36,.0126,axis=1,rx=-.20,rz=(-.012,.015)[i],seed=5+i,r=.045)
for s in(-1,1): sewn(s*1.115,Y,.33,.15,.94,.46,lin_,.22,.0034,axis=0,seed=8+s,r=.03)
sewn(0,Y+.42,.44,2.34,.13,.62,lin_,.14,.0017,axis=1,seed=12,cell=.03,r=.03); sewn(-.80,Y+.07,.715,.50,.15,.44,clay,4.5,.035,axis=1,rx=-.36,ry=.05,rz=.12,seed=14,cell=.016,pinch=.86,pipe=0,r=.01)
settle()
XR=1.98; n=420; v=[]   # the curtain
for i in range(n+1):
    y=-i/n*4.2; a=.062*math.sin(y*34+1.1*math.sin(y*7))+.014*math.sin(y*113)
    for z in(.015,1.4,2.85): v.append((XR+a*(1.15 if z<1 else 1 if z<2 else .8),y,z))
cm=mat('sheer',(.95,.93,.89),.9); nn,ll=cm.node_tree.nodes,cm.node_tree.links; t=nn.new('ShaderNodeBsdfTranslucent'); t.inputs[0].default_value=(.93,.91,.87,1); mx=nn.new('ShaderNodeMixShader'); mx.inputs[0].default_value=.42; ll.new(nn['Principled BSDF'].outputs[0],mx.inputs[1]); ll.new(t.outputs[0],mx.inputs[2]); ll.new(mx.outputs[0],nn['Material Output'].inputs['Surface'])
obj('curtain',v,[(i*3+k,i*3+3+k,i*3+4+k,i*3+1+k) for i in range(n) for k in(0,1)],cm,True)
area(XR+1.0,-2.0,1.5,(XR-1,-2.0,1.3),4.4,3.2,360,(.97,.985,1)); area(-1.5,-7.5,2.3,(0,0,1.4),5,3,150,(.99,.99,1)); world((.97,.985,1),.30)
brass=mat('brass',(.70,.56,.34),.28,1); shade_=mat('shade',(.93,.89,.80),.9)   # a reading lamp, switched off
lathe([(0,0),(.14,0),(.14,.012),(.012,.02),(.009,.03),(.009,1.42)],brass,-1.72,-.50); lathe([(.20,1.30),(.15,1.62),(.146,1.62),(.196,1.30)],shade_,-1.72,-.50)
rg=box(-1.65,1.65,-3.4,-.85,0,.022,mat('wool',rough=1,tex='curly_teddy_natural',scale=1.6,sat=.15,val=1.12,tint=(.90,.88,.84),bump=1,sheen=.4),.01)
oak=mat('oak',rough=.45,tex='wood_floor',scale=1.1,sat=.7,val=.55); R0=[(0,0),(.19,0),(.20,.01),(.20,.255),(0,.255)]; lathe([(r,z) for r,z in R0],oak,.52,-1.72,.022); lathe([(0,.255),(.43,.255),(.445,.262),(.45,.275),(.45,.29),(.445,.302),(.43,.309),(0,.309)],oak,.52,-1.72,.022,96); place('ceramic_vase_04',.42,-1.66,.331,.5,.62); box(.56,.80,-1.88,-1.70,.331,.352,mat('book',(.20,.27,.33),.7),.003); box(.575,.785,-1.87,-1.715,.352,.368,mat('book2',(.80,.76,.68),.7),.003)
LOOK='AgX - Medium High Contrast'; EXPO=.22

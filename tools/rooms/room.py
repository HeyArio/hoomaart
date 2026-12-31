"""Builds the three rooms a work can be seen in (public/site/i/home-old-tall, home-modern-tall, home-night-tall and the same three as -wide). The walls are empty: the site hangs the work.
Needs Blender as a Python module (pip install bpy) and the free models and textures of Poly Haven (CC0), which fetch.py brings:
     python3 tools/rooms/fetch.py <folder>          once, about 85 MB
     python3 tools/rooms/rug.py <folder>            once, the rug of the old house
     python3 tools/rooms/room.py old|modern|night <width> <samples> <out.png> <folder>      2000 and 72 for the site, 600 and 12 to try something
     python3 tools/rooms/save.py <out.png> public/site/i/<new name>.jpg [grain]      1.5 of grain for the night, or its dark wall shows rings
Then run tools/pictures.py and write the name into photo() in main.js.
The three share one camera, 555 cm of wall from side to side, and one place for the work, its middle 164 cm above the floor.
What stands in a room is in old.py, modern.py and night.py. T=2 in front of the command uses two processor cores,
WIDE=1 shows more wall on both sides, for computers (2560 and 56 for the site)."""
import bpy, sys, math, os, bmesh, mathutils, time
from mathutils import Vector, noise
which, W, SPP, OUT, B = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), os.path.abspath(sys.argv[4]), os.path.join(os.path.abspath(sys.argv[5]), '')
HERE = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; bpy.ops.preferences.addon_enable(module='io_scene_gltf2')
D,CZ,VW,MID=5.6,1.45,5.6,1.10; H=round(W*.75)
WIDE=bool(os.environ.get('WIDE'))
if WIDE: H=round(W*35/64); VW*=48/35   # the same room at the same scale, with more wall on both sides: for windows wider than they are high
def lin(c): return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)
def mat(name,col=(.8,.8,.8),rough=.7,metal=0,tex=None,scale=1,tint=None,sat=1,val=1,bump=0,uv=False,nor=0,mix=1,sheen=0,noise_amt=0,rot=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; n,l=m.node_tree.nodes,m.node_tree.links; p=n['Principled BSDF']; p.inputs['Base Color'].default_value=(*lin(col),1); p.inputs['Roughness'].default_value=rough; p.inputs['Metallic'].default_value=metal
    if sheen: p.inputs['Sheen Weight'].default_value=sheen
    if tex or noise_amt: 
        tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(scale,)*3; mp.inputs['Rotation'].default_value=(0,0,rot); l.new(tc.outputs['UV' if uv else 'Object'],mp.inputs['Vector'])
    if tex:
        def im(k,data):
            f=tex if k is None else B+f't/{tex}_{k}.jpg'; i=n.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(f); i.image.colorspace_settings.name='Non-Color' if data else 'sRGB'
            if not uv: i.projection='BOX'; i.projection_blend=.25
            l.new(mp.outputs['Vector'],i.inputs['Vector']); return i
        c=im(None if os.path.isabs(tex) else 'diff',False); out=c.outputs['Color']
        if sat!=1 or val!=1: h=n.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=sat; h.inputs['Value'].default_value=val; l.new(out,h.inputs['Color']); out=h.outputs['Color']
        if tint: x=n.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs['Factor'].default_value=mix; l.new(out,x.inputs['A']); x.inputs['B'].default_value=(*lin(tint),1); out=x.outputs['Result']
        l.new(out,p.inputs['Base Color'])
        if bump: b=n.new('ShaderNodeBump'); b.inputs['Strength'].default_value=bump; b.inputs['Distance'].default_value=.004; l.new(c.outputs['Color'],b.inputs['Height']); l.new(b.outputs['Normal'],p.inputs['Normal'])
        if nor: q=im('nor',True); k=n.new('ShaderNodeNormalMap'); k.inputs['Strength'].default_value=nor; l.new(q.outputs['Color'],k.inputs['Color']); l.new(k.outputs['Normal'],p.inputs['Normal'])
        if nor: q=im('rough',True); r=n.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value=max(rough-.2,.05); r.inputs['To Max'].default_value=min(rough+.2,1); l.new(q.outputs['Color'],r.inputs['Value']); l.new(r.outputs['Result'],p.inputs['Roughness'])
    if noise_amt:   # hand-laid plaster: large soft unevenness, no pattern
        z=n.new('ShaderNodeTexNoise'); z.inputs['Scale'].default_value=2.2; z.inputs['Detail'].default_value=9; z.inputs['Roughness'].default_value=.62; l.new(mp.outputs['Vector'],z.inputs['Vector']); b=n.new('ShaderNodeBump'); b.inputs['Strength'].default_value=noise_amt; b.inputs['Distance'].default_value=.02; l.new(z.outputs['Fac'],b.inputs['Height']); l.new(b.outputs['Normal'],p.inputs['Normal'])
        r=n.new('ShaderNodeMix'); r.data_type='RGBA'; r.inputs['A'].default_value=(*[x*.93 for x in lin(col)],1); r.inputs['B'].default_value=(*[min(x*1.06,1) for x in lin(col)],1); l.new(z.outputs['Fac'],r.inputs['Factor']); l.new(r.outputs['Result'],p.inputs['Base Color'])
    return m
def obj(name,v,f,m,smooth=False,uv=None):
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); me.update(); o=bpy.data.objects.new(name,me); S.collection.objects.link(o); me.materials.append(m)
    if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    if uv:
        u=me.uv_layers.new(); 
        for lp in me.loops: u.data[lp.index].uv=uv(me.vertices[lp.vertex_index].co)
    return o
def box(x0,x1,y0,y1,z0,z1,m,bev=0,seg=3):
    v=[(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)]; f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]; o=obj('box',v,f,m)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; b.harden_normals=True; o.data.polygons.foreach_set('use_smooth',[True]*6); 
    return o
def frame(x0,x1,z0,z1,prof,m,y=0):   # a mitred moulding: prof = (inwards, out of the wall)
    v,f=[],[]; n=len(prof)
    for u,d in prof: v+=[(x0+u,y-d,z0+u),(x1-u,y-d,z0+u),(x1-u,y-d,z1-u),(x0+u,y-d,z1-u)]
    for i in range(n-1):
        for k in range(4): a,b=i*4+k,i*4+(k+1)%4; f.append((a,b,b+4,a+4))
    return obj('frame',v,f,m)
def run(prof,m,x0,x1):   # cornice or skirting along the back wall: prof = (out of the wall, height)
    n=len(prof); return obj('run',[(x,-d,z) for x in(x0,x1) for d,z in prof],[(i,i+1,n+i+1,n+i) for i in range(n-1)],m)
def runside(prof,m,x,s,y0,y1):
    n=len(prof); return obj('run',[(x+s*d,y,z) for y in(y0,y1) for d,z in prof],[(i,i+1,n+i+1,n+i) for i in range(n-1)],m)
def cushion(cx,cy,cz,w,d,h,m,r=.06,puff=.03,rx=0,rz=0,seed=0,wr=.006,n=26):   # a soft block
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=2); bmesh.ops.subdivide_edges(bm,edges=bm.edges[:],cuts=n,use_grid_fill=True); hx,hy,hz=w/2,d/2,h/2; r=min(r,hx,hy,hz)*.999
    for v in bm.verts:
        p=v.co; q=Vector((p.x*hx,p.y*hy,p.z*hz)); i=Vector([max(-(a-r),min(a-r,b)) for a,b in zip((hx,hy,hz),q)]); e=q-i; o=i+(e.normalized()*r if e.length>1e-6 else e); u,t,s=p.x,p.y,p.z
        o.z+=math.copysign(puff*(1-u*u)*(1-t*t),s)*abs(s)**.5 if s else 0; o.y+=(puff*.5*(1-u*u)*(1-s*s))*(t if abs(t)>.98 else 0); o.x+=(puff*.35*(1-t*t)*(1-s*s))*(u if abs(u)>.98 else 0)
        nn=noise.noise_vector(o*5+Vector((seed*7.1,seed*3.3,0)))*wr+noise.noise_vector(o*14+Vector((seed,0,seed*5)))*wr*.35; v.co=o+nn
    me=bpy.data.meshes.new('c'); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('c',me); S.collection.objects.link(o); me.materials.append(m); me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); o.location=(cx,cy,cz); o.rotation_euler=(rx,0,rz); return o
SOFT=[]
def sewn(cx,cy,cz,w,d,h,m,press=2.5,grow=.02,axis=2,rx=0,ry=0,rz=0,seed=0,cell=.022,r=.02,pipe=.0055,bend=.6,pinch=0):
    n=[max(4,round(q/cell)) for q in(w,d,h)]; idx,v,f={},[],[]; hs=(w/2,d/2,h/2)
    def V(i,j,k):
        q=(i,j,k)
        if q not in idx:
            p=Vector([(a/b*2-1)*c for a,b,c in zip(q,n,hs)]); e=Vector([max(-(c-r),min(c-r,a)) for a,c in zip(p,hs)]); g=p-e
            if sum(abs(x)>1e-7 for x in g)>1: p=e+g.normalized()*r
            if pinch: u,t=(p.x/hs[0])**2,(p.z/hs[2])**2; p.y*=1-pinch*max(u,t)**3; p.x*=1-.05*(1-t); p.z*=1-.05*(1-u)
            p+=noise.noise_vector(p*9+Vector((seed*3.7,seed*1.3,seed)))*.0025; idx[q]=len(v); v.append(p)
        return idx[q]
    for i in range(n[0]):
        for j in range(n[1]): f+=[(V(i,j,0),V(i,j+1,0),V(i+1,j+1,0),V(i+1,j,0)),(V(i,j,n[2]),V(i+1,j,n[2]),V(i+1,j+1,n[2]),V(i,j+1,n[2]))]
    for i in range(n[0]):
        for k in range(n[2]): f+=[(V(i,0,k),V(i+1,0,k),V(i+1,0,k+1),V(i,0,k+1)),(V(i,n[1],k),V(i,n[1],k+1),V(i+1,n[1],k+1),V(i+1,n[1],k))]
    for j in range(n[1]):
        for k in range(n[2]): f+=[(V(0,j,k),V(0,j,k+1),V(0,j+1,k+1),V(0,j+1,k)),(V(n[0],j,k),V(n[0],j+1,k),V(n[0],j+1,k+1),V(n[0],j,k+1))]
    A,Bx=[a for a in range(3) if a!=axis]; loops=[]
    for e in((0,n[axis]) if not pinch else (n[axis]//2,)):
        L=[(a,0) for a in range(n[A])]+[(n[A],b) for b in range(n[Bx])]+[(a,n[Bx]) for a in range(n[A],0,-1)]+[(0,b) for b in range(n[Bx],0,-1)]; q=[]
        for a,b in L: t=[0,0,0]; t[axis]=e; t[A]=a; t[Bx]=b; q.append(V(*t))
        loops.append(q)
    o=obj('sewn',[tuple(p) for p in v],f,m,True); o.location=(cx,cy,cz); o.rotation_euler=(rx,ry,rz)
    g=o.modifiers.new('cl','CLOTH'); c=g.settings; c.quality=6; c.mass=.25; c.tension_stiffness=c.compression_stiffness=14; c.shear_stiffness=8; c.bending_stiffness=bend; c.air_damping=3; c.use_pressure=True; c.uniform_pressure_force=press; c.shrink_min=-grow; c.effector_weights.gravity=0; g.collision_settings.use_collision=False; g.collision_settings.use_self_collision=False
    if grow: 
        k=o.vertex_groups.new(name='loose'); k.add([i for i in range(len(v)) if i not in {x for q in loops for x in q}],1,'REPLACE')
    SOFT.append((o,loops,m,pipe)); return o
def settle(frames=26):   # let the cloth find its shape, keep it, and sew the piping along its seams
    S.frame_start,S.frame_end=1,frames
    for o,*_ in SOFT: o.modifiers['cl'].point_cache.frame_end=frames
    for i in range(1,frames+1): S.frame_set(i)
    dg=bpy.context.evaluated_depsgraph_get()
    for o,loops,m,pipe in SOFT:
        me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data=me; b=o.modifiers.new('s','SUBSURF'); b.levels=b.render_levels=1
        if pipe:
            for q in loops:
                cu=bpy.data.curves.new('pipe','CURVE'); cu.dimensions='3D'; cu.bevel_depth=pipe; cu.bevel_resolution=3; sp=cu.splines.new('POLY'); sp.points.add(len(q)-1); sp.use_cyclic_u=True
                for a,i in zip(sp.points,q): a.co=(*me.vertices[i].co,1)
                cu.materials.append(m); k=bpy.data.objects.new('pipe',cu); S.collection.objects.link(k); k.location,k.rotation_euler=o.location,o.rotation_euler
def lathe(prof,m,x,y,z=0,n=64):
    v=[(x+r*math.cos(2*math.pi*k/n),y+r*math.sin(2*math.pi*k/n),z+h) for r,h in prof for k in range(n)]; f=[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k) for i in range(len(prof)-1) for k in range(n)]; return obj('lathe',v,f,m,True)
def place(k,x,y,z=0,rz=0,sc=1,fix=None):
    a=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=B+f'm/{k}/{k}.gltf'); new=[o for o in bpy.data.objects if o not in a]; bpy.context.view_layer.update()
    P=[o.matrix_world@Vector(c) for o in new if o.type=='MESH' for c in o.bound_box]; lo=[min(p[i] for p in P) for i in range(3)]; hi=[max(p[i] for p in P) for i in range(3)]
    e=bpy.data.objects.new(k,None); S.collection.objects.link(e); c=Vector(((lo[0]+hi[0])/2,(lo[1]+hi[1])/2,lo[2]))
    for o in new:
        if o.parent is None: o.parent=e; o.matrix_parent_inverse=mathutils.Matrix.Translation(-c)
    e.location=(x,y,z); e.rotation_euler=(0,0,rz); e.scale=(sc,)*3; print(k,[round(h-l,2) for l,h in zip(lo,hi)])
    for o in new:
        if o.type=='MESH' and fix: 
            for ms in o.material_slots: fix(ms.material)
    return e,[h-l for l,h in zip(lo,hi)]
def shade(sat=1,val=1,tint=None):   # the same cloth in a quieter colour
    def f(m):
        n,l=m.node_tree.nodes,m.node_tree.links; p=next((x for x in n if x.type=='BSDF_PRINCIPLED'),None)
        if not p or m.get('done'): return
        m['done']=1; i=p.inputs['Base Color']
        if not i.is_linked: return
        s=i.links[0].from_socket; h=n.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=sat; h.inputs['Value'].default_value=val; l.new(s,h.inputs['Color']); o=h.outputs['Color']
        if tint: x=n.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs['Factor'].default_value=1; l.new(o,x.inputs['A']); x.inputs['B'].default_value=(*lin(tint),1); o=x.outputs['Result']
        l.new(o,i)
    return f
def area(x,y,z,to,w,h,power,col=(1,1,1),cam=False,spread=180):
    d=bpy.data.lights.new('a','AREA'); d.shape='RECTANGLE'; d.size,d.size_y=w,h; d.energy=power; d.color=col; d.spread=math.radians(spread); o=bpy.data.objects.new('a',d); S.collection.objects.link(o); o.location=(x,y,z); o.rotation_euler=(Vector(to)-Vector((x,y,z))).to_track_quat('-Z','Y').to_euler(); o.visible_camera=cam; o.visible_glossy=cam; return o
def spot(x,y,z,to,power,deg,blend,col,size=.03):
    d=bpy.data.lights.new('s','SPOT'); d.energy=power; d.spot_size=math.radians(deg); d.spot_blend=blend; d.color=col; d.shadow_soft_size=size; o=bpy.data.objects.new('s',d); S.collection.objects.link(o); o.location=(x,y,z); o.rotation_euler=(Vector(to)-Vector((x,y,z))).to_track_quat('-Z','Y').to_euler(); return o
def sun(vec,power,col,ang=1.2):
    d=bpy.data.lights.new('sun','SUN'); d.energy=power; d.color=col; d.angle=math.radians(ang); o=bpy.data.objects.new('sun',d); S.collection.objects.link(o); o.rotation_euler=Vector(vec).to_track_quat('-Z','Y').to_euler()
def glow(m,col,s): m.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=(*col,1); m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=s; return m
def world(col,s): w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=(*col,1); b.inputs[1].default_value=s
def floor(m,x0=-6,x1=6): return obj('floor',[(x0,-9,0),(x1,-9,0),(x1,0,0),(x0,0,0)],[(0,1,2,3)],m,uv=lambda c:(c.x,c.y))
def back(m,top): return obj('back',[(-6,0,0),(6,0,0),(6,0,top),(-6,0,top)],[(0,1,2,3)],m)
def ceil(m,z): return obj('ceil',[(-6,0,z),(6,0,z),(6,-9,z),(-6,-9,z)],[(0,1,2,3)],m)
AH,AZ=1.053,1.64   # the lamp of the night room hangs above a work of this height, at this middle
exec(open(os.path.join(HERE, which + '.py')).read())
c=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co; co.location=(0,-D,CZ); co.rotation_euler=(math.pi/2,0,0); c.sensor_width=36; c.lens=36*D/VW; c.shift_y=(MID-CZ)/VW; c.clip_start=.05
R=S.render; R.engine='CYCLES'; R.resolution_x,R.resolution_y,R.resolution_percentage=W,H,100; y=S.cycles; y.samples=SPP; y.use_adaptive_sampling=True; y.adaptive_threshold=.02; y.max_bounces=10; y.diffuse_bounces=6; y.sample_clamp_indirect=6; y.caustics_reflective=y.caustics_refractive=False; y.use_denoising=True
try: y.denoiser='OPENIMAGEDENOISE'
except Exception as e: print('no denoiser',e)
R.threads_mode='FIXED'; R.threads=int(os.environ.get('T','4')); S.view_settings.view_transform='AgX'; S.view_settings.look=LOOK; S.view_settings.exposure=EXPO; R.image_settings.file_format='PNG'; R.filepath=OUT; t=time.time(); bpy.ops.render.render(write_still=True); print('rendered in',round(time.time()-t),'s')

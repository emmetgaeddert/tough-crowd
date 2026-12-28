"""Builds the Tough Crowd concert in Blender and renders each layer.
Usage: python concert.py OUT_DIR [draft] [only=p0,t1]      (needs: pip install bpy)"""
import bpy, math, random, sys, os
from mathutils import Vector, noise
OUT=os.path.abspath(sys.argv[1]); DRAFT='draft' in sys.argv; ONLY=next((a[5:].split(',') for a in sys.argv if a.startswith('only=')),None)
os.makedirs(OUT,exist_ok=True); random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; TILT=math.radians(18); pi=math.pi
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
def mixh(a,b,t): return '#'+''.join('%02x'%round(int(a[i:i+2],16)*(1-t)+int(b[i:i+2],16)*t) for i in (1,3,5))
MATS={}
def mat(col,rough=.55,metal=0,coat=0,emit=0,bump=0,scale=8,sheen=0):
    k=(col,rough,metal,coat,emit,bump,scale)
    if k in MATS: return MATS[k]
    m=bpy.data.materials.new('m'); m.use_nodes=True; n=m.node_tree; p=next(x for x in n.nodes if x.type=='BSDF_PRINCIPLED')
    for a,v in {'Base Color':lin(col),'Roughness':rough,'Metallic':metal,'Coat Weight':coat,'Emission Color':lin(col),'Emission Strength':emit}.items(): p.inputs[a].default_value=v
    if bump:
        t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale; t.inputs['Detail'].default_value=6
        b=n.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=bump; b.inputs['Distance'].default_value=.05
        n.links.new(t.outputs[0],b.inputs['Height']); n.links.new(b.outputs[0],p.inputs['Normal'])
    MATS[k]=m; return m
def add(ob,m,layer,parent=None):
    if m: ob.data.materials.append(m)
    ob['layer']=layer
    if parent: ob.parent=parent
    return ob
def smooth(ob):
    for f in ob.data.polygons: f.use_smooth=True
def ball(loc,scale,m,layer,rot=(0,0,0),parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,location=loc,rotation=rot); o=bpy.context.object; o.scale=scale; smooth(o); return add(o,m,layer,parent)
def cyl(loc,r,d,m,layer,rot=(0,0,0),parent=None,r2=None,v=48,bev=0):
    bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r if r2 is None else r2,depth=d,location=loc,rotation=rot); o=bpy.context.object
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=4; b.limit_method='ANGLE'
    if v>12: smooth(o); 
    if v>12:
        e=o.modifiers.new('e','EDGE_SPLIT') if not bev else o.modifiers.new('w','WEIGHTED_NORMAL')
    return add(o,m,layer,parent)
def torus(loc,R,r,m,layer,rot=(0,0,0),parent=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=64,minor_segments=20,location=loc,rotation=rot); o=bpy.context.object; smooth(o); return add(o,m,layer,parent)
def mesh(vs,fs,m,layer,parent=None,loc=(0,0,0),sm=False):
    d=bpy.data.meshes.new('x'); d.from_pydata(vs,[],fs); d.update(); o=bpy.data.objects.new('x',d); sc.collection.objects.link(o); o.location=loc
    if sm: smooth(o)
    return add(o,m,layer,parent)
def tube(pts,r,m,layer,radii=None,parent=None):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=3; c.resolution_u=6; c.use_fill_caps=True
    s=c.splines.new('NURBS'); s.points.add(len(pts)-1); s.use_endpoint_u=True; s.order_u=4
    for i,p in enumerate(pts): s.points[i].co=(*p,1); s.points[i].radius=radii[i] if radii else 1
    o=bpy.data.objects.new('t',c); sc.collection.objects.link(o); return add(o,m,layer,parent)
def empty(loc,parent=None):
    o=bpy.data.objects.new('e',None); sc.collection.objects.link(o); o.location=loc; o.parent=parent; return o


FZ=-2.37  # stage floor
def rbox(loc,size,m,layer,rot=(0,0,0),parent=None,bev=.04):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.scale=size
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3
    return add(o,m,layer,parent)

# ---------------- stage ----------------
BLK=mat('#241420',.6); BLK2=mat('#3a2230',.5); MET=mat('#b9a3a8',.3,.9)
rbox((0,1.6,FZ-.5),(9.4,6.2,1),mat('#5a2438',.35,coat=.4),'bg')
for i in range(-9,10): rbox((i*.5,1.6,FZ+.002),(.012,6.1,.01),BLK,'bg',bev=0)
rbox((0,-1.5,FZ-.02),(9.4,.06,.07),mat('#ffb52e',.4,emit=2.2),'bg',bev=0)
rbox((0,7,0),(30,.1,16),mat('#3b0d24',.9),'bg',bev=0); rbox((0,-2,FZ-1.2),(30,20,.1),mat('#2a0a1c',.9),'bg',bev=0)
# sunburst screen
R=[mat('#8f1536',.6,emit=.42),mat('#b3203a',.6,emit=.42)]; n=28; W2,Z1,Z2=3.5,FZ+.05,2.75; cz=-.35
def edge(t):
    c,s_=math.cos(t),math.sin(t); k=1e9
    if abs(c)>1e-6: k=min(k,W2/abs(c))
    if s_>1e-6: k=min(k,(Z2-cz)/s_)
    if s_<-1e-6: k=min(k,(Z1-cz)/s_)
    return (k*c,4.4,cz+k*s_)
for i in range(n):
    a=[edge((i+j/6)*2*pi/n) for j in range(7)]; mesh([(0,4.4,cz)]+a,[(0,j+1,j+2) for j in range(6)],R[i%2],'bg')
for x in (-3.58,3.58): rbox((x,4.35,.2),(.14,.2,5.2),BLK2,'bg')
rbox((0,4.35,2.82),(7.3,.2,.14),BLK2,'bg')
# truss with lamps
def truss(p,q,vert=False):
    d=.13; off=[(0,-d,-d),(0,d,-d),(0,-d,d),(0,d,d)] if not vert else [(-d,-d,0),(d,-d,0),(-d,d,0),(d,d,0)]
    P,Q=Vector(p),Vector(q); L=(Q-P).length; k=int(L/.3)
    for o in off: tube([P+Vector(o),P.lerp(Q,.33)+Vector(o),P.lerp(Q,.66)+Vector(o),Q+Vector(o)],.022,MET,'bg')
    for i in range(k):
        a=P.lerp(Q,i/k); b=P.lerp(Q,(i+1)/k); u,v=(off[0],off[2]) if i%2 else (off[2],off[0])
        if vert: u,v=(off[0],off[1]) if i%2 else (off[1],off[0])
        A,B_=a+Vector(u),b+Vector(v); tube([A,A.lerp(B_,.3),A.lerp(B_,.7),B_],.014,MET,'bg')
truss((-5,2.4,2.35),(5,2.4,2.35)); truss((-4.75,2.4,FZ),(-4.75,2.4,2.4),True); truss((4.75,2.4,FZ),(4.75,2.4,2.4),True)
LC=['#ffd447','#ff7a2e','#35d6e8','#ff7a2e','#ffd447','#35d6e8','#ffd447']
for i,c in enumerate(LC):
    x=-3.9+1.3*i; r=empty((x,2.2,2.02)); r.rotation_euler=(.35,0,-.06*x)
    cyl((0,0,.05),.17,.4,BLK,'bg',parent=r,bev=.03); cyl((0,0,-.17),.145,.03,mat(c,.3,emit=5),'bg',parent=r)
# speakers, amps, drums, wedges
def speaker(x,y,z,w,h,k,rot=0):
    r=empty((x,y,z)); r.rotation_euler.z=rot
    for i in range(k):
        zz=h*(i+.5); rbox((0,0,zz),(w,.7*w,h*.97),BLK,'bg',parent=r)
        for (dx,dz,rr) in [(0,-.12*h,.3*min(w,h)),(0,.3*h,.12*min(w,h))]:
            torus((dx,-.355*w,zz+dz),rr,.03,BLK2,'bg',rot=(pi/2,0,0),parent=r); ball((dx,-.35*w,zz+dz),(rr*.92,.03,rr*.92),mat('#4a3040',.4),'bg',parent=r); ball((dx,-.37*w,zz+dz),(rr*.35,.05,rr*.35),mat('#ff8a3c',.3),'bg',parent=r)
for s in (-1,1): speaker(s*3.95,.6,FZ,1.05,.95,3,s*-.18); speaker(s*2.9,.2,FZ,.8,.75,1,s*-.12)
speaker(-1.45,2.5,FZ,.95,.8,2,.12)
r=empty((1.45,2.6,FZ)); rbox((0,0,.08),(1.9,1.5,.16),BLK2,'bg',parent=r)
CY=mat('#19b7c9',.25,.3,coat=1); SK=mat('#fff1dc',.5); BR=mat('#ffc13a',.2,1)
cyl((0,-.15,.62),.44,.5,CY,'bg',rot=(pi/2,0,0),parent=r); cyl((0,-.42,.62),.4,.02,SK,'bg',rot=(pi/2,0,0),parent=r); torus((0,-.41,.62),.43,.03,MET,'bg',rot=(pi/2,0,0),parent=r)
for x in (-.27,.27): cyl((x,-.1,1.2),.21,.24,CY,'bg',rot=(.4,0,0),parent=r); cyl((x,-.15,1.32),.2,.02,SK,'bg',rot=(.4,0,0),parent=r)
cyl((.72,-.2,.7),.28,.4,CY,'bg',parent=r); cyl((.72,-.2,.91),.265,.02,SK,'bg',parent=r)
for x,z,t in ((-.8,1.55,.3),(.85,1.65,-.3)): cyl((x,0,z),.36,.025,BR,'bg',rot=(.35,t,0),parent=r,r2=.3); tube([(x,.05,0),(x,.05,.5),(x,.05,1),(x,.05,z)],.02,MET,'bg',parent=r)
for x in (-1.35,1.35): rbox((x,-1.15,FZ+.13),(.7,.4,.28),BLK,'bg',rot=(-.5,0,0)); 

# ---------------- singer, one copy per pose ----------------
SKIN=mat('#c98357',.6); HAIR=mat('#ffd02e',.55); TEAL=mat('#12b5c4',.4,coat=.5); TEE=mat('#fff4e2',.8); PNT=mat('#2c2347',.7); SHOE=mat('#ff5a36',.4,coat=.6); EYE=mat('#fffdf5',.15,coat=1); PUP=mat('#150c1c',.08,coat=1); MOUTH=mat('#6d1226',.6); TNG=mat('#ff7285',.5); MICB=mat('#201822',.35); MICH=mat('#d5dbe4',.25,1)
def singer(L,rarm,larm,legs=((-.2,0,0),(.2,0,0)),z=0,tilt=0,mouth=.1,lid=0,sad=False,micdir=(0,-.3,-1)):
    B=empty((0,-.1,FZ+z)); B.scale=(1.25,)*3
    for (x,y,h),s in zip(legs,(-1,1)):
        tube([(s*.15,0,.75),(s*.17+(x-s*.2)*.4,-.06,.5),(x,y,.3+h),(x,y,.12+h)],.125,PNT,L,parent=B); ball((x+s*.02,y-.09,.09+h),(.14,.23,.1),SHOE,L,rot=(0,0,s*.25),parent=B); ball((x+s*.02,y-.1,.035+h),(.15,.24,.045),TEE,L,rot=(0,0,s*.25),parent=B)
    ball((0,0,1.0),(.33,.25,.4),TEAL,L,parent=B); ball((0,-.05,1.0),(.215,.222,.37),TEE,L,parent=B)
    torus((0,0,1.3),.17,.055,TEAL,L,rot=(-.25,0,0),parent=B)
    for s,arm in ((-1,rarm),(1,larm)):
        e,h=arm; sh=(s*.27,0,1.22)
        tube([sh,(sh[0]*.4+e[0]*.6,(sh[1]*.4+e[1]*.6),sh[2]*.4+e[2]*.6),e,(e[0]*.45+h[0]*.55,e[1]*.45+h[1]*.55,e[2]*.45+h[2]*.55),(e[0]*.15+h[0]*.85,e[1]*.15+h[1]*.85,e[2]*.15+h[2]*.85)],.09,TEAL,L,[1.15,1.05,1,.95,1.05],parent=B); ball(h,(.095,.095,.1),SKIN,L,parent=B)
        for i in range(3): ball((h[0]-.05+.05*i,h[1]-.075,h[2]+.01),(.028,.035,.05),SKIN,L,parent=B)
    d=Vector(micdir).normalized(); h=Vector(rarm[1])+Vector((0,-.06,0)); q=d.to_track_quat('-Z','Y').to_euler()
    m=empty(h,B); m.rotation_euler=q; cyl((0,0,.0),.035,.34,MICB,L,parent=m,r2=.05); ball((0,0,.22),(.085,.085,.09),MICH,L,parent=m); torus((0,0,.17),.06,.018,mat('#ffb52e',.3,1),L,parent=m)
    H=empty((0,-.02,1.68),B); H.rotation_euler=(.38 if sad else -.02,tilt,0); H.scale=(1.12,)*3
    ball((0,0,0),(.4,.36,.37),SKIN,L,parent=H)
    for s in (-1,1): ball((s*.39,.02,-.02),(.07,.06,.09),SKIN,L,parent=H); torus((s*.42,.0,-.12),.035,.012,BR,L,rot=(0,pi/2,0),parent=H)
    ball((0,.07,.1),(.41,.35,.33),HAIR,L,parent=H)
    rnd=random.Random(4)
    for i in range(26):
        a=rnd.uniform(-1.25,1.25); b=rnd.uniform(-.55,.9); dr=Vector((math.sin(a),math.sin(b)*math.cos(a)*.8,math.cos(a)*math.cos(b))); p=Vector((0,.05,.08))+Vector((dr.x*.36,dr.y*.3,dr.z*.3))
        cyl(p+dr*.12,.1,.3 if not sad else .2,HAIR,L,rot=dr.to_track_quat('Z','Y').to_euler(),parent=H,r2=.012,v=20)
    for s in (-1,1):
        ball((s*.15,-.31,.03),(.09,.06,.11),EYE,L,parent=H); ball((s*.14,-.36,.02-(.04 if sad else 0)),(.047,.025,.06),PUP,L,parent=H); ball((s*.14+.02,-.383,.05-(.04 if sad else 0)),(.016,.01,.016),mat('#ffffff',.3,emit=2),L,parent=H)
        if lid: ball((s*.15,-.315,.03+lid),(.1,.068,.115),SKIN,L,parent=H)
        ball((s*.16,-.345,.185),(.09,.03,.022),mat('#b98612',.6),L,rot=(0,s*(.35 if sad else -.02),0),parent=H)
    ball((0,-.375,-.05),(.045,.04,.04),mat('#b8703f',.6),L,parent=H)
    if sad: tube([(-.08,-.335,-.2),(-.04,-.35,-.165),(.04,-.35,-.165),(.08,-.335,-.2)],.016,MOUTH,L,parent=H)
    else: ball((0,-.315,-.165),(.105,.045,mouth),MOUTH,L,parent=H); ball((0,-.335,-.165-mouth*.5),(.065,.03,mouth*.4),TNG,L,parent=H); rbox((0,-.343,-.165+mouth*.68),(.12,.03,.03),EYE,L,parent=H,bev=.01)
MIC=((-.5,-.2,1.02),(-.2,-.5,1.33)); UP=(.25,.35,-.9)
singer('p0',MIC,((.55,-.05,1.0),(.62,-.3,1.22)),micdir=(-.35,-.05,-1))
singer('p1',MIC,((.55,-.05,1.0),(.62,-.3,1.22)),micdir=(-.35,-.05,-1),lid=.001)
singer('p2',MIC,((.6,0,1.45),(.62,-.05,1.95)),legs=((-.34,0,0),(.34,0,0)),tilt=.14,mouth=.13,micdir=(-.35,-.05,-1))
singer('p3',((-.6,0,1.45),(-.62,-.05,1.95)),((.6,0,1.45),(.62,-.05,1.95)),legs=((-.36,.1,.16),(.36,.1,.16)),mouth=.14,micdir=(.1,0,-1))
singer('p4',((-.42,-.02,.9),(-.4,-.12,.62)),((.42,-.02,.9),(.4,-.12,.62)),sad=True,lid=.075,micdir=(0,-.2,1))

# ---------------- crowd, seen from behind ----------------
HAIRS=['#2a1626','#5a2a24','#8a4a24','#c98a3a','#3a1d3a','#a8324a','#1f4a5c']; SH=['#7a2348','#1c5c70','#93402a','#4a2a5a','#a3622a','#5c1f38']
SKN=['#7a4a34','#c98a62','#5c3426','#e0a884']
for row,(y,topz,sp,off) in enumerate([(-3.1,-1.78,.74,0),(-4.7,-1.85,.92,.4)]):
    rr=random.Random(row+5); n=int(13.5/sp)
    for i in range(n):
        x=-6.6+off+i*sp+rr.uniform(-.09,.09); z=topz+rr.uniform(-.16,.1); k=sp*.42; hc=mat(rr.choice(HAIRS),.8); sc_=mat(rr.choice(SH),.85); sk=mat(rr.choice(SKN),.7); style=rr.random(); seed=rr.random()
        for st in ('idle','cheer','boo'):
            L=f'c{row}{st}'; q=random.Random(seed*999+len(st)); lean=q.uniform(-.12,.12)
            ball((x+lean*k,y,z-k*.8),(k*.78,k*.76,k*.86),hc,L)
            if style<.3: ball((x+lean*k,y+.02,z+k*.12),(k*.33,)*3,hc,L)
            elif style<.45: ball((x+lean*k,y,z-k*.45),(k*.84,k*.84,k*.55),sc_,L); ball((x+lean*k,y+.02,z+k*.1),(k*.2,)*3,TEE,L)
            for s in (-1,1): ball((x+lean*k+s*k*.76,y,z-k*.9),(k*.13,k*.1,k*.2),sk,L)
            cyl((x,y,z-k*1.75),k*.34,k*.6,sk,L); ball((x,y,z-k*2.75),(k*1.12,k*.7,k*1.05),sc_,L)
            for s in (-1,1):
                go={'idle':.12,'cheer':.8,'boo':.55}[st]
                if q.random()>go: continue
                up=q.uniform(.55,1.05)*k*1.9 if st=='cheer' else q.uniform(.15,.55)*k*1.9; hx=x+s*k*q.uniform(.95,1.45); top=z+up*.75
                tube([(x+s*k*.85,y,z-k*2.2),(x+s*k*1.3,y,z-k*1.6),((x+s*k*1.3+hx)/2,y-.03,(z-k*.9+top)/2),(hx,y-.03,top)],k*.2,sc_ if q.random()<.5 else sk,L); 
                if st=='boo':
                    ball((hx,y-.04,top+k*.12),(k*.3,k*.26,k*.26),sk,L); cyl((hx-s*k*.05,y-.1,top-k*.28),k*.12,k*.62,sk,L,r2=k*.13,v=20); ball((hx-s*k*.05,y-.1,top-k*.6),(k*.13,)*3,sk,L)
                else:
                    ball((hx,y-.04,top+k*.12),(k*.25,k*.16,k*.28),sk,L)
                    for f in range(4): cyl((hx+(f-1.5)*k*.13,y-.04,top+k*.45),k*.06,k*.4,sk,L,rot=(0,(f-1.5)*.16,0),r2=k*.05,v=16)
                    cyl((hx-s*k*.3,y-.04,top+k*.2),k*.065,k*.34,sk,L,rot=(0,-s*.8,0),v=16)

# ---------------- level icons and the tomato ----------------
def loot(k,rot): r=empty((0,-3,0)); r.rotation_euler=rot; return r
r=loot('t0',(math.radians(58),0,-.35)); PK=mat('#f2557f',.35,coat=.7)
ball((0,.1,0),(.42,.42,.15),PK,'t0',parent=r); torus((0,.1,0),.41,.035,mat('#d23a64',.4,coat=.6),'t0',parent=r)
tube([(0,-.25,0),(0,-.38,.02),(0,-.46,.03),(0,-.54,.03)],.09,PK,'t0',[1.4,1,.95,1.5],parent=r)
GAS=mat('#9ccc3c',.9)
for x,y,s in((.03,-.68,.09),(.17,-.76,.13),(.33,-.68,.1),(.3,-.85,.09)): ball((x,y,.08),(s,s,s),GAS,'t0',parent=r)
r=loot('t1',(0,math.radians(32),0)); P2=mat('#ff5fb0',.3,coat=1)
cyl((0,0,-.25),.075,.75,P2,'t1',parent=r,r2=.14,bev=.02); cyl((0,0,.16),.17,.08,BR,'t1',parent=r,bev=.02); ball((0,0,.38),(.24,.24,.25),mat('#ffd3ea',.35,.5,bump=1,scale=30),'t1',parent=r); torus((0,0,.38),.235,.025,P2,'t1',parent=r)
for s in(-1,1): ball((s*.05,-.13,-.12),(.075,.035,.075),TEE,'t1',parent=r); 
cyl((0,-.135,-.2),.004,.15,TEE,'t1',parent=r,r2=.1,v=24)
r=loot('t2',(math.radians(-8),math.radians(38),0)); WD=mat('#a9582a',.4,coat=.6)
cyl((0,0,-.36),.32,.16,WD,'t2',rot=(pi/2,0,0),parent=r); cyl((0,-.085,-.36),.28,.02,SK,'t2',rot=(pi/2,0,0),parent=r); torus((0,-.08,-.36),.3,.028,MET,'t2',rot=(pi/2,0,0),parent=r)
for i in range(12): t=i*pi/6; cyl((.315*math.cos(t),-.06,-.36+.315*math.sin(t)),.02,.09,MET,'t2',rot=(pi/2,0,0),parent=r,v=16)
rbox((0,-.05,.28),(.1,.07,.72),mat('#5b2d1c',.4,coat=.5),'t2',parent=r,bev=.015); rbox((0,-.04,.72),(.17,.06,.2),WD,'t2',parent=r,bev=.03)
for s in(-1,1):
    for z in(.67,.77): ball((s*.115,-.04,z),(.035,.03,.028),SK,'t2',parent=r)
for i in range(4): cyl((-.033+.022*i,-.105,.12),.005,1.2,MICH,'t2',parent=r,v=16)
rbox((0,-.11,-.45),(.14,.03,.03),WD,'t2',parent=r,bev=.008)
r=loot('t3',(math.radians(-6),math.radians(38),0)); RD=mat('#e8242c',.2,coat=1)
for x,z,a_,b_ in((-.12,-.52,.24,.2),(.13,-.5,.23,.2),(0,-.36,.22,.2),(-.15,-.2,.17,.17),(.16,-.18,.15,.18)): cyl((0,0,0),1,1,RD,'t3',parent=r); o=bpy.context.object; o.rotation_euler=(pi/2,0,0); o.scale=(a_,b_,.13); o.location=(x,0,z)
ball((.03,-.068,-.4),(.2,.012,.2),TEE,'t3',parent=r)
rbox((0,-.07,.3),(.095,.07,.95),mat('#5b2d1c',.4,coat=.5),'t3',parent=r,bev=.012)
for i in range(7): rbox((0,-.108,.02+.11*i),(.09,.008,.012),MICH,'t3',parent=r,bev=0)
rbox((.02,-.05,.86),(.16,.06,.24),RD,'t3',rot=(0,.15,0),parent=r,bev=.03)
for i in range(3): ball((-.09,-.05,.79+.075*i),(.035,.025,.022),MICH,'t3',parent=r)
for z in(-.26,-.4): rbox((0,-.085,z),(.17,.03,.055),BLK,'t3',parent=r,bev=.012)
rbox((0,-.085,-.54),(.17,.04,.04),MICH,'t3',parent=r,bev=.01)
for i in range(4): cyl((-.033+.022*i,-.118,.12),.004,1.34,MICH,'t3',parent=r,v=16)
for x,z in((.17,-.48),(.2,-.58)): cyl((x,-.08,z),.028,.04,BLK,'t3',rot=(pi/2,0,0),parent=r,v=20)
r=loot('t4',(math.radians(10),0,.25)); GD=mat('#ffc63a',.2,1)
prof=[(.0,-.12),(.1,-.12),(.2,-.02),(.29,.14),(.34,.34),(.37,.52),(.33,.52),(.29,.34),(.2,.12),(.0,.02)]
vs=[(R*math.cos(k*pi/24),R*math.sin(k*pi/24),z) for R,z in prof for k in range(48)]
mesh(vs,[(j*48+k,j*48+(k+1)%48,(j+1)*48+(k+1)%48,(j+1)*48+k) for j in range(len(prof)-1) for k in range(48)],GD,'t4',r,sm=True)
cyl((0,0,-.24),.055,.28,GD,'t4',parent=r); ball((0,0,-.22),(.09,.09,.05),GD,'t4',parent=r); cyl((0,0,-.41),.2,.08,GD,'t4',parent=r,r2=.09); rbox((0,0,-.55),(.48,.48,.2),mat('#3a1c2c',.3,coat=.8),'t4',parent=r,bev=.03); rbox((0,-.245,-.55),(.28,.02,.1),GD,'t4',parent=r,bev=.008)
for s_ in(-1,1): tube([(s_*.33,0,.42),(s_*.52,0,.46),(s_*.56,0,.22),(s_*.38,0,.06),(s_*.2,0,.04)],.035,GD,'t4',parent=r)
st=[((.17 if i%2==0 else .075)*math.sin(i*pi/5),-.055 if i>=0 else 0,(.17 if i%2==0 else .075)*math.cos(i*pi/5)) for i in range(10)]
mesh(st+[(0,-.1,0)]+[(x,.03,z) for x,_,z in st],[(i,10,(i+1)%10) for i in range(10)]+[(i,(i+1)%10,11+(i+1)%10,11+i) for i in range(10)],mat('#ff4a3a',.2,coat=1),'t4',r,(0,-.33,.28))
r=loot('tomato',(.5,.2,0)); ball((0,0,0),(.45,.45,.38),mat('#e8281f',.2,coat=1),'tomato',parent=r)
for i in range(5): t=i*2*pi/5; ball((.15*math.cos(t),.15*math.sin(t),.36),(.17,.05,.025),mat('#3f9a4a',.6),'tomato',rot=(0,.2,t),parent=r)
tube([(0,0,.34),(0,0,.4),(.02,0,.45),(.05,0,.5)],.03,mat('#2f7a3a',.6),'tomato',parent=r)

# ---------------- light, camera ----------------
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; bg=next(x for x in nt.nodes if x.type=='BACKGROUND')
tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); mr=nt.nodes.new('ShaderNodeMapRange'); cr=nt.nodes.new('ShaderNodeValToRGB')
mr.inputs[1].default_value=-1; nt.links.new(tc.outputs['Generated'],sp.inputs[0]); nt.links.new(sp.outputs['Z'],mr.inputs[0]); nt.links.new(mr.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[0],bg.inputs[0])
e=cr.color_ramp.elements; e[0].position=.3; e[0].color=lin('#4a1230'); e[1].position=1; e[1].color=lin('#ffd9a0'); a=e.new(.6); a.color=lin('#d9786a')
bg.inputs[1].default_value=.55
SUNS=[]
def sun(rot,power,col,ang):
    l=bpy.data.lights.new('s','SUN'); l.energy=power; l.color=lin(col)[:3]; l.angle=ang; o=bpy.data.objects.new('s',l); o.rotation_euler=[math.radians(x) for x in rot]; sc.collection.objects.link(o); SUNS.append(l)
sun((50,0,-30),2.5,'#fff0d8',.15); sun((-58,0,40),2.6,'#ff8a3c',.1); sun((-58,0,-40),2.6,'#4fe0f0',.1)
cd=bpy.data.cameras.new('c'); cam=bpy.data.objects.new('c',cd); sc.collection.objects.link(cam); sc.camera=cam
cd.type='ORTHO'; cam.rotation_euler=(pi/2-TILT,0,0); cam.location=(0,-40*math.cos(TILT),40*math.sin(TILT)); cd.clip_end=200
sc.render.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=16 if DRAFT else 40; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True; c.max_bounces=5
sc.render.film_transparent=True; sc.view_settings.view_transform='Standard'; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
OBS=[o for o in sc.objects if 'layer' in o]
def shot(name,show,also=(),width=12,cx=0,cy=0,px=100,ratio=7/12):
    if ONLY and name not in ONLY: return
    for o in OBS:
        l=o['layer']; o.hide_render=l not in show and l not in also; o.visible_camera=l in show
    cd.ortho_scale=width; cam.location=Vector((cx,-40*math.cos(TILT),40*math.sin(TILT)))+Vector((0,math.sin(TILT)*cy,math.cos(TILT)*cy))
    sc.render.resolution_x=round(width*px*(.4 if DRAFT else 1)); sc.render.resolution_y=round(sc.render.resolution_x*ratio)
    sc.render.filepath=f'{OUT}/{name}.png'; bpy.ops.render.render(write_still=True); print('done',name,flush=True)

shot('bg',{'bg'},(),px=180)
for i in range(5): shot(f'p{i}',{f'p{i}'},(),width=2.9,cy=-.93,px=260,ratio=1.15)
shot('face',{'p0'},(),width=1.6,cx=0,cy=-.28,px=220,ratio=1)
SUNS[0].energy=.7
for row in (0,1):
    for st in ('idle','cheer','boo'): shot(f'c{row}{st}',{f'c{row}{st}'},(),width=12,cy=-2.5,px=150,ratio=2.6/12)
SUNS[0].energy=2.9
for k in ('t0','t1','t2','t3','t4','tomato'): shot(k,{k},(),width=1.9,cy=-3*math.sin(TILT),px=170,ratio=1)

"""Original educational My Sicily-inspired model, based on supplied front photo.
Y up, front +Z. Back and depth are interpreted, not measured."""
import numpy as np
import trimesh as tm
from PIL import Image
from pathlib import Path
scene=tm.Scene()
rng=np.random.default_rng(12)
noise=rng.normal(0,5,(512,512,1)); base=np.array([166,125,85]); tex=Image.fromarray(np.uint8(np.clip(base+noise,0,255)))
suede=tm.visual.material.PBRMaterial(baseColorTexture=tex,roughnessFactor=.96,metallicFactor=0)
def mat(c, metal=0, rough=.65):
 return tm.visual.material.PBRMaterial(baseColorFactor=[*c,255],metallicFactor=metal,roughnessFactor=rough)
leather=mat([155,112,72]); edge=mat([100,66,38]); lining=mat([115,81,48]); gold=mat([209,164,80],.78,.25); stitch=mat([202,163,116]); shade=mat([82,54,34]); plaque=mat([186,140,66],.7,.3)
def add(mesh,name,m):
 v=mesh.vertices; uv=np.column_stack((v[:,0]*.6+v[:,2]*.31,v[:,1]*.75+v[:,2]*.31))
 mesh.visual=tm.visual.TextureVisuals(uv=uv,material=m); scene.add_geometry(mesh,node_name=name,geom_name=name)
def rounded(w,h,r,n=12):
 pts=[]
 for cx,cy,a in [(w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)]:
  for t in np.linspace(a,a+90,n,endpoint=True):
   t=np.deg2rad(t);pts.append([cx+r*np.cos(t),cy+r*np.sin(t)])
 return np.array(pts)
def loft(rings,name,m):
 v=np.concatenate(rings); n=len(rings[0]); f=[]
 for k in range(len(rings)-1):
  for j in range(n):
   a=k*n+j;b=k*n+(j+1)%n;c=a+n;d=b+n;f.extend([[a,b,c],[b,d,c]])
 for j in range(1,n-1):f.extend([[0,j+1,j],[(len(rings)-1)*n,(len(rings)-1)*n+j,(len(rings)-1)*n+j+1]])
 mesh=tm.Trimesh(v,f,process=True);mesh.fix_normals();add(mesh,name,m)
def body():
 rings=[]
 for y,w,d,r in [(-.82,2.64,.78,.13),(-.79,2.83,.96,.17),(-.68,2.94,1.04,.19),(-.35,2.98,1.06,.2),(.12,2.90,.98,.18),(.53,2.73,.83,.15),(.72,2.64,.72,.13),(.77,2.59,.68,.12)]:
  p=rounded(w,d,r);rings.append(np.column_stack((p[:,0],np.full(len(p),y),p[:,1])))
 loft(rings,'Suede trapezoidal body',suede)
def box(ext,center,r,name,m):
 c=np.array([[x,y,z] for x in [-1,1] for y in [-1,1] for z in [-1,1]])*(np.array(ext)/2-r)
 s=tm.creation.icosphere(subdivisions=2,radius=r);mesh=tm.convex.convex_hull(np.concatenate([s.vertices+p for p in c]));mesh.apply_translation(center);add(mesh,name,m)
def tube(points,r,name,m,n=12,closed=False):
 points=np.array(points);vs=[];fs=[]
 for i,p in enumerate(points):
  t=points[min(i+1,len(points)-1)]-points[max(i-1,0)];t=t/np.linalg.norm(t); axis=np.eye(3)[np.argmin(abs(t))] if abs(t[2])>.9 else np.array([0.,0.,1.]);axis-=axis.dot(t)*t;axis/=np.linalg.norm(axis);b=np.cross(t,axis)
  vs.extend([p+r*(np.cos(a)*axis+np.sin(a)*b) for a in np.linspace(0,2*np.pi,n,endpoint=False)])
 for i in range(len(points)-1):
  for j in range(n):
   a=i*n+j;b=i*n+(j+1)%n;c=a+n;d=b+n;fs.extend([[a,b,c],[b,d,c]])
 mesh=tm.Trimesh(vs,fs,process=True);mesh.fix_normals();add(mesh,name,m)
def ring(center,rx,ry,r,name,m,plane='xy'):
 t=np.linspace(0,2*np.pi,65);p=np.column_stack((rx*np.cos(t),ry*np.sin(t),np.zeros(len(t))))
 if plane=='xz':p=p[:,[0,2,1]]
 tube(p+center,r,name,m)
body()
# Front flap: broad rounded corners, gently sloping with the bag body.
outline=rounded(2.76,.86,.17,20);outline[:,1]+=.32
rings=[]
for z,scale in [(.39,.97),(.47,1),(.535,.99),(.55,.965)]:
 p=outline.copy();p[:,0]*=scale;p[:,1]=.32+(p[:,1]-.32)*scale
 rings.append(np.column_stack((p[:,0],p[:,1],np.full(len(p),z)-.13*(p[:,1]-.32))))
loft(rings,'Rounded front flap',suede)
p=outline.copy();p=np.vstack([p,p[0]]);tube(np.column_stack((p[:,0],p[:,1],.48-.13*(p[:,1]-.32))),.018,'Flap edge piping',edge)
# Fine visible dashed stitching inside flap outline.
p=rounded(2.66,.76,.145,25);p[:,1]+=.32;p=np.vstack([p,p[0]])
for i in range(0,len(p)-1,2):
 a,b=p[i],p[i+1];tube([[a[0],a[1],.55-.13*(a[1]-.32)],[b[0],b[1],.55-.13*(b[1]-.32)]],.006,f'Flap stitching {i}',stitch,6)
# Reinforced top bar and metal fittings.
for z in [-.23,.23]:tube([[-1.25,.79,z],[1.25,.79,z]],.068,f'Rolled top edge {z}',leather,24)
for x in [-1.27,1.27]:
 for z in [-.23,.23]:ring([x,.79,z],.045,.105,.025,f'Bar gold cap {x} {z}',gold,'xy')
# Single arched top handle, tapered leather.
for side in [-1,1]:
 x=side*.43;ring([x,.83,.07],.069,.095,.023,f'Handle ring {side}',gold)
 box([.11,.18,.15],[x,.76,.04],.035,f'Handle mount {side}',leather)
t=np.linspace(0,np.pi,85);p=np.column_stack((.46*np.cos(t),.94+.71*np.sin(t),np.full(len(t),.035)))
tube(p,.050,'Arched top handle',leather,24)
tube(p+[0,0,.043],.008,'Handle seam',stitch,8)
for x in [-.46,.46]:box([.11,.09,.12],[x,.94,.035],.022,f'Handle gold collar {x}',gold)
# Hanging leather tag and padlock on left front.
tube([[-.45,.82,.15],[-.48,.70,.38],[-.55,.42,.61],[-.57,.25,.64]],.045,'Leather tag strap',leather,14)
ring([-.57,.25,.65],.075,.087,.023,'Tag metal ring',gold)
box([.43,.59,.075],[-.58,-.11,.64],.035,'Leather luggage tag',leather)
box([.31,.45,.016],[-.58,-.11,.688],.02,'Inset tag panel',suede)
for x in [-.76,-.40]:tube([[x,-.34,.683],[x,.12,.683]],.007,f'Tag stitch {x}',stitch,8)
ring([-.58,.055,.74],.06,.08,.017,'Padlock shackle',gold)
box([.13,.16,.085],[-.58,-.065,.76],.022,'Gold padlock',gold)
box([.23,.13,.035],[.08,.23,.57],.012,'Front gold plaque',gold)
box([.18,.085,.013],[.08,.23,.594],.008,'Plaque inset',plaque)
# Bottom piping, side seams and rear panel details.
for x in [-1,1]:
 tube([[x*1.35,-.70,.33],[x*1.46,-.36,.35],[x*1.40,.16,.33],[x*1.29,.68,.25]],.014,f'Side seam {x}',edge)
 for z in [-.31,.31]:box([.14,.06,.12],[x*1.05,-.83,z],.024,f'Bottom foot {x} {z}',gold)
output=Path(__file__).resolve().parents[1]/'public/models/tsum-bag.glb';output.write_bytes(scene.export(file_type='glb')); print(output,output.stat().st_size)

/**
 * The zellige wall: a star-and-cross tiling drawn in one fragment shader.
 * Every tile has its own tilt, so the glaze catches the light differently,
 * and every tile can flip over to show another glaze or a piece of a picture.
 */

export type Glaze = [number, number, number]
export interface Face { glaze: Glaze; image?: string }

const TILE_DRIFT = 0.12

const vertex = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'

const fragment = `
precision highp float;
uniform vec2 uRes, uLight, uOrigin;
uniform float uDpr, uScroll, uTile, uT, uReach, uHasA, uHasB, uAspA, uAspB;
uniform vec3 uA, uB;
uniform vec4 uPanel, uHush[2];
uniform sampler2D uImgA, uImgB;

float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float box(vec2 p,float r){ vec2 q=abs(p)-r; return length(max(q,0.))+min(max(q.x,q.y),0.); }
float star(vec2 p){ return min(box(p,.35355), box(vec2(p.x+p.y,p.x-p.y)*.70711,.35355)); }
float tile(vec2 l,float s){ return s>.5 ? star(l) : max(-star(abs(l)-.5), max(abs(l.x),abs(l.y))-.5); }
float panel(vec2 p){ vec2 h=uPanel.zw*.5; vec2 q=abs(p-uPanel.xy-h)-h+10.; return length(max(q,0.))+min(max(q.x,q.y),0.)-10.; }

/* 1 under a block of text, fading out around it */
float hush(vec2 p,vec4 r){ vec2 h=r.zw*.5; vec2 q=max(abs(p-r.xy-h)-h,0.); return r.z<1.?0.:1.-smoothstep(0.,90.,length(q)); }

vec3 picture(sampler2D t,float asp,vec2 q){
  vec2 u=(q-uPanel.xy)/uPanel.zw; float ap=uPanel.z/uPanel.w;
  if(asp>ap) u.x=.5+(u.x-.5)*ap/asp; else u.y*=asp/ap;
  return texture2D(t,clamp(u,.001,.999)).rgb;
}

void main(){
  vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;
  vec2 drift=vec2(0.,uScroll*${TILE_DRIFT});
  vec2 uv=(px+drift)/uTile;
  vec2 s=fract(uv)-.5;
  float isStar=step(star(s),0.);
  vec2 c=mix(floor(uv+.5),floor(uv)+.5,isStar);
  vec2 l=uv-c;
  vec2 cpx=c*uTile-drift;
  float seed=hash(c+7.3), seed2=hash(c.yx+2.9);

  float wait=length(cpx-uOrigin)/uReach+seed*.1;
  float t=clamp((uT*1.6-wait)/.5,0.,1.);
  t=t*t*(3.-2.*t);
  float a=t*3.14159265, co=cos(a), mv=sin(a);
  bool back=co<0.;
  vec2 l2=vec2(l.x/max(abs(co),.015),l.y);
  vec2 q=cpx+l2*uTile;

  float d=tile(l2,isStar);
  vec3 glaze=back?uB:uA;
  float has=back?uHasB:uHasA;
  float pd=panel(px);
  bool pic=has>.5&&pd<0.;

  float aa=1.2/uTile;
  float body=1.-smoothstep(-aa,aa,d+.02);

  /* glaze surface */
  vec2 e=vec2(.012,0.);
  vec2 g=vec2(tile(l2+e.xy,isStar)-d,tile(l2+e.yx,isStar)-d)/e.x;
  float bevel=1.-smoothstep(.0,.075,-d-.02);
  vec2 wav=vec2(sin(q.y*.09+seed*40.),sin(q.x*.08+seed2*40.));
  vec3 n=normalize(vec3(g*bevel*.95+(vec2(seed,seed2)-.5)*.34+wav*.035+vec2(mv*(back?-1.:1.)*1.1,0.),1.));
  vec2 tl=uLight-px; float r2=dot(tl,tl);
  vec3 L=normalize(vec3(tl,380.));
  vec3 H=normalize(L+vec3(0.,0.,1.));
  float near=1./(1.+r2/520000.);
  float diff=max(dot(n,L),0.);
  float spec=pow(max(dot(n,H),0.),70.)*near;
  float sky=pow(max(dot(n,normalize(vec3(-.35,-.6,.75))),0.),26.);
  vec3 base=glaze*(.74+.5*seed)*mix(.6,1.,isStar);
  base=mix(base,glaze*1.55+.03,step(.94,seed2)*isStar);
  vec3 col=base*(.5+.72*diff*(.45+.75*near))+spec*vec3(1.,.97,.9)*.5+sky*.075;

  if(pic){
    vec3 im=back?picture(uImgB,uAspB,q):picture(uImgA,uAspA,q);
    col=mix(im,im*(.55+.6*diff)+spec*.6,min(mv*1.6,1.));
    body=mix(1.,body,step(.001,mv));
  }
  vec3 grout=glaze*.13;
  col=mix(grout,col,body);
  if(!pic) col=mix(col,glaze*.3+col*.1,.86*max(hush(px,uHush[0]),hush(px,uHush[1])));

  /* the picture sits slightly proud of the wall */
  float lift=mix(uHasA,uHasB,smoothstep(.2,.9,uT));
  if(pd>=0.) col*=1.-.55*lift*exp(-max(panel(px-vec2(0.,14.)),0.)/34.);
  gl_FragColor=vec4(col,1.);
}`

export class Wall {
  private gl: WebGL2RenderingContext
  private at: Record<string, WebGLUniformLocation | null> = {}
  private pics = new Map<string, { tex: WebGLTexture; asp: number }>()
  private blank: WebGLTexture
  private from: Face
  private to: Face
  private next: { face: Face; x?: number; y?: number } | null = null
  private t = 1
  private origin = [0, 0]
  private light = [0, 0]
  private aim = [0, 0]
  private hasPointer = false
  private raf = 0
  private last = 0
  private calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  private stop = new AbortController()
  private canvas: HTMLCanvasElement
  private getPanel: () => DOMRect | null
  private isVisible: () => boolean

  static create(canvas: HTMLCanvasElement, first: Face, getPanel: () => DOMRect | null, isVisible: () => boolean) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' })
    if (!gl) return null
    try { return new Wall(canvas, gl, first, getPanel, isVisible) } catch { return null }
  }

  private constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, first: Face, getPanel: () => DOMRect | null, isVisible: () => boolean) {
    this.canvas = canvas
    this.gl = gl
    this.getPanel = getPanel
    this.isVisible = isVisible

    const program = gl.createProgram()!
    for (const [type, src] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, src)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader')
      gl.attachShader(program, shader)
    }
    gl.bindAttribLocation(program, 0, 'p')
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('link')
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    for (const u of ['uRes', 'uLight', 'uOrigin', 'uDpr', 'uScroll', 'uTile', 'uT', 'uReach', 'uHasA', 'uHasB', 'uAspA', 'uAspB', 'uA', 'uB', 'uPanel', 'uHush', 'uImgA', 'uImgB'])
      this.at[u] = gl.getUniformLocation(program, u)
    this.blank = gl.createTexture()!
    gl.bindTexture(gl.TEXTURE_2D, this.blank)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4))

    const [r, g, b] = first.glaze
    this.from = { glaze: [r * 0.12, g * 0.12, b * 0.12] }
    this.to = first

    const on = { signal: this.stop.signal, passive: true }
    addEventListener('resize', () => { this.size(); this.wake() }, on)
    addEventListener('scroll', () => this.wake(), on)
    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return
      this.hasPointer = true
      this.aim = [e.clientX, e.clientY]
      this.wake()
    }, on)
    this.size()
    this.light = [innerWidth * 0.72, innerHeight * 0.22]
    this.aim = [...this.light]
    this.start(first, innerWidth * 0.7, innerHeight * 0.35)
  }

  destroy() {
    this.stop.abort()
    cancelAnimationFrame(this.raf)
  }

  load(src: string) {
    if (this.pics.has(src)) return Promise.resolve()
    return new Promise<void>((done) => {
      const img = new Image()
      img.onload = () => {
        const gl = this.gl
        const tex = gl.createTexture()!
        gl.bindTexture(gl.TEXTURE_2D, tex)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
        gl.generateMipmap(gl.TEXTURE_2D)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        this.pics.set(src, { tex, asp: img.width / img.height })
        this.wake()
        done()
      }
      img.onerror = () => done()
      img.src = src
    })
  }

  /** Flip the wall to another face. A change during a flip waits its turn, and only the latest is kept. */
  show(face: Face, x?: number, y?: number) {
    const goal = this.next?.face ?? this.to
    if (goal.image === face.image && goal.glaze === face.glaze) return
    if (this.t < 1) this.next = { face, x, y }
    else this.start(face, x, y)
  }

  private start(face: Face, x = innerWidth / 2, y = innerHeight / 2) {
    if (this.t >= 1 && this.to !== face) this.from = this.to
    this.to = face
    this.origin = [x, y]
    this.t = this.calm ? 1 : 0
    this.last = 0
    this.wake()
  }

  private size() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5)
    this.canvas.width = Math.round(this.canvas.clientWidth * dpr)
    this.canvas.height = Math.round(this.canvas.clientHeight * dpr)
  }

  wake() {
    if (!this.raf) this.raf = requestAnimationFrame(this.frame)
  }

  private frame = (now: number) => {
    this.raf = 0
    const dt = this.last ? Math.min((now - this.last) / 1000, 0.05) : 0.016
    this.last = now
    if (this.t < 1) {
      this.t = Math.min(1, this.t + dt / (this.next ? 0.55 : 1.5))
      if (this.t === 1 && this.next) {
        const n = this.next
        this.next = null
        this.start(n.face, n.x, n.y)
      }
    }
    /* Without a mouse, scrolling carries the light across the wall. */
    if (!this.hasPointer) this.aim = [innerWidth * (0.5 + 0.42 * Math.cos(scrollY / 420)), innerHeight * (0.3 + 0.16 * Math.sin(scrollY / 300))]
    const k = 1 - Math.exp(-dt * 7)
    this.light = this.light.map((v, i) => v + (this.aim[i] - v) * k)
    const moving = Math.hypot(this.aim[0] - this.light[0], this.aim[1] - this.light[1]) > 0.5
    if (this.isVisible()) this.draw()
    if (this.t < 1 || moving) this.wake()
    else this.last = 0
  }

  private draw() {
    const { gl, at, canvas } = this
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    const reach = Math.max(...[[0, 0], [w, 0], [0, h], [w, h]].map(([x, y]) => Math.hypot(x - this.origin[0], y - this.origin[1])))
    const p = this.getPanel()
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(at.uRes, canvas.width, canvas.height)
    gl.uniform1f(at.uDpr, canvas.width / w)
    gl.uniform1f(at.uScroll, scrollY)
    gl.uniform1f(at.uTile, Math.max(74, Math.min(132, w / 11)))
    gl.uniform2f(at.uLight, this.light[0], this.light[1])
    gl.uniform2f(at.uOrigin, this.origin[0], this.origin[1])
    gl.uniform1f(at.uReach, reach)
    gl.uniform1f(at.uT, this.t)
    gl.uniform4f(at.uPanel, p?.left ?? -9999, p?.top ?? -9999, p?.width ?? 1, p?.height ?? 1)
    const quiet = new Float32Array(8)
    ;[...document.querySelectorAll('[data-hush]')]
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.bottom > -100 && r.top < h + 100)
      .slice(0, 2)
      .forEach((r, i) => quiet.set([r.left, r.top, r.width, r.height], i * 4))
    gl.uniform4fv(at.uHush, quiet)
    ;([['A', this.from, 0], ['B', this.to, 1]] as const).forEach(([k, face, unit]) => {
      const pic = face.image ? this.pics.get(face.image) : undefined
      gl.uniform3f(at['u' + k], ...face.glaze)
      gl.uniform1f(at['uHas' + k], pic ? 1 : 0)
      gl.uniform1f(at['uAsp' + k], pic?.asp ?? 1)
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, pic?.tex ?? this.blank)
      gl.uniform1i(at['uImg' + k], unit)
    })
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}

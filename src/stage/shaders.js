// Everything is drawn in the two colours of the logo: the blue of "Tec" (#28439b) and the green of "Heal" (#0f790e).
// By day they are the ink, exactly as they are. At night the same two colours turn into light.
const BLUE = 'vec3(.157, .263, .608)', GREEN = 'vec3(.059, .475, .055)', GLOW = 'vec3(.25, .9, .235)';

const tools = /* glsl */`
uniform float uTime, uDay, uPix;
out vec4 vCol; out float vAdd;
float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
`;
const skin = tools + /* glsl */`
uniform mat4 uB[25];
in vec4 meta;
vec4 bend(vec3 p, float w) { vec4 q = vec4(p, w); return mix(uB[int(meta.y + .5)] * q, uB[int(meta.x + .5)] * q, meta.z / 255.); }
`;
const dot = /* glsl */`
in vec4 vCol; in float vAdd; out vec4 o;
void main() {
  float r = length(gl_PointCoord - .5) * 2.;
  float a = vCol.a * (1. - smoothstep(.62, 1., r));
  if (a < .004) discard;
  o = vec4(vCol.rgb * a, a * (1. - vAdd));
}`;
// Points that let go, each at its own moment, and drift
const drift = /* glsl */`
vec3 loose(vec3 w, float go, float h1, float h2, float h3) {
  return go * (.16 + .62 * h2 * h2) * vec3(sin(w.y * 4.6 + h1 * 6.3 + uTime * .35), .5 * sin(w.x * 6.1 + h3 * 6.3 - uTime * .3) + .3 * h1, cos(w.y * 3.9 + h2 * 6.3 + uTime * .3));
}`;

export const body = {
  vertexShader: skin + drift + /* glsl */`
in vec3 nrm;
uniform float uG[25]; // how green each bone glows
uniform float uTone, uBurst, uFlip, uDust, uOn, uLung, uXray, uWave, uRing;
uniform vec3 uLight;
void main() {
  vec3 rest = position * 2.;
  float id = float(gl_VertexID), h1 = hash(id), h2 = hash(id + 71.3), h3 = hash(id + 19.7), hold = meta.z / 255.;
  int b = int(meta.x + .5); bool hand = (b > 6 && b < 11) || b > 12 && b < 17;
  vec3 w = bend(rest, 1.).xyz, n = normalize(bend(normalize(nrm), 0.).xyz);
  float chest = smoothstep(1.08, 1.25, rest.y) * (1. - smoothstep(1.4, 1.47, rest.y)) * step(abs(rest.x), .15);
  w += n * chest * .011 * uLung + n * .0016 * h3;
  float rise = fract(h2 + uTime * .035), stray = step(.945, h1) * uDust;
  w += (vec3(sin(rest.y * 31. + h1 * 6.3), sin(rest.x * 27. + h2 * 6.3), sin(rest.y * 23. + h3 * 6.3)) * .012 + n * .012 * h3) * uDust;
  w += stray * vec3(sin(uTime * .3 + h3 * 9.) * .05, rise * rise * .55, cos(uTime * .26 + h2 * 9.) * .06);
  float go = smoothstep(h3 * .4, h3 * .4 + .6, uBurst); w += loose(w, go, h1, h2, h3);
  float up = w.y; if (uFlip > .5) w.y = -w.y;
  vec4 mv = viewMatrix * vec4(w, 1.);
  gl_Position = projectionMatrix * mv;
  vec3 v = normalize(cameraPosition - w);
  float face = dot(n, v), rim = pow(1. - clamp(abs(face), 0., 1.), 1.7), lam = clamp(dot(n, normalize(vec3(-.45, .85, .3))), 0., 1.);
  float front = mix(.1, 1., smoothstep(-.25, .3, face));
  // Green: near the light, where a wave spreads from it, and in the parts that are working
  float d = distance(w, uLight), near = exp(-d * d * 46.) * uOn, work = mix(uG[int(meta.y + .5)], uG[b], hold);
  float wave = uWave * exp(-d * d * 13.) * pow(.5 + .5 * sin(d * 78. - uTime * 7.), 3.);
  float band = 0.; if (uRing >= 0.) for (int i = 0; i < 3; i++) { float y = fract(uRing + float(i) / 3.); band += exp(-pow((w.y - .1 - y * 2.) * 15., 2.)) * smoothstep(0., .08, y) * smoothstep(1., .92, y); }
  float green = clamp(near * .9 + wave * .9 + work + band * .25, 0., 1.);
  float lit = .2 + .5 * lam + .75 * rim;
  vec3 night = mix(mix(vec3(.3, .44, .92), vec3(.84, .89, 1.), clamp(lit + band * .5, 0., 1.)), ${GLOW}, green);
  float na = clamp(lit * .95 + near * .8 + wave * .7 + work * .35 + band * .55, 0., 1.) * front * (1. - stray * rise) * (hand ? .5 : 1.);
  // In daylight the same points read like an ink stipple drawing
  float shade = clamp(1. - lam * .95 + rim * .25, 0., 1.);
  vec3 day = mix(${BLUE} + mix(vec3(.093, .127, .192), vec3(-.093, -.127, -.192), shade) + uTone * vec3(.1, .13, .12), ${GREEN}, green * .95);
  float da = front * mix(mix(.55, 1., shade), 1., green) * (1. - uDust) * (1. - uTone * .35);
  float thin = 1. - .72 * chest * uXray; na *= thin; da *= thin; // the chest clears so that heart and lungs can be seen
  na *= mix(1., .55, go) * mix(1., .3 * (1. - smoothstep(0., .75, up)), uFlip); da *= mix(1., .4, go);
  vCol = vec4(mix(night, day, uDay), mix(na, da, uDay)); vAdd = mix(.72 - .62 * green, 0., uDay); // green covers the blue behind it, so it stays green
  float size = mix(mix(.0036, .0042, h3) * (.8 + .5 * rim + near * .6 + green * .15), .0021 + .0036 * mix(shade, 1., green * .5), uDay);
  gl_PointSize = clamp(uPix * size * (hand ? .72 : 1.) / -mv.z, 1., 14.);
}`, fragmentShader: dot };

// Writes only depth, so that equipment behind the person is hidden by them
export const shadow = {
  vertexShader: skin + /* glsl */`
in vec3 nrm;
uniform float uBurst;
void main() {
  vec3 w = bend(position * 2., 1.).xyz, n = normalize(bend(normalize(nrm), 0.).xyz), v = normalize(cameraPosition - w);
  vec4 mv = viewMatrix * vec4(w - v * .03, 1.); gl_Position = projectionMatrix * mv; vCol = vec4(0.); vAdd = 0.;
  if (dot(n, v) < .1 || uBurst > .25) gl_Position = vec4(2., 2., 2., 1.);
  gl_PointSize = clamp(uPix * .022 / -mv.z, 1., 60.);
}`, fragmentShader: /* glsl */`in vec4 vCol; in float vAdd; out vec4 o; void main() { if (length(gl_PointCoord - .5) > .5) discard; o = vec4(0.); }` };

// The same for solid equipment: what is behind a rail, a strap or a table top is hidden
export const veil = {
  vertexShader: tools + /* glsl */`
uniform mat4 uM[13]; uniform float uShow;
in vec3 nrm; in vec4 meta;
void main() {
  int kind = int(meta.w + .5), a = int(meta.x + .5), b = int(meta.y + .5); vec4 q = vec4(position, 1.), m = vec4(nrm, 0.);
  vec3 w = mix(uM[b] * q, uM[a] * q, meta.z).xyz, n = mix(uM[b] * m, uM[a] * m, meta.z).xyz, v = normalize(cameraPosition - w);
  float c = dot(normalize(n + 1e-6), v); // a surface seen from the side needs its shadow further back
  vec4 mv = viewMatrix * vec4(w - v * min(.11, .008 + .016 * sqrt(1. - c * c) / max(c, .05)), 1.); gl_Position = projectionMatrix * mv; vCol = vec4(0.); vAdd = 0.;
  if (kind != 0 && kind != 3 && kind != 13 || c < .02 || uShow < .9) gl_Position = vec4(2., 2., 2., 1.);
  gl_PointSize = clamp(uPix * .027 / -mv.z, 1., 60.);
}`, fragmentShader: shadow.fragmentShader };

// The equipment. What a point does is its kind, see KIND in kit.js.
export const gear = {
  vertexShader: tools + drift + /* glsl */`
uniform mat4 uM[13];
uniform vec4 uPrint[6];
uniform vec2 uLoop;
uniform vec3 uLight;
uniform float uShow, uRoll, uPhase, uLung, uBeat, uOn;
in vec3 nrm; in vec4 meta; in float e;
out float vRing;
float hump(float x, float c, float w) { x = (x - c) / w; return exp(-x * x); }
void main() {
  float id = float(gl_VertexID), h1 = hash(id), h2 = hash(id + 71.3), h3 = hash(id + 19.7);
  int kind = int(meta.w + .5), a = int(meta.x + .5), b = int(meta.y + .5);
  vec3 p = position, n = nrm; float al = .95, size = .0046, green = 0., pale = 0.; vRing = 0.;
  if (kind == 1) { // a belt that runs back under the feet
    p.z = uLoop.x + mod(p.z - uRoll, uLoop.y); float f = (p.z - uLoop.x) / uLoop.y; al = .7 * smoothstep(0., uLoop.y > 2. ? .3 : .1, f) * smoothstep(1., uLoop.y > 2. ? .72 : .9, f); size = .0062;
  } else if (kind == 2) { // a heart trace, written from one side to the other
    float back = fract(uPhase / 3. - e); pale = 1.; green = .55 + .45 * exp(-back * 9.); al = (.16 + .84 * exp(-back * 3.4)) * (1. - .8 * smoothstep(.93, 1., back)) * smoothstep(0., .04, e) * smoothstep(1., .96, e); size = .0062 + .009 * exp(-back * 60.);
  } else if (kind == 3) { // breath moving through a hose
    float k = pow(.5 + .5 * sin(e * 26. - uTime * 4.4), 3.); pale = k; al = .45 + .5 * k;
  } else if (kind == 4) { // cold air turning up around the body
    float y = fract(p.z + uTime * (.045 + .05 * h1)), r = .2 + .34 * sqrt(p.x), t = p.y * 6.2832 + uTime * (.25 + .3 * h2) + y * 2.4;
    p = vec3(cos(t) * r, .1 + y * 1.95, sin(t) * r); al = .75 * h3 * h3 * smoothstep(0., .1, y) * smoothstep(1., .82, y) * (.55 + .45 * sin(uTime * 1.6 + h1 * 40.)); pale = 1.; size = .0045 + .007 * h2 * h2;
  } else if (kind == 5) { // rings that pass over the body
    float y = fract(p.y + uPhase); p.y = .1 + y * 2.; green = 1.; pale = 1.; al = .62 * smoothstep(0., .08, y) * smoothstep(1., .92, y);
  } else if (kind == 6) { // footprints
    vec4 s = uPrint[a]; p = vec3(s.x + p.x * s.w, p.y, s.y + p.z); float on = smoothstep(e * .72, e * .72 + .16, s.z), old = max(0., s.z - 1.);
    green = exp(-old * .55); pale = 1.; al = on * mix(.95, .5, 1. - exp(-old * 1.2)) * smoothstep(-1.75, -1.35, p.z); size = .0056;
  } else if (kind == 7) { // the reading of a step
    float back = fract(uPhase - e); green = 1.; pale = 1.; al = .3 + .7 * exp(-back * 5.); size = .0068 + .017 * exp(-back * 90.);
  } else if (kind == 8) { size = .05; al = 1.; pale = 1.; green = .25; vRing = 1.; }
  else if (kind == 9) { size = .0046; al = .8; pale = .8; }
  else if (kind == 13) { pale = 1.; size = .0056; }
  else if (kind == 15) al = .8;
  else if (kind == 14) { size = .0062; al = .95; pale = 1.; green = .9; }
  else if (kind == 10) { p += n * .013 * uLung; green = .12 + .5 * uLung; pale = 1.; al = .85 + .15 * uLung; size = .0052; }
  else if (kind == 11) { p += n * .010 * uBeat; green = 1.; pale = 1.; al = .55 + .45 * uBeat; size = .005; }
  else if (kind == 12) { float col = floor(e), row = fract(e) * 1.02, top = .3 + .3 * sin(col * .55 + uTime * 1.3) + .22 * sin(col * 1.37 - uTime * .8); pale = 1.; green = step(row, top); al = mix(.16, .9, green); size = .0066; }
  vec4 q = vec4(p, 1.), m = vec4(n, 0.); vec3 w;
  if (kind == 6) w = p; else { w = mix(uM[b] * q, uM[a] * q, meta.z).xyz; n = mix(uM[b] * m, uM[a] * m, meta.z).xyz; }
  vec3 v = normalize(cameraPosition - w); float lit = 1.;
  if (dot(n, n) > .01 && (kind == 0 || kind == 3 || kind == 10 || kind == 11 || kind == 13)) {
    float face = dot(normalize(n), v), rim = pow(1. - clamp(abs(face), 0., 1.), 1.6), lam = clamp(dot(normalize(n), normalize(vec3(-.45, .85, .3))), 0., 1.);
    lit = (.24 + .5 * lam + .62 * rim) * mix(.1, 1., smoothstep(-.2, .25, face));
  }
  if (kind == 15) { float rim = 1. - abs(dot(normalize(n), v)); lit = .16 + .8 * rim * rim; }
  float go = 1. - smoothstep(h3 * .5, h3 * .5 + .5, uShow); w += loose(w, go, h1, h2, h3) * .8;
  vec4 mv = viewMatrix * vec4(w, 1.); gl_Position = projectionMatrix * mv; if (kind > 7 && kind < 12 || kind == 14) gl_Position.z = -.999 * gl_Position.w; // seen through the body
  float d = distance(w, uLight); if (kind == 0 || kind == 13) green = exp(-d * d * 60.) * uOn * (kind == 13 ? .45 : 1.);
  vec3 night = mix(mix(vec3(.4, .54, .96), vec3(.84, .89, 1.), clamp(pale * .7 + lit * .5, 0., 1.)), ${GLOW}, green * .95);
  vec3 day = mix(mix(vec3(.31, .435, .776), ${BLUE}, clamp(1. - lit * .5, 0., 1.)), ${GREEN}, green);
  al *= (1. - go) * mix(.1 + lit, .35 + .65 * lit, uDay); vCol = vec4(mix(night, day, uDay), clamp(al + (kind == 0 || kind == 13 ? green * .5 * (1. - go) : 0.), 0., 1.)); vAdd = mix(.72 - .62 * green, 0., uDay);
  gl_PointSize = clamp(uPix * size / -mv.z, 1., 40.);
}`,
  fragmentShader: /* glsl */`
in vec4 vCol; in float vAdd, vRing; out vec4 o;
void main() {
  float r = length(gl_PointCoord - .5) * 2., a = vRing > .5 ? max(1. - smoothstep(.26, .4, r), .75 * smoothstep(.62, .74, r) * (1. - smoothstep(.86, .98, r))) : 1. - smoothstep(.62, 1., r);
  a *= vCol.a; if (a < .004) discard; o = vec4(vCol.rgb * a, a * (1. - vAdd));
}` };

export const nerve = {
  vertexShader: skin + /* glsl */`
in vec4 nrm;
uniform float uS, uBurst, uShown;
void main() {
  float id = float(gl_VertexID), h1 = hash(id), h2 = hash(id + 7.1), h3 = hash(id + 3.3), u = meta.w / 255. * 8., rank = nrm.w * 127.;
  vec3 w = bend(position * 2., 1.).xyz;
  float lit = smoothstep(u - .012, u + .012, uS);
  // The path just ahead of the light is broken until the light moves on
  float gap = (1. - lit) * (1. - smoothstep(.02, .3, u - uS)) * (rank < .5 ? 1. : .25);
  w += (vec3(h1, h2, h3) - .5) * .075 * gap + vec3(sin(uTime + h1 * 9.), cos(uTime * .8 + h2 * 9.), 0.) * .006 * gap;
  vec4 mv = viewMatrix * vec4(w, 1.);
  gl_Position = projectionMatrix * mv;
  float run = pow(.5 + .5 * sin(u * 34. - uTime * 3.4), 14.) * lit;
  float main = rank < .5 ? 1. : (rank < 1.5 ? .7 : .34);
  vec3 c = mix(vec3(.322, .471, .898), mix(${GLOW}, vec3(.88, 1., .87), run * .8), lit);
  c = mix(c, mix(vec3(.498, .592, .82), ${GREEN}, lit), uDay);
  float al = mix(.2 * main, main * (.62 + .38 * run), lit) * (1. - gap * .35) * (1. - smoothstep(.02, .45, uBurst)) * uShown;
  vCol = vec4(c, al * mix(1., .5, uDay)); vAdd = mix(.8, 0., uDay);
  gl_PointSize = clamp(uPix * (rank < .5 ? .0072 : rank < 1.5 ? .0052 : .0034) * (1. + run * .5) / -mv.z, 1., 18.);
}`, fragmentShader: dot };

// The floor: a field of dots, with rings where a foot comes down
export const ground = {
  vertexShader: /* glsl */`
uniform float uTime, uDay, uPix, uZ, uFloor, uStep;
uniform vec3 uHit;
out vec4 vCol; out float vAdd;
void main() {
  vec3 w = position; w.z += floor(uZ / .14) * .14;
  float far = length(w.xz - vec2(0., uZ)), hit = length(w.xz - uHit.xz);
  float ring = exp(-pow((hit - uStep * 1.7) * 9., 2.)) * (1. - uStep) * step(.001, uStep);
  float al = uFloor * (.34 * (1. - smoothstep(1.2, 5.6, far)) + ring); w.y += ring * .03;
  vec4 mv = viewMatrix * vec4(w, 1.);
  gl_Position = projectionMatrix * mv;
  vCol = vec4(mix(vec3(.45, .58, 1.), vec3(.25, .36, .72), uDay), al * mix(1., .8, uDay)); vAdd = mix(.7, 0., uDay);
  gl_PointSize = clamp(uPix * (.0068 + ring * .006) / -mv.z, 1., 9.);
}`, fragmentShader: dot };

export const sky = {
  vertexShader: `void main() { gl_Position = vec4(position.xy, 1., 1.); }`,
  fragmentShader: /* glsl */`
uniform vec2 uRes, uGlow; uniform float uDay; uniform vec3 uDayCol;
out vec4 o;
float n(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 p = gl_FragCoord.xy / uRes; vec2 g = (p - uGlow) * vec2(uRes.x / uRes.y, 1.);
  float glow = exp(-dot(g, g) * mix(2.7, 2.3, uDay));
  vec3 night = mix(mix(vec3(.022, .051, .155), vec3(.031, .071, .212), p.y * .6 + .3), ${BLUE}, glow); // the logo blue, falling into the dark
  vec3 day = mix(uDayCol, vec3(1.), glow * .75);
  o = vec4(mix(night, day, uDay) + (n(gl_FragCoord.xy) - .5) / 170., 1.);
}` };

export const light = {
  vertexShader: `uniform float uPix, uSize; uniform vec3 uAt; void main() { vec4 mv = viewMatrix * vec4(uAt, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = min(uPix * uSize / -mv.z, 900.); }`,
  fragmentShader: /* glsl */`
uniform float uDay, uBeat, uOn; out vec4 o;
void main() {
  float r = length(gl_PointCoord - .5) * 2., core = 1. - smoothstep(.045, .075, r), halo = pow(max(0., 1. - r), 3.2) * (.64 - .1 * cos(uBeat * 6.2832)), ring = exp(-pow((r - .16 - .54 * uBeat) * 16., 2.)) * sin(uBeat * 3.1416) * (1. - uBeat) * .36;
  vec3 c = mix(${GLOW}, vec3(.93, 1., .92), core); vec3 d = ${GREEN};
  float a = clamp(core + halo + ring, 0., 1.) * uOn, b = clamp(core + halo * .5 + ring, 0., 1.) * uOn;
  o = mix(vec4(c * a, a * .3), vec4(d * b, b), uDay);
}` };

export const line = {
  vertexShader: `uniform float uFrom, uTo; out vec2 vP; void main() { vec3 p = position; float z = mix(max(uFrom, uTo - 2.1), uTo, p.z); vP = p.xz; gl_Position = projectionMatrix * viewMatrix * vec4(p.x * .013 - .1, .004, z, 1.); }`,
  fragmentShader: `uniform float uDay, uOn; in vec2 vP; out vec4 o; void main() { float a = uOn * (1. - smoothstep(.75, 1., abs(vP.x))) * smoothstep(0., .7, vP.y); vec3 c = mix(${GLOW}, ${GREEN}, uDay); o = vec4(c * a, a); }`
};

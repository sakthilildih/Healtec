// Small pieces shared by the landing story and the product guide.
import { AddEquation, BufferAttribute, BufferGeometry, CustomBlending, GLSL3, OneFactor, OneMinusSrcAlphaFactor, ShaderMaterial } from 'three';

export async function cloud(url) {
  const res = await fetch(url); if (!res.ok) throw new Error(url + ' ' + res.status);
  const raw = await res.arrayBuffer(), n = Math.floor(raw.byteLength / 14), at = Math.ceil(n * 6 / 4) * 4, g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Int16Array(raw, 0, n * 3), 3, true));
  g.setAttribute('nrm', new BufferAttribute(new Int8Array(raw, at, n * 4), 4, true));
  g.setAttribute('meta', new BufferAttribute(new Uint8Array(raw, at + n * 4, n * 4), 4, false));
  return g;
}
export function material(src, uniforms, extra = {}) {
  return new ShaderMaterial({ ...src, uniforms, glslVersion: GLSL3, transparent: true, depthWrite: false, depthTest: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, ...extra });
}

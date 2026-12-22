// Places the camera so that a whole scene fits into a free part of the screen.
// view: what to look at, from which side (turn, up) and how wide and tall the scene is in metres.
// room: left, right, top and bottom of the free space in pixels. out.x and out.y are its middle.
export function frame(view, [left, right, top, bottom], height, fov, sway, out) {
  const size = Math.min((right - left) / view.wide, (bottom - top) / view.tall), far = height / (2 * size * Math.tan(fov * Math.PI / 360)), a = view.turn + sway;
  out.at.set(...view.at); out.pos.set(-Math.sin(a) * Math.cos(view.up), Math.sin(view.up), Math.cos(a) * Math.cos(view.up)).multiplyScalar(far).add(out.at);
  out.x = (left + right) / 2; out.y = (top + bottom) / 2; return out;
}

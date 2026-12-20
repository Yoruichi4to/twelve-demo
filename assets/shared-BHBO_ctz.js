import{H as e,V as t,c as n}from"./three-DWVm4f4n.js";var r={paper:`#F3F5F4`,ink:`#16181D`,night:`#141B4D`,nightHi:`#26357F`,mosaic:`#19B5A5`,mosaicWhite:`#EAF4F2`,window:`#FFC861`,garnet:`#E0244E`,storm:`#07080C`,lightning:`#FFFFFF`},i={uResolution:{value:new t(1080,1920)},uTime:{value:0},uPoseTime:{value:0},uKeyDir:{value:new e(-.45,.75,-.5).normalize()}},a=e=>({value:new n(e)}),o=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x),
             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
`;export{r as i,a as n,i as r,o as t};
import{c as o,q as e}from"./index-PA1VnVo6.js";import{M as u}from"./ViewToggle-DVOqZ7oT.js";/**
 * @license lucide-react v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m={name:"diamond",size:24,node:[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z",key:"1f1r0c"}]]};m.node;const N=o(m);/**
 * @license lucide-react v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p={name:"eye-off",size:24,node:[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]};p.node;const D=o(p);/**
 * @license lucide-react v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h={name:"redo-2",size:24,node:[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",key:"6uklza"}]]};h.node;const g=o(h),y="_size_ptmeo_3",z="_row_ptmeo_16",f="_dotBox_ptmeo_30",j="_dot_ptmeo_30",M="_value_ptmeo_44",a={size:y,row:z,dotBox:f,dot:j,value:M},k=32;function v({id:n,tool:t,value:s,range:d,scale:_,onChange:l,keysOn:i}){const c=Math.max(2,Math.min(k,s*_)),r=String(s).replace(".",",");return e.jsxs("label",{className:a.size,children:[e.jsxs("span",{className:"pop-head",children:["Размер · ",t]}),e.jsxs("span",{className:a.row,children:[e.jsx("span",{className:a.dotBox,"aria-hidden":"true",children:e.jsx("span",{className:a.dot,style:{width:c,height:c},"data-testid":`${n}-size-dot`})}),e.jsx("input",{type:"range",min:d.min,max:d.max,step:u,value:s,onChange:x=>l(Number(x.target.value)),"aria-valuetext":`${r} — ${t.toLowerCase()}`,"aria-keyshortcuts":i?"[ ]":void 0,title:i?`Размер · ${t}: [ — по-малък, ] — по-голям`:`Размер · ${t}`,"data-testid":`${n}-size`,"data-size":s}),e.jsx("span",{className:a.value,"aria-hidden":"true",children:r})]})]})}export{N as D,D as E,g as R,v as S};

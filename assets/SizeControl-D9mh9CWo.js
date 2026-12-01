import{c as m,q as s}from"./index-Dc1mevcs.js";import{h as u}from"./drawingPrefs-D_bVEaYy.js";/**
 * @license lucide-react v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h={name:"eraser",size:24,node:[["path",{d:"M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21",key:"g5wo59"}],["path",{d:"m5.082 11.09 8.828 8.828",key:"1wx5vj"}]]};h.node;const y=m(h);/**
 * @license lucide-react v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x={name:"redo-2",size:24,node:[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",key:"6uklza"}]]};x.node;const k=m(x),p="_size_1u5oq_3",z="_row_1u5oq_16",j="_dotBox_1u5oq_30",w="_dot_1u5oq_30",M="_value_1u5oq_45",e={size:p,row:z,dotBox:j,dot:w,value:M},r=4,N=20;function q(o,t){const a=t.max>t.min?Math.min(1,Math.max(0,(o-t.min)/(t.max-t.min))):0;return Math.round((r+(N-r)*Math.sqrt(a))*10)/10}function D({id:o,tool:t,value:a,range:n,onChange:_,keysOn:i}){const d=q(a,n),c=String(a).replace(".",",");return s.jsxs("label",{className:e.size,children:[s.jsxs("span",{className:"pop-head",children:["Размер · ",t]}),s.jsxs("span",{className:e.row,children:[s.jsx("span",{className:e.dotBox,"aria-hidden":"true",children:s.jsx("span",{className:e.dot,style:{width:d,height:d},"data-testid":`${o}-size-dot`})}),s.jsx("input",{type:"range",min:n.min,max:n.max,step:u,value:a,onChange:l=>_(Number(l.target.value)),"aria-valuetext":`${c} — ${t.toLowerCase()}`,"aria-keyshortcuts":i?"[ ]":void 0,title:i?`Размер · ${t}: [ — по-малък, ] — по-голям`:`Размер · ${t}`,"data-testid":`${o}-size`,"data-size":a}),s.jsx("span",{className:e.value,"aria-hidden":"true",children:c})]})]})}export{y as E,k as R,D as S};

import{c as r}from"./index-p1ecBAAN.js";/**
 * @license lucide-react v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f={name:"diamond",size:24,node:[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z",key:"1f1r0c"}]]};f.node;const y=r(f);/**
 * @license lucide-react v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d={name:"eye-off",size:24,node:[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]};d.node;const T=r(d),m=300,p=2e3;function _(l,{wait:u=m,longest:s=p,now:c=()=>performance.now()}={}){let t=0,e=0,a=!1;const o=()=>{t&&clearTimeout(t),t=0},n=()=>{o(),e&&(e=0,l())},i=()=>{o(),t=setTimeout(n,u)};return{touch(){e||(e=c()||1),!a&&(c()-e>=s?n():i())},down(){a=!0,o()},up(){a=!1,e&&(c()-e>=s?n():i())},flush:n,pending:()=>e!==0,held:()=>a,cancel(){o(),e=0}}}export{y as D,T as E,_ as c};

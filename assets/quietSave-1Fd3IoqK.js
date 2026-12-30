import{c as u}from"./index-RZH55Nsp.js";/**
 * @license lucide-react v1.54.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s={name:"diamond",size:24,node:[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z",key:"1f1r0c"}]]};s.node;const T=u(s),d=300,m=2e3;function h(f,{wait:l=d,longest:i=m,now:a=()=>performance.now()}={}){let t=0,e=0,n=!1;const o=()=>{t&&clearTimeout(t),t=0},c=()=>{o(),e&&(e=0,f())},r=()=>{o(),t=setTimeout(c,l)};return{touch(){e||(e=a()||1),!n&&(a()-e>=i?c():r())},down(){n=!0,o()},up(){n=!1,e&&(a()-e>=i?c():r())},flush:c,pending:()=>e!==0,held:()=>n,cancel(){o(),e=0}}}export{T as D,h as c};

/*! Animal Island HA Cards. Derived from Mushroom 5.2.3 (Apache-2.0); see THIRD_PARTY_NOTICES.md and licenses/. */
var Nu=Object.create;var V8=Object.defineProperty;var fa=Object.getOwnPropertyDescriptor;var Fu=Object.getOwnPropertyNames;var zu=Object.getPrototypeOf,Uu=Object.prototype.hasOwnProperty;var a9=(r=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(r,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):r)(function(r){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+r+'" is not supported')});var d=(r,e,t)=>()=>{if(t)throw t[0];try{return r&&(e=r(r=0)),e}catch(C){throw t=[C],C}};var va=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Z1=(r,e)=>{for(var t in e)V8(r,t,{get:e[t],enumerable:!0})},Gu=(r,e,t,C)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Fu(e))!Uu.call(r,i)&&i!==t&&V8(r,i,{get:()=>e[i],enumerable:!(C=fa(e,i))||C.enumerable});return r};var P4=(r,e,t)=>(t=r!=null?Nu(zu(r)):{},Gu(e||!r||!r.__esModule?V8(t,"default",{value:r,enumerable:!0}):t,r));var s=(r,e,t,C)=>{for(var i=C>1?void 0:C?fa(e,t):e,o=r.length-1,H;o>=0;o--)(H=r[o])&&(i=(C?H(e,t,i):H(i))||i);return C&&i&&V8(e,t,i),i};function Sa(r,e=r.state){return eA.has(r.entity_id.split(".")[0])?!0:Qu.has(e)||Ju.test(e)}function tA(r){if(r.attributes.device_class!=="temperature")return;let e=Number.parseFloat(r.state);if(Number.isFinite(e))return e<16?"sky":e<=27?"green":"orange"}function _a(r){if(r?.startsWith("island:"))return A0[r.slice(7)]?r.slice(7):void 0;if(!r||!r.startsWith("mdi:"))return;let e=r.slice(4);return Ku.find(([t])=>t.test(e))?.[1]}function ya(r){if(!r)return;let[e]=r.entity_id.split("."),t=r.attributes.device_class;switch(e){case"light":return"bulb";case"switch":case"input_boolean":return"plug";case"climate":case"water_heater":return"aircon";case"cover":{let C=r.attributes.current_position;return r.state==="closed"||C===0?"curtain-closed":typeof C=="number"&&C>0&&C<100&&r.state==="open"?"curtain-half":"curtain-open"}case"fan":return"fan";case"humidifier":return"humidifier";case"media_player":return"speaker";case"vacuum":case"lawn_mower":return"vacuum";case"lock":return r.state==="locked"||r.state==="locking"?"lock":"lock-open";case"alarm_control_panel":return Yu[r.state]??"shield-off";case"person":case"device_tracker":return r.state==="home"?"person":"person-away";case"update":return"gift";case"weather":return Xu[r.state]??"cloud";case"sun":return"sun";case"zone":return"house";case"sensor":case"number":case"input_number":return t==="temperature"?"thermo":t==="humidity"||t==="moisture"?"drop":void 0;case"binary_sensor":return t==="door"||t==="garage_door"||t==="presence"||t==="occupancy"?"house":t==="moisture"?"drop":void 0;default:return}}function Vr(r,e){if(r)return _a(r);let t=e?.attributes?.icon;return t?_a(t):ya(e)}function Za(r,e){if(e?.entity_id.startsWith("climate."))return qu[e.state]??"blue";if(e?.entity_id.startsWith("person.")&&e.state!=="home")return"blue";let t=e&&/^(sensor|number|input_number)\./.test(e.entity_id)?tA(e):void 0;if(t)return t;if(r&&A0[r])return A0[r].tone;let C=ya(e);if(C&&A0[C])return A0[C].tone;if(e){let i=e.entity_id.split(".")[0],o={sensor:"green",number:"orange",input_number:"orange",select:"blue",input_select:"blue",scene:"purple",script:"purple",automation:"teal",button:"pink",binary_sensor:"teal"};if(o[i])return o[i]}return"teal"}var G3,J5,K0,ga,Wu,ju,n8,xa,ar,ba,A0,Ku,Yu,qu,Xu,Qu,Ju,eA,V9=d(()=>{G3={yellow:"#ffcc3d",orange:"#ff9a3c",red:"#f4695a",pink:"#ff8fab",purple:"#b48cf2",blue:"#5aa7f0",sky:"#5cc8e8",teal:"#3ec2ae",green:"#6cc96a",wood:"#d39a5c",grey:"#c4bba6"},J5="#6b4a2b",K0=(r,e,t=1)=>`
  <ellipse cx="${r-4.6*t}" cy="${e}" rx="${1.7*t}" ry="${2*t}" fill="${J5}"/>
  <ellipse cx="${r+4.6*t}" cy="${e}" rx="${1.7*t}" ry="${2*t}" fill="${J5}"/>
  <ellipse cx="${r-8*t}" cy="${e+3.6*t}" rx="${2.4*t}" ry="${1.5*t}" fill="#ff8fab"/>
  <ellipse cx="${r+8*t}" cy="${e+3.6*t}" rx="${2.4*t}" ry="${1.5*t}" fill="#ff8fab"/>
  <path d="M${r-2.4*t} ${e+3*t}h${4.8*t}a${2.4*t} ${2.4*t} 0 0 1-${4.8*t} 0z" fill="#e0606e"/>`,ga="M24 6.5a2.8 2.8 0 0 1 2.8 2.8v.5c5.6 1.4 8.8 6 8.8 11.8v6.6l3.6 4.8H8.8l3.6-4.8v-6.6c0-5.8 3.2-10.4 8.8-11.8v-.5A2.8 2.8 0 0 1 24 6.5z",Wu="M24 5l15 5.2v10.9c0 9.8-6.4 17.2-15 21.3C15.4 38.3 9 30.9 9 21.1V10.2z",ju="M24 5l15 5.2v10.9c0 9.8-6.4 17.2-15 21.3z",n8=r=>`<path d="${Wu}" fill="#fffaf0"/><path d="${ju}" fill="#f1e5c8"/>${r}`,xa="M13.5 37a8 8 0 0 1-.8-15.9 10.6 10.6 0 0 1 20.6-1.4A8.1 8.1 0 0 1 34.5 37z",ar=(r,e)=>`<path d="M${r} ${e}c1.4 2 2.4 3.4 2.4 4.6a2.4 2.4 0 0 1-4.8 0c0-1.2 1-2.6 2.4-4.6z"/>`,ba=`
  <rect x="10" y="20" width="28" height="22" rx="7" fill="#ffcc3d"/>
  <path d="M10 33h28v2a7 7 0 0 1-7 7H17a7 7 0 0 1-7-7z" fill="#f5b52e"/>
  <circle cx="24" cy="28.5" r="3.2" fill="${J5}"/>
  <rect x="22.4" y="29" width="3.2" height="6.5" rx="1.6" fill="${J5}"/>
  <ellipse cx="15" cy="24.5" rx="1.8" ry="2.4" fill="#fff6c8"/>`,A0={bulb:{tone:"orange",svg:`
      <g class="glow" stroke="#fff3c4" stroke-width="3" stroke-linecap="round">
        <path d="M24 1.8v3M8.6 7.8l2.1 2.1M39.4 7.8l-2.1 2.1M3.6 20.5h3M41.4 20.5h3"/>
      </g>
      <path d="M24 7a12.3 12.3 0 0 0-7.4 22.1c1.1.9 1.8 2.2 1.8 3.6v.8h11.2v-.8c0-1.4.7-2.7 1.8-3.6A12.3 12.3 0 0 0 24 7z" fill="#fff3a6"/>
      <path d="M24 7a12.3 12.3 0 0 1 7.4 22.1c-1.1.9-1.8 2.2-1.8 3.6v.8H25V7z" fill="#ffe36e"/>
      <path d="M20.2 26l2-3.4 1.8 2.4 1.8-2.4 2 3.4" fill="none" stroke="#ff9a3c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="18.6" cy="15.6" rx="2.2" ry="3.6" transform="rotate(32 18.6 15.6)" fill="#fff"/>
      <rect x="18" y="33.5" width="12" height="3.6" rx="1.8" fill="#c7d6e3"/>
      <rect x="18.6" y="37" width="10.8" height="3.4" rx="1.7" fill="#a3b8cb"/>
      <path d="M21.2 40.2h5.6l-1.2 2.6h-3.2z" fill="#8299ae"/>`},fan:{tone:"teal",svg:`
      <circle cx="24" cy="20" r="15.5" fill="#c9f2e9"/>
      <circle cx="24" cy="20" r="12.8" fill="#f4fffc"/>
      <g class="spin">
        <path d="M24 20c-3.6-4.2-3.2-10.8.9-11.8 4.2-1 6.3 4.8-.9 11.8z" fill="#ff8fab"/>
        <path d="M24 20c-3.6-4.2-3.2-10.8.9-11.8 4.2-1 6.3 4.8-.9 11.8z" fill="#ffcc3d" transform="rotate(120 24 20)"/>
        <path d="M24 20c-3.6-4.2-3.2-10.8.9-11.8 4.2-1 6.3 4.8-.9 11.8z" fill="#5aa7f0" transform="rotate(240 24 20)"/>
      </g>
      <circle cx="24" cy="20" r="3.2" fill="#fff"/>
      <circle cx="24" cy="20" r="1.4" fill="#3ec2ae"/>
      <rect x="21.8" y="34" width="4.4" height="5.5" fill="#c9f2e9"/>
      <rect x="13.5" y="38.5" width="21" height="6" rx="3" fill="#f4fffc"/>
      <rect x="13.5" y="41.5" width="21" height="3" rx="1.5" fill="#c9f2e9"/>`},aircon:{tone:"blue",svg:`
      <rect x="4.5" y="8" width="39" height="21" rx="7.5" fill="#fff"/>
      <path d="M4.5 20.5h39v1a7.5 7.5 0 0 1-7.5 7.5H12a7.5 7.5 0 0 1-7.5-7.5z" fill="#dde9f5"/>
      <rect x="10" y="23" width="28" height="2.6" rx="1.3" fill="#b5c9dc"/>
      <rect x="30.5" y="12.2" width="8" height="3.4" rx="1.7" fill="#6cc96a"/>
      <circle cx="11" cy="13.9" r="1.8" fill="#ffcc3d"/>
      <g class="wind" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none">
        <path d="M14 33.5c2.4 2.1 0 4.4 2.4 6.6"/>
        <path d="M24 33.5c2.4 2.1 0 4.4 2.4 6.6"/>
        <path d="M34 33.5c2.4 2.1 0 4.4 2.4 6.6"/>
      </g>`},"curtain-open":{tone:"green",svg:`
      <rect x="8.5" y="8" width="31" height="33" rx="4.5" fill="#c4ecff"/>
      <circle cx="24" cy="18.5" r="4.8" fill="#ffcc3d"/>
      <path d="M8.5 34.5c5-5.5 9.5-5.5 13.5-2.4 4.4 3.3 9.4 2.4 17.5-2.6V36.5a4.5 4.5 0 0 1-4.5 4.5H13a4.5 4.5 0 0 1-4.5-4.5z" fill="#8fdc8a"/>
      <path d="M8.5 8h9.5c-1.3 10 1.1 23 3.7 33H8.5z" fill="#ff8fab"/>
      <path d="M39.5 8H30c1.3 10-1.1 23-3.7 33h13.2z" fill="#ff8fab"/>
      <path d="M8.5 8h3.6c-.4 11 .4 22 1.6 33H8.5zM39.5 8h-3.6c.4 11-.4 22-1.6 33h5.2z" fill="#ffb3c4"/>
      <rect x="4.5" y="5.5" width="39" height="4.4" rx="2.2" fill="#c98d55"/>
      <circle cx="5.5" cy="7.7" r="2.8" fill="#a5713f"/><circle cx="42.5" cy="7.7" r="2.8" fill="#a5713f"/>`},"curtain-half":{tone:"green",svg:`
      <rect x="8.5" y="8" width="31" height="33" rx="4.5" fill="#c4ecff"/>
      <circle cx="24" cy="18.5" r="4.2" fill="#ffcc3d"/>
      <path d="M8.5 34.5c5-5.5 9.5-5.5 13.5-2.4 4.4 3.3 9.4 2.4 17.5-2.6V36.5a4.5 4.5 0 0 1-4.5 4.5H13a4.5 4.5 0 0 1-4.5-4.5z" fill="#8fdc8a"/>
      <path d="M8.5 8h12v33H13a4.5 4.5 0 0 1-4.5-4.5z" fill="#ff8fab"/>
      <path d="M39.5 8h-12v33H35a4.5 4.5 0 0 0 4.5-4.5z" fill="#ff8fab"/>
      <path d="M11.5 8h3v33h-3zM17 8h2.4v33H17zM36.5 8h-3v33h3zM31 8h-2.4v33H31z" fill="#ffb3c4"/>
      <rect x="4.5" y="5.5" width="39" height="4.4" rx="2.2" fill="#c98d55"/>
      <circle cx="5.5" cy="7.7" r="2.8" fill="#a5713f"/><circle cx="42.5" cy="7.7" r="2.8" fill="#a5713f"/>`},"curtain-closed":{tone:"green",svg:`
      <rect x="8.5" y="8" width="31" height="33" rx="4.5" fill="#ff8fab"/>
      <path d="M8.5 8h5v33h-.5a4.5 4.5 0 0 1-4.5-4.5zM18.5 8h5v33h-5zM28.5 8h5v33h-5z" fill="#ffb3c4"/>
      <rect x="23.4" y="8" width="1.2" height="33" fill="#e06d8c"/>
      <rect x="4.5" y="5.5" width="39" height="4.4" rx="2.2" fill="#c98d55"/>
      <circle cx="5.5" cy="7.7" r="2.8" fill="#a5713f"/><circle cx="42.5" cy="7.7" r="2.8" fill="#a5713f"/>`},speaker:{tone:"purple",svg:`
      <rect x="9" y="6.5" width="23" height="35" rx="6.5" fill="#ffcc3d"/>
      <path d="M25 6.5h.5A6.5 6.5 0 0 1 32 13v22a6.5 6.5 0 0 1-6.5 6.5H25z" fill="#f5b52e"/>
      <circle cx="20.5" cy="15" r="4.4" fill="${J5}"/>
      <circle cx="20.5" cy="15" r="1.8" fill="#8a6a48"/>
      <circle cx="20.5" cy="29.5" r="8" fill="${J5}"/>
      <circle cx="20.5" cy="29.5" r="4.6" fill="#8a6a48"/>
      <circle cx="20.5" cy="29.5" r="2" fill="#ffcc3d"/>
      <ellipse cx="13.6" cy="11.2" rx="1.6" ry="2.4" fill="#fff6c8"/>
      <g class="notes" fill="#fff">
        <g class="n1"><rect x="36.2" y="8.5" width="2.6" height="11" rx="1.3"/><path d="M36.2 8.5l6 2.2v3.4l-6-2.2z"/><ellipse cx="35" cy="19.8" rx="3.2" ry="2.6"/></g>
        <g class="n2"><rect x="40" y="24.5" width="2.2" height="8" rx="1.1"/><ellipse cx="39" cy="32.6" rx="2.6" ry="2.1"/></g>
      </g>`},note:{tone:"purple",svg:`
      <g class="bob" fill="#fff">
        <rect x="17" y="12" width="3.4" height="22" rx="1.7"/>
        <rect x="33.6" y="7.5" width="3.4" height="22" rx="1.7"/>
        <path d="M17 12.4l20-4.9v6.2l-20 4.9z" fill="#ffcc3d"/>
        <ellipse cx="13.6" cy="34.4" rx="6" ry="4.8"/>
        <ellipse cx="30.2" cy="30" rx="6" ry="4.8"/>
        <ellipse cx="11.4" cy="33" rx="1.4" ry="1" fill="#e9dcff"/>
      </g>`},vacuum:{tone:"orange",svg:`
      <ellipse cx="24" cy="41" rx="14" ry="3.2" fill="#d97a26"/>
      <g class="wiggle">
        <circle cx="24" cy="24.5" r="16" fill="#e3eaf0"/>
        <circle cx="24" cy="26.3" r="14.6" fill="#fff"/>
        <rect x="19.5" y="10.6" width="9" height="3.2" rx="1.6" fill="#6cc96a"/>
        ${K0(24,27,1)}
      </g>`},lock:{tone:"green",svg:`
      <path d="M15.5 21.5v-6a8.5 8.5 0 0 1 17 0v6h-4.6v-6a3.9 3.9 0 0 0-7.8 0v6z" fill="#cfdbe6"/>
      ${ba}`},"lock-open":{tone:"red",svg:`
      <path d="M15.5 21.5v-8a8.5 8.5 0 0 1 16.6-2.6l-4.4 1.4a3.9 3.9 0 0 0-7.6 1.2v8z" fill="#cfdbe6"/>
      ${ba}`},"shield-off":{tone:"sky",svg:n8('<path d="M24 33.5c-5.6-3.4-6.8-10-1.2-14.6 4.6 3 6.2 9.4 1.2 14.6z" fill="#6cc96a"/><path d="M24 33.5c-.8-4.6-1.2-9-1.2-14.6 1.6 1.2 2.6 2.6 3.2 4.2" fill="#4fae4d"/>')},"shield-home":{tone:"green",svg:n8(`<path d="M16 25.5l8-7 8 7z" fill="#f4695a"/><rect x="18" y="25" width="12" height="9" fill="#ff8fab"/><rect x="22.2" y="28" width="3.6" height="6" rx="1.2" fill="${J5}"/>`)},"shield-away":{tone:"purple",svg:n8(`<path d="M19.6 24v-2.4a4.4 4.4 0 0 1 8.8 0V24h-2.6v-2.4a1.8 1.8 0 0 0-3.6 0V24z" fill="#cfdbe6"/><rect x="17" y="23.5" width="14" height="11" rx="3.4" fill="#ffcc3d"/><circle cx="24" cy="28.6" r="1.7" fill="${J5}"/>`)},"shield-night":{tone:"blue",svg:n8('<path d="M28 18a7.6 7.6 0 1 0 3.8 12A6.6 6.6 0 0 1 28 18z" fill="#ffcc3d"/><circle cx="19" cy="18.5" r="1.3" fill="#ffcc3d"/><circle cx="31" cy="24.5" r="1" fill="#ffcc3d"/>')},bell:{tone:"yellow",svg:`
      <g class="ring">
        <path d="${ga}" fill="#fff3a6"/>
        <path d="M24 6.5a2.8 2.8 0 0 1 2.8 2.8v.5c5.6 1.4 8.8 6 8.8 11.8v6.6l3.6 4.8H24z" fill="#ffe36e"/>
        <rect x="8.8" y="31.2" width="30.4" height="4.4" rx="2.2" fill="#f5b52e"/>
        <circle cx="24" cy="38.5" r="4" fill="#f4695a"/>
        <ellipse cx="18.4" cy="17" rx="1.8" ry="3.4" transform="rotate(25 18.4 17)" fill="#fff"/>
      </g>`},alarm:{tone:"red",svg:`
      <g class="ring">
        <path d="${ga}" fill="#ffd95a"/>
        <path d="M24 6.5a2.8 2.8 0 0 1 2.8 2.8v.5c5.6 1.4 8.8 6 8.8 11.8v6.6l3.6 4.8H24z" fill="#ffc53a"/>
        <rect x="8.8" y="31.2" width="30.4" height="4.4" rx="2.2" fill="#f0a020"/>
        <circle cx="24" cy="38.5" r="4" fill="#fff"/>
      </g>
      <path d="M6 15c.8-3.2 2.6-5.6 5-7.4M42 15c-.8-3.2-2.6-5.6-5-7.4" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>`},person:{tone:"pink",svg:`
      <circle cx="24" cy="26" r="15.5" fill="#ffe1bd"/>
      <path d="M8.6 23.5C9.4 14.6 16 9.6 24 9.6s14.6 5 15.4 13.9c-3.4-2.4-6.4-3.4-9.4-3.6l-2 2.6-1.6-2.8c-5.6 0-11.6 1-17.8 3.8z" fill="#8a5a33"/>
      <path d="M24 9.8c.6-3.8 3.6-6 7.6-5.2-.8 3.6-3.8 5.6-7.6 5.2z" fill="#6cc96a"/>
      ${K0(24,28,1)}`},"person-away":{tone:"blue",svg:`
      <path d="M18.5 15.5v-4.6a2.6 2.6 0 0 1 2.6-2.6h5.8a2.6 2.6 0 0 1 2.6 2.6v4.6h-3.2v-4h-4.6v4z" fill="#8a5a33"/>
      <rect x="7.5" y="14.5" width="33" height="25" rx="6" fill="#ffcc3d"/>
      <rect x="15.5" y="14.5" width="3.6" height="25" fill="#f0a020"/>
      <rect x="28.9" y="14.5" width="3.6" height="25" fill="#f0a020"/>
      <circle cx="24" cy="26" r="4" fill="#ff8fab"/>
      <path d="M34.6 31l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" fill="#5aa7f0"/>
      <ellipse cx="11.6" cy="19.5" rx="1.6" ry="2.6" fill="#fff6c8"/>
      <circle cx="13.5" cy="42" r="2.4" fill="${J5}"/><circle cx="34.5" cy="42" r="2.4" fill="${J5}"/>`},cat:{tone:"yellow",svg:`
      <path d="M11 17.5L12.8 6.5l8.2 6h6l8.2-6 1.8 11c2.4 3 3.6 6.2 3.6 9.2 0 9.6-7.4 15.4-16.6 15.4S7.4 36.3 7.4 26.7c0-3 1.2-6.2 3.6-9.2z" fill="#ffad66"/>
      <path d="M14.2 10.5l5 3.8-4.2 2.6zM33.8 10.5l-5 3.8 4.2 2.6z" fill="#ff8fab"/>
      <path d="M20.6 13h2v4.5a1 1 0 0 1-2 0zM25.4 13h2v4.5a1 1 0 0 1-2 0z" fill="#e88a3e"/>
      <ellipse cx="24" cy="32.5" rx="7.6" ry="5.4" fill="#fff2df"/>
      ${K0(24,26,1)}
      <path d="M22.4 30h3.2L24 32z" fill="#e0606e"/>`},washer:{tone:"blue",svg:`
      <rect x="8.5" y="6" width="31" height="36" rx="7" fill="#fff"/>
      <path d="M8.5 13a7 7 0 0 1 7-7h17a7 7 0 0 1 7 7v1.5h-31z" fill="#dde9f5"/>
      <circle cx="14.4" cy="10.4" r="1.8" fill="#ff8fab"/><circle cx="19.6" cy="10.4" r="1.8" fill="#6cc96a"/>
      <rect x="26.5" y="9" width="8.5" height="2.8" rx="1.4" fill="#a3b8cb"/>
      <circle cx="24" cy="28.4" r="10.2" fill="#dde9f5"/>
      <circle cx="24" cy="28.4" r="7.8" fill="#c8eeff"/>
      <path class="slosh" d="M16.2 29.4c2.6-1.8 5.2 1.8 7.8 0s5.2-1.8 7.8 0a7.8 7.8 0 0 1-15.6 0z" fill="#5aa7f0"/>
      <circle cx="21" cy="25" r="1.6" fill="#fff"/><circle cx="26.4" cy="23.6" r="1" fill="#fff"/>`},dryer:{tone:"orange",svg:`
      <rect x="8.5" y="6" width="31" height="36" rx="7" fill="#fff"/>
      <path d="M8.5 13a7 7 0 0 1 7-7h17a7 7 0 0 1 7 7v1.5h-31z" fill="#ffe2c4"/>
      <circle cx="14.4" cy="10.4" r="1.8" fill="#ff9a3c"/><circle cx="19.6" cy="10.4" r="1.8" fill="#ffcc3d"/>
      <rect x="26.5" y="9" width="8.5" height="2.8" rx="1.4" fill="#e2b07a"/>
      <circle cx="24" cy="28.4" r="10.2" fill="#ffe2c4"/>
      <circle cx="24" cy="28.4" r="7.8" fill="#fff6e8"/>
      <g class="spin-drum">
        <path d="M18.6 25.4l2.4-1.6h2.2l2.4 1.6-1.2 1.8-.8-.5v4.4h-3v-4.4l-.8.5z" fill="#ff8fab"/>
        <path d="M24.4 29.2l2-1.3h1.8l2 1.3-1 1.5-.6-.4v3.4h-2.6v-3.4l-.6.4z" fill="#5aa7f0"/>
      </g>
      <g class="glow" stroke="#ff9a3c" stroke-width="1.6" stroke-linecap="round" fill="none">
        <path d="M17 18.8c-1-1 1-2 0-3M31 18.8c-1-1 1-2 0-3"/>
      </g>`},car:{tone:"sky",svg:`
      <ellipse cx="24" cy="42" rx="17" ry="2.6" fill="#3aa9c9"/>
      <path d="M7.5 29.5c0-4.2 2.4-6.9 6.2-7.8l3.5-7a5.4 5.4 0 0 1 4.8-3h4a5.4 5.4 0 0 1 4.8 3l3.5 7c3.8.9 6.2 3.6 6.2 7.8v5a2.6 2.6 0 0 1-2.6 2.6H10.1a2.6 2.6 0 0 1-2.6-2.6z" fill="#fffaf0"/>
      <path d="M24 11.7h2a5.4 5.4 0 0 1 4.8 3l3.5 7c3.8.9 6.2 3.6 6.2 7.8v5a2.6 2.6 0 0 1-2.6 2.6H24z" fill="#f1e5c8"/>
      <path d="M17.8 21.8l2.7-5.6a2.2 2.2 0 0 1 2-1.3h3a2.2 2.2 0 0 1 2 1.3l2.7 5.6z" fill="#c4ecff"/>
      <circle cx="14" cy="28.6" r="3.6" fill="#fff"/><circle cx="14" cy="28.8" r="2.2" fill="#6b4a2b"/>
      <circle cx="34" cy="28.6" r="3.6" fill="#fff"/><circle cx="34" cy="28.8" r="2.2" fill="#6b4a2b"/>
      <ellipse cx="19.6" cy="32.2" rx="2" ry="1.2" fill="#ff8fab"/><ellipse cx="28.4" cy="32.2" rx="2" ry="1.2" fill="#ff8fab"/>
      <path d="M21.6 31.4h4.8a2.4 2.4 0 0 1-4.8 0z" fill="#e0606e"/>
      <circle cx="14.5" cy="37.4" r="4" fill="#6b4a2b"/><circle cx="14.5" cy="37.4" r="1.6" fill="#c4bba6"/>
      <circle cx="33.5" cy="37.4" r="4" fill="#6b4a2b"/><circle cx="33.5" cy="37.4" r="1.6" fill="#c4bba6"/>`},"floor-heat":{tone:"orange",svg:`
      <g class="rise" stroke="#fff3c4" stroke-width="3" stroke-linecap="round" fill="none">
        <path d="M14 29c-2.6-2.4 2.6-4.6 0-7s2.6-4.6 0-7"/>
        <path d="M24 27c-2.6-2.4 2.6-4.6 0-7s2.6-4.6 0-7"/>
        <path d="M34 29c-2.6-2.4 2.6-4.6 0-7s2.6-4.6 0-7"/>
      </g>
      <rect x="5" y="32" width="38" height="10" rx="3.4" fill="#e2b07a"/>
      <rect x="5" y="32" width="38" height="4" rx="2" fill="#f4cf9c"/>
      <path d="M14 36.5v5.5M25 36.5v5.5M35 36.5v5.5" stroke="#c98d55" stroke-width="1.6"/>
      <path d="M9 39.5h30" stroke="#ff9a3c" stroke-width="1.8" stroke-dasharray="3 2.4" stroke-linecap="round"/>`},"bath-heater":{tone:"red",svg:`
      <rect x="6" y="6" width="36" height="36" rx="9" fill="#fffaf0"/>
      <path d="M24 6h9a9 9 0 0 1 9 9v18a9 9 0 0 1-9 9h-9z" fill="#f1e5c8"/>
      <rect x="11" y="10.5" width="26" height="5" rx="2.5" fill="#ffcc3d"/>
      <rect x="11" y="32.5" width="26" height="5" rx="2.5" fill="#ffcc3d"/>
      <circle cx="24" cy="24" r="6.6" fill="#e3eaf0"/>
      <g class="spin-c" fill="#a3b8cb">
        <path d="M24 24c-1.6-2-1.4-4.8.4-5.2 1.9-.4 2.8 2-.4 5.2z"/>
        <path d="M24 24c-1.6-2-1.4-4.8.4-5.2 1.9-.4 2.8 2-.4 5.2z" transform="rotate(120 24 24)"/>
        <path d="M24 24c-1.6-2-1.4-4.8.4-5.2 1.9-.4 2.8 2-.4 5.2z" transform="rotate(240 24 24)"/>
      </g>
      <circle cx="24" cy="24" r="1.6" fill="#fff"/>`},"air-fresh":{tone:"green",svg:`
      <rect x="5" y="9" width="24" height="30" rx="6.5" fill="#fffaf0"/>
      <path d="M17 9h5.5A6.5 6.5 0 0 1 29 15.5v17a6.5 6.5 0 0 1-6.5 6.5H17z" fill="#f1e5c8"/>
      <rect x="10" y="15" width="14" height="2.6" rx="1.3" fill="#cfdbe6"/>
      <rect x="10" y="20.5" width="14" height="2.6" rx="1.3" fill="#cfdbe6"/>
      <rect x="10" y="26" width="14" height="2.6" rx="1.3" fill="#cfdbe6"/>
      <circle cx="12" cy="33.5" r="1.7" fill="#6cc96a"/>
      <g class="wind" stroke="#fff" stroke-width="2.8" stroke-linecap="round" fill="none">
        <path d="M32 17.5h7a3 3 0 1 0-3-3"/>
        <path d="M32 24h10"/>
        <path d="M32 30.5h6a3 3 0 1 1-3 3"/>
      </g>
      <path d="M40.5 21c-3.4-.4-5.6 1.6-5.4 4.6 3 .2 5.2-1.6 5.4-4.6z" fill="#8fdc8a"/>`},gift:{tone:"purple",svg:`
      <g class="bob">
        <rect x="9.5" y="20.5" width="29" height="21" rx="4" fill="#ff8fab"/>
        <rect x="7" y="14.5" width="34" height="8" rx="3.4" fill="#ffb3c4"/>
        <rect x="21" y="14.5" width="6" height="27" fill="#ffcc3d"/>
        <rect x="9.5" y="22.5" width="29" height="2.4" fill="#e0708f"/>
        <rect x="21" y="22.5" width="6" height="2.4" fill="#f5b52e"/>
        <path d="M24 14.5c-6.4-8-12.4-3.6-9.2-.4 2.2 1.4 5.6 1.4 9.2.4zM24 14.5c6.4-8 12.4-3.6 9.2-.4-2.2 1.4-5.6 1.4-9.2.4z" fill="#ffcc3d"/>
        <circle cx="24" cy="14" r="2.6" fill="#f5b52e"/>
      </g>`},thermo:{tone:"red",svg:`
      <path d="M19.4 29.2V10.8a4.6 4.6 0 0 1 9.2 0v18.4a8.2 8.2 0 1 1-9.2 0z" fill="#fff"/>
      <rect x="22" y="15.5" width="4" height="19" rx="2" fill="#f4695a"/>
      <circle cx="24" cy="35.4" r="5" fill="#f4695a"/>
      <rect x="31" y="12" width="5" height="2.4" rx="1.2" fill="#fff6c8"/>
      <rect x="31" y="17.4" width="3.6" height="2.4" rx="1.2" fill="#fff6c8"/>
      <rect x="31" y="22.8" width="5" height="2.4" rx="1.2" fill="#fff6c8"/>
      <circle cx="21.8" cy="34" r="1.4" fill="#ffb3a8"/>`},drop:{tone:"sky",svg:`
      <g class="bob">
        <path d="M24 5.5c6.8 8.8 12.2 15 12.2 21.8a12.2 12.2 0 0 1-24.4 0c0-6.8 5.4-13 12.2-21.8z" fill="#bfeaff"/>
        <path d="M24 5.5c6.8 8.8 12.2 15 12.2 21.8A12.2 12.2 0 0 1 24 39.5z" fill="#a3dcfa"/>
        <ellipse cx="17.4" cy="23" rx="1.8" ry="3.2" transform="rotate(20 17.4 23)" fill="#fff"/>
        ${K0(24,29,.8)}
      </g>`},humidifier:{tone:"sky",svg:`
      <g class="puff" fill="#fff">
        <circle cx="18.6" cy="11" r="3.8"/><circle cx="25.4" cy="8.4" r="4.8"/><circle cx="31.6" cy="11.8" r="3.4"/>
      </g>
      <rect x="19.5" y="17" width="9" height="6" rx="2.2" fill="#c7d6e3"/>
      <path d="M13 22.5h22l-2.2 17.4a3.2 3.2 0 0 1-3.2 2.8H18.4a3.2 3.2 0 0 1-3.2-2.8z" fill="#fff"/>
      <path d="M27 22.5h8l-2.2 17.4a3.2 3.2 0 0 1-3.2 2.8H27z" fill="#e7eff6"/>
      <rect x="18.5" y="28.5" width="11" height="8" rx="2.4" fill="#a8e2ff"/>`},kettle:{tone:"red",svg:`
      <g class="steam" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none">
        <path d="M16.5 8.5c-1.7 1.7 1.7 3.4 0 5.1"/><path d="M21.8 6.5c-1.7 1.7 1.7 3.4 0 5.1"/>
      </g>
      <path d="M16.6 23c0-6 3.2-9.2 7.4-9.2s7.4 3.2 7.4 9.2h-3.2c0-4-1.6-6-4.2-6s-4.2 2-4.2 6z" fill="#3fae8f"/>
      <path d="M10.5 40.5c0-10.6 5-18.5 13.5-18.5s13.5 7.9 13.5 18.5z" fill="#a6ecd9"/>
      <path d="M24 22c8.5 0 13.5 7.9 13.5 18.5H24z" fill="#8fe0c9"/>
      <path d="M34.5 28.6l6.4-5.4 1.8 2.2-6.2 6.4z" fill="#8fe0c9"/>
      <rect x="10" y="38.5" width="28" height="3.6" rx="1.8" fill="#3fae8f"/>
      <circle cx="24" cy="21" r="2.4" fill="#ffcc3d"/>
      <ellipse cx="16.5" cy="31" rx="1.8" ry="3.2" transform="rotate(18 16.5 31)" fill="#fff"/>`},plug:{tone:"green",svg:`
      <rect x="7.5" y="7.5" width="33" height="33" rx="10" fill="#fff"/>
      <path d="M7.5 30h33v.5a10 10 0 0 1-10 10h-13a10 10 0 0 1-10-10z" fill="#ecf3e6"/>
      <rect x="16.6" y="15" width="3.8" height="9" rx="1.9" fill="${J5}"/>
      <rect x="27.6" y="15" width="3.8" height="9" rx="1.9" fill="${J5}"/>
      <path d="M20.6 29h6.8a3.4 3.4 0 0 1-6.8 0z" fill="#e0606e"/>
      <ellipse cx="13.6" cy="28.6" rx="2.6" ry="1.6" fill="#ff8fab"/><ellipse cx="34.4" cy="28.6" rx="2.6" ry="1.6" fill="#ff8fab"/>`},sofa:{tone:"orange",svg:`
      <path d="M12 24v-7.2a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5V24z" fill="#a6e59a"/>
      <path d="M6 25.5a4.6 4.6 0 0 1 9.2 0v3.8h17.6v-3.8a4.6 4.6 0 0 1 9.2 0V37H6z" fill="#6cc96a"/>
      <rect x="15.2" y="27" width="17.6" height="4.6" rx="2" fill="#8fdc8a"/>
      <rect x="9" y="37" width="3.4" height="5" rx="1.2" fill="#a5713f"/>
      <rect x="35.6" y="37" width="3.4" height="5" rx="1.2" fill="#a5713f"/>
      <rect x="6" y="34" width="36" height="3" fill="#4fae4d"/>
      <circle cx="17" cy="16.5" r="1.6" fill="#fff"/>`},sun:{tone:"sky",svg:`
      <g class="rays" fill="#fff3a6">
        <rect x="22" y="2" width="4" height="7" rx="2"/><rect x="22" y="39" width="4" height="7" rx="2"/>
        <rect x="2" y="22" width="7" height="4" rx="2"/><rect x="39" y="22" width="7" height="4" rx="2"/>
        <rect x="22" y="2" width="4" height="7" rx="2" transform="rotate(45 24 24)"/><rect x="22" y="39" width="4" height="7" rx="2" transform="rotate(45 24 24)"/>
        <rect x="2" y="22" width="7" height="4" rx="2" transform="rotate(45 24 24)"/><rect x="39" y="22" width="7" height="4" rx="2" transform="rotate(45 24 24)"/>
      </g>
      <circle cx="24" cy="24" r="12" fill="#ffcc3d"/>
      ${K0(24,24,.78)}`},cloud:{tone:"sky",svg:`
      <g class="bob">
        <circle cx="32" cy="15" r="7.2" fill="#ffcc3d"/>
        <path d="${xa}" fill="#fff"/>
        <path d="M13.5 37a8 8 0 0 1-7.6-5.6h34.4a8.1 8.1 0 0 1-5.8 5.6z" fill="#e7f1f8"/>
        ${K0(22.5,28,.7)}
      </g>`},rain:{tone:"blue",svg:`
      <g transform="translate(0 -6)"><path d="${xa}" fill="#fff"/><path d="M13.5 37a8 8 0 0 1-7.6-5.6h34.4a8.1 8.1 0 0 1-5.8 5.6z" fill="#e7f1f8"/></g>
      <g class="drops" fill="#bfeaff">${ar(16,35)}${ar(24,36.5)}${ar(32,35)}</g>`},house:{tone:"green",svg:`
      <rect x="30" y="9.5" width="5" height="9" rx="1" fill="#a5713f"/>
      <path d="M11 22h26v17a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3z" fill="#fffaf0"/>
      <path d="M11 22h26v3H11z" fill="#efe3c6"/>
      <path d="M5.6 23.6L24 8.4l18.4 15.2a2 2 0 0 1-2.6 3.1L24 13.6 8.2 26.7a2 2 0 0 1-2.6-3.1z" fill="#f4695a"/>
      <path d="M24 8.4l18.4 15.2a2 2 0 0 1-2.6 3.1L24 13.6z" fill="#d9554a"/>
      <rect x="20" y="29" width="8" height="13" rx="2.4" fill="#d39a5c"/>
      <circle cx="26" cy="36" r="1" fill="#fffaf0"/>
      <rect x="30.4" y="27.5" width="4.4" height="4.4" rx="1" fill="#a8e2ff"/>`},leaf:{tone:"green",svg:`
      <g class="bob">
        <path d="M8.5 39.5C8.5 21 19.5 8.5 40 7.5c0 20.5-12.5 32-31.5 32z" fill="#a6e36a"/>
        <path d="M8.5 39.5C27 39.5 39.5 28 40 7.5z" fill="#86d052"/>
        <path d="M9 39C17.5 30 25 22.5 34 14" stroke="#5fb43a" stroke-width="2.4" stroke-linecap="round" fill="none"/>
        <path d="M16.5 31.5l-.8-6.4M22 26.2l-.4-6.8M27.5 21l5.6.4M22.4 26.5l6.4 1" stroke="#5fb43a" stroke-width="2" stroke-linecap="round"/>
      </g>`},bed:{tone:"teal",svg:`
      <rect x="4.5" y="9" width="8.5" height="33" rx="3.6" fill="#d39a5c"/>
      <rect x="10" y="11" width="3" height="31" fill="#b97f45"/>
      <rect x="36" y="22" width="7.5" height="20" rx="3.2" fill="#d39a5c"/>
      <rect x="11" y="24.5" width="27" height="10" rx="3" fill="#fff"/>
      <rect x="13.5" y="17.5" width="11" height="8.5" rx="4.2" fill="#fffaf0"/>
      <path d="M20.5 22h14.5a3 3 0 0 1 3 3v9.5H20.5z" fill="#ff8fab"/>
      <rect x="20.5" y="30.5" width="17.5" height="4" fill="#e0708f"/>
      <rect x="11" y="34.5" width="27" height="4" fill="#a5713f"/>
      <path d="M30 8.5h6l-6 6h6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`},robot:{tone:"grey",svg:`
      <rect x="22.6" y="5.5" width="2.8" height="7" rx="1.4" fill="#a3b8cb"/>
      <circle cx="24" cy="5.5" r="2.8" fill="#ffcc3d"/>
      <rect x="9" y="12" width="30" height="26" rx="9" fill="#fff"/>
      <path d="M9 30h30a9 9 0 0 1-9 8H18a9 9 0 0 1-9-8z" fill="#e7eff6"/>
      ${K0(24,23,1)}`},ceiling:{tone:"orange",svg:`
      <g class="glow" stroke="#fff3c4" stroke-width="3" stroke-linecap="round"><path d="M13 35.5l-2.6 4.2M24 37.5v5M35 35.5l2.6 4.2"/></g>
      <rect x="15" y="6" width="18" height="5" rx="2.5" fill="#c98d55"/>
      <path d="M6 15h36c0 10-8 18-18 18S6 25 6 15z" fill="#fff3a6"/>
      <path d="M24 15h18c0 10-8 18-18 18z" fill="#ffe36e"/>
      <rect x="4.5" y="11.5" width="39" height="5" rx="2.5" fill="#fffaf0"/>
      <ellipse cx="14.5" cy="21" rx="2" ry="3.2" transform="rotate(-35 14.5 21)" fill="#fff"/>`},strip:{tone:"orange",svg:`
      <path d="M6 29c6-10 12-10 18 0s12 10 18 0" fill="none" stroke="#f1e5c8" stroke-width="8" stroke-linecap="round" transform="translate(0 2)"/>
      <path d="M6 29c6-10 12-10 18 0s12 10 18 0" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/>
      <g class="glow"><circle cx="9" cy="24.6" r="2.4" fill="#ffe36e"/><circle cx="15" cy="21.6" r="2.4" fill="#ff8fab"/><circle cx="21" cy="24.6" r="2.4" fill="#8fdc8a"/>
      <circle cx="27" cy="33.4" r="2.4" fill="#ffe36e"/><circle cx="33" cy="36.4" r="2.4" fill="#5cc8e8"/><circle cx="39" cy="33.4" r="2.4" fill="#ff8fab"/></g>
      <g class="glow" stroke="#fff3c4" stroke-width="2.6" stroke-linecap="round"><path d="M15 12.5v4M9 15.5l1.8 2.6M21 15.5l-1.8 2.6"/></g>`},spot:{tone:"orange",svg:`
      <path class="glow" d="M19.5 25.5L9 44h25l-3-20z" fill="#fff3c4"/>
      <rect x="17" y="4" width="14" height="4.5" rx="2.25" fill="#c98d55"/>
      <rect x="22.6" y="7.5" width="2.8" height="6" fill="#a5713f"/>
      <g transform="rotate(-22 24 18)">
        <rect x="15.5" y="11" width="17" height="14" rx="4.5" fill="#fffaf0"/>
        <path d="M24 11h4a4.5 4.5 0 0 1 4.5 4.5v5A4.5 4.5 0 0 1 28 25h-4z" fill="#f1e5c8"/>
        <ellipse cx="24" cy="25" rx="8.5" ry="2.8" fill="#ffe36e"/>
        <ellipse cx="19.6" cy="15" rx="1.4" ry="2.2" fill="#fff"/>
      </g>`},track:{tone:"orange",svg:`
      <path class="glow" d="M10.5 25L4 44h15l-1-19zM37.5 25L44 44H29l1-19z" fill="#fff3c4"/>
      <rect x="4" y="6" width="40" height="5.5" rx="2.75" fill="#c98d55"/>
      <rect x="12.6" y="10" width="2.6" height="5" fill="#a5713f"/><rect x="32.8" y="10" width="2.6" height="5" fill="#a5713f"/>
      <g transform="rotate(14 14 19)"><rect x="8.5" y="14" width="11" height="11" rx="3.5" fill="#fffaf0"/><path d="M14 14h2a3.5 3.5 0 0 1 3.5 3.5v4A3.5 3.5 0 0 1 16 25h-2z" fill="#f1e5c8"/><ellipse cx="14" cy="25" rx="5.5" ry="1.9" fill="#ffe36e"/></g>
      <g transform="rotate(-14 34 19)"><rect x="28.5" y="14" width="11" height="11" rx="3.5" fill="#fffaf0"/><path d="M34 14h2a3.5 3.5 0 0 1 3.5 3.5v4A3.5 3.5 0 0 1 36 25h-2z" fill="#f1e5c8"/><ellipse cx="34" cy="25" rx="5.5" ry="1.9" fill="#ffe36e"/></g>`},pendant:{tone:"orange",svg:`
      <g class="glow" stroke="#fff3c4" stroke-width="3" stroke-linecap="round"><path d="M14 37.5l-2.6 3.8M24 40v4.5M34 37.5l2.6 3.8"/></g>
      <rect x="22.8" y="2" width="2.4" height="12" fill="#a5713f"/>
      <path d="M24 12c-9.5 0-15.5 7-16.5 16h33C39.5 19 33.5 12 24 12z" fill="#ff8fab"/>
      <path d="M24 12c9.5 0 15.5 7 16.5 16H24z" fill="#f37a99"/>
      <circle cx="16" cy="22" r="1.5" fill="#ffd0dc"/><circle cx="21" cy="17.5" r="1.5" fill="#ffd0dc"/><circle cx="29" cy="20" r="1.5" fill="#ffd0dc"/>
      <rect x="6" y="27" width="36" height="3.6" rx="1.8" fill="#fffaf0"/>
      <circle cx="24" cy="33.6" r="4.4" fill="#ffe36e"/><circle cx="22.6" cy="32.2" r="1.2" fill="#fff"/>`},downlight:{tone:"orange",svg:`
      <path class="glow" d="M16.5 15h15l8 28h-31z" fill="#fff3c4"/>
      <rect x="3.5" y="5" width="41" height="11" rx="5.5" fill="#fffaf0"/>
      <rect x="3.5" y="11" width="41" height="5" rx="2.5" fill="#f1e5c8"/>
      <ellipse cx="24" cy="14.5" rx="8.5" ry="3.2" fill="#c98d55"/>
      <ellipse cx="24" cy="15" rx="6.5" ry="2.3" fill="#ffe36e"/>
      <circle cx="17" cy="33" r="1.4" fill="#fff"/><circle cx="31" cy="27" r="1.2" fill="#fff"/>`},floorlamp:{tone:"orange",svg:`
      <g class="glow" stroke="#fff3c4" stroke-width="3" stroke-linecap="round"><path d="M5 13h3M40 13h3M8 5l2 2M40 5l-2 2"/></g>
      <path d="M15 5h18l4.5 15h-27z" fill="#fff3a6"/>
      <path d="M24 5h9l4.5 15H24z" fill="#ffe36e"/>
      <rect x="10" y="18.5" width="28" height="3" rx="1.5" fill="#fffaf0"/>
      <rect x="22.8" y="21" width="2.4" height="18" fill="#c98d55"/>
      <ellipse cx="24" cy="41.5" rx="9" ry="3" fill="#a5713f"/>
      <ellipse cx="18.5" cy="10" rx="1.5" ry="2.6" transform="rotate(20 18.5 10)" fill="#fff"/>`},desklamp:{tone:"orange",svg:`
      <path class="glow" d="M31 22l-7 21h20l-4-23z" fill="#fff3c4"/>
      <rect x="6" y="38.5" width="20" height="5" rx="2.5" fill="#3f8bd6"/>
      <path d="M16 39L12 24M12 24L26 13" stroke="#5aa7f0" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <circle cx="12" cy="24" r="2.8" fill="#3f8bd6"/>
      <g transform="rotate(32 30 14)">
        <path d="M23 9h14l3.5 10h-21z" fill="#5aa7f0"/>
        <path d="M30 9h7l3.5 10H30z" fill="#3f8bd6"/>
        <ellipse cx="30" cy="19" rx="10.5" ry="2.6" fill="#ffe36e"/>
      </g>`},lamp:{tone:"orange",svg:`
      <g class="glow" stroke="#fff3c4" stroke-width="3" stroke-linecap="round"><path d="M4.5 25l3.4-1.6M43.5 25l-3.4-1.6"/></g>
      <path d="M14 7h20l5.5 16h-31z" fill="#ff8fab"/>
      <path d="M24 7h10l5.5 16H24z" fill="#f37a99"/>
      <circle cx="17.5" cy="16" r="1.6" fill="#ffd0dc"/><circle cx="24" cy="11.5" r="1.6" fill="#ffd0dc"/><circle cx="30.5" cy="17.5" r="1.6" fill="#ffd0dc"/>
      <rect x="22.8" y="23" width="2.4" height="4.5" fill="#c98d55"/>
      <path d="M16.5 32c0-2.6 3.4-4.5 7.5-4.5s7.5 1.9 7.5 4.5c0 6-2.6 9.4-7.5 11.5-4.9-2.1-7.5-5.5-7.5-11.5z" fill="#8fdc8a"/>
      <path d="M24 27.5c4.1 0 7.5 1.9 7.5 4.5 0 6-2.6 9.4-7.5 11.5z" fill="#6cc96a"/>
      <ellipse cx="20" cy="32.5" rx="1.3" ry="2.2" fill="#d6f5d3"/>`},sconce:{tone:"orange",svg:`
      <g class="glow" stroke="#fff3c4" stroke-width="3" stroke-linecap="round"><path d="M15 3l1.4 3M24 1.5V5M33 3l-1.4 3"/></g>
      <path d="M12 9h24l-5 13H17z" fill="#fff3a6"/>
      <path d="M24 9h12l-5 13h-7z" fill="#ffe36e"/>
      <ellipse cx="24" cy="9" rx="12" ry="2.6" fill="#fffaf0"/>
      <rect x="22.8" y="21" width="2.4" height="7" fill="#a5713f"/>
      <rect x="18" y="26" width="12" height="17" rx="4" fill="#c98d55"/>
      <path d="M24 26h2a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-2z" fill="#a5713f"/>
      <circle cx="22" cy="34.5" r="1.4" fill="#e7b98a"/>`},lantern:{tone:"orange",svg:`
      <g class="glow" stroke="#fff3c4" stroke-width="3" stroke-linecap="round"><path d="M6.5 25H10M38 25h3.5M8.6 16.5l2.8 1.6M39.4 16.5l-2.8 1.6"/></g>
      <rect x="22.6" y="2" width="2.8" height="6" rx="1.4" fill="#a5713f"/>
      <path d="M13 15l11-8 11 8z" fill="#c98d55"/>
      <rect x="15" y="14" width="18" height="21" rx="3" fill="#fff3a6"/>
      <path d="M24 14h6a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3h-6z" fill="#ffe36e"/>
      <path class="glow" d="M24 18.5c2.4 3 3.6 5 3.6 7a3.6 3.6 0 0 1-7.2 0c0-2 1.2-4 3.6-7z" fill="#ff9a3c"/>
      <rect x="15" y="14" width="2.4" height="21" fill="#a5713f"/><rect x="30.6" y="14" width="2.4" height="21" fill="#a5713f"/>
      <rect x="13" y="34" width="22" height="4.5" rx="2.25" fill="#c98d55"/>`},projector:{tone:"purple",svg:`
      <path class="glow" d="M35 21l11-9v26l-11-9z" fill="#fff3c4"/>
      <rect x="4" y="16" width="33" height="18" rx="6" fill="#fffaf0"/>
      <path d="M4 27h33v1a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" fill="#e9dcff"/>
      <circle cx="28" cy="25" r="6.4" fill="${J5}"/>
      <circle cx="28" cy="25" r="3.4" fill="#8a6a48"/>
      <circle cx="26.6" cy="23.6" r="1.2" fill="#fff"/>
      <circle cx="11" cy="21.5" r="2" fill="#6cc96a"/>
      <rect x="8" y="34" width="5" height="4" rx="1.5" fill="#c98d55"/><rect x="28" y="34" width="5" height="4" rx="1.5" fill="#c98d55"/>`},tv:{tone:"purple",svg:`
      <rect x="4.5" y="7" width="39" height="26" rx="6" fill="#fffaf0"/>
      <rect x="8.5" y="11" width="31" height="18" rx="3.5" fill="#5cc8e8"/>
      <path d="M8.5 23l8-6 7 5 6-4 10 7v1a3.5 3.5 0 0 1-3.5 3.5h-24A3.5 3.5 0 0 1 8.5 26z" fill="#8fdc8a"/>
      <circle cx="33" cy="15.5" r="2.6" fill="#ffcc3d"/>
      <rect x="21" y="33" width="6" height="5" fill="#c98d55"/>
      <rect x="13" y="37.5" width="22" height="4.5" rx="2.25" fill="#a5713f"/>`},gamepad:{tone:"teal",svg:`
      <g transform="rotate(-9 9 24)">
        <path d="M14.5 10.5h-4A7.5 7.5 0 0 0 3 18v12a7.5 7.5 0 0 0 7.5 7.5h4z" fill="#5cc8e8"/>
        <path d="M14.5 31h-4A7.5 7.5 0 0 1 3 26v4a7.5 7.5 0 0 0 7.5 7.5h4z" fill="#3fa9cc"/>
        <circle cx="9" cy="18" r="2.9" fill="#2f6f86"/><circle cx="9" cy="29" r="1.4" fill="#fffaf0"/>
      </g>
      <g transform="rotate(9 39 24)">
        <path d="M33.5 10.5h4A7.5 7.5 0 0 1 45 18v12a7.5 7.5 0 0 1-7.5 7.5h-4z" fill="#f4695a"/>
        <path d="M33.5 31h4A7.5 7.5 0 0 0 45 26v4a7.5 7.5 0 0 1-7.5 7.5h-4z" fill="#d9503f"/>
        <circle cx="39" cy="29" r="2.9" fill="#8f2f25"/>
        <g fill="#fffaf0"><circle cx="39" cy="15.6" r="1.2"/><circle cx="39" cy="20.4" r="1.2"/><circle cx="36.6" cy="18" r="1.2"/><circle cx="41.4" cy="18" r="1.2"/></g>
      </g>
      <rect x="13" y="10.5" width="22" height="27" rx="3" fill="#3b2a1e"/>
      <rect x="15.4" y="13.2" width="17.2" height="21.6" rx="1.8" fill="#8fdcf0"/>
      <circle cx="19.5" cy="17.5" r="2" fill="#ffcc3d"/>
      <ellipse cx="24.5" cy="33" rx="8.5" ry="3.6" fill="#ffe08a"/>
      <rect x="25" y="22.5" width="1.6" height="10" rx=".8" fill="#a5713f"/>
      <path d="M25.8 23c-2.6-2.6-5.8-2-7.2.2 2.6-.8 4.8-.4 7.2-.2zM25.8 23c2.6-2.6 5.8-2 7.2.2-2.6-.8-4.8-.4-7.2-.2zM25.8 23c-.6-2.8.4-5 2.6-5.8-1.2 1.8-1.6 3.6-2.6 5.8z" fill="#6cc96a"/>`},tvface:{tone:"sky",svg:`
      <rect x="11.5" y="2.5" width="3.2" height="11" rx="1.6" transform="rotate(-32 13.1 8)" fill="#6b4a2b"/>
      <rect x="33.3" y="2.5" width="3.2" height="11" rx="1.6" transform="rotate(32 34.9 8)" fill="#6b4a2b"/>
      <rect x="4.5" y="11" width="39" height="29" rx="9.5" fill="#fffaf0"/>
      <path d="M34 11a9.5 9.5 0 0 1 9.5 9.5v10A9.5 9.5 0 0 1 34 40z" fill="#f1e5c8"/>
      <rect x="9.5" y="16" width="29" height="19" rx="5.5" fill="#2f6f86"/>
      <rect x="14.6" y="21.4" width="7" height="2.8" rx="1.4" transform="rotate(22 18.1 22.8)" fill="#fffaf0"/>
      <rect x="26.4" y="21.4" width="7" height="2.8" rx="1.4" transform="rotate(-22 29.9 22.8)" fill="#fffaf0"/>
      <path d="M20.2 28.4c.9 1.4 2.2 1.4 3.8 0 1.6 1.4 2.9 1.4 3.8 0" stroke="#fffaf0" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      <rect x="13" y="39" width="5.5" height="4" rx="1.6" fill="#c98d55"/><rect x="29.5" y="39" width="5.5" height="4" rx="1.6" fill="#c98d55"/>`},vinyl:{tone:"red",svg:`
      <g class="spin">
        <circle cx="24" cy="24" r="19" fill="#3b2a1e"/>
        <circle cx="24" cy="24" r="15" fill="#4f3a2a"/><circle cx="24" cy="24" r="13.4" fill="#3b2a1e"/>
        <circle cx="24" cy="24" r="10" fill="#4f3a2a"/><circle cx="24" cy="24" r="8.6" fill="#fffaf0"/>
        <path d="M21.6 20.4l5-1.4v7.6a2.4 2.4 0 1 1-1.6-2.26V21.7l-3.4 1z" fill="#f4695a"/>
        <circle cx="24" cy="24" r="1.1" fill="#3b2a1e"/>
      </g>
      <path d="M10.4 15.6a16 16 0 0 1 7.4-7.2l1 1.8a14 14 0 0 0-6.6 6.4z" fill="#fff" opacity=".35"/>`},clapper:{tone:"yellow",svg:`
      <g transform="rotate(-13 8 18)">
        <rect x="6" y="11" width="35" height="7.5" rx="2.2" fill="#fffaf0"/>
        <path d="M11 11h5.4l-4.6 7.5H6.4zM22 11h5.4l-4.6 7.5h-5.4zM33 11h5.4l-4.6 7.5h-5.4z" fill="#3b2a1e"/>
      </g>
      <rect x="6" y="19" width="35" height="23" rx="4" fill="#3b2a1e"/>
      <rect x="6" y="19" width="35" height="6" fill="#fffaf0"/>
      <path d="M11 19h5.4l-3.6 6H7.4zM22 19h5.4l-3.6 6h-5.4zM33 19h5.4l-3.6 6h-5.4z" fill="#3b2a1e"/>
      <path d="M19.5 28.5h4.6l6 5.5-6 5.5h-4.6l6-5.5z" fill="#ff9a3c"/>
      <circle cx="9" cy="17.5" r="1.6" fill="#c4bba6"/>`},jellyfish:{tone:"blue",svg:`
      <g class="bob">
        <path d="M14.2 26c-1.6 3 1.8 4.6.2 7.6s1.8 4.6.4 7" stroke="#e7d6ff" stroke-width="3" stroke-linecap="round" fill="none"/>
        <path d="M21 26c-1.4 3 1.6 4.4.2 7.2" stroke="#f6c9e0" stroke-width="3" stroke-linecap="round" fill="none"/>
        <path d="M27.4 26c-1.4 3 1.6 4.6.2 7.6s1.6 4.6.4 7.4" stroke="#e7d6ff" stroke-width="3" stroke-linecap="round" fill="none"/>
        <path d="M34 26c-1.4 3 1.6 4.4.2 7.4" stroke="#f6c9e0" stroke-width="3" stroke-linecap="round" fill="none"/>
      </g>
      <path d="M8.5 25.5C8.5 14.6 15.5 7 24.5 7S40.5 14.6 40.5 25.5c0 1.8-1.4 2.8-3.2 2.8H11.7c-1.8 0-3.2-1-3.2-2.8z" fill="#c9a6ff"/>
      <path d="M30.5 8.4c6 2.6 10 9 10 17.1 0 1.8-1.4 2.8-3.2 2.8h-3.8c.8-7.6-.4-14.6-3-19.9z" fill="#a983f0"/>
      <path d="M8.5 25.5c0 1.8 1.4 2.8 3.2 2.8h25.6c1.8 0 3.2-1 3.2-2.8v-1.2H8.5z" fill="#f6c9e0"/>
      <ellipse cx="16" cy="13.5" rx="2.4" ry="3.4" transform="rotate(25 16 13.5)" fill="#fff" opacity=".75"/>
      <circle cx="38" cy="8" r="2" fill="#fff" opacity=".7"/><circle cx="42" cy="13" r="1.2" fill="#fff" opacity=".7"/>
      ${K0(24.5,19.5,.72)}`},cooker:{tone:"yellow",svg:`
      <g class="steam" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M15 9c-1.6-1.8 1.6-3.2 0-5M33 9c-1.6-1.8 1.6-3.2 0-5"/></g>
      <path d="M7 24h34v11a8 8 0 0 1-8 8H15a8 8 0 0 1-8-8z" fill="#fffaf0"/>
      <path d="M24 24h17v11a8 8 0 0 1-8 8h-9z" fill="#f1e5c8"/>
      <path d="M6 24c0-7 8-11.5 18-11.5S42 17 42 24z" fill="#ff9a3c"/>
      <path d="M24 12.5c10 0 18 4.5 18 11.5H24z" fill="#f07f2a"/>
      <rect x="20.5" y="9" width="7" height="5" rx="2.5" fill="#c98d55"/>
      ${K0(24,31.5,.85)}`}},Ku=[[/^(ceiling-light|light-flood-down)/,"ceiling"],[/^(led-strip)/,"strip"],[/^(spotlight)/,"spot"],[/^(track-light)/,"track"],[/^(chandelier|ceiling-light-multiple|pendant)/,"pendant"],[/^(light-recessed)/,"downlight"],[/^(floor-lamp)/,"floorlamp"],[/^(desk-lamp)/,"desklamp"],[/^(lamp|table-lamp)$/,"lamp"],[/^(wall-sconce)/,"sconce"],[/^(coach-lamp|outdoor-lamp|lantern|string-lights)/,"lantern"],[/^(projector)/,"projector"],[/^(monitor|television|tv)/,"tv"],[/^(pot-steam|rice-cooker|pot$)/,"cooker"],[/^(lightbulb|light$|light-.*bulb|lamps)/,"bulb"],[/^(fan|ceiling-fan)/,"fan"],[/^(thermostat|air-conditioner|hvac|snowflake|sun-snowflake|home-thermometer)/,"aircon"],[/^(curtains-closed|blinds-closed|window-shutter-closed|roller-shade-closed)/,"curtain-closed"],[/^(curtains|blinds|window-shutter|roller-shade|window-open|window)/,"curtain-open"],[/^(robot-vacuum)/,"vacuum"],[/^(speaker|cast|radio|boombox|cd-player|play-circle)/,"speaker"],[/^(music|playlist-music|headphones)/,"note"],[/^(lock-open)/,"lock-open"],[/^(lock|door-closed-lock|key)/,"lock"],[/^(shield-home)/,"shield-home"],[/^(shield-lock|shield-airplane)/,"shield-away"],[/^(shield-moon)/,"shield-night"],[/^(shield)/,"shield-off"],[/^(bell-ring|alarm-light|alarm-bell|alert)/,"alarm"],[/^(bell)/,"bell"],[/^(account-arrow-right|bag-suitcase|suitcase|airplane)/,"person-away"],[/^(account|face|human|home-account|baby)/,"person"],[/^(cat|paw|dog|food-drumstick|bowl)/,"cat"],[/^(tumble-dryer)/,"dryer"],[/^(washing-machine|dishwasher)/,"washer"],[/^(heat-wave|heating-coil)/,"bath-heater"],[/^(radiator|floor-heat|heat-pump|water-boiler)/,"floor-heat"],[/^car(-electric|-hatchback|-side)?$/,"car"],[/^(air-filter|fan-auto)$/,"air-fresh"],[/^(package|gift|update|cellphone-arrow-down|archive-arrow)/,"gift"],[/^(thermometer|temperature)/,"thermo"],[/^(air-humidifier|air-purifier)/,"humidifier"],[/^(water|cup-water|watering-can|humidity)/,"drop"],[/^(kettle|coffee|tea|stove|microwave)/,"kettle"],[/^(power-plug|power-socket|toggle-switch|power|light-switch|electric-switch)/,"plug"],[/^(bed|bunk-bed|sleep)/,"bed"],[/^(sofa|seat|table-furniture|chair)/,"sofa"],[/^(weather-sunny|white-balance-sunny|sun)/,"sun"],[/^(weather-rainy|weather-pouring|weather-lightning-rainy|umbrella)/,"rain"],[/^(weather|cloud)/,"cloud"],[/^(home|house|garage|door)/,"house"],[/^(leaf|sprout|flower|tree|palm-tree|grass|pot-mix|cactus)/,"leaf"],[/^(robot)/,"robot"]],Yu={disarmed:"shield-off",armed_home:"shield-home",armed_away:"shield-away",armed_vacation:"shield-away",armed_night:"shield-night",armed_custom_bypass:"shield-home",triggered:"alarm",arming:"shield-off",pending:"alarm"},qu={cool:"blue",heat:"orange",heat_cool:"green",auto:"green",dry:"teal",fan_only:"teal",off:"grey"},Xu={sunny:"sun","clear-night":"shield-night",partlycloudy:"cloud",cloudy:"cloud",fog:"cloud",rainy:"rain",pouring:"rain","lightning-rainy":"rain",snowy:"cloud","snowy-rainy":"rain",windy:"cloud"},Qu=new Set(["off","closed","unavailable","unknown","standby","idle","docked","none"]),Ju=/^(待机|空闲|关闭|已关闭|关机|离线|未知|停止)/,eA=new Set(["scene","button","input_button","event"])});var L8,s8,nr,wa,n9,U2,P,ka,Lr,sr=d(()=>{L8=globalThis,s8=L8.ShadowRoot&&(L8.ShadyCSS===void 0||L8.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,nr=Symbol(),wa=new WeakMap,n9=class{constructor(e,t,C){if(this._$cssResult$=!0,C!==nr)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(s8&&e===void 0){let C=t!==void 0&&t.length===1;C&&(e=wa.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),C&&wa.set(t,e))}return e}toString(){return this.cssText}},U2=r=>new n9(typeof r=="string"?r:r+"",void 0,nr),P=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((C,i,o)=>C+(H=>{if(H._$cssResult$===!0)return H.cssText;if(typeof H=="number")return H;throw Error("Value passed to 'css' function must be a 'css' function result: "+H+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[o+1],r[0]);return new n9(t,r,nr)},ka=(r,e)=>{if(s8)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let C=document.createElement("style"),i=L8.litNonce;i!==void 0&&C.setAttribute("nonce",i),C.textContent=t.cssText,r.appendChild(C)}},Lr=s8?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let C of e.cssRules)t+=C.cssText;return U2(t)})(r):r});var rA,CA,iA,oA,HA,aA,a3,Oa,VA,nA,L9,s9,l8,Ea,Y0,l9=d(()=>{sr();sr();({is:rA,defineProperty:CA,getOwnPropertyDescriptor:iA,getOwnPropertyNames:oA,getOwnPropertySymbols:HA,getPrototypeOf:aA}=Object),a3=globalThis,Oa=a3.trustedTypes,VA=Oa?Oa.emptyScript:"",nA=a3.reactiveElementPolyfillSupport,L9=(r,e)=>r,s9={toAttribute(r,e){switch(e){case Boolean:r=r?VA:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},l8=(r,e)=>!rA(r,e),Ea={attribute:!0,type:String,converter:s9,reflect:!1,useDefault:!1,hasChanged:l8};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),a3.litPropertyMetadata??(a3.litPropertyMetadata=new WeakMap);Y0=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Ea){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let C=Symbol(),i=this.getPropertyDescriptor(e,C,t);i!==void 0&&CA(this.prototype,e,i)}}static getPropertyDescriptor(e,t,C){let{get:i,set:o}=iA(this.prototype,e)??{get(){return this[t]},set(H){this[t]=H}};return{get:i,set(H){let V=i?.call(this);o?.call(this,H),this.requestUpdate(e,V,C)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ea}static _$Ei(){if(this.hasOwnProperty(L9("elementProperties")))return;let e=aA(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(L9("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(L9("properties"))){let t=this.properties,C=[...oA(t),...HA(t)];for(let i of C)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[C,i]of t)this.elementProperties.set(C,i)}this._$Eh=new Map;for(let[t,C]of this.elementProperties){let i=this._$Eu(t,C);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let C=new Set(e.flat(1/0).reverse());for(let i of C)t.unshift(Lr(i))}else e!==void 0&&t.push(Lr(e));return t}static _$Eu(e,t){let C=t.attribute;return C===!1?void 0:typeof C=="string"?C:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let C of t.keys())this.hasOwnProperty(C)&&(e.set(C,this[C]),delete this[C]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ka(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,C){this._$AK(e,C)}_$ET(e,t){let C=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,C);if(i!==void 0&&C.reflect===!0){let o=(C.converter?.toAttribute!==void 0?C.converter:s9).toAttribute(t,C.type);this._$Em=e,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(e,t){let C=this.constructor,i=C._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let o=C.getPropertyOptions(i),H=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:s9;this._$Em=i;let V=H.fromAttribute(t,o.type);this[i]=V??this._$Ej?.get(i)??V,this._$Em=null}}requestUpdate(e,t,C,i=!1,o){if(e!==void 0){let H=this.constructor;if(i===!1&&(o=this[e]),C??(C=H.getPropertyOptions(e)),!((C.hasChanged??l8)(o,t)||C.useDefault&&C.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(H._$Eu(e,C))))return;this.C(e,t,C)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:C,reflect:i,wrapped:o},H){C&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,H??t??this[e]),o!==!0||H!==void 0)||(this._$AL.has(e)||(this.hasUpdated||C||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let C=this.constructor.elementProperties;if(C.size>0)for(let[i,o]of C){let{wrapped:H}=o,V=this[i];H!==!0||this._$AL.has(i)||V===void 0||this.C(i,void 0,o,V)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(C=>C.hostUpdate?.()),this.update(t)):this._$EM()}catch(C){throw e=!1,this._$EM(),C}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(e){}firstUpdated(e){}};Y0.elementStyles=[],Y0.shadowRootOptions={mode:"open"},Y0[L9("elementProperties")]=new Map,Y0[L9("finalized")]=new Map,nA?.({ReactiveElement:Y0}),(a3.reactiveElementVersions??(a3.reactiveElementVersions=[])).push("2.1.2")});function za(r,e){if(!dr(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ra!==void 0?Ra.createHTML(e):e}function Y3(r,e,t=r,C){if(e===m5)return e;let i=C!==void 0?t._$Co?.[C]:t._$Cl,o=p9(e)?void 0:e._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(r),i._$AT(r,t,C)),C!==void 0?(t._$Co??(t._$Co=[]))[C]=i:t._$Cl=i),i!==void 0&&(e=Y3(r,i._$AS(r,e.values),i,C)),e}var c9,Ta,M8,Ra,Mr,q0,cr,LA,K3,d9,p9,dr,Na,lr,M9,Pa,Ba,W3,$a,Ia,Fa,pr,c,F5,qS,m5,x,Da,j3,Ua,m9,c8,B4,q3,d8,p8,m8,u8,Ga,sA,Wa,h0=d(()=>{c9=globalThis,Ta=r=>r,M8=c9.trustedTypes,Ra=M8?M8.createPolicy("lit-html",{createHTML:r=>r}):void 0,Mr="$lit$",q0=`lit$${Math.random().toFixed(9).slice(2)}$`,cr="?"+q0,LA=`<${cr}>`,K3=document,d9=()=>K3.createComment(""),p9=r=>r===null||typeof r!="object"&&typeof r!="function",dr=Array.isArray,Na=r=>dr(r)||typeof r?.[Symbol.iterator]=="function",lr=`[ 	
\f\r]`,M9=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Pa=/-->/g,Ba=/>/g,W3=RegExp(`>|${lr}(?:([^\\s"'>=/]+)(${lr}*=${lr}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),$a=/'/g,Ia=/"/g,Fa=/^(?:script|style|textarea|title)$/i,pr=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),c=pr(1),F5=pr(2),qS=pr(3),m5=Symbol.for("lit-noChange"),x=Symbol.for("lit-nothing"),Da=new WeakMap,j3=K3.createTreeWalker(K3,129);Ua=(r,e)=>{let t=r.length-1,C=[],i,o=e===2?"<svg>":e===3?"<math>":"",H=M9;for(let V=0;V<t;V++){let n=r[V],L,M,u=-1,f=0;for(;f<n.length&&(H.lastIndex=f,M=H.exec(n),M!==null);)f=H.lastIndex,H===M9?M[1]==="!--"?H=Pa:M[1]!==void 0?H=Ba:M[2]!==void 0?(Fa.test(M[2])&&(i=RegExp("</"+M[2],"g")),H=W3):M[3]!==void 0&&(H=W3):H===W3?M[0]===">"?(H=i??M9,u=-1):M[1]===void 0?u=-2:(u=H.lastIndex-M[2].length,L=M[1],H=M[3]===void 0?W3:M[3]==='"'?Ia:$a):H===Ia||H===$a?H=W3:H===Pa||H===Ba?H=M9:(H=W3,i=void 0);let E=H===W3&&r[V+1].startsWith("/>")?" ":"";o+=H===M9?n+LA:u>=0?(C.push(L),n.slice(0,u)+Mr+n.slice(u)+q0+E):n+q0+(u===-2?V:E)}return[za(r,o+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),C]},m9=class r{constructor({strings:e,_$litType$:t},C){let i;this.parts=[];let o=0,H=0,V=e.length-1,n=this.parts,[L,M]=Ua(e,t);if(this.el=r.createElement(L,C),j3.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=j3.nextNode())!==null&&n.length<V;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(Mr)){let f=M[H++],E=i.getAttribute(u).split(q0),S=/([.?@])?(.*)/.exec(f);n.push({type:1,index:o,name:S[2],strings:E,ctor:S[1]==="."?d8:S[1]==="?"?p8:S[1]==="@"?m8:q3}),i.removeAttribute(u)}else u.startsWith(q0)&&(n.push({type:6,index:o}),i.removeAttribute(u));if(Fa.test(i.tagName)){let u=i.textContent.split(q0),f=u.length-1;if(f>0){i.textContent=M8?M8.emptyScript:"";for(let E=0;E<f;E++)i.append(u[E],d9()),j3.nextNode(),n.push({type:2,index:++o});i.append(u[f],d9())}}}else if(i.nodeType===8)if(i.data===cr)n.push({type:2,index:o});else{let u=-1;for(;(u=i.data.indexOf(q0,u+1))!==-1;)n.push({type:7,index:o}),u+=q0.length-1}o++}}static createElement(e,t){let C=K3.createElement("template");return C.innerHTML=e,C}};c8=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:C}=this._$AD,i=(e?.creationScope??K3).importNode(t,!0);j3.currentNode=i;let o=j3.nextNode(),H=0,V=0,n=C[0];for(;n!==void 0;){if(H===n.index){let L;n.type===2?L=new B4(o,o.nextSibling,this,e):n.type===1?L=new n.ctor(o,n.name,n.strings,this,e):n.type===6&&(L=new u8(o,this,e)),this._$AV.push(L),n=C[++V]}H!==n?.index&&(o=j3.nextNode(),H++)}return j3.currentNode=K3,i}p(e){let t=0;for(let C of this._$AV)C!==void 0&&(C.strings!==void 0?(C._$AI(e,C,t),t+=C.strings.length-2):C._$AI(e[t])),t++}},B4=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,C,i){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=C,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Y3(this,e,t),p9(e)?e===x||e==null||e===""?(this._$AH!==x&&this._$AR(),this._$AH=x):e!==this._$AH&&e!==m5&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Na(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==x&&p9(this._$AH)?this._$AA.nextSibling.data=e:this.T(K3.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:C}=e,i=typeof C=="number"?this._$AC(e):(C.el===void 0&&(C.el=m9.createElement(za(C.h,C.h[0]),this.options)),C);if(this._$AH?._$AD===i)this._$AH.p(t);else{let o=new c8(i,this),H=o.u(this.options);o.p(t),this.T(H),this._$AH=o}}_$AC(e){let t=Da.get(e.strings);return t===void 0&&Da.set(e.strings,t=new m9(e)),t}k(e){dr(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,C,i=0;for(let o of e)i===t.length?t.push(C=new r(this.O(d9()),this.O(d9()),this,this.options)):C=t[i],C._$AI(o),i++;i<t.length&&(this._$AR(C&&C._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let C=Ta(e).nextSibling;Ta(e).remove(),e=C}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},q3=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,C,i,o){this.type=1,this._$AH=x,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=o,C.length>2||C[0]!==""||C[1]!==""?(this._$AH=Array(C.length-1).fill(new String),this.strings=C):this._$AH=x}_$AI(e,t=this,C,i){let o=this.strings,H=!1;if(o===void 0)e=Y3(this,e,t,0),H=!p9(e)||e!==this._$AH&&e!==m5,H&&(this._$AH=e);else{let V=e,n,L;for(e=o[0],n=0;n<o.length-1;n++)L=Y3(this,V[C+n],t,n),L===m5&&(L=this._$AH[n]),H||(H=!p9(L)||L!==this._$AH[n]),L===x?e=x:e!==x&&(e+=(L??"")+o[n+1]),this._$AH[n]=L}H&&!i&&this.j(e)}j(e){e===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},d8=class extends q3{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===x?void 0:e}},p8=class extends q3{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==x)}},m8=class extends q3{constructor(e,t,C,i,o){super(e,t,C,i,o),this.type=5}_$AI(e,t=this){if((e=Y3(this,e,t,0)??x)===m5)return;let C=this._$AH,i=e===x&&C!==x||e.capture!==C.capture||e.once!==C.once||e.passive!==C.passive,o=e!==x&&(C===x||i);i&&this.element.removeEventListener(this.name,this,C),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},u8=class{constructor(e,t,C){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=C}get _$AU(){return this._$AM._$AU}_$AI(e){Y3(this,e)}},Ga={M:Mr,P:q0,A:cr,C:1,L:Ua,R:c8,D:Na,V:Y3,I:B4,H:q3,N:p8,U:m8,B:d8,F:u8},sA=c9.litHtmlPolyfillSupport;sA?.(m9,B4),(c9.litHtmlVersions??(c9.litHtmlVersions=[])).push("3.3.3");Wa=(r,e,t)=>{let C=t?.renderBefore??e,i=C._$litPart$;if(i===void 0){let o=t?.renderBefore??null;C._$litPart$=i=new B4(e.insertBefore(d9(),o),o,void 0,t??{})}return i._$AI(r),i}});var u9,j,lA,ja=d(()=>{l9();l9();h0();h0();u9=globalThis,j=class extends Y0{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;let e=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=e.firstChild),e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Wa(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return m5}};j._$litElement$=!0,j.finalized=!0,u9.litElementHydrateSupport?.({LitElement:j});lA=u9.litElementPolyfillSupport;lA?.({LitElement:j});(u9.litElementVersions??(u9.litElementVersions=[])).push("4.2.2")});var Ka=d(()=>{});var e1=d(()=>{l9();h0();ja();Ka()});function Qa(){if(typeof document>"u"||document.getElementById("island-fonts"))return;let r=C=>new URL(`./fonts/${C}`,import.meta.url).href,e=[500,700,900].map(C=>`
    @font-face {
      font-family: "Island Rounded";
      src: url("${r(`island-rounded-${C}.woff2`)}") format("woff2");
      font-weight: ${C===500?"100 599":C===700?"600 799":"800 1000"};
      font-display: swap;
    }`).join(""),t=document.createElement("style");t.id="island-fonts",t.textContent=`${e}
    @font-face {
      font-family: "Island Nunito";
      src: url("${r("island-nunito.woff2")}") format("woff2");
      font-weight: 200 1000;
      font-display: swap;
      unicode-range: U+0020-007E, U+00A0-00FF, U+2013-2014, U+2018-2019, U+201C-201D, U+2022, U+2026, U+20AC;
    }`,document.head.append(t)}var V0,V3=d(()=>{V0='"Island Nunito", "Island Rounded", Nunito, "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif'});var $4,U5,z5,n3=d(()=>{$4={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},U5=r=>(...e)=>({_$litDirective$:r,values:e}),z5=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,C){this._$Ct=e,this._$AM=t,this._$Ci=C}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}});function Q(r){let e=r.replace(/\\/g,"/").replace(/^\.\//,"");if(e.includes("-editor")||e.includes("/ha/"))return P``;let t=e==="src/utils/base-element.ts"||e==="src/cards/template-card/template-card.ts"||e==="src/badges/template/template-badge.ts",C=/^src\/cards\/[^/]+\/[^/]+-card\.ts$/.test(e);return U2([t?EA.cssText:"",t?TA.cssText:"",C?$A.cssText:"",IA[e]?.cssText||"",DA.has(e)?BA.cssText:"",RA.cssText].join(`
`))}var EA,TA,RA,PA,BA,$A,IA,DA,k1=d(()=>{e1();V9();V3();EA=P`
  :host {
    --island-ink: #5b4128;
    --island-ink-soft: #8a7356;
    --island-paper: #fffaf0;
    --island-paper-hi: #ffffff;
    --island-well: #f3ead4;
    --island-edge: #e5d7b5;
    --island-tile-off: #ece4cf;
    --island-tile-off-edge: #d6caae;
    --island-tile-off-ink: #b3a689;
    --island-accent: #3ec2ae;
    --island-font: ${U2(V0)};

    /* 兼容旧变量名，供外部主题覆盖 */
    --animal-font-family: var(--island-font);
    --animal-text-color: var(--island-ink);
    --animal-text-color-secondary: var(--island-ink-soft);
    --animal-bg-color: var(--island-paper);
    --animal-primary-color: #3ec2ae;

    --primary-text-color: var(--island-ink);
    --secondary-text-color: var(--island-ink-soft);
    --rgb-primary-text-color: 91, 65, 40;
    --rgb-secondary-text-color: 138, 115, 86;
    --rgb-disabled: 196, 187, 166;
    --ha-card-background: var(--island-paper);
    --card-background-color: var(--island-paper);
    --ha-card-border-radius: 28px;
    --ha-card-border-width: 0px;
    --ha-card-box-shadow: none;
    --primary-font-family: var(--island-font);
    --mdc-typography-font-family: var(--island-font);
    font-family: var(--island-font);
    color: var(--island-ink);
    -webkit-font-smoothing: antialiased;
  }
  /* 深色 = 夜里的小岛：卡片是夜空蓝，不再把彩色混进卡片底色（混进棕/蓝底会发脏），
     颜色只出现在图标、卡片底边、状态气泡和控件上。 */
  :host([dark-mode]), :host([data-island-theme="dark"]) {
    --island-ink: #f5eedb;
    --island-ink-soft: #b8c1dc;
    --island-paper: #2d3a5e;
    --island-paper-hi: #3d4c78;
    --island-well: #222d4b;
    --island-edge: #18203a;
    --island-tile-off: #3d4a70;
    --island-tile-off-edge: #2d3a5e;
    --island-tile-off-ink: #7d88a8;
    --rgb-primary-text-color: 245, 238, 219;
    --rgb-secondary-text-color: 184, 193, 220;
    --rgb-disabled: 110, 122, 156;
  }
`,TA=P`
  :host {
    --spacing: var(--mush-spacing, 12px);
    --icon-size: var(--mush-icon-size, 46px);
    --icon-border-radius: var(--mush-icon-border-radius, 32%);
    --icon-symbol-size: 0.6em;
    --card-primary-font-size: var(--mush-card-primary-font-size, 15px);
    --card-primary-line-height: var(--mush-card-primary-line-height, 20px);
    --card-primary-font-weight: var(--mush-card-primary-font-weight, 800);
    --card-primary-letter-spacing: 0.2px;
    --card-secondary-font-size: var(--mush-card-secondary-font-size, 12.5px);
    --card-secondary-line-height: var(--mush-card-secondary-line-height, 16px);
    --card-secondary-font-weight: var(--mush-card-secondary-font-weight, 700);
    --card-secondary-letter-spacing: 0.3px;
    --card-primary-color: var(--mush-card-primary-color, var(--island-ink));
    --card-secondary-color: var(--mush-card-secondary-color, var(--island-ink));
    --control-height: var(--mush-control-height, 40px);
    --control-border-radius: var(--mush-control-border-radius, 999px);
    --control-icon-size: 0.5em;
    --control-spacing: var(--mush-control-spacing, 10px);
    --chip-height: var(--mush-chip-height, 36px);
    --chip-padding: 0 0.32em 0 0.16em;
    --chip-border-radius: var(--mush-chip-border-radius, 999px);
    --chip-border-width: 0px;
    --chip-box-shadow: none;
    --chip-font-size: 0.34em;
    --chip-font-weight: 800;
    --chip-icon-size: 0.66em;
    --chip-background: var(--island-paper);
    --chip-spacing: 10px;
    --badge-size: 18px;
    --title-padding: var(--mush-title-padding, 4px 10px 2px);
    --title-font-size: var(--mush-title-font-size, 19px);
    --title-line-height: var(--mush-title-line-height, 26px);
    --title-font-weight: 900;
    --title-color: var(--island-ink);
    --title-letter-spacing: 1px;
    --subtitle-font-size: 13.5px;
    --subtitle-line-height: 20px;
    --subtitle-font-weight: 700;
    --subtitle-color: var(--island-ink-soft);
    --rgb-pink: var(--mush-rgb-pink, 255, 143, 171);
    --rgb-red: var(--mush-rgb-red, 244, 105, 90);
    --rgb-purple: var(--mush-rgb-purple, 180, 140, 242);
    --rgb-deep-purple: var(--mush-rgb-deep-purple, 150, 115, 230);
    --rgb-indigo: var(--mush-rgb-indigo, 120, 140, 240);
    --rgb-blue: var(--mush-rgb-blue, 90, 167, 240);
    --rgb-light-blue: var(--mush-rgb-light-blue, 92, 200, 232);
    --rgb-cyan: var(--mush-rgb-cyan, 92, 200, 232);
    --rgb-teal: var(--mush-rgb-teal, 62, 194, 174);
    --rgb-green: var(--mush-rgb-green, 108, 201, 106);
    --rgb-light-green: var(--mush-rgb-light-green, 150, 215, 100);
    --rgb-lime: var(--mush-rgb-lime, 190, 220, 80);
    --rgb-yellow: var(--mush-rgb-yellow, 255, 204, 61);
    --rgb-amber: var(--mush-rgb-amber, 255, 184, 0);
    --rgb-orange: var(--mush-rgb-orange, 255, 154, 60);
    --rgb-deep-orange: var(--mush-rgb-deep-orange, 255, 122, 80);
    --rgb-brown: var(--mush-rgb-brown, 211, 154, 92);
    /* 让滑条、按钮的状态色和插画图标的颜色家族一致 */
    --rgb-state-fan: var(--mush-rgb-state-fan, var(--rgb-teal));
    --rgb-state-humidifier: var(--mush-rgb-state-humidifier, var(--rgb-light-blue));
    --rgb-state-media-player: var(--mush-rgb-state-media-player, var(--rgb-purple));
    --rgb-state-vacuum: var(--mush-rgb-state-vacuum, var(--rgb-orange));
    --rgb-state-cover-open: var(--mush-rgb-state-cover-open, var(--rgb-green));
    --rgb-state-number: var(--mush-rgb-state-number, var(--rgb-orange));
    --rgb-state-entity: var(--mush-rgb-state-entity, var(--rgb-teal));
  }
  :host([layout="grid"]) { --spacing: var(--mush-spacing, 10px); }
`,RA=P`
  :focus-visible, .button:focus-visible, [role="button"]:focus-visible {
    outline: 3px solid #ffcc3d;
    outline-offset: 2px;
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { transition-duration: 0s !important; animation-duration: 0s !important; }
  }
`,PA=Object.entries(G3).map(([r,e])=>`ha-card:has(island-state-icon[data-tone="${r}"]) { --island-accent: ${e}; }`).join(`
`),BA=P`
  ha-card:has(island-state-icon[data-inactive]:not([data-unavailable])) { --island-secondary-display: none; }
`,$A=P`
  ha-card {
    --island-tint: 26%;
    --island-edge-mix: 55%;
    background-color: color-mix(in srgb, var(--island-accent) var(--island-tint), var(--island-paper));
    background-image: radial-gradient(color-mix(in srgb, var(--island-accent) 34%, transparent) 1.7px, transparent 2.3px);
    background-size: 18px 18px;
    background-position: 5px 5px;
    border: none;
    border-radius: var(--ha-card-border-radius, 24px);
    box-shadow:
      0 5px 0 color-mix(in srgb, var(--island-accent) var(--island-edge-mix), var(--island-edge)),
      0 14px 22px -10px rgba(91, 65, 40, .32);
    color: var(--island-ink);
    font-family: var(--island-font);
    transition: background-color .35s cubic-bezier(.4, 0, .2, 1), box-shadow .35s cubic-bezier(.4, 0, .2, 1);
  }
  ${U2(PA)}
  /* 状态胶囊（官方 Tag soft）：对称圆角，同色系浅底 + 同色系深字 */
  ha-card {
    --island-pill-bg: color-mix(in srgb, var(--island-accent) 22%, var(--island-paper-hi));
    --island-pill-ink: color-mix(in srgb, var(--island-accent) 45%, #4a3520);
  }
  ha-card:has(island-state-icon[data-inactive]) {
    --island-tint: 0%;
    --island-edge-mix: 0%;
    --island-accent: #c4bba6;
    background-image: none;
  }
  :host([dark-mode]) ha-card:not(.header):not(:has(> .chip-container)),
  :host([data-island-theme="dark"]) ha-card:not(.header):not(:has(> .chip-container)) {
    --island-tint: 0%;
    --island-edge-mix: 100%;
    --island-pill-bg: var(--island-accent);
    --island-pill-ink: #2a2316;
    background-image: radial-gradient(color-mix(in srgb, var(--island-accent) 22%, transparent) 1.7px, transparent 2.3px);
    box-shadow: 0 6px 0 var(--island-accent), 0 14px 22px -10px rgba(0, 0, 0, .5);
  }
  :host([dark-mode]) ha-card:has(island-state-icon[data-inactive]),
  :host([data-island-theme="dark"]) ha-card:has(island-state-icon[data-inactive]) {
    --island-accent: var(--island-tile-off);
    --island-pill-bg: var(--island-well);
    --island-pill-ink: var(--island-ink-soft);
    background-image: none;
    box-shadow: 0 6px 0 var(--island-edge), 0 14px 22px -10px rgba(0, 0, 0, .5);
  }
  /* Keep cards and their controls stationary throughout hover and press.
     The motion controller animates visual children, never hit areas or ancestors. */
  ha-card:has(.background:focus-visible) {
    box-shadow: 0 6px 0 var(--island-edge);
    outline: 3px solid #ffcc3d;
    outline-offset: 2px;
  }

  /* 图标：彩色插画方块直接填满原来的圆形底座 */
  island-shape-icon:has(> island-state-icon) {
    --shape-color: transparent;
    --shape-color-disabled: transparent;
    --shape-outline-color: transparent;
    --shape-animation: none;
  }
  island-shape-icon > island-state-icon {
    --island-icon-size: var(--icon-size);
    animation: none !important;
  }
  island-badge-icon { --main-color: var(--island-ink); }

  /* 大图标：带控件（滑条、按钮）的卡片，图标占满左侧一整列。
     卡片太窄（竖排小方块）时不启用，保持图标在上、文字在下。 */
  ha-card { position: relative; container-type: inline-size; }
  @container (min-width: 280px) {
    island-card:has(> .actions) {
      --island-hero-w: clamp(70px, 23cqi, 100px);
      --island-icon-pos: static;
      --island-si-pl: 0px;
      --island-si-pt: 10px;
      /* 右侧空间变窄，按钮略小、间距略紧，保持圆形 */
      --control-height: 38px;
      --control-spacing: 8px;
      padding-left: calc(var(--island-hero-w) + 10px);
    }
    island-card:has(> .actions) island-shape-icon[slot="icon"] {
      position: absolute;
      left: 10px;
      top: 10px;
      bottom: 10px;
      width: var(--island-hero-w);
      --icon-size: 100%;
    }
    island-card:has(> .actions) island-shape-icon[slot="icon"] > island-state-icon {
      --island-icon-size: var(--island-hero-w);
      --island-icon-w: 100%;
      --island-icon-h: 100%;
      --island-art-scale: 76%;
    }
    island-card:has(> .actions) > .actions { padding: 0 12px 10px; }
    island-card:has(> .actions) island-badge-icon[slot="badge"] {
      position: absolute;
      top: 6px;
      left: calc(var(--island-hero-w) - 4px);
      --badge-size: 24px;
    }
  }
`,IA={"src/shared/button.ts":P`
    :host {
      --bg-color: color-mix(in srgb, var(--island-paper-hi) 70%, var(--island-paper));
      --bg-color-disabled: var(--island-well);
      --icon-color: var(--island-ink);
      --icon-color-disabled: var(--island-tile-off-ink);
    }
    .button {
      position: relative;
      font-family: var(--island-font);
      box-shadow: 0 4px 0 color-mix(in srgb, var(--island-accent, #3ec2ae) 50%, var(--island-edge));
      transition: background-color .25s cubic-bezier(.4, 0, .2, 1), box-shadow .15s cubic-bezier(.4, 0, .2, 1);
    }
    .button:not(:disabled):hover { filter: brightness(1.04); }
    .button:not(:disabled):active { box-shadow: 0 1px 0 color-mix(in srgb, var(--island-accent, #3ec2ae) 50%, var(--island-edge)); }
    .button:disabled { box-shadow: none; }
    :host([data-island-primary]) .button:not(:disabled) { background: #3ec2ae; --icon-color: #fff; }
  `,"src/shared/input-number.ts":P`
    :host { --bg-color: var(--island-well); --icon-color: var(--island-ink); --text-color: var(--island-ink); }
    .container { border-radius: 999px; box-shadow: inset 0 3px 0 rgba(91, 65, 40, .08); padding: 5px; gap: 4px; }
    .button {
      position: relative;
      height: 100%;
      aspect-ratio: 1;
      padding: 0 !important;
      border-radius: 50%;
      background: var(--island-paper-hi);
      box-shadow: 0 3px 0 color-mix(in srgb, var(--island-accent, #3ec2ae) 50%, var(--island-edge));
      transition: box-shadow .15s cubic-bezier(.4, 0, .2, 1);
    }
    .button:not(:disabled):active { box-shadow: 0 1px 0 var(--island-edge); }
    .button:disabled { box-shadow: none; opacity: .5; }
    .value { font-family: var(--island-font); font-size: 18px; font-weight: 900; font-variant-numeric: tabular-nums; }
    .container:focus-within { outline: 3px solid #ffcc3d; outline-offset: 2px; }
  `,"src/shared/slider.ts":P`
    :host { --bg-color: var(--island-well); }
    /* 不透明底，滑条空的部分不再透出卡片的波点 */
    .slider { border-radius: 999px; background: var(--island-paper-hi); }
    .slider::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      box-shadow: inset 0 3px 0 rgba(91, 65, 40, .1);
      pointer-events: none;
    }
    .slider .slider-track-active {
      background-image: linear-gradient(to bottom, rgba(255, 255, 255, .38) 0 32%, transparent 32%);
      transition-timing-function: cubic-bezier(.4, 0, .2, 1);
    }
    .slider .slider-track-indicator {
      top: 6px;
      bottom: 6px;
      width: 12px;
      border-radius: 999px;
      left: calc(var(--value, 0) * (100% - 18px) + 3px);
      box-shadow: 0 2px 0 rgba(91, 65, 40, .25);
    }
    .slider .slider-track-indicator:after { display: none; }
    .slider:focus-visible { outline: 3px solid #ffcc3d; outline-offset: 2px; }
  `,"src/shared/shape-icon.ts":P`
    :host { --shape-color: var(--island-well); --shape-color-disabled: var(--island-well); }
    .shape { border-radius: var(--icon-border-radius, 32%); }
    ::slotted(island-state-icon) { --island-icon-size: var(--icon-size); }
  `,"src/shared/state-item.ts":P`
    .container { padding: var(--island-si-pt, 12px) 14px 10px; padding-left: var(--island-si-pl, 14px); gap: 12px; }
    .icon { position: var(--island-icon-pos, relative); }
    .container.vertical {
      --icon-size: 54px;
      --island-pill-align: center;
      gap: 6px;
      padding: 12px 8px 10px;
    }
  `,"src/shared/state-info.ts":P`
    .primary { font-family: var(--island-font); color: var(--island-ink); }
    .secondary {
      display: var(--island-secondary-display, block);
      align-self: var(--island-pill-align, flex-start);
      max-width: 100%;
      box-sizing: border-box;
      margin-top: 3px;
      padding: 1px 10px 2px;
      border-radius: 999px;
      background: var(--island-pill-bg, color-mix(in srgb, var(--island-accent, #3ec2ae) 34%, var(--island-paper)));
      color: var(--island-pill-ink, var(--island-ink));
      font-family: var(--island-font);
    }
    .multiline_secondary { white-space: pre-wrap; }
    /* 亮度/转速：迷你进度条（官方 Progress：波点轨道 + 同色填充 + 顶部高光） */
    .level {
      align-self: var(--island-pill-align, flex-start);
      display: block;
      width: min(120px, 86%);
      height: 9px;
      margin-top: 6px;
      box-sizing: border-box;
      border-radius: 999px;
      border: 1.5px solid color-mix(in srgb, var(--island-accent, #3ec2ae) 35%, #e2d6bd);
      background: radial-gradient(circle, rgba(196, 184, 158, .35) 1px, transparent 1.2px) 0 0 / 6px 6px, #f8f8f0;
      overflow: hidden;
    }
    .fill {
      display: block;
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, color-mix(in srgb, var(--island-accent, #3ec2ae) 65%, #fff), var(--island-accent, #3ec2ae));
      box-shadow: inset 0 2px 0 rgba(255, 255, 255, .45);
      transition: width .3s cubic-bezier(.4, 0, .2, 1);
    }
    :host-context([dark-mode]) .level { background: var(--island-well); border-color: color-mix(in srgb, var(--island-accent) 45%, transparent); }
  `,"src/shared/chip.ts":P`
    /* 顶部小胶囊（官方 Tag soft）：对称圆角、细描边，不要厚底边 */
    ha-card {
      position: relative;
      background: var(--island-paper);
      border-radius: 999px;
      border: 1.5px solid var(--island-edge) !important;
      box-shadow: none;
      font-family: var(--island-font);
    }
    /* Press feedback lives on .content/.avatar through the motion controller. */
    ::slotted(island-state-icon) { --island-icon-size: var(--chip-icon-size); display: flex; }
    ::slotted(span) { color: var(--island-ink); }
    ::slotted(*:not(:last-child)) { margin-right: 0.22em; }
  `,"src/shared/shape-avatar.ts":P`
    img, .shape, .picture { border-radius: 32%; }
  `,"src/shared/badge-icon.ts":P`
    .badge { border-radius: 50%; box-shadow: 0 0 0 2.5px var(--island-paper); }
  `,"src/cards/select-card/controls/select-option-control.ts":P`
    ha-control-select-menu {
      border-radius: 999px;
      box-shadow: 0 4px 0 color-mix(in srgb, var(--island-accent, #3ec2ae) 50%, var(--island-edge));
      --control-select-menu-border-radius: 999px;
      --control-select-menu-background-color: var(--island-paper-hi);
      --control-select-menu-background-opacity: 1;
      --control-select-menu-text-color: var(--island-ink);
      --control-select-menu-font-weight: 800;
      --mdc-theme-primary: var(--island-accent);
      font-family: var(--island-font);
      font-weight: 800;
    }
  `,"src/cards/title-card/title-card.ts":P`
    .header { background: none; border: none; box-shadow: none; padding: var(--title-padding); }
    .header:hover { transform: none; }
    /* 折纸飘带：按 animal-island-ui 3.0.3 Title(ribbon) 的几何换算，全部用 em，随字号缩放。
       官方 5 层 = 正面 + 左右燕尾 + 左右折痕；这里只用 h1 的两个伪元素：
       ::after 画正面，::before 用四层渐变画两条燕尾和两块折痕三角，再用 clip-path 剪出燕尾缺口。 */
    .title {
      --rf: var(--island-title-front, #f7cd67);
      --rb: var(--island-title-back, #d4a030);
      --rk: var(--island-title-fold, #8a6010);
      --rt: var(--island-title-text, #725d42);
      position: relative;
      isolation: isolate;
      display: inline-flex;
      align-items: center;
      box-sizing: border-box;
      min-height: 2em;
      margin: 0 0.6em 0.4em !important;
      padding: 0.11em 1.6em 0;
      color: var(--rt);
      font-family: var(--island-font);
      letter-spacing: 0.04em;
      text-shadow: 0 0.04em 0.08em rgba(0, 0, 0, 0.05);
      filter: drop-shadow(0 0.08em 0.12em rgba(0, 0, 0, 0.05));
    }
    .title::before, .title::after { content: ""; position: absolute; pointer-events: none; }
    .title::after {
      inset: 0 0.1em;
      z-index: -1;
      background: var(--rf);
      border-radius: 0.2em;
      transform: perspective(11.5em) rotateX(3deg);
      box-shadow: inset 0 -0.06em rgba(0, 0, 0, 0.05);
    }
    .title::before {
      z-index: -2;
      left: -0.6em;
      right: -0.6em;
      bottom: -0.4em;
      height: 1.7em;
      background:
        linear-gradient(to bottom left, var(--rk) 50%, transparent 50%) left 0.75em bottom 0 / 0.95em 0.45em no-repeat,
        linear-gradient(to bottom right, var(--rk) 50%, transparent 50%) right 0.76em bottom 0 / 0.95em 0.45em no-repeat,
        linear-gradient(var(--rb), var(--rb)) left / 1.7em 100% no-repeat,
        linear-gradient(var(--rb), var(--rb)) right / 1.7em 100% no-repeat;
      clip-path: polygon(0 0, 100% 0, calc(100% - 0.51em) 50%, 100% 100%, 0 100%, 0.51em 50%);
    }

    /* variant: layer 双层纸 —— ::after 是正面纸，::before 是左上错开的底层纸
       （正面不能画在 h1 自身背景上，否则会被负 z-index 的底层纸盖住） */
    .header[data-island-variant="layer"] .title {
      min-height: 2.1em;
      margin: 0.3em 0 0 0.26em !important;
      padding: 0 1.55em;
      text-shadow: 0 0.05em 0.1em rgba(0, 0, 0, 0.12);
      filter: none;
      transition: transform 0.2s ease;
    }
    .header[data-island-variant="layer"] .title::before {
      inset: -0.3em 0.65em 0 -0.26em;
      height: auto;
      z-index: -2;
      background: var(--rb);
      border-radius: 0.35em;
      clip-path: none;
    }
    .header[data-island-variant="layer"] .title::after {
      inset: 0;
      border-radius: 0.35em;
      transform: none;
      box-shadow: 0 0.1em 0.16em rgba(0, 0, 0, 0.08);
    }

    /* variant: tab 折角便签 —— 左上斜切角，::after 是右下角的深色折角 */
    .header[data-island-variant="tab"] .title {
      min-height: 2em;
      margin: 0 !important;
      padding: 0 1.5em 0 1.9em;
      border-radius: 0.32em;
      background: linear-gradient(135deg, transparent 0.9em, var(--rf) 0.9em);
      text-shadow: 0 0.05em 0.1em rgba(0, 0, 0, 0.12);
      filter: drop-shadow(0 0.1em 0.16em rgba(0, 0, 0, 0.08));
      transition: transform 0.2s ease;
    }
    .header[data-island-variant="tab"] .title::before { content: none; }
    .header[data-island-variant="tab"] .title::after {
      inset: auto 0 0 auto;
      width: 0;
      height: 0;
      z-index: auto;
      border-style: solid;
      border-width: 0 0 0.9em 0.9em;
      border-color: transparent transparent var(--rk) transparent;
      border-radius: 0;
      background: none;
      box-shadow: none;
      transform: none;
    }
    /* 官方 layer/tab 悬停放大；HA 里只给可点击的标题 */
    .header[data-island-variant="layer"] .actionable:hover .title,
    .header[data-island-variant="tab"] .actionable:hover .title { transform: scale(1.06); }

    /* color：官方 Title 色板（与 Card 同名），写在卡片配置的 color 字段 */
    .header[data-island-color="default"] .title { --rf: #27d039; --rb: #20992a; --rk: #115017; --rt: #fff; }
    .header[data-island-color="app-pink"] .title { --rf: #f8a6b2; --rb: #e06880; --rk: #a03060; --rt: #fff; }
    .header[data-island-color="purple"] .title { --rf: #b77dee; --rb: #9050d0; --rk: #5a1a9a; --rt: #fff; }
    .header[data-island-color="app-blue"] .title { --rf: #889df0; --rb: #5068d8; --rk: #2030a0; --rt: #fff; }
    .header[data-island-color="app-yellow"] .title { --rf: var(--island-title-front, #f7cd67); --rb: var(--island-title-back, #d4a030); --rk: var(--island-title-fold, #8a6010); --rt: var(--island-title-text, #725d42); }
    .header[data-island-color="app-orange"] .title { --rf: #e59266; --rb: #c06a30; --rk: #7a3a10; --rt: #fff; }
    .header[data-island-color="app-teal"] .title { --rf: #82d5bb; --rb: #40a880; --rk: #186048; --rt: #fff; }
    .header[data-island-color="app-green"] .title { --rf: #8ac68a; --rb: #509050; --rk: #205020; --rt: #fff; }
    .header[data-island-color="app-red"] .title { --rf: #fc736d; --rb: #d43030; --rk: #900010; --rt: #fff; }
    .header[data-island-color="lime-green"] .title { --rf: #d1da49; --rb: #90a010; --rk: #485800; --rt: #3d5a1a; }
    .header[data-island-color="yellow-green"] .title { --rf: #ecdf52; --rb: #c0b010; --rk: #706800; --rt: #725d42; }
    .header[data-island-color="brown"] .title { --rf: #9a835a; --rb: #705830; --rk: #3a2810; --rt: #fff; }
    .header[data-island-color="warm-peach-pink"] .title { --rf: #e18c6f; --rb: #b85a30; --rk: #6a2a10; --rt: #fff; }
    .subtitle { margin: 4px 14px 0 !important; font-family: var(--island-font); }
    .actionable { border-radius: 12px; }
  `,"src/cards/light-card/controls/light-color-control.ts":P`
    island-slider {
      --gradient: linear-gradient(to right, #ffb0aa 0%, #ffe9a0 17%, #bfeab0 33%, #b3e8ee 50%, #b6c6fa 66%, #e9b8f2 83%, #ffb0aa 100%);
    }
  `,"src/cards/select-card/select-card.ts":P`
    ha-card:focus-within, ha-card:has(island-select-option-control:focus-within) { z-index: 5; }
  `,"src/cards/media-player-card/media-player-card.ts":P`
    @container (max-width: 419px) {
      island-card:has(> .actions) {
        --island-icon-pos: relative;
        --island-si-pl: 16px;
        --island-si-pt: 12px;
        --control-height: 40px;
        --control-spacing: 10px;
        padding-left: 0;
      }
      island-card:has(> .actions) island-shape-icon[slot="icon"] {
        position: static;
        width: auto;
        --icon-size: 46px;
      }
      island-card:has(> .actions) island-shape-icon[slot="icon"] > island-state-icon {
        --island-icon-size: 46px;
        --island-icon-w: 1em;
        --island-icon-h: 1em;
        --island-art-scale: 84%;
      }
      island-card:has(> .actions) > .actions { padding-left: 12px; padding-right: 12px; }
    }
  `,"src/cards/empty-card/empty-card.ts":P`
    ha-card { background: none; box-shadow: none; }
  `,"src/cards/chips-card/chips-card.ts":P`
    ha-card { background: none; border: none; border-radius: 0; box-shadow: none; }
    ha-card:hover { transform: none; }
    .chip-container { padding: 4px 2px 8px; }
  `,"src/cards/template-card/template-card.ts":P`
    .content { padding-inline: 16px; gap: 14px; }
    .vertical { padding: 16px 10px; }
    ha-tile-icon {
      --tile-icon-size: 52px;
      --tile-icon-border-radius: 32%;
      --tile-icon-color: transparent;
    }
    island-state-icon[slot="icon"] { --island-icon-size: 52px; }
    ha-tile-info {
      font-family: var(--island-font);
      --tile-info-primary-font-size: 16px;
      --tile-info-primary-font-weight: 800;
      --tile-info-primary-color: var(--island-ink);
      --tile-info-secondary-font-size: 12.5px;
      --tile-info-secondary-font-weight: 700;
      --tile-info-secondary-color: var(--island-ink);
    }
    /* 模板卡的副标题是自由文字（常常较长），直接写在波点底上，不加胶囊底色 */
    span[slot="secondary"] {
      display: inline-block;
      max-width: 100%;
      margin-top: 2px;
      color: var(--island-ink-soft, var(--island-ink));
      overflow: hidden;
      text-overflow: ellipsis;
      vertical-align: top;
    }
    hui-card-features { --feature-border-radius: 999px; }
  `,"src/badges/template/template-badge.ts":P`
    .badge {
      overflow: visible;
      background: var(--island-paper);
      border: none;
      border-radius: 52% 48% 50% 46% / 60% 56% 44% 40%;
      box-shadow: 0 4px 0 var(--island-edge), 0 10px 16px -10px rgba(91, 65, 40, .35);
      font-family: var(--island-font);
    }
    .badge::after {
      content: "";
      position: absolute;
      left: 22px;
      bottom: -9px;
      width: 13px;
      height: 11px;
      background: var(--island-edge);
      clip-path: polygon(0 0, 100% 0, 15% 100%);
      pointer-events: none;
    }
    .badge:focus-visible { box-shadow: 0 4px 0 var(--island-edge); outline: 3px solid #ffcc3d; outline-offset: 2px; }
    island-state-icon { --island-icon-size: 24px; }
    .content { font-weight: 800; color: var(--island-ink); }
    .label { font-weight: 700; color: var(--island-ink-soft); }
  `},DA=new Set(["src/cards/light-card/light-card.ts","src/cards/fan-card/fan-card.ts","src/cards/entity-card/entity-card.ts","src/cards/humidifier-card/humidifier-card.ts","src/cards/media-player-card/media-player-card.ts"])});var w,pV=d(()=>{w=r=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(r,e)}):customElements.define(r,e)}});function k(r){return(e,t)=>typeof t=="object"?FA(r,e,t):((C,i,o)=>{let H=i.hasOwnProperty(o);return i.constructor.createProperty(o,C),H?Object.getOwnPropertyDescriptor(i,o):void 0})(r,e,t)}var NA,FA,vr=d(()=>{l9();NA={attribute:!0,type:String,converter:s9,reflect:!1,hasChanged:l8},FA=(r=NA,e,t)=>{let{kind:C,metadata:i}=t,o=globalThis.litPropertyMetadata.get(i);if(o===void 0&&globalThis.litPropertyMetadata.set(i,o=new Map),C==="setter"&&((r=Object.create(r)).wrapped=!0),o.set(t.name,r),C==="accessor"){let{name:H}=t;return{set(V){let n=e.get.call(this);e.set.call(this,V),this.requestUpdate(H,n,r,!0,V)},init(V){return V!==void 0&&this.C(H,void 0,r,V),V}}}if(C==="setter"){let{name:H}=t;return function(V){let n=this[H];e.call(this,V),this.requestUpdate(H,n,r,!0,V)}}throw Error("Unsupported decorator location: "+C)}});function z(r){return k({...r,state:!0,attribute:!1})}var mV=d(()=>{vr();});var uV=d(()=>{});var Q3,D4=d(()=>{Q3=(r,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(r,e,t),t)});function E0(r,e){return(t,C,i)=>{let o=H=>H.renderRoot?.querySelector(r)??null;if(e){let{get:H,set:V}=typeof C=="object"?t:i??(()=>{let n=Symbol();return{get(){return this[n]},set(L){this[n]=L}}})();return Q3(t,C,{get(){let n=H.call(this);return n===void 0&&(n=o(this),(n!==null||this.hasUpdated)&&V.call(this,n)),n}})}return Q3(t,C,{get(){return o(this)}})}}var AV=d(()=>{D4();});var hV=d(()=>{D4();});var fV=d(()=>{D4();});var vV=d(()=>{D4();});var gV=d(()=>{D4();});var L1=d(()=>{pV();vr();mV();uV();AV();hV();fV();vV();gV()});var _1,xV=d(()=>{h0();n3();_1=U5(class extends z5{constructor(r){if(super(r),r.type!==$4.ATTRIBUTE||r.name!=="class"||r.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(r){return" "+Object.keys(r).filter(e=>r[e]).join(" ")+" "}update(r,[e]){if(this.st===void 0){this.st=new Set,r.strings!==void 0&&(this.nt=new Set(r.strings.join(" ").split(/\s/).filter(C=>C!=="")));for(let C in e)e[C]&&!this.nt?.has(C)&&this.st.add(C);return this.render(e)}let t=r.element.classList;for(let C of this.st)C in e||(t.remove(C),this.st.delete(C));for(let C in e){let i=!!e[C];i===this.st.has(C)||this.nt?.has(C)||(i?(t.add(C),this.st.add(C)):(t.remove(C),this.st.delete(C)))}return m5}})});var _2=d(()=>{xV()});var bV,zA,O1,_V=d(()=>{h0();n3();bV="important",zA=" !"+bV,O1=U5(class extends z5{constructor(r){if(super(r),r.type!==$4.ATTRIBUTE||r.name!=="style"||r.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(r){return Object.keys(r).reduce((e,t)=>{let C=r[t];return C==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${C};`},"")}update(r,[e]){let{style:t}=r.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let C of this.ft)e[C]==null&&(this.ft.delete(C),C.includes("-")?t.removeProperty(C):t[C]=null);for(let C in e){let i=e[C];if(i!=null){this.ft.add(C);let o=typeof i=="string"&&i.endsWith(zA);C.includes("-")||o?t.setProperty(C,o?i.slice(0,-11):i,o?bV:""):t[C]=i}}return m5}})});var B2=d(()=>{_V()});var v8,SV=d(()=>{v8=(r,e,t,C)=>{let[i,o,H]=r.split(".",3);return Number(i)>e||Number(i)===e&&(C===void 0?Number(o)>=t:Number(o)>t||Number(o)===t&&Number(H)>=C)}});var yV,g8=d(()=>{yV=new Set(["fan","input_boolean","light","switch","group","automation","humidifier","valve"])});var m1,x8=d(()=>{m1=(r,e,t,C)=>{C=C||{},t=t??{};let i=new Event(e,{bubbles:C.bubbles===void 0?!0:C.bubbles,cancelable:!!C.cancelable,composed:C.composed===void 0?!0:C.composed});return i.detail=t,r.dispatchEvent(i),i}});var gr,xr=d(()=>{gr="ha-main-window"});var iw,ZV=d(()=>{xr();iw=window.name===gr?window:parent.name===gr?parent:top});var L3,N4=d(()=>{L3=r=>r.substr(0,r.indexOf("."))});var b8,br=d(()=>{N4();b8=r=>L3(r.entity_id)});var N1,_r,_8=d(()=>{N1=(r,e)=>_r(r.attributes,e),_r=(r,e)=>(r.supported_features&e)!==0});var S8,wV,Sr=d(()=>{S8=(r,e,t)=>Math.min(Math.max(r,e),t),wV=(r,e,t)=>{let C;return C=e?Math.max(r,e):r,C=t?Math.min(C,t):C,C}});var yr=d(()=>{});var b9,Zr=d(()=>{b9=(r,e=2)=>Math.round(r*10**e)/10**e});var UA,kV,OV,y8,EV=d(()=>{yr();Zr();UA=r=>{switch(r.number_format){case"comma_decimal":return["en-US","en"];case"decimal_comma":return["de","es","it"];case"space_comma":return["fr","sv","cs"];case"system":return;default:return r.language}},kV=(r,e,t)=>{let C=e?UA(e):void 0;if(Number.isNaN=Number.isNaN||function i(o){return typeof o=="number"&&i(o)},e?.number_format!=="none"&&!Number.isNaN(Number(r))&&Intl)try{return new Intl.NumberFormat(C,y8(r,t)).format(Number(r))}catch(i){return console.error(i),new Intl.NumberFormat(void 0,y8(r,t)).format(Number(r))}return typeof r=="string"?r:`${b9(r,t?.maximumFractionDigits).toString()}${t?.style==="currency"?` ${t.currency}`:""}`},OV=(r,e)=>{let t=e?.display_precision;if(t!=null)return{maximumFractionDigits:t,minimumFractionDigits:t};if(Number.isInteger(Number(r.attributes?.step))&&Number.isInteger(Number(r.state)))return{maximumFractionDigits:0};if(r.attributes.step!=null)return{maximumFractionDigits:Math.ceil(Math.log10(1/r.attributes.step))}},y8=(r,e)=>{let t={maximumFractionDigits:2,...e};if(typeof r!="string")return t;if(!e||e.minimumFractionDigits===void 0&&e.maximumFractionDigits===void 0){let C=r.indexOf(".")>-1?r.split(".")[1].length:0;t.minimumFractionDigits=C,t.maximumFractionDigits=C}return t}});function GA(r){return S9(r)&&typeof r[Symbol.iterator]=="function"}function S9(r){return typeof r=="object"&&r!=null}function Z8(r){return S9(r)&&!Array.isArray(r)}function f0(r){return typeof r=="symbol"?r.toString():typeof r=="string"?JSON.stringify(r):`${r}`}function WA(r){let{done:e,value:t}=r.next();return e?void 0:t}function jA(r,e,t,C){if(r===!0)return;r===!1?r={}:typeof r=="string"&&(r={message:r});let{path:i,branch:o}=e,{type:H}=t,{refinement:V,message:n=`Expected a value of type \`${H}\`${V?` with refinement \`${V}\``:""}, but received: \`${f0(C)}\``}=r;return{value:C,type:H,refinement:V,key:i[i.length-1],path:i,branch:o,...r,message:n}}function*TV(r,e,t,C){GA(r)||(r=[r]);for(let i of r){let o=jA(i,e,t,C);o&&(yield o)}}function*wr(r,e,t={}){let{path:C=[],branch:i=[r],coerce:o=!1,mask:H=!1}=t,V={path:C,branch:i,mask:H};o&&(r=e.coercer(r,V));let n="valid";for(let L of e.validator(r,V))L.explanation=t.message,n="not_valid",yield[L,void 0];for(let[L,M,u]of e.entries(r,V)){let f=wr(M,u,{path:L===void 0?C:[...C,L],branch:L===void 0?i:[...i,M],coerce:o,mask:H,message:t.message});for(let E of f)E[0]?(n=E[0].refinement!=null?"not_refined":"not_valid",yield[E[0],void 0]):o&&(M=E[1],L===void 0?r=M:r instanceof Map?r.set(L,M):r instanceof Set?r.add(M):S9(r)&&(M!==void 0||L in r)&&(r[L]=M))}if(n!=="not_valid")for(let L of e.refiner(r,V))L.explanation=t.message,n="not_refined",yield[L,void 0];n==="valid"&&(yield[void 0,r])}function a2(r,e,t){let C=y9(r,e,{message:t});if(C[0])throw C[0]}function KA(r,e,t){let C=y9(r,e,{coerce:!0,message:t});if(C[0])throw C[0];return C[1]}function YA(r,e,t){let C=y9(r,e,{coerce:!0,mask:!0,message:t});if(C[0])throw C[0];return C[1]}function qA(r,e){return!y9(r,e)[0]}function y9(r,e,t={}){let C=wr(r,e,t),i=WA(C);return i[0]?[new _9(i[0],function*(){for(let H of C)H[0]&&(yield H[0])}),void 0]:[void 0,i[1]]}function $1(...r){let e=r[0].type==="type",t=r.map(i=>i.schema),C=Object.assign({},...t);return e?k8(C):x1(C)}function Z9(r,e){return new v0({type:r,schema:null,validator:e})}function w8(r){return new v0({type:"dynamic",schema:null,*entries(e,t){yield*r(e,t).entries(e,t)},validator(e,t){return r(e,t).validator(e,t)},coercer(e,t){return r(e,t).coercer(e,t)},refiner(e,t){return r(e,t).refiner(e,t)}})}function n0(){return Z9("any",()=>!0)}function w2(r){return new v0({type:"array",schema:r,*entries(e){if(r&&Array.isArray(e))for(let[t,C]of e.entries())yield[t,C,r]},coercer(e){return Array.isArray(e)?e.slice():e},validator(e){return Array.isArray(e)||`Expected an array value, but received: ${f0(e)}`}})}function G1(){return Z9("boolean",r=>typeof r=="boolean")}function u5(r){let e={},t=r.map(C=>f0(C)).join();for(let C of r)e[C]=C;return new v0({type:"enums",schema:e,validator(C){return r.includes(C)||`Expected one of \`${t}\`, but received: ${f0(C)}`}})}function Q2(r){let e=f0(r),t=typeof r;return new v0({type:"literal",schema:t==="string"||t==="number"||t==="boolean"?r:null,validator(C){return C===r||`Expected the literal \`${e}\`, but received: ${f0(C)}`}})}function XA(){return Z9("never",()=>!1)}function w9(){return Z9("number",r=>typeof r=="number"&&!isNaN(r)||`Expected a number, but received: ${f0(r)}`)}function x1(r){let e=r?Object.keys(r):[],t=XA();return new v0({type:"object",schema:r||null,*entries(C){if(r&&S9(C)){let i=new Set(Object.keys(C));for(let o of e)i.delete(o),yield[o,C[o],r[o]];for(let o of i)yield[o,C[o],t]}},validator(C){return Z8(C)||`Expected an object, but received: ${f0(C)}`},coercer(C,i){if(!Z8(C))return C;let o={...C};if(i.mask&&r)for(let H in o)r[H]===void 0&&delete o[H];return o}})}function O(r){return new v0({...r,validator:(e,t)=>e===void 0||r.validator(e,t),refiner:(e,t)=>e===void 0||r.refiner(e,t)})}function i1(){return Z9("string",r=>typeof r=="string"||`Expected a string, but received: ${f0(r)}`)}function k8(r){let e=Object.keys(r);return new v0({type:"type",schema:r,*entries(t){if(S9(t))for(let C of e)yield[C,t[C],r[C]]},validator(t){return Z8(t)||`Expected an object, but received: ${f0(t)}`},coercer(t){return Z8(t)?{...t}:t}})}function H5(r){let e=r.map(t=>t.type).join(" | ");return new v0({type:"union",schema:null,coercer(t,C){for(let i of r){let[o,H]=i.validate(t,{coerce:!0,mask:C.mask});if(!o)return H}return t},validator(t,C){let i=[];for(let o of r){let[...H]=wr(t,o,C),[V]=H;if(V[0])for(let[n]of H)n&&i.push(n);else return[]}return[`Expected the value to satisfy a union of \`${e}\`, but received: ${f0(t)}`,...i]}})}var _9,v0,Y1=d(()=>{_9=class extends TypeError{constructor(e,t){let C,{message:i,explanation:o,...H}=e,{path:V}=e,n=V.length===0?i:`At path: ${V.join(".")} -- ${i}`;super(o??n),o!=null&&(this.cause=n),Object.assign(this,H),this.name=this.constructor.name,this.failures=()=>C??(C=[e,...t()])}};v0=class{constructor(e){let{type:t,schema:C,validator:i,refiner:o,coercer:H=n=>n,entries:V=function*(){}}=e;this.type=t,this.schema=C,this.entries=V,this.coercer=H,i?this.validator=(n,L)=>{let M=i(n,L);return TV(M,L,this,n)}:this.validator=()=>[],o?this.refiner=(n,L)=>{let M=o(n,L);return TV(M,L,this,n)}:this.refiner=()=>[]}assert(e,t){return a2(e,this,t)}create(e,t){return KA(e,this,t)}is(e){return qA(e,this)}mask(e,t){return YA(e,this,t)}validate(e,t={}){return y9(e,this,t)}}});var RV,PV=d(()=>{Y1();RV=(r,e)=>{if(!(e instanceof _9))return{warnings:[e.message],errors:void 0};let t=[],C=[];for(let i of e.failures())if(i.value===void 0)t.push(r.localize("ui.errors.config.key_missing","key",i.path.join(".")));else if(i.type==="never")C.push(r.localize("ui.errors.config.key_not_expected","key",i.path.join(".")));else{if(i.type==="union")continue;i.type==="enums"?C.push(r.localize("ui.errors.config.key_wrong_type","key",i.path.join("."),"type_correct",i.message.replace("Expected ","").split(", ")[0],"type_wrong",JSON.stringify(i.value))):C.push(r.localize("ui.errors.config.key_wrong_type","key",i.path.join("."),"type_correct",i.refinement||i.type,"type_wrong",JSON.stringify(i.value)))}return{warnings:C,errors:t}}});var BV=d(()=>{});function v1(r){let e=r.language||"en";return r.translationMetadata.translations[e]&&r.translationMetadata.translations[e].isRTL||!1}var $V=d(()=>{});var kr,Or=d(()=>{kr=(r,e,t=!1)=>{let C,i=(...o)=>{let H=()=>{C=void 0,t||r(...o)},V=t&&!C;clearTimeout(C),C=window.setTimeout(H,e),V&&r(...o)};return i.cancel=()=>{clearTimeout(C)},i}});var J3,Er=d(()=>{J3=(r,e)=>{if(r===e)return!0;if(r&&e&&typeof r=="object"&&typeof e=="object"){if(r.constructor!==e.constructor)return!1;let t,C;if(Array.isArray(r)){if(C=r.length,C!==e.length)return!1;for(t=C;t--!==0;)if(!J3(r[t],e[t]))return!1;return!0}if(r instanceof Map&&e instanceof Map){if(r.size!==e.size)return!1;for(t of r.entries())if(!e.has(t[0]))return!1;for(t of r.entries())if(!J3(t[1],e.get(t[0])))return!1;return!0}if(r instanceof Set&&e instanceof Set){if(r.size!==e.size)return!1;for(t of r.entries())if(!e.has(t[0]))return!1;return!0}if(ArrayBuffer.isView(r)&&ArrayBuffer.isView(e)){if(C=r.length,C!==e.length)return!1;for(t=C;t--!==0;)if(r[t]!==e[t])return!1;return!0}if(r.constructor===RegExp)return r.source===e.source&&r.flags===e.flags;if(r.valueOf!==Object.prototype.valueOf)return r.valueOf()===e.valueOf();if(r.toString!==Object.prototype.toString)return r.toString()===e.toString();let i=Object.keys(r);if(C=i.length,C!==Object.keys(e).length)return!1;for(t=C;t--!==0;)if(!Object.prototype.hasOwnProperty.call(e,i[t]))return!1;for(t=C;t--!==0;){let o=i[t];if(!J3(r[o],e[o]))return!1}return!0}return r!==r&&e!==e}});var IV=d(()=>{});var DV,NV,FV=d(()=>{DV={auto:1,heat_cool:2,heat:3,cool:4,dry:5,fan_only:6,off:7},NV=(r,e)=>DV[r]-DV[e]});function WV(r){return r.attributes.current_position!==void 0?r.attributes.current_position===100:r.state==="open"}function jV(r){return r.attributes.current_position!==void 0?r.attributes.current_position===0:r.state==="closed"}function KV(r){return r.state==="opening"}function YV(r){return r.state==="closing"}var zV,UV,GV,qV=d(()=>{_8();zV=1,UV=2,GV=8});function P1(r){let e=L3(r.entity_id),t=r.state;if(["button","input_button","scene"].includes(e))return t!==g0;if(QA.includes(t))return!1;switch(e){case"cover":case"valve":return!["closed","closing"].includes(t);case"device_tracker":case"person":return t!=="not_home";case"media_player":return t!=="standby";case"vacuum":return!["idle","docked","paused"].includes(t);case"plant":return t==="problem";default:return!0}}function E1(r){return r.state!==g0}function k9(r){return r.state===F4}function XV(r){return r.state===X0}function O8(r){return r.attributes.entity_picture_local||r.attributes.entity_picture}var g0,X0,F4,QA,Tr=d(()=>{N4();g0="unavailable",X0="unknown",F4="off",QA=[g0,X0,F4]});var QV=d(()=>{});var JV=d(()=>{});var en=d(()=>{});var tn,JA,rn,Cn,on=d(()=>{tn=["hs","xy","rgb","rgbw","rgbww"],JA=[...tn,"color_temp","brightness","white"],rn=r=>r.attributes.supported_color_modes?.some(e=>tn.includes(e))||!1,Cn=r=>r.attributes.supported_color_modes?.some(e=>JA.includes(e))||!1});var Hn,an,Vn,nn,Ln,sn=d(()=>{Hn="locked",an="locking",Vn="unlocked",nn="unlocking",Ln=1});var ln=d(()=>{});var z4,Rr,Pr,Mn,cn,dn,pn,Br,$r,E8,mn,un,An,hn=d(()=>{z4=1,Rr=4,Pr=8,Mn=16,cn=32,dn=128,pn=256,Br=1024,$r=4096,E8=16384,mn=262144,un=32768,An=r=>{let e;switch(r.attributes.media_content_type){case"music":case"image":e=r.attributes.media_artist;break;case"playlist":e=r.attributes.media_playlist;break;case"tvshow":e=r.attributes.media_series_title,r.attributes.media_season&&(e+=" S"+r.attributes.media_season,r.attributes.media_episode&&(e+="E"+r.attributes.media_episode));break;default:e=r.attributes.app_name||""}return e}});function eh(r,e){return!!(r===e||fn(r)&&fn(e))}function th(r,e){if(r.length!==e.length)return!1;for(var t=0;t<r.length;t++)if(!eh(r[t],e[t]))return!1;return!0}function T1(r,e){e===void 0&&(e=th);var t=null;function C(){for(var i=[],o=0;o<arguments.length;o++)i[o]=arguments[o];if(t&&t.lastThis===this&&e(i,t.lastArgs))return t.lastResult;var H=r.apply(this,i);return t={lastResult:H,lastArgs:i,lastThis:this},H}return C.clear=function(){t=null},C}var fn,$2=d(()=>{fn=Number.isNaN||function(e){return typeof e=="number"&&e!==e}});var $w,Iw,Ir=d(()=>{$2();$w=T1(r=>new Intl.Collator(r)),Iw=T1(r=>new Intl.Collator(r,{sensitivity:"accent"}))});var Dr,Ch,ih,oh,O9,vn=d(()=>{g8();br();_8();Ir();Dr=1,Ch=4,ih=r=>oh(r.attributes),oh=r=>_r(r,Ch)&&typeof r.in_progress=="number",O9=r=>ih(r)||!!r.attributes.in_progress});var gn,xn,bn,_n,Sn,Nr,yn,Zn,Fr,wn,kn,On,En,T8,Tn=d(()=>{gn="on",xn="off",bn="cleaning",_n="docked",Sn="idle",Nr="returning",yn=1,Zn=2,Fr=4,wn=8,kn=16,On=512,En=1024,T8=8192});var T0,Rn=d(()=>{T0=(r,e,t)=>r.subscribeMessage(C=>e(C),{type:"render_template",...t})});var Pn=d(()=>{});var Bn=d(()=>{});var $n=d(()=>{n3()});var In,zr,Hh,ah,R1,Dn=d(()=>{e1();$n();x8();Er();In="ontouchstart"in window||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0,zr=class extends HTMLElement{constructor(){super(...arguments);this.holdTime=500;this.held=!1;this.cancelled=!1}connectedCallback(){Object.assign(this.style,{position:"fixed",width:In?"100px":"50px",height:In?"100px":"50px",transform:"translate(-50%, -50%) scale(0)",pointerEvents:"none",zIndex:"999",background:"var(--primary-color)",display:null,opacity:"0.2",borderRadius:"50%",transition:"transform 180ms ease-in-out"}),["touchcancel","mouseout","mouseup","touchmove","mousewheel","wheel","scroll"].forEach(t=>{document.addEventListener(t,()=>{this.cancelled=!0,this.timer&&(this._stopAnimation(),clearTimeout(this.timer),this.timer=void 0)},{passive:!0})})}bind(t,C={}){t.actionHandler&&J3(C,t.actionHandler.options)||(t.actionHandler?(t.removeEventListener("touchstart",t.actionHandler.start),t.removeEventListener("touchend",t.actionHandler.end),t.removeEventListener("touchcancel",t.actionHandler.end),t.removeEventListener("mousedown",t.actionHandler.start),t.removeEventListener("click",t.actionHandler.end),t.removeEventListener("keydown",t.actionHandler.handleKeyDown)):t.addEventListener("contextmenu",i=>{let o=i||window.event;return o.preventDefault&&o.preventDefault(),o.stopPropagation&&o.stopPropagation(),o.cancelBubble=!0,o.returnValue=!1,!1}),t.actionHandler={options:C},!C.disabled&&(t.actionHandler.start=i=>{this.cancelled=!1;let o,H;i.touches?(o=i.touches[0].clientX,H=i.touches[0].clientY):(o=i.clientX,H=i.clientY),C.hasHold&&(this.held=!1,this.timer=window.setTimeout(()=>{this._startAnimation(o,H),this.held=!0},this.holdTime))},t.actionHandler.end=i=>{if(i.type==="touchcancel"||i.type==="touchend"&&this.cancelled)return;let o=i.target;i.cancelable&&i.preventDefault(),C.hasHold&&(clearTimeout(this.timer),this._stopAnimation(),this.timer=void 0),C.hasHold&&this.held?m1(o,"action",{action:"hold"}):C.hasDoubleClick?i.type==="click"&&i.detail<2||!this.dblClickTimeout?this.dblClickTimeout=window.setTimeout(()=>{this.dblClickTimeout=void 0,C.hasTap!==!1&&m1(o,"action",{action:"tap"})},250):(clearTimeout(this.dblClickTimeout),this.dblClickTimeout=void 0,m1(o,"action",{action:"double_tap"})):C.hasTap!==!1&&m1(o,"action",{action:"tap"})},t.actionHandler.handleKeyDown=i=>{["Enter"," "].includes(i.key)&&i.currentTarget.actionHandler.end(i)},t.addEventListener("touchstart",t.actionHandler.start,{passive:!0}),t.addEventListener("touchend",t.actionHandler.end),t.addEventListener("touchcancel",t.actionHandler.end),t.addEventListener("mousedown",t.actionHandler.start,{passive:!0}),t.addEventListener("click",t.actionHandler.end),t.addEventListener("keydown",t.actionHandler.handleKeyDown)))}_startAnimation(t,C){Object.assign(this.style,{left:`${t}px`,top:`${C}px`,transform:"translate(-50%, -50%) scale(1)"})}_stopAnimation(){Object.assign(this.style,{left:null,top:null,transform:"translate(-50%, -50%) scale(0)"})}},Hh=()=>{let r=document.body;if(r.querySelector("action-handler"))return r.querySelector("action-handler");customElements.get("action-handler")||customElements.define("action-handler",zr);let e=document.createElement("action-handler");return r.appendChild(e),e},ah=(r,e)=>{let t=Hh();t&&t.bind(r,e)},R1=U5(class extends z5{update(r,[e]){return ah(r.element,e),m5}render(r){}})});var Nn=d(()=>{g8();N4()});var Fn=d(()=>{N4()});var F1,zn=d(()=>{x8();F1=async(r,e,t,C)=>{m1(r,"hass-action",{config:t,action:C})}});function h1(r){return r!==void 0&&r.action!=="none"}var Un=d(()=>{});var Gn=d(()=>{Tr()});var Vh,R8,nh,Wn,Lh,sh,lh,Mh,y2,jn=d(()=>{Y1();Vh=x1({user:i1()}),R8=H5([G1(),x1({text:O(i1()),excemptions:O(w2(Vh))})]),nh=x1({action:Q2("url"),url_path:i1(),confirmation:O(R8)}),Wn=x1({action:u5(["call-service","perform-action"]),service:O(i1()),perform_action:O(i1()),service_data:O(x1()),data:O(x1()),target:O(x1({entity_id:O(H5([i1(),w2(i1())])),device_id:O(H5([i1(),w2(i1())])),area_id:O(H5([i1(),w2(i1())])),floor_id:O(H5([i1(),w2(i1())])),label_id:O(H5([i1(),w2(i1())]))})),confirmation:O(R8)}),Lh=x1({action:Q2("navigate"),navigation_path:i1(),confirmation:O(R8)}),sh=k8({action:Q2("assist"),pipeline_id:O(i1()),start_listening:O(G1())}),lh=k8({action:Q2("fire-dom-event")}),Mh=x1({action:u5(["none","toggle","more-info","call-service","perform-action","url","navigate","assist"]),confirmation:O(R8)}),y2=w8(r=>{if(r&&typeof r=="object"&&"action"in r)switch(r.action){case"call-service":return Wn;case"perform-action":return Wn;case"fire-dom-event":return lh;case"navigate":return Lh;case"url":return nh;case"assist":return sh}return Mh})});var Kn=d(()=>{});var Yn,qn=d(()=>{e1();Yn=P`
  #sortable a:nth-of-type(2n) paper-icon-item {
    animation-name: keyframes1;
    animation-iteration-count: infinite;
    transform-origin: 50% 10%;
    animation-delay: -0.75s;
    animation-duration: 0.25s;
  }

  #sortable a:nth-of-type(2n-1) paper-icon-item {
    animation-name: keyframes2;
    animation-iteration-count: infinite;
    animation-direction: alternate;
    transform-origin: 30% 5%;
    animation-delay: -0.5s;
    animation-duration: 0.33s;
  }

  #sortable a {
    height: 48px;
    display: flex;
  }

  #sortable {
    outline: none;
    display: block !important;
  }

  .hidden-panel {
    display: flex !important;
  }

  .sortable-fallback {
    display: none;
  }

  .sortable-ghost {
    opacity: 0.4;
  }

  .sortable-fallback {
    opacity: 0;
  }

  @keyframes keyframes1 {
    0% {
      transform: rotate(-1deg);
      animation-timing-function: ease-in;
    }

    50% {
      transform: rotate(1.5deg);
      animation-timing-function: ease-out;
    }
  }

  @keyframes keyframes2 {
    0% {
      transform: rotate(1deg);
      animation-timing-function: ease-in;
    }

    50% {
      transform: rotate(-1.5deg);
      animation-timing-function: ease-out;
    }
  }

  .show-panel,
  .hide-panel {
    display: none;
    position: absolute;
    top: 0;
    right: 4px;
    --mdc-icon-button-size: 40px;
  }

  :host([rtl]) .show-panel {
    right: initial;
    left: 4px;
  }

  .hide-panel {
    top: 4px;
    right: 8px;
  }

  :host([rtl]) .hide-panel {
    right: initial;
    left: 8px;
  }

  :host([expanded]) .hide-panel {
    display: block;
  }

  :host([expanded]) .show-panel {
    display: inline-flex;
  }

  paper-icon-item.hidden-panel,
  paper-icon-item.hidden-panel span,
  paper-icon-item.hidden-panel ha-icon[slot="item-icon"] {
    color: var(--secondary-text-color);
    cursor: pointer;
  }
`});var Xn=d(()=>{});var e4,Qn=d(()=>{e4=(r,e,t,C)=>{let[i,o,H]=r.split(".",3);return Number(i)>e||Number(i)===e&&(C===void 0?Number(o)>=t:Number(o)>t)||C!==void 0&&Number(i)===e&&Number(o)===t&&Number(H)>=C}});var c1=d(()=>{SV();g8();x8();ZV();N4();br();_8();Sr();EV();Zr();PV();BV();$V();Or();Er();IV();FV();qV();Tr();QV();JV();en();on();sn();ln();xr();hn();yr();vn();Tn();Rn();Pn();Bn();Dn();Nn();Fn();zn();Un();Gn();jn();Kn();qn();Xn();Qn()});var E9,_5=d(()=>{k1();e1();L1();E9=class extends j{constructor(){super(...arguments);this.icon=""}render(){return c`
      <div class="badge">
        <ha-icon .icon=${this.icon}></ha-icon>
      </div>
    `}static get styles(){return[P`
      :host {
        --main-color: rgb(var(--rgb-grey));
        --icon-color: rgb(var(--rgb-white));
      }
      .badge {
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        width: var(--badge-size);
        height: var(--badge-size);
        font-size: var(--badge-size);
        border-radius: var(--badge-border-radius);
        background-color: var(--main-color);
        transition: background-color 280ms ease-in-out;
      }
      .badge ha-icon {
        --mdc-icon-size: var(--badge-icon-size);
        color: var(--icon-color);
      }
    `,Q("src/shared/badge-icon.ts")]}};s([k()],E9.prototype,"icon",2),E9=s([w("island-badge-icon")],E9)});var T9,S5=d(()=>{k1();e1();L1();_2();T9=class extends j{render(){return c`
      <div
        class=${_1({container:!0,horizontal:this.appearance?.layout==="horizontal","no-info":this.appearance?.primary_info==="none"&&this.appearance?.secondary_info==="none","no-content":this.appearance?.primary_info==="none"&&this.appearance?.secondary_info==="none"&&this.appearance?.icon_type==="none"})}
      >
        <slot></slot>
      </div>
    `}static get styles(){return[P`
      :host {
        flex: 1;
        display: flex;
        flex-direction: column;
        margin: calc(-1 * var(--ha-card-border-width, 1px));
      }
      .container {
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        flex-grow: 0;
        box-sizing: border-box;
        justify-content: space-between;
        height: 100%;
      }
      .container.horizontal {
        flex-direction: row;
      }
      .container.horizontal > ::slotted(*) {
        flex: 1;
        min-width: 0;
      }
      .container.horizontal > ::slotted(*.actions) {
        padding-top: 0 !important;
        padding-bottom: 0 !important;
        padding-left: 0 !important;
        --control-spacing: var(--spacing);
        --control-height: var(--icon-size);
      }
      .container > ::slotted(island-state-item) {
        flex: 1;
      }
      .container.horizontal.no-info > ::slotted(island-state-item) {
        flex: none;
      }
      .container.no-content > ::slotted(island-state-item) {
        display: none;
      }
      .container.no-content > ::slotted(.actions) {
        --control-spacing: var(--spacing);
        --control-height: var(--icon-size);
        padding: var(--control-spacing) !important;
      }
    `,Q("src/shared/card.ts")]}};s([k()],T9.prototype,"appearance",2),T9=s([w("island-card")],T9)});var R9,tL,j4,P9=d(()=>{e1();R9={pulse:`@keyframes pulse {
        0% {
            opacity: 1;
        }
        50% {
            opacity: 0;
        }
        100% {
            opacity: 1;
        }
    }`,spin:`@keyframes spin {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }`,cleaning:`@keyframes cleaning {
        0% {
            transform: rotate(0) translate(0);
        }
        5% {
            transform: rotate(0) translate(0, -3px);
        }
        10% {
            transform: rotate(0) translate(0, 1px);
        }
        15% {
            transform: rotate(0) translate(0);
        }

        20% {
            transform: rotate(30deg) translate(0);
        }
        25% {
            transform: rotate(30deg) translate(0, -3px);
        }
        30% {
            transform: rotate(30deg) translate(0, 1px);
        }
        35% {
            transform: rotate(30deg) translate(0);
        }
        40% {
            transform: rotate(0) translate(0);
        }

        45% {
            transform: rotate(-30deg) translate(0);
        }
        50% {
            transform: rotate(-30deg) translate(0, -3px);
        }
        55% {
            transform: rotate(-30deg) translate(0, 1px);
        }
        60% {
            transform: rotate(-30deg) translate(0);
        }
        70% {
            transform: rotate(0deg) translate(0);
        }
        100% {
            transform: rotate(0deg);
        }
    }`,returning:`@keyframes returning {
        0% {
            transform: rotate(0);
        }
        25% {
            transform: rotate(20deg);
        }
        50% {
            transform: rotate(0);
        }
        75% {
            transform: rotate(-20deg);
        }
        100% {
            transform: rotate(0);
        }
    }`},tL={pulse:P`
    ${U2(R9.pulse)}
  `,spin:P`
    ${U2(R9.spin)}
  `,cleaning:P`
    ${U2(R9.cleaning)}
  `,returning:P`
    ${U2(R9.returning)}
  `},j4=P`
  ${U2(Object.values(R9).join(`
`))}
`});var B9,a5=d(()=>{k1();e1();L1();_2();P9();B9=class extends j{render(){return c`
      <div
        class=${_1({shape:!0,disabled:!!this.disabled})}
      >
        <slot></slot>
      </div>
    `}static get styles(){return[[j4,P`
        :host {
          --icon-color: var(--primary-text-color);
          --icon-color-disabled: rgb(var(--rgb-disabled));
          --shape-color: rgba(var(--rgb-primary-text-color), 0.05);
          --shape-color-disabled: rgba(var(--rgb-disabled), 0.2);
          --shape-animation: none;
          --shape-outline-color: transparent;
          flex: none;
        }
        .shape {
          position: relative;
          width: var(--icon-size);
          height: var(--icon-size);
          font-size: var(--icon-size);
          border-radius: var(--icon-border-radius);
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--shape-color);
          transition-property: background-color, box-shadow;
          transition-duration: 280ms;
          transition-timing-function: ease-out;
          animation: var(--shape-animation);
          box-shadow: 0 0 0 1px var(--shape-outline-color);
        }

        .shape ::slotted(*) {
          display: flex;
          color: var(--icon-color);
          transition: color 280ms ease-in-out;
        }
        ::slotted(ha-icon),
        ::slotted(island-state-icon) {
          display: flex;
          line-height: 0;
          --mdc-icon-size: var(--icon-symbol-size);
        }
        .shape.disabled {
          background-color: var(--shape-color-disabled);
        }
        .shape.disabled ::slotted(*) {
          color: var(--icon-color-disabled);
        }
      `],Q("src/shared/shape-icon.ts")]}};s([k({type:Boolean})],B9.prototype,"disabled",2),B9=s([w("island-shape-icon")],B9)});var s3,A5=d(()=>{k1();e1();L1();s3=class extends j{constructor(){super(...arguments);this.multiline_secondary=!1}render(){return c`
      <div class="container">
        <span class="primary">${this.primary??""}</span>
        ${this.level!=null?c`<span
              class="level"
              role="meter"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow=${this.level}
              aria-label=${typeof this.secondary=="string"?this.secondary:`${this.level}%`}
              title=${typeof this.secondary=="string"?this.secondary:`${this.level}%`}
              ><span class="fill" style="width:${Math.max(0,Math.min(100,this.level))}%"></span
            ></span>`:this.secondary?c`<span
              class="secondary${this.multiline_secondary?" multiline_secondary":""}"
              >${this.secondary}</span
            >`:x}
      </div>
    `}static get styles(){return[P`
      .container {
        min-width: 0;
        flex: 1;
        display: flex;
        flex-direction: column;
      }
      .primary {
        font-weight: var(--card-primary-font-weight);
        font-size: var(--card-primary-font-size);
        line-height: var(--card-primary-line-height);
        color: var(--card-primary-color);
        letter-spacing: var(--card-primary-letter-spacing);
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
      }
      .secondary {
        font-weight: var(--card-secondary-font-weight);
        font-size: var(--card-secondary-font-size);
        line-height: var(--card-secondary-line-height);
        color: var(--card-secondary-color);
        letter-spacing: var(--card-secondary-letter-spacing);
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
      }
      .multiline_secondary {
        white-space: pre-wrap;
      }
    `,Q("src/shared/state-info.ts")]}};s([k({attribute:!1})],s3.prototype,"primary",2),s([k({attribute:!1})],s3.prototype,"secondary",2),s([k({type:Boolean})],s3.prototype,"multiline_secondary",2),s([k({attribute:!1})],s3.prototype,"level",2),s3=s([w("island-state-info")],s3)});var $9,h5=d(()=>{k1();e1();L1();_2();a5();$9=class extends j{render(){return c`
      <div
        class=${_1({container:!0,vertical:this.appearance?.layout==="vertical"})}
      >
        ${this.appearance?.icon_type!=="none"?c`
              <div class="icon">
                <slot name="icon"></slot>
                <slot name="badge"></slot>
              </div>
            `:x}
        ${this.appearance?.primary_info!=="none"||this.appearance?.secondary_info!=="none"?c`
              <div class="info">
                <slot name="info"></slot>
              </div>
            `:x}
      </div>
    `}static get styles(){return[P`
      :host {
        display: block;
        height: 100%;
      }
      .container {
        height: 100%;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        padding: var(--spacing);
        gap: var(--spacing);
      }
      .icon {
        position: relative;
      }
      .icon ::slotted(*[slot="badge"]) {
        position: absolute;
        top: -3px;
        right: -3px;
      }
      :host([rtl]) .icon ::slotted(*[slot="badge"]) {
        right: initial;
        left: -3px;
      }
      .info {
        min-width: 0;
        width: 100%;
        display: flex;
        flex-direction: column;
      }
      .container.vertical {
        flex-direction: column;
      }
      .container.vertical .info {
        text-align: center;
      }
    `,Q("src/shared/state-item.ts")]}};s([k()],$9.prototype,"appearance",2),$9=s([w("island-state-item")],$9)});function P8(r,e){let t=e&&e.cache?e.cache:xh,C=e&&e.serializer?e.serializer:vh;return(e&&e.strategy?e.strategy:Ah)(r,{cache:t,serializer:C})}function uh(r){return r==null||typeof r=="number"||typeof r=="boolean"}function rL(r,e,t,C){let i=uh(C)?C:t(C),o=e.get(i);return typeof o>"u"&&(o=r.call(this,C),e.set(i,o)),o}function CL(r,e,t){let C=Array.prototype.slice.call(arguments,3),i=t(C),o=e.get(i);return typeof o>"u"&&(o=r.apply(this,C),e.set(i,o)),o}function Wr(r,e,t,C,i){return t.bind(e,r,C,i)}function Ah(r,e){let t=r.length===1?rL:CL;return Wr(r,this,t,e.cache.create(),e.serializer)}function hh(r,e){return Wr(r,this,CL,e.cache.create(),e.serializer)}function fh(r,e){return Wr(r,this,rL,e.cache.create(),e.serializer)}var vh,gh,xh,B8,iL=d(()=>{vh=function(){return JSON.stringify(arguments)},gh=class{constructor(){this.cache=Object.create(null)}get(r){return this.cache[r]}set(r,e){this.cache[r]=e}},xh={create:function(){return new gh}},B8={variadic:hh,monadic:fh}});function VL(r){let e={};return r.replace(bh,t=>{let C=t.length;switch(t[0]){case"G":e.era=C===4?"long":C===5?"narrow":"short";break;case"y":e.year=C===2?"2-digit":"numeric";break;case"Y":case"u":case"U":case"r":throw new RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");case"q":case"Q":throw new RangeError("`q/Q` (quarter) patterns are not supported");case"M":case"L":e.month=["numeric","2-digit","short","long","narrow"][C-1];break;case"w":case"W":throw new RangeError("`w/W` (week) patterns are not supported");case"d":e.day=["numeric","2-digit"][C-1];break;case"D":case"F":case"g":throw new RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");case"E":e.weekday=C===4?"long":C===5?"narrow":"short";break;case"e":if(C<4)throw new RangeError("`e..eee` (weekday) patterns are not supported");e.weekday=["short","long","narrow","short"][C-3];break;case"c":if(C<4)throw new RangeError("`c..ccc` (weekday) patterns are not supported");e.weekday=["short","long","narrow","short"][C-3];break;case"a":e.hour12=!0;break;case"b":case"B":throw new RangeError("`b/B` (period) patterns are not supported, use `a` instead");case"h":e.hourCycle="h12",e.hour=["numeric","2-digit"][C-1];break;case"H":e.hourCycle="h23",e.hour=["numeric","2-digit"][C-1];break;case"K":e.hourCycle="h11",e.hour=["numeric","2-digit"][C-1];break;case"k":e.hourCycle="h24",e.hour=["numeric","2-digit"][C-1];break;case"j":case"J":case"C":throw new RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");case"m":e.minute=["numeric","2-digit"][C-1];break;case"s":e.second=["numeric","2-digit"][C-1];break;case"S":case"A":throw new RangeError("`S/A` (second) patterns are not supported, use `s` instead");case"z":e.timeZoneName=C<4?"short":"long";break;case"Z":case"O":case"v":case"V":case"X":case"x":throw new RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead")}return""}),e}function nL(r){if(r.length===0)throw new Error("Number skeleton cannot be empty");let e=r.split(_h).filter(C=>C.length>0),t=[];for(let C of e){let i=C.split("/");if(i.length===0)throw new Error("Invalid number skeleton");let[o,...H]=i;for(let V of H)if(V.length===0)throw new Error("Invalid number skeleton");t.push({stem:o,options:H})}return t}function Sh(r){return r.replace(/^(.*?)-/,"")}function HL(r){let e={};return r[r.length-1]==="r"?e.roundingPriority="morePrecision":r[r.length-1]==="s"&&(e.roundingPriority="lessPrecision"),r.replace(LL,function(t,C,i){return typeof i!="string"?(e.minimumSignificantDigits=C.length,e.maximumSignificantDigits=C.length):i==="+"?e.minimumSignificantDigits=C.length:C[0]==="#"?e.maximumSignificantDigits=C.length:(e.minimumSignificantDigits=C.length,e.maximumSignificantDigits=C.length+(typeof i=="string"?i.length:0)),""}),e}function lL(r){switch(r){case"sign-auto":return{signDisplay:"auto"};case"sign-accounting":case"()":return{currencySign:"accounting"};case"sign-always":case"+!":return{signDisplay:"always"};case"sign-accounting-always":case"()!":return{signDisplay:"always",currencySign:"accounting"};case"sign-except-zero":case"+?":return{signDisplay:"exceptZero"};case"sign-accounting-except-zero":case"()?":return{signDisplay:"exceptZero",currencySign:"accounting"};case"sign-never":case"+_":return{signDisplay:"never"}}}function Zh(r){let e;if(r[0]==="E"&&r[1]==="E"?(e={notation:"engineering"},r=r.slice(2)):r[0]==="E"&&(e={notation:"scientific"},r=r.slice(1)),e){let t=r.slice(0,2);if(t==="+!"?(e.signDisplay="always",r=r.slice(2)):t==="+?"&&(e.signDisplay="exceptZero",r=r.slice(2)),!sL.test(r))throw new Error("Malformed concise eng/scientific notation");e.minimumIntegerDigits=r.length}return e}function aL(r){let e={},t=lL(r);return t||e}function ML(r){let e={};for(let t of r){switch(t.stem){case"percent":case"%":e.style="percent";continue;case"%x100":e.style="percent",e.scale=100;continue;case"currency":e.style="currency",e.currency=t.options[0];continue;case"group-off":case",_":e.useGrouping=!1;continue;case"precision-integer":case".":e.maximumFractionDigits=0;continue;case"measure-unit":case"unit":e.style="unit",e.unit=Sh(t.options[0]);continue;case"compact-short":case"K":e.notation="compact",e.compactDisplay="short";continue;case"compact-long":case"KK":e.notation="compact",e.compactDisplay="long";continue;case"scientific":e={...e,notation:"scientific",...t.options.reduce((o,H)=>({...o,...aL(H)}),{})};continue;case"engineering":e={...e,notation:"engineering",...t.options.reduce((o,H)=>({...o,...aL(H)}),{})};continue;case"notation-simple":e.notation="standard";continue;case"unit-width-narrow":e.currencyDisplay="narrowSymbol",e.unitDisplay="narrow";continue;case"unit-width-short":e.currencyDisplay="code",e.unitDisplay="short";continue;case"unit-width-full-name":e.currencyDisplay="name",e.unitDisplay="long";continue;case"unit-width-iso-code":e.currencyDisplay="symbol";continue;case"scale":e.scale=parseFloat(t.options[0]);continue;case"rounding-mode-floor":e.roundingMode="floor";continue;case"rounding-mode-ceiling":e.roundingMode="ceil";continue;case"rounding-mode-down":e.roundingMode="trunc";continue;case"rounding-mode-up":e.roundingMode="expand";continue;case"rounding-mode-half-even":e.roundingMode="halfEven";continue;case"rounding-mode-half-down":e.roundingMode="halfTrunc";continue;case"rounding-mode-half-up":e.roundingMode="halfExpand";continue;case"integer-width":if(t.options.length>1)throw new RangeError("integer-width stems only accept a single optional option");t.options[0].replace(yh,function(o,H,V,n,L,M){if(H)e.minimumIntegerDigits=V.length;else{if(n&&L)throw new Error("We currently do not support maximum integer digits");if(M)throw new Error("We currently do not support exact integer digits")}return""});continue}if(sL.test(t.stem)){e.minimumIntegerDigits=t.stem.length;continue}if(oL.test(t.stem)){if(t.options.length>1)throw new RangeError("Fraction-precision stems only accept a single optional option");t.stem.replace(oL,function(H,V,n,L,M,u){return n==="*"?e.minimumFractionDigits=V.length:L&&L[0]==="#"?e.maximumFractionDigits=L.length:M&&u?(e.minimumFractionDigits=M.length,e.maximumFractionDigits=M.length+u.length):(e.minimumFractionDigits=V.length,e.maximumFractionDigits=V.length),""});let o=t.options[0];o==="w"?e={...e,trailingZeroDisplay:"stripIfInteger"}:o&&(e={...e,...HL(o)});continue}if(LL.test(t.stem)){e={...e,...HL(t.stem)};continue}let C=lL(t.stem);C&&(e={...e,...C});let i=Zh(t.stem);i&&(e={...e,...i})}return e}var bh,_h,oL,LL,yh,sL,cL=d(()=>{bh=/(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;_h=/[\t-\r \x85\u200E\u200F\u2028\u2029]/i;oL=/^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g,LL=/^(@+)?(\+|#+)?[rs]?$/g,yh=/(\*)(0+)|(#+)(0+)|(0+)/g,sL=/^(0+)$/});function Yr(r){return r.type===0}function mL(r){return r.type===1}function qr(r){return r.type===2}function Xr(r){return r.type===3}function Qr(r){return r.type===4}function Jr(r){return r.type===5}function eC(r){return r.type===6}function uL(r){return r.type===7}function tC(r){return r.type===8}function rC(r){return!!(r&&typeof r=="object"&&r.type===0)}function $8(r){return!!(r&&typeof r=="object"&&r.type===1)}function kh(r,e){let t="";for(let C=0;C<r.length;C++){let i=r.charAt(C);if(i==="j"){let o=0;for(;C+1<r.length&&r.charAt(C+1)===i;)o++,C++;let H=1+(o&1),V=o<2?1:3+(o>>1),n="a",L=Oh(e);for((L=="H"||L=="k")&&(V=0);V-- >0;)t+=n;for(;H-- >0;)t=L+t}else i==="J"?t+="H":t+=i}return t}function Oh(r){let e=r.hourCycle;if(e===void 0){let i=r;e=i.getHourCycles?.()[0]??i.hourCycles?.[0]}if(e)switch(e){case"h24":return"k";case"h23":return"H";case"h12":return"h";case"h11":return"K";default:throw new Error("Invalid hourCycle")}let t=r.language,C;return t!=="root"&&(C=r.maximize().region),(I9[`${t}-${C}`]||I9[C||""]||I9[t||""]||I9[`${t}-001`]||I9["001"])[0].charAt(0)}function m2(r,e){return{start:r,end:e}}function Dh(r,e){return pL.lastIndex=e,pL.exec(r)[1]??""}function Nh(r){if(r.length===0)return null;let e=1,t=1;for(let C=0;C<r.length;){let i=r.charCodeAt(C);switch(i){case 35:case 39:case 60:case 123:case 125:return null}if(i===10)e++,t=1,C++;else if(t++,i>=55296&&i<=56319&&C+1<r.length){let o=r.charCodeAt(C+1);C+=o>=56320&&o<=57343?2:1}else C++}return{offset:r.length,line:e,column:t}}function jr(r){return r>=97&&r<=122||r>=65&&r<=90}function zh(r){return jr(r)||r===47}function Uh(r){return r===45||r===46||r>=48&&r<=57||r===95||r>=97&&r<=122||r>=65&&r<=90||r==183||r>=192&&r<=214||r>=216&&r<=246||r>=248&&r<=893||r>=895&&r<=8191||r>=8204&&r<=8205||r>=8255&&r<=8256||r>=8304&&r<=8591||r>=11264&&r<=12271||r>=12289&&r<=55295||r>=63744&&r<=64975||r>=65008&&r<=65533||r>=65536&&r<=983039}function Gh(r){return r>=9&&r<=13||r===32||r===133||r>=8206&&r<=8207||r===8232||r===8233}function Kr(r){r.forEach(e=>{if(delete e.location,Jr(e)||eC(e))for(let t in e.options)delete e.options[t].location,Kr(e.options[t].value);else qr(e)&&rC(e.style)||(Xr(e)||Qr(e))&&$8(e.style)?delete e.style.location:tC(e)&&Kr(e.children)})}function hL(r,e={}){e={shouldParseSkeletons:!0,requiresOtherClause:!0,...e};let t=new Fh(r,e).parse();if(t.err){let C=SyntaxError(wh[t.err.kind]);throw C.location=t.err.location,C.originalMessage=t.err.message,C}return e?.captureLocation||Kr(t.val),t.val}var wh,AL,I9,Eh,Th,Rh,Ph,Bh,dL,$h,Ih,pL,Fh,fL=d(()=>{cL();wh=(function(r){return r[r.EXPECT_ARGUMENT_CLOSING_BRACE=1]="EXPECT_ARGUMENT_CLOSING_BRACE",r[r.EMPTY_ARGUMENT=2]="EMPTY_ARGUMENT",r[r.MALFORMED_ARGUMENT=3]="MALFORMED_ARGUMENT",r[r.EXPECT_ARGUMENT_TYPE=4]="EXPECT_ARGUMENT_TYPE",r[r.INVALID_ARGUMENT_TYPE=5]="INVALID_ARGUMENT_TYPE",r[r.EXPECT_ARGUMENT_STYLE=6]="EXPECT_ARGUMENT_STYLE",r[r.INVALID_NUMBER_SKELETON=7]="INVALID_NUMBER_SKELETON",r[r.INVALID_DATE_TIME_SKELETON=8]="INVALID_DATE_TIME_SKELETON",r[r.EXPECT_NUMBER_SKELETON=9]="EXPECT_NUMBER_SKELETON",r[r.EXPECT_DATE_TIME_SKELETON=10]="EXPECT_DATE_TIME_SKELETON",r[r.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE=11]="UNCLOSED_QUOTE_IN_ARGUMENT_STYLE",r[r.EXPECT_SELECT_ARGUMENT_OPTIONS=12]="EXPECT_SELECT_ARGUMENT_OPTIONS",r[r.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE=13]="EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE",r[r.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE=14]="INVALID_PLURAL_ARGUMENT_OFFSET_VALUE",r[r.EXPECT_SELECT_ARGUMENT_SELECTOR=15]="EXPECT_SELECT_ARGUMENT_SELECTOR",r[r.EXPECT_PLURAL_ARGUMENT_SELECTOR=16]="EXPECT_PLURAL_ARGUMENT_SELECTOR",r[r.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT=17]="EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT",r[r.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT=18]="EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT",r[r.INVALID_PLURAL_ARGUMENT_SELECTOR=19]="INVALID_PLURAL_ARGUMENT_SELECTOR",r[r.DUPLICATE_PLURAL_ARGUMENT_SELECTOR=20]="DUPLICATE_PLURAL_ARGUMENT_SELECTOR",r[r.DUPLICATE_SELECT_ARGUMENT_SELECTOR=21]="DUPLICATE_SELECT_ARGUMENT_SELECTOR",r[r.MISSING_OTHER_CLAUSE=22]="MISSING_OTHER_CLAUSE",r[r.INVALID_TAG=23]="INVALID_TAG",r[r.INVALID_TAG_NAME=25]="INVALID_TAG_NAME",r[r.UNMATCHED_CLOSING_TAG=26]="UNMATCHED_CLOSING_TAG",r[r.UNCLOSED_TAG=27]="UNCLOSED_TAG",r})({});AL=/[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/,I9={"001":["H","h"],419:["h","H","hB","hb"],AC:["H","h","hb","hB"],AD:["H","hB"],AE:["h","hB","hb","H"],AF:["H","hb","hB","h"],AG:["h","hb","H","hB"],AI:["H","h","hb","hB"],AL:["h","H","hB"],AM:["H","hB"],AO:["H","hB"],AR:["h","H","hB","hb"],AS:["h","H"],AT:["H","hB"],AU:["h","hb","H","hB"],AW:["H","hB"],AX:["H"],AZ:["H","hB","h"],BA:["H","hB","h"],BB:["h","hb","H","hB"],BD:["h","hB","H"],BE:["H","hB"],BF:["H","hB"],BG:["H","hB","h"],BH:["h","hB","hb","H"],BI:["H","h"],BJ:["H","hB"],BL:["H","hB"],BM:["h","hb","H","hB"],BN:["hb","hB","h","H"],BO:["h","H","hB","hb"],BQ:["H"],BR:["H","hB"],BS:["h","hb","H","hB"],BT:["h","H"],BW:["H","h","hb","hB"],BY:["H","h"],BZ:["H","h","hb","hB"],CA:["h","hb","H","hB"],CC:["H","h","hb","hB"],CD:["hB","H"],CF:["H","h","hB"],CG:["H","hB"],CH:["H","hB","h"],CI:["H","hB"],CK:["H","h","hb","hB"],CL:["h","H","hB","hb"],CM:["H","h","hB"],CN:["H","hB","hb","h"],CO:["h","H","hB","hb"],CP:["H"],CR:["h","H","hB","hb"],CU:["h","H","hB","hb"],CV:["H","hB"],CW:["H","hB"],CX:["H","h","hb","hB"],CY:["h","H","hb","hB"],CZ:["H"],DE:["H","hB"],DG:["H","h","hb","hB"],DJ:["h","H"],DK:["H"],DM:["h","hb","H","hB"],DO:["h","H","hB","hb"],DZ:["h","hB","hb","H"],EA:["H","h","hB","hb"],EC:["h","H","hB","hb"],EE:["H","hB"],EG:["h","hB","hb","H"],EH:["h","hB","hb","H"],ER:["h","H"],ES:["H","hB","h","hb"],ET:["hB","hb","h","H"],FI:["H"],FJ:["h","hb","H","hB"],FK:["H","h","hb","hB"],FM:["h","hb","H","hB"],FO:["H","h"],FR:["H","hB"],GA:["H","hB"],GB:["H","h","hb","hB"],GD:["h","hb","H","hB"],GE:["H","hB","h"],GF:["H","hB"],GG:["H","h","hb","hB"],GH:["h","H"],GI:["H","h","hb","hB"],GL:["H","h"],GM:["h","hb","H","hB"],GN:["H","hB"],GP:["H","hB"],GQ:["H","hB","h","hb"],GR:["h","H","hb","hB"],GS:["H","h","hb","hB"],GT:["h","H","hB","hb"],GU:["h","hb","H","hB"],GW:["H","hB"],GY:["h","hb","H","hB"],HK:["h","hB","hb","H"],HN:["h","H","hB","hb"],HR:["H","hB"],HU:["H","h"],IC:["H","h","hB","hb"],ID:["H"],IE:["H","h","hb","hB"],IL:["H","hB"],IM:["H","h","hb","hB"],IN:["h","H"],IO:["H","h","hb","hB"],IQ:["h","hB","hb","H"],IR:["hB","H"],IS:["H"],IT:["H","hB"],JE:["H","h","hb","hB"],JM:["h","hb","H","hB"],JO:["h","hB","hb","H"],JP:["H","K","h"],KE:["hB","hb","H","h"],KG:["H","h","hB","hb"],KH:["hB","h","H","hb"],KI:["h","hb","H","hB"],KM:["H","h","hB","hb"],KN:["h","hb","H","hB"],KP:["h","H","hB","hb"],KR:["h","H","hB","hb"],KW:["h","hB","hb","H"],KY:["h","hb","H","hB"],KZ:["H","hB"],LA:["H","hb","hB","h"],LB:["h","hB","hb","H"],LC:["h","hb","H","hB"],LI:["H","hB","h"],LK:["H","h","hB","hb"],LR:["h","hb","H","hB"],LS:["h","H"],LT:["H","h","hb","hB"],LU:["H","h","hB"],LV:["H","hB","hb","h"],LY:["h","hB","hb","H"],MA:["H","h","hB","hb"],MC:["H","hB"],MD:["H","hB"],ME:["H","hB","h"],MF:["H","hB"],MG:["H","h"],MH:["h","hb","H","hB"],MK:["H","h","hb","hB"],ML:["H"],MM:["hB","hb","H","h"],MN:["H","h","hb","hB"],MO:["h","hB","hb","H"],MP:["h","hb","H","hB"],MQ:["H","hB"],MR:["h","hB","hb","H"],MS:["H","h","hb","hB"],MT:["H","h"],MU:["H","h"],MV:["H","h"],MW:["h","hb","H","hB"],MX:["h","H","hB","hb"],MY:["hb","hB","h","H"],MZ:["H","hB"],NA:["h","H","hB","hb"],NC:["H","hB"],NE:["H"],NF:["H","h","hb","hB"],NG:["H","h","hb","hB"],NI:["h","H","hB","hb"],NL:["H","hB"],NO:["H","h"],NP:["H","h","hB"],NR:["H","h","hb","hB"],NU:["H","h","hb","hB"],NZ:["h","hb","H","hB"],OM:["h","hB","hb","H"],PA:["h","H","hB","hb"],PE:["h","H","hB","hb"],PF:["H","h","hB"],PG:["h","H"],PH:["h","hB","hb","H"],PK:["h","hB","H"],PL:["H","h"],PM:["H","hB"],PN:["H","h","hb","hB"],PR:["h","H","hB","hb"],PS:["h","hB","hb","H"],PT:["H","hB"],PW:["h","H"],PY:["h","H","hB","hb"],QA:["h","hB","hb","H"],RE:["H","hB"],RO:["H","hB"],RS:["H","hB","h"],RU:["H"],RW:["H","h"],SA:["h","hB","hb","H"],SB:["h","hb","H","hB"],SC:["H","h","hB"],SD:["h","hB","hb","H"],SE:["H"],SG:["h","hb","H","hB"],SH:["H","h","hb","hB"],SI:["H","hB"],SJ:["H"],SK:["H"],SL:["h","hb","H","hB"],SM:["H","h","hB"],SN:["H","h","hB"],SO:["h","H"],SR:["H","hB"],SS:["h","hb","H","hB"],ST:["H","hB"],SV:["h","H","hB","hb"],SX:["H","h","hb","hB"],SY:["h","hB","hb","H"],SZ:["h","hb","H","hB"],TA:["H","h","hb","hB"],TC:["h","hb","H","hB"],TD:["h","H","hB"],TF:["H","h","hB"],TG:["H","hB"],TH:["H","h"],TJ:["H","h"],TL:["H","hB","hb","h"],TM:["H","h"],TN:["h","hB","hb","H"],TO:["h","H"],TR:["H","hB"],TT:["h","hb","H","hB"],TW:["hB","hb","h","H"],TZ:["hB","hb","H","h"],UA:["H","hB","h"],UG:["hB","hb","H","h"],UM:["h","hb","H","hB"],US:["h","hb","H","hB"],UY:["h","H","hB","hb"],UZ:["H","hB","h"],VA:["H","h","hB"],VC:["h","hb","H","hB"],VE:["h","H","hB","hb"],VG:["h","hb","H","hB"],VI:["h","hb","H","hB"],VN:["H","h"],VU:["h","H"],WF:["H","hB"],WS:["h","H"],XK:["H","hB","h"],YE:["h","hB","hb","H"],YT:["H","hB"],ZA:["H","h","hb","hB"],ZM:["h","hb","H","hB"],ZW:["H","h"],"af-ZA":["H","h","hB","hb"],"ar-001":["h","hB","hb","H"],"ca-ES":["H","h","hB"],"en-001":["h","hb","H","hB"],"en-HK":["h","hb","H","hB"],"en-IL":["H","h","hb","hB"],"en-MY":["h","hb","H","hB"],"es-BR":["H","h","hB","hb"],"es-ES":["H","h","hB","hb"],"es-GQ":["H","h","hB","hb"],"fr-CA":["H","h","hB"],"gl-ES":["H","h","hB"],"gu-IN":["hB","hb","h","H"],"hi-IN":["hB","h","H"],"it-CH":["H","h","hB"],"it-IT":["H","h","hB"],"kn-IN":["hB","h","H"],"ku-SY":["H","hB"],"ml-IN":["hB","h","H"],"mr-IN":["hB","hb","h","H"],"pa-IN":["hB","hb","h","H"],"ta-IN":["hB","h","hb","H"],"te-IN":["hB","h","H"],"zu-ZA":["H","hB","hb","h"]};Eh=new RegExp(`^${AL.source}*`),Th=new RegExp(`${AL.source}*$`);Rh=!!Object.fromEntries,Ph=!!String.prototype.trimStart,Bh=!!String.prototype.trimEnd,dL=Rh?Object.fromEntries:function(e){let t={};for(let[C,i]of e)t[C]=i;return t},$h=Ph?function(e){return e.trimStart()}:function(e){return e.replace(Eh,"")},Ih=Bh?function(e){return e.trimEnd()}:function(e){return e.replace(Th,"")},pL=new RegExp("([^\\p{White_Space}\\p{Pattern_Syntax}]*)","yu");Fh=class{constructor(r,e={}){this.message=r,this.position={offset:0,line:1,column:1},this.ignoreTag=!!e.ignoreTag,this.locale=e.locale,this.requiresOtherClause=!!e.requiresOtherClause,this.shouldParseSkeletons=!!e.shouldParseSkeletons}parse(){if(this.offset()!==0)throw Error("parser can only be used once");if(this.message.length>0){let r=this.message.charCodeAt(0);if(r!==35&&r!==39&&r!==60&&r!==123&&r!==125){let e=Nh(this.message);if(e){let t=this.clonePosition();return this.position=e,{val:[{type:0,value:this.message,location:m2(t,this.clonePosition())}],err:null}}}}return this.parseMessage(0,"",!1)}parseMessage(r,e,t){let C=[];for(;!this.isEOF();){let i=this.char();if(i===123){let o=this.parseArgument(r,t);if(o.err)return o;C.push(o.val)}else{if(i===125&&r>0)break;if(i===35&&(e==="plural"||e==="selectordinal")){let o=this.clonePosition();this.bump(),C.push({type:7,location:m2(o,this.clonePosition())})}else if(i===60&&!this.ignoreTag&&this.peek()===47){if(t)break;return this.error(26,m2(this.clonePosition(),this.clonePosition()))}else if(i===60&&!this.ignoreTag&&jr(this.peek()||0)){let o=this.parseTag(r,e);if(o.err)return o;C.push(o.val)}else{let o=this.parseLiteral(r,e);if(o.err)return o;C.push(o.val)}}}return{val:C,err:null}}parseTag(r,e){let t=this.clonePosition();this.bump();let C=this.parseTagName();if(this.bumpSpace(),this.bumpIf("/>"))return{val:{type:0,value:`<${C}/>`,location:m2(t,this.clonePosition())},err:null};if(this.bumpIf(">")){let i=this.parseMessage(r+1,e,!0);if(i.err)return i;let o=i.val,H=this.clonePosition();if(this.bumpIf("</")){if(this.isEOF()||!jr(this.char()))return this.error(23,m2(H,this.clonePosition()));let V=this.clonePosition();return C!==this.parseTagName()?this.error(26,m2(V,this.clonePosition())):(this.bumpSpace(),this.bumpIf(">")?{val:{type:8,value:C,children:o,location:m2(t,this.clonePosition())},err:null}:this.error(23,m2(H,this.clonePosition())))}else return this.error(27,m2(t,this.clonePosition()))}else return this.error(23,m2(t,this.clonePosition()))}parseTagName(){let r=this.offset();for(this.bump();!this.isEOF()&&Uh(this.char());)this.bump();return this.message.slice(r,this.offset())}parseLiteral(r,e){let t=this.clonePosition(),C="";for(;;){let o=this.tryParseQuote(e);if(o){C+=o;continue}let H=this.tryParseUnquoted(r,e);if(H){C+=H;continue}let V=this.tryParseLeftAngleBracket();if(V){C+=V;continue}break}let i=m2(t,this.clonePosition());return{val:{type:0,value:C,location:i},err:null}}tryParseLeftAngleBracket(){return!this.isEOF()&&this.char()===60&&(this.ignoreTag||!zh(this.peek()||0))?(this.bump(),"<"):null}tryParseQuote(r){if(this.isEOF()||this.char()!==39)return null;switch(this.peek()){case 39:return this.bump(),this.bump(),"'";case 123:case 60:case 62:case 125:break;case 35:if(r==="plural"||r==="selectordinal")break;return null;default:return null}this.bump();let e=[this.char()];for(this.bump();!this.isEOF();){let t=this.char();if(t===39)if(this.peek()===39)e.push(39),this.bump();else{this.bump();break}else e.push(t);this.bump()}return String.fromCodePoint(...e)}tryParseUnquoted(r,e){if(this.isEOF())return null;let t=this.char();return t===60||t===123||t===35&&(e==="plural"||e==="selectordinal")||t===125&&r>0?null:(this.bump(),String.fromCodePoint(t))}parseArgument(r,e){let t=this.clonePosition();if(this.bump(),this.bumpSpace(),this.isEOF())return this.error(1,m2(t,this.clonePosition()));if(this.char()===125)return this.bump(),this.error(2,m2(t,this.clonePosition()));let C=this.parseIdentifierIfPossible().value;if(!C)return this.error(3,m2(t,this.clonePosition()));if(this.bumpSpace(),this.isEOF())return this.error(1,m2(t,this.clonePosition()));switch(this.char()){case 125:return this.bump(),{val:{type:1,value:C,location:m2(t,this.clonePosition())},err:null};case 44:return this.bump(),this.bumpSpace(),this.isEOF()?this.error(1,m2(t,this.clonePosition())):this.parseArgumentOptions(r,e,C,t);default:return this.error(3,m2(t,this.clonePosition()))}}parseIdentifierIfPossible(){let r=this.clonePosition(),e=this.offset(),t=Dh(this.message,e),C=e+t.length;return this.bumpTo(C),{value:t,location:m2(r,this.clonePosition())}}parseArgumentOptions(r,e,t,C){let i=this.clonePosition(),o=this.parseIdentifierIfPossible().value,H=this.clonePosition();switch(o){case"":return this.error(4,m2(i,H));case"number":case"date":case"time":{this.bumpSpace();let V=null;if(this.bumpIf(",")){this.bumpSpace();let M=this.clonePosition(),u=this.parseSimpleArgStyleIfPossible();if(u.err)return u;let f=Ih(u.val);if(f.length===0)return this.error(6,m2(this.clonePosition(),this.clonePosition()));V={style:f,styleLocation:m2(M,this.clonePosition())}}let n=this.tryParseArgumentClose(C);if(n.err)return n;let L=m2(C,this.clonePosition());if(V&&V.style.startsWith("::")){let M=$h(V.style.slice(2));if(o==="number"){let u=this.parseNumberSkeletonFromString(M,V.styleLocation);return u.err?u:{val:{type:2,value:t,location:L,style:u.val},err:null}}else{if(M.length===0)return this.error(10,L);let u=M;this.locale&&(u=kh(M,this.locale));let f={type:1,pattern:u,location:V.styleLocation,parsedOptions:this.shouldParseSkeletons?VL(u):{}};return{val:{type:o==="date"?3:4,value:t,location:L,style:f},err:null}}}return{val:{type:o==="number"?2:o==="date"?3:4,value:t,location:L,style:V?.style??null},err:null}}case"plural":case"selectordinal":case"select":{let V=this.clonePosition();if(this.bumpSpace(),!this.bumpIf(","))return this.error(12,m2(V,{...V}));this.bumpSpace();let n=this.parseIdentifierIfPossible(),L=0;if(o!=="select"&&n.value==="offset"){if(!this.bumpIf(":"))return this.error(13,m2(this.clonePosition(),this.clonePosition()));this.bumpSpace();let E=this.tryParseDecimalInteger(13,14);if(E.err)return E;this.bumpSpace(),n=this.parseIdentifierIfPossible(),L=E.val}let M=this.tryParsePluralOrSelectOptions(r,o,e,n);if(M.err)return M;let u=this.tryParseArgumentClose(C);if(u.err)return u;let f=m2(C,this.clonePosition());return o==="select"?{val:{type:5,value:t,options:dL(M.val),location:f},err:null}:{val:{type:6,value:t,options:dL(M.val),offset:L,pluralType:o==="plural"?"cardinal":"ordinal",location:f},err:null}}default:return this.error(5,m2(i,H))}}tryParseArgumentClose(r){return this.isEOF()||this.char()!==125?this.error(1,m2(r,this.clonePosition())):(this.bump(),{val:!0,err:null})}parseSimpleArgStyleIfPossible(){let r=0,e=this.clonePosition();for(;!this.isEOF();)switch(this.char()){case 39:{this.bump();let t=this.clonePosition();if(!this.bumpUntil("'"))return this.error(11,m2(t,this.clonePosition()));this.bump();break}case 123:r+=1,this.bump();break;case 125:if(r>0)r-=1;else return{val:this.message.slice(e.offset,this.offset()),err:null};break;default:this.bump()}return{val:this.message.slice(e.offset,this.offset()),err:null}}parseNumberSkeletonFromString(r,e){let t=[];try{t=nL(r)}catch{return this.error(7,e)}return{val:{type:0,tokens:t,location:e,parsedOptions:this.shouldParseSkeletons?ML(t):{}},err:null}}tryParsePluralOrSelectOptions(r,e,t,C){let i=!1,o=[],H=new Set,{value:V,location:n}=C;for(;;){if(V.length===0){let f=this.clonePosition();if(e!=="select"&&this.bumpIf("=")){let E=this.tryParseDecimalInteger(16,19);if(E.err)return E;n=m2(f,this.clonePosition()),V=this.message.slice(f.offset,this.offset())}else break}if(H.has(V))return this.error(e==="select"?21:20,n);V==="other"&&(i=!0),this.bumpSpace();let L=this.clonePosition();if(!this.bumpIf("{"))return this.error(e==="select"?17:18,m2(this.clonePosition(),this.clonePosition()));let M=this.parseMessage(r+1,e,t);if(M.err)return M;let u=this.tryParseArgumentClose(L);if(u.err)return u;o.push([V,{value:M.val,location:m2(L,this.clonePosition())}]),H.add(V),this.bumpSpace(),{value:V,location:n}=this.parseIdentifierIfPossible()}return o.length===0?this.error(e==="select"?15:16,m2(this.clonePosition(),this.clonePosition())):this.requiresOtherClause&&!i?this.error(22,m2(this.clonePosition(),this.clonePosition())):{val:o,err:null}}tryParseDecimalInteger(r,e){let t=1,C=this.clonePosition();this.bumpIf("+")||this.bumpIf("-")&&(t=-1);let i=!1,o=0;for(;!this.isEOF();){let V=this.char();if(V>=48&&V<=57)i=!0,o=o*10+(V-48),this.bump();else break}let H=m2(C,this.clonePosition());return i?(o*=t,Number.isSafeInteger(o)?{val:o,err:null}:this.error(e,H)):this.error(r,H)}offset(){return this.position.offset}isEOF(){return this.offset()===this.message.length}clonePosition(){return{offset:this.position.offset,line:this.position.line,column:this.position.column}}char(){let r=this.position.offset;if(r>=this.message.length)throw Error("out of bound");let e=this.message.codePointAt(r);if(e===void 0)throw Error(`Offset ${r} is at invalid UTF-16 code unit boundary`);return e}error(r,e){return{val:null,err:{kind:r,message:this.message,location:e}}}bump(){if(this.isEOF())return;let r=this.char();r===10?(this.position.line+=1,this.position.column=1,this.position.offset+=1):(this.position.column+=1,this.position.offset+=r<65536?1:2)}bumpIf(r){if(this.message.startsWith(r,this.offset())){for(let e=0;e<r.length;e++)this.bump();return!0}return!1}bumpUntil(r){let e=this.offset(),t=this.message.indexOf(r,e);return t>=0?(this.bumpTo(t),!0):(this.bumpTo(this.message.length),!1)}bumpTo(r){if(this.offset()>r)throw Error(`targetOffset ${r} must be greater than or equal to the current offset ${this.offset()}`);for(r=Math.min(r,this.message.length);;){let e=this.offset();if(e===r)break;if(e>r)throw Error(`targetOffset ${r} is at invalid UTF-16 code unit boundary`);if(this.bump(),this.isEOF())break}}bumpSpace(){for(;!this.isEOF()&&Gh(this.char());)this.bump()}peek(){if(this.isEOF())return null;let r=this.char(),e=this.offset();return this.message.charCodeAt(e+(r>=65536?2:1))??null}}});function Kh(r){return r.length<2?r:r.reduce((e,t)=>{let C=e[e.length-1];return!C||C.type!==0||t.type!==0?e.push(t):C.value+=t.value,e},[])}function Yh(r){return typeof r=="function"}function I8(r,e,t,C,i,o,H){if(r.length===1&&Yr(r[0]))return[{type:0,value:r[0].value}];let V=[];for(let n of r){if(Yr(n)){V.push({type:0,value:n.value});continue}if(uL(n)){typeof o=="number"&&V.push({type:0,value:t.getNumberFormat(e).format(o)});continue}let{value:L}=n;if(!(i&&L in i))throw new jh(L,H);let M=i[L];if(mL(n)){(!M||typeof M=="string"||typeof M=="number"||typeof M=="bigint")&&(M=typeof M=="string"||typeof M=="number"||typeof M=="bigint"?String(M):""),V.push({type:typeof M=="string"?0:1,value:M});continue}if(Xr(n)){let u=typeof n.style=="string"?C.date[n.style]:$8(n.style)?n.style.parsedOptions:void 0;V.push({type:0,value:t.getDateTimeFormat(e,u).format(M)});continue}if(Qr(n)){let u=typeof n.style=="string"?C.time[n.style]:$8(n.style)?n.style.parsedOptions:C.time.medium;V.push({type:0,value:t.getDateTimeFormat(e,u).format(M)});continue}if(qr(n)){let u=typeof n.style=="string"?C.number[n.style]:rC(n.style)?n.style.parsedOptions:void 0;if(u&&u.scale){let f=u.scale||1;if(typeof M=="bigint"){if(!Number.isInteger(f))throw new TypeError(`Cannot apply fractional scale ${f} to bigint value. Scale must be an integer when formatting bigint.`);M=M*BigInt(f)}else M=M*f}V.push({type:0,value:t.getNumberFormat(e,u).format(M)});continue}if(tC(n)){let{children:u,value:f}=n,E=i[f];if(!Yh(E))throw new Wh(f,"function",H);let S=E(I8(u,e,t,C,i,o).map(B=>B.value));Array.isArray(S)||(S=[S]),V.push(...S.map(B=>({type:typeof B=="string"?0:1,value:B})))}if(Jr(n)){let u=M,f=(Object.prototype.hasOwnProperty.call(n.options,u)?n.options[u]:void 0)||n.options.other;if(!f)throw new vL(n.value,M,Object.keys(n.options),H);V.push(...I8(f.value,e,t,C,i));continue}if(eC(n)){let u=`=${M}`,f=Object.prototype.hasOwnProperty.call(n.options,u)?n.options[u]:void 0;if(!f){if(!Intl.PluralRules)throw new D8(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`,"MISSING_INTL_API",H);let S=typeof M=="bigint"?Number(M):M,B=t.getPluralRules(e,{type:n.pluralType}).select(S-(n.offset||0));f=(Object.prototype.hasOwnProperty.call(n.options,B)?n.options[B]:void 0)||n.options.other}if(!f)throw new vL(n.value,M,Object.keys(n.options),H);let E=typeof M=="bigint"?Number(M):M;V.push(...I8(f.value,e,t,C,i,E-(n.offset||0)));continue}}return Kh(V)}function qh(r,e){return e?{...r,...e,...Object.keys(r).reduce((t,C)=>(t[C]={...r[C],...e[C]},t),{})}:r}function Xh(r,e){return e?Object.keys(r).reduce((t,C)=>(t[C]=qh(r[C],e[C]),t),{...r}):r}function CC(r){return{create(){return{get(e){return r[e]},set(e,t){r[e]=t}}}}}function Qh(r={number:{},dateTime:{},pluralRules:{}}){return{getNumberFormat:P8((...e)=>new Intl.NumberFormat(...e),{cache:CC(r.number),strategy:B8.variadic}),getDateTimeFormat:P8((...e)=>new Intl.DateTimeFormat(...e),{cache:CC(r.dateTime),strategy:B8.variadic}),getPluralRules:P8((...e)=>new Intl.PluralRules(...e),{cache:CC(r.pluralRules),strategy:B8.variadic})}}var D8,vL,Wh,jh,y5,gL,xL=d(()=>{iL();fL();D8=class extends Error{constructor(r,e,t){super(r),this.code=e,this.originalMessage=t}toString(){return`[formatjs Error: ${this.code}] ${this.message}`}},vL=class extends D8{constructor(r,e,t,C){super(`Invalid values for "${r}": "${e}". Options are "${Object.keys(t).join('", "')}"`,"INVALID_VALUE",C)}},Wh=class extends D8{constructor(r,e,t){super(`Value for "${r}" must be of type ${e}`,"INVALID_VALUE",t)}},jh=class extends D8{constructor(r,e){super(`The intl string context variable "${r}" was not provided to the string "${e}"`,"MISSING_VALUE",e)}};gL=(y5=class{constructor(e,t=y5.defaultLocale,C,i){if(this.formatterCache={number:{},dateTime:{},pluralRules:{}},this.format=o=>{let H=this.formatToParts(o);if(H.length===1)return H[0].value;let V=H.reduce((n,L)=>(!n.length||L.type!==0||typeof n[n.length-1]!="string"?n.push(L.value):n[n.length-1]+=L.value,n),[]);return V.length<=1?V[0]||"":V},this.formatToParts=o=>I8(this.ast,this.locales,this.formatters,this.formats,o,void 0,this.message),this.resolvedOptions=()=>({locale:this.resolvedLocale?.toString()||Intl.NumberFormat.supportedLocalesOf(this.locales)[0]}),this.getAst=()=>this.ast,this.locales=t,this.resolvedLocale=y5.resolveLocale(t),typeof e=="string"){if(this.message=e,!y5.__parse)throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");let{...o}=i||{};this.ast=y5.__parse(e,{...o,locale:this.resolvedLocale})}else this.ast=e;if(!Array.isArray(this.ast))throw new TypeError("A message must be provided as a String or AST.");this.formats=Xh(y5.formats,C),this.formatters=i&&i.formatters||Qh(this.formatterCache)}static get defaultLocale(){return y5.memoizedDefaultLocale||(y5.memoizedDefaultLocale=new Intl.NumberFormat().resolvedOptions().locale),y5.memoizedDefaultLocale}},y5.memoizedDefaultLocale=null,y5.resolveLocale=e=>{if(typeof Intl.Locale>"u")return;let t=Intl.NumberFormat.supportedLocalesOf(e);return t.length>0?new Intl.Locale(t[0]):new Intl.Locale(typeof e=="string"?e:e[0])},y5.__parse=hL,y5.formats={number:{integer:{maximumFractionDigits:0},currency:{style:"currency"},percent:{style:"percent"}},date:{short:{month:"numeric",day:"numeric",year:"2-digit"},medium:{month:"short",day:"numeric",year:"numeric"},long:{month:"long",day:"numeric",year:"numeric"},full:{weekday:"long",month:"long",day:"numeric",year:"numeric"}},time:{short:{hour:"numeric",minute:"numeric"},medium:{hour:"numeric",minute:"numeric",second:"numeric"},long:{hour:"numeric",minute:"numeric",second:"numeric",timeZoneName:"short"},full:{hour:"numeric",minute:"numeric",second:"numeric",timeZoneName:"short"}}},y5)});var iC={};Z1(iC,{card:()=>Jh,default:()=>tf,editor:()=>ef});var Jh,ef,tf,bL=d(()=>{Jh={not_found:"\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0627\u0644\u0643\u064A\u0627\u0646"},ef={card:{chips:{alignment:"\u0645\u062D\u0627\u0630\u0627\u0629"},climate:{hvac_modes:"\u0623\u0648\u0636\u0627\u0639 HVAC",show_temperature_control:"\u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u062F\u0631\u062C\u0629 \u0627\u0644\u062D\u0631\u0627\u0631\u0629\u061F"},cover:{show_buttons_control:"\u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u062A\u062D\u0643\u0645\u061F",show_position_control:"\u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0627\u0644\u0645\u0648\u0642\u0639\u061F",show_tilt_position_control:"\u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0627\u0644\u0625\u0645\u0627\u0644\u0629\u061F"},empty:{no_config_options:"\u0644\u0627 \u062A\u062D\u062A\u0648\u064A \u0647\u0630\u0647 \u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u0639\u0644\u0649 \u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0643\u0648\u064A\u0646."},fan:{show_direction_control:"\u0627\u0644\u062A\u062D\u0643\u0645 \u0628\u0627\u0644\u0625\u062A\u062C\u0627\u0647\u061F",show_oscillate_control:"\u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0627\u0644\u062A\u0630\u0628\u0630\u0628\u061F",show_percentage_control:"\u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0627\u0644\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0626\u0648\u064A\u0629\u061F"},generic:{collapsible_controls:"\u062A\u0635\u063A\u064A\u0631 \u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u062A\u062D\u0643\u0645 \u0639\u0646\u062F \u0627\u0644\u0625\u064A\u0642\u0627\u0641",color:"\u0627\u0644\u0644\u0648\u0646",content_info:"\u0627\u0644\u0645\u062D\u062A\u0648\u0649",fill_container:"\u0645\u0644\u0626 \u0627\u0644\u062D\u0627\u0648\u064A\u0629",icon_animation:"\u062A\u062D\u0631\u064A\u0643 \u0627\u0644\u0631\u0645\u0632 \u0639\u0646\u062F\u0645\u0627 \u064A\u0643\u0648\u0646 \u0646\u0634\u0637\u064B\u0627\u061F",icon_color:"\u0644\u0648\u0646 \u0627\u0644\u0623\u064A\u0642\u0648\u0646\u0629",icon_type:"\u0646\u0648\u0639 \u0627\u0644\u0623\u064A\u0642\u0648\u0646\u0629",layout:"\u0627\u0644\u062A\u062E\u0637\u064A\u0637",primary_info:"\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629",secondary_info:"\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0641\u0631\u0639\u064A\u0629",use_entity_picture:"\u0627\u0633\u062A\u062E\u062F\u0645 \u0635\u0648\u0631\u0629 \u0627\u0644\u0643\u064A\u0627\u0646\u061F"},humidifier:{show_target_humidity_control:"\u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0627\u0644\u0631\u0637\u0648\u0628\u0629\u061F?"},light:{incompatible_controls:"\u0642\u062F \u0644\u0627 \u064A\u062A\u0645 \u0639\u0631\u0636 \u0628\u0639\u0636 \u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u062A\u062D\u0643\u0645 \u0625\u0630\u0627 \u0643\u0627\u0646 \u0627\u0644\u0636\u0648\u0621 \u0627\u0644\u062E\u0627\u0635 \u0628\u0643 \u0644\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u064A\u0632\u0629.",show_brightness_control:"\u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0627\u0644\u0633\u0637\u0648\u0639\u061F",show_color_control:"\u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0627\u0644\u0644\u0648\u0646\u061F",show_color_temp_control:"\u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u062F\u0631\u062C\u0629 \u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0644\u0648\u0646\u061F",use_light_color:"\u0627\u0633\u062A\u062E\u062F\u0645 \u0644\u0648\u0646 \u0641\u0627\u062A\u062D"},lock:{lock:"\u0645\u0642\u0641\u0644",open:"\u0645\u0641\u062A\u0648\u062D",unlock:"\u0625\u0644\u063A\u0627\u0621 \u0642\u0641\u0644"},"media-player":{media_controls:"\u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0627\u0644\u0648\u0633\u0627\u0626\u0637",media_controls_list:{next:"\u0627\u0644\u062A\u0627\u0644\u064A",on_off:"\u062A\u0634\u063A\u064A\u0644/\u0625\u064A\u0642\u0627\u0641",play_pause_stop:"\u062A\u0634\u063A\u064A\u0644/\u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A/\u0625\u064A\u0642\u0627\u0641",previous:"\u0627\u0644\u0633\u0627\u0628\u0642",repeat:"\u0648\u0636\u0639 \u0627\u0644\u062A\u0643\u0631\u0627\u0631",shuffle:"\u062E\u0644\u0637"},show_volume_level:"\u0625\u0638\u0647\u0627\u0631 \u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0635\u0648\u062A",use_media_artwork:"\u0627\u0633\u062A\u062E\u062F\u0645 \u0635\u0648\u0631\u0629 \u0627\u0644\u0648\u0633\u0627\u0626\u0637",use_media_info:"\u0627\u0633\u062A\u062E\u062F\u0645 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0648\u0633\u0627\u0626\u0637",volume_controls:"\u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0627\u0644\u0635\u0648\u062A",volume_controls_list:{volume_buttons:"\u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u0635\u0648\u062A",volume_mute:"\u0643\u062A\u0645",volume_set:"\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0635\u0648\u062A"}},number:{display_mode:"\u0648\u0636\u0639 \u0627\u0644\u0639\u0631\u0636",display_mode_list:{buttons:"\u0627\u0644\u0623\u0632\u0631\u0627\u0631",default:"\u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A(\u0633\u062D\u0628)",slider:"\u0633\u062D\u0628"}},template:{badge_color:"\u0644\u0648\u0646 \u0627\u0644\u0634\u0627\u0631\u0629",badge_icon:"\u0623\u064A\u0642\u0648\u0646\u0629 \u0627\u0644\u0634\u0627\u0631\u0629",content:"\u0627\u0644\u0645\u062D\u062A\u0648\u0649",entity_extra:"\u062A\u0633\u062A\u062E\u062F\u0645 \u0641\u064A \u0627\u0644\u0642\u0648\u0627\u0644\u0628 \u0648\u0627\u0644\u0625\u062C\u0631\u0627\u0621\u0627\u062A",label:"\u0627\u0644\u062A\u0633\u0645\u064A\u0629",multiline_secondary:"\u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0623\u0633\u0637\u0631 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629\u061F",picture:"\u0635\u0648\u0631\u0629 (\u0633\u062A\u062D\u0644 \u0645\u062D\u0644 \u0627\u0644\u0623\u064A\u0642\u0648\u0646\u0629)",primary:"\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629",secondary:"\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629"},title:{subtitle:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0641\u0631\u0639\u064A",subtitle_tap_action:"\u0625\u062C\u0631\u0627\u0621 \u0627\u0644\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0641\u0631\u0639\u064A",title:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",title_tap_action:"\u0625\u062C\u0631\u0627\u0621 \u0627\u0644\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0644\u0639\u0646\u0648\u0627\u0646"},update:{show_buttons_control:"\u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u062A\u062D\u0643\u0645\u061F"},vacuum:{commands:"\u0627\u0644\u0627\u0648\u0627\u0645\u0631",commands_list:{on_off:"\u062A\u0634\u063A\u064A\u0644/\u0625\u064A\u0642\u0627\u0641"}},weather:{show_conditions:"\u0627\u0644\u0623\u062D\u0648\u0627\u0644 \u0627\u0644\u062C\u0648\u064A\u0629\u061F",show_temperature:"\u0627\u0644\u0637\u0642\u0633\u061F"}},chip:{"chip-picker":{add:"\u0623\u0636\u0641 \u0631\u0642\u0627\u0642\u0629",chips:"\u0631\u0642\u0627\u0642\u0627\u062A",clear:"\u0645\u0633\u062D",edit:"\u062A\u0639\u062F\u064A\u0644",select:"\u0627\u062E\u062A\u0631 \u0627\u0644\u0631\u0642\u0627\u0642\u0629",types:{action:"\u0625\u062C\u0631\u0627\u0621","alarm-control-panel":"\u062A\u0646\u0628\u064A\u0647",back:"\u0631\u062C\u0648\u0639",conditional:"\u0645\u0634\u0631\u0648\u0637",entity:"\u0627\u0644\u0643\u064A\u0627\u0646",light:"\u0645\u0638\u064A\u0621",menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629",quickbar:"\u062A\u0628\u0648\u064A\u0628 \u0633\u0631\u064A\u0639",spacer:"\u0645\u0633\u0627\u062D\u0629",template:"\u0642\u0627\u0644\u0628",weather:"\u0627\u0644\u0637\u0642\u0633"}},conditional:{chip:"\u0631\u0642\u0627\u0642\u0629"},sub_element_editor:{title:"\u0645\u062D\u0631\u0631 \u0627\u0644\u0631\u0642\u0627\u0642\u0629"}},form:{alignment_picker:{values:{center:"\u062A\u0648\u0633\u064A\u0637",default:"\u0627\u0644\u0645\u062D\u0627\u0630\u0627\u0629 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629",end:"\u0646\u0647\u0627\u064A\u0629",justify:"\u0645\u0633\u0627\u0648\u0627\u0629",start:"\u0628\u062F\u0627\u064A\u0629"}},color_picker:{values:{default:"\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0625\u0641\u062A\u0631\u0627\u0636\u064A"}},icon_type_picker:{values:{default:"\u0627\u0644\u0646\u0648\u0639 \u0627\u0641\u062A\u0631\u0627\u0636\u064A","entity-picture":"\u0635\u0648\u0631\u0629 \u0627\u0644\u0643\u064A\u0627\u0646",icon:"\u0623\u064A\u0642\u0648\u0646\u0629",none:"\u0644\u0627 \u0634\u0626"}},info_picker:{values:{default:"\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629","last-changed":"\u0622\u062E\u0631 \u062A\u063A\u064A\u064A\u0631","last-updated":"\u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B",name:"\u0627\u0644\u0625\u0633\u0645",none:"\u0644\u0627 \u0634\u0626",state:"\u0627\u0644\u062D\u0627\u0644\u0629"}},layout_picker:{values:{default:"\u062A\u062E\u0637\u064A\u0637 \u0627\u0641\u062A\u0631\u0627\u0636\u064A",horizontal:"\u062A\u062E\u0637\u064A\u0637 \u0623\u0641\u0642\u064A",vertical:"\u062A\u062E\u0637\u064A\u0637 \u0631\u0623\u0633\u064A"}}}},tf={card:Jh,editor:ef}});var HC={};Z1(HC,{default:()=>Cf,editor:()=>rf});var rf,Cf,SL=d(()=>{rf={card:{chips:{alignment:"\u041F\u043E\u0434\u0440\u0430\u0432\u043D\u044F\u0432\u0430\u043D\u0435"},climate:{hvac_modes:"HVAC \u0420\u0435\u0436\u0438\u043C\u0438",show_temperature_control:"\u041A\u043E\u043D\u0442\u0440\u043E\u043B \u043D\u0430 \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430\u0442\u0430?"},cover:{show_buttons_control:"\u041A\u043E\u043D\u0442\u0440\u043E\u043B\u043D\u0438 \u0431\u0443\u0442\u043E\u043D\u0438?",show_position_control:"\u041A\u043E\u043D\u0442\u0440\u043E\u043B \u043D\u0430 \u043F\u043E\u0437\u0438\u0446\u0438\u044F\u0442\u0430?",show_tilt_position_control:"\u041A\u043E\u043D\u0442\u0440\u043E\u043B \u043D\u0430 \u043D\u0430\u043A\u043B\u043E\u043D\u0430?"},fan:{show_oscillate_control:"\u041A\u043E\u043D\u0442\u0440\u043E\u043B \u043D\u0430 \u0442\u0440\u0435\u043F\u0442\u0435\u043D\u0435\u0442\u043E?",show_percentage_control:"\u041F\u0440\u043E\u0446\u0435\u043D\u0442\u043E\u0432 \u043A\u043E\u043D\u0442\u0440\u043E\u043B?"},generic:{collapsible_controls:"\u0421\u0432\u0438\u0439 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u0438\u0442\u0435 \u043F\u0440\u0438 \u0438\u0437\u043A\u043B\u044E\u0447\u0435\u043D",content_info:"\u0421\u044A\u0434\u044A\u0440\u0436\u0430\u043D\u0438\u0435",fill_container:"\u0418\u0437\u043F\u044A\u043B\u0432\u0430\u043D\u0435 \u043D\u0430 \u043A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440\u0430",icon_animation:"\u0410\u043D\u0438\u043C\u0438\u0440\u0430\u0439 \u0438\u043A\u043E\u043D\u0430\u0442\u0430 \u043F\u0440\u0438 \u0430\u043A\u0442\u0438\u0432\u0435\u043D?",icon_color:"\u0426\u0432\u044F\u0442 \u043D\u0430 \u0438\u043A\u043E\u043D\u0430",icon_type:"\u0422\u0438\u043F \u043D\u0430 \u0438\u043A\u043E\u043D\u0430",layout:"\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",primary_info:"\u041F\u044A\u0440\u0432\u043E\u0441\u0442\u0435\u043F\u0435\u043D\u043D\u0430 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F",secondary_info:"\u0412\u0442\u043E\u0440\u043E\u0441\u0442\u0435\u043F\u0435\u043D\u043D\u0430 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F",use_entity_picture:"\u0418\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439 \u0441\u043D\u0438\u043C\u043A\u0430\u0442\u0430 \u043D\u0430 \u043E\u0431\u0435\u043A\u0442\u0430?"},humidifier:{show_target_humidity_control:"\u041A\u043E\u043D\u0442\u0440\u043E\u043B \u043D\u0430 \u0432\u043B\u0430\u0436\u043D\u043E\u0441\u0442\u0442\u0430?"},light:{incompatible_controls:"\u041D\u044F\u043A\u043E\u0438 \u043E\u043F\u0446\u0438\u0438 \u043C\u043E\u0433\u0430\u0442 \u0434\u0430 \u0431\u044A\u0434\u0430\u0442 \u0441\u043A\u0440\u0438\u0442\u0438 \u043F\u0440\u0438 \u0443\u0441\u043B\u043E\u0432\u0438\u0435 \u0447\u0435 \u043E\u0441\u0432\u0435\u0442\u0438\u0442\u0435\u043B\u043D\u043E\u0442\u043E \u0442\u044F\u043B\u043E \u043D\u0435 \u043F\u043E\u0434\u0434\u044A\u0440\u0436\u0430 \u0444\u0443\u043D\u0446\u0438\u044F\u0442\u0430.",show_brightness_control:"\u041A\u043E\u043D\u0442\u0440\u043E\u043B \u043D\u0430 \u044F\u0440\u043A\u043E\u0441\u0442\u0442\u0430?",show_color_control:"\u041A\u043E\u043D\u0442\u0440\u043E\u043B \u043D\u0430 \u0446\u0432\u0435\u0442\u0430?",show_color_temp_control:"\u041A\u043E\u043D\u0442\u0440\u043E\u043B \u043D\u0430 \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430\u0442\u0430?",use_light_color:"\u0418\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439 \u0446\u0432\u0435\u0442\u0430 \u043D\u0430 \u0441\u0432\u0435\u0442\u043B\u0438\u043D\u0430\u0442\u0430"},lock:{lock:"\u0417\u0430\u043A\u043B\u044E\u0447\u0435\u043D",open:"\u041E\u0442\u0432\u043E\u0440\u0435\u043D",unlock:"\u041E\u0442\u043A\u043B\u044E\u0447\u0435\u043D"},"media-player":{media_controls:"\u041A\u043E\u043D\u0442\u0440\u043E\u043B \u043D\u0430 \u041C\u0435\u0434\u0438\u0430\u0442\u0430",media_controls_list:{next:"\u0421\u043B\u0435\u0434\u0432\u0430\u0449",on_off:"\u0412\u043A\u043B./\u0418\u0437\u043A\u043B.",play_pause_stop:"\u041F\u0443\u0441\u043D\u0438/\u043F\u0430\u0443\u0437\u0430/\u0441\u0442\u043E\u043F",previous:"\u041F\u0440\u0435\u0434\u0438\u0448\u0435\u043D",repeat:"\u041F\u043E\u0432\u0442\u0430\u0440\u044F\u043D\u0435",shuffle:"\u0420\u0430\u0437\u0431\u044A\u0440\u043A\u0430\u043D\u043E"},show_volume_level:"\u041F\u043E\u043A\u0430\u0436\u0438 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u0430 \u0437\u0430 \u0437\u0432\u0443\u043A",use_media_artwork:"\u0418\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439 \u0432\u0438\u0437\u0443\u0430\u043B\u043D\u0438\u0442\u0435 \u0434\u0435\u0442\u0430\u0439\u043B\u0438 \u043E\u0442 \u043C\u0435\u0434\u0438\u044F\u0442\u0430",use_media_info:"\u0418\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u043E\u0442 \u043C\u0435\u0434\u0438\u044F\u0442\u0430",volume_controls:"\u041A\u043E\u043D\u0442\u0440\u043E\u043B \u043D\u0430 \u0437\u0432\u0443\u043A\u0430",volume_controls_list:{volume_buttons:"\u0411\u0443\u0442\u043E\u043D\u0438 \u0437\u0430 \u0437\u0432\u0443\u043A",volume_mute:"\u0417\u0430\u0433\u043B\u0443\u0448\u0438",volume_set:"\u041D\u0438\u0432\u043E \u043D\u0430 \u0437\u0432\u0443\u043A\u0430"}},template:{badge_color:"\u0426\u0432\u044F\u0442 \u043D\u0430 \u0437\u043D\u0430\u0447\u043A\u0430",badge_icon:"\u0418\u043A\u043E\u043D\u0430 \u043D\u0430 \u0437\u043D\u0430\u0447\u043A\u0430",content:"\u0421\u044A\u0434\u044A\u0440\u0436\u0430\u043D\u0438\u0435",entity_extra:"\u0418\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u043D \u0432 \u0448\u0430\u0431\u043B\u043E\u043D\u0438 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F",multiline_secondary:"\u041C\u043D\u043E\u0433\u043E-\u0440\u0435\u0434\u043E\u0432\u0430 \u0432\u0442\u043E\u0440\u043E\u0441\u0442\u0435\u043F\u0435\u043D\u043D\u0430 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F?",picture:"\u041A\u0430\u0440\u0442\u0438\u043D\u0430 (\u0449\u0435 \u0437\u0430\u043C\u0435\u043D\u0438 \u0438\u043A\u043E\u043D\u0430\u0442\u0430)",primary:"\u041F\u044A\u0440\u0432\u043E\u0441\u0442\u0435\u043F\u0435\u043D\u043D\u0430 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F",secondary:"\u0412\u0442\u043E\u0440\u043E\u0441\u0442\u0435\u043F\u0435\u043D\u043D\u0430 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F"},title:{subtitle:"\u041F\u043E\u0434\u0437\u0430\u0433\u043B\u0430\u0432\u0438\u0435",title:"\u0417\u0430\u0433\u043B\u0430\u0432\u0438\u0435"},update:{show_buttons_control:"\u041A\u043E\u043D\u0442\u0440\u043E\u043B\u043D\u0438 \u0431\u0443\u0442\u043E\u043D\u0438?"},vacuum:{commands:"\u041A\u043E\u043D\u0430\u0434\u0438",commands_list:{on_off:"\u0412\u043A\u043B./\u0418\u0437\u043A\u043B."}},weather:{show_conditions:"\u0423\u0441\u043B\u043E\u0432\u0438\u044F?",show_temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430?"}},chip:{"chip-picker":{add:"\u0414\u043E\u0431\u0430\u0432\u0438 \u0447\u0438\u043F",chips:"\u0427\u0438\u043F\u043E\u0432\u0435",clear:"\u0418\u0437\u0447\u0438\u0441\u0442\u0438",edit:"\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u0430\u0439",select:"\u0418\u0437\u0431\u0435\u0440\u0438 \u0447\u0438\u043F",types:{action:"\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F","alarm-control-panel":"\u0410\u043B\u0430\u0440\u043C\u0430",back:"\u041D\u0430\u0437\u0430\u0434",conditional:"\u0423\u0441\u043B\u043E\u0432\u043D\u0438",entity:"\u041E\u0431\u0435\u043A\u0442",light:"\u041E\u0441\u0432\u0435\u0442\u043B\u0435\u043D\u0438\u0435",menu:"\u041C\u0435\u043D\u044E",template:"\u0428\u0430\u0431\u043B\u043E\u043D",weather:"\u0412\u0440\u0435\u043C\u0435"}},conditional:{chip:"\u0427\u0438\u043F"},sub_element_editor:{title:"\u0427\u0438\u043F \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440"}},form:{alignment_picker:{values:{center:"\u0426\u0435\u043D\u0442\u044A\u0440",default:"\u041E\u0441\u043D\u043E\u0432\u043D\u043E \u043F\u043E\u0434\u0440\u0430\u0432\u043D\u044F\u0432\u0430\u043D\u0435",end:"\u041A\u0440\u0430\u0439",justify:"\u041F\u043E\u0434\u0440\u0430\u0432\u043D\u0435\u043D",start:"\u0421\u0442\u0430\u0440\u0442"}},color_picker:{values:{default:"\u041E\u0441\u043D\u043E\u0432\u0435\u043D \u0446\u0432\u044F\u0442"}},icon_type_picker:{values:{default:"\u041E\u0441\u043D\u043E\u0432\u0435\u043D \u0442\u0438\u043F","entity-picture":"\u041A\u0430\u0440\u0442\u0438\u043D\u0430 \u043D\u0430 \u043E\u0431\u0435\u043A\u0442\u0430",icon:"\u0418\u043A\u043E\u043D\u0430",none:"\u041B\u0438\u043F\u0441\u0432\u0430"}},info_picker:{values:{default:"\u041E\u0441\u043D\u043E\u0432\u043D\u0430 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F","last-changed":"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u043E \u041F\u0440\u043E\u043C\u0435\u043D\u0435\u043D","last-updated":"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u043E \u0410\u043A\u0442\u0443\u0430\u043B\u0438\u0437\u0438\u0440\u0430\u043D",name:"\u0418\u043C\u0435",none:"\u041B\u0438\u043F\u0441\u0432\u0430",state:"\u0421\u044A\u0441\u0442\u043E\u044F\u043D\u0438\u0435"}},layout_picker:{values:{default:"\u041E\u0441\u043D\u043E\u0432\u043D\u043E \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",horizontal:"\u0425\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u043D\u043E \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",vertical:"\u0412\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u043D\u043E \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435"}}}},Cf={editor:rf}});var aC={};Z1(aC,{card:()=>of,default:()=>af,editor:()=>Hf});var of,Hf,af,yL=d(()=>{of={not_found:"No s'ha trobat l'entitat"},Hf={card:{chips:{alignment:"Alineaci\xF3"},climate:{hvac_modes:"Modes HVAC",show_temperature_control:"Control de temperatura?"},cover:{show_buttons_control:"Botons de control?",show_position_control:"Control de posici\xF3?",show_tilt_position_control:"Control d'inclinaci\xF3?"},fan:{show_oscillate_control:"Control d'oscil\xB7laci\xF3?",show_percentage_control:"Control de percentatge?"},generic:{collapsible_controls:"Amaga els controls en desactivar",color:"Color",content_info:"Contingut",fill_container:"Emplena el contenidor",icon_animation:"Animar icona en activar?",icon_color:"Color d'icona",icon_type:"Tipus d'icona",layout:"Distribuci\xF3",primary_info:"Informaci\xF3 primaria",secondary_info:"Informaci\xF3 secundaria",use_entity_picture:"Fer servir la imatge de l'entitat?"},humidifier:{show_target_humidity_control:"Control d'humitat?"},light:{incompatible_controls:"Alguns controls no es mostraran si l'entitat no suporta eixa funci\xF3.",show_brightness_control:"Control de brillantor?",show_color_control:"Control de color?",show_color_temp_control:"Control de la temperatura del color?",use_light_color:"Fes servir el color del llum"},lock:{lock:"Bloqueja",open:"Obri",unlock:"Desbloqueja"},"media-player":{media_controls:"Controls multim\xE8dia",media_controls_list:{next:"Pista seg\xFCent",on_off:"Engegar/Apagar",play_pause_stop:"Reprodu\xEFr/Pausar/Detindre",previous:"Pista anterior",repeat:"Mode de repetici\xF3",shuffle:"Mesclar"},show_volume_level:"Mostra el nivell de volum",use_media_artwork:"Fes servir l'art multim\xE8dia",use_media_info:"Empra la informaci\xF3 multim\xE8dia",volume_controls:"Controls de volum",volume_controls_list:{volume_buttons:"Botons de volum",volume_mute:"Silenci",volume_set:"Nivell de volum"}},number:{display_mode:"Mode de visualitzaci\xF3",display_mode_list:{buttons:"Botons",default:"Per defecte (lliscant)",slider:"Lliscant"}},template:{badge_color:"Color de la ins\xEDgnia",badge_icon:"Icona de la ins\xEDgnia",content:"Contingut",entity_extra:"Utilitzats en plantilles i accions",label:"Etiqueta",multiline_secondary:"Secundaria en varies l\xEDnies?",picture:"Imatge (reempla\xE7ar\xE0 la icona)",primary:"Informaci\xF3 primaria",secondary:"Informaci\xF3 secundaria"},title:{subtitle:"Subt\xEDtol",subtitle_tap_action:"Acci\xF3 en tocar el subt\xEDtol",title:"T\xEDtol",title_tap_action:"Acci\xF3 en tocar el t\xEDtol"},update:{show_buttons_control:"Botons de control?"},vacuum:{commands:"Comandaments",commands_list:{on_off:"Engegar/Apagar"}},weather:{show_conditions:"Condicions?",show_temperature:"Temperatura?"}},chip:{"chip-picker":{add:"Afegir xip",chips:"Xips",clear:"Buidar",edit:"Editar",select:"Seleccionar chip",types:{action:"Acci\xF3","alarm-control-panel":"Alarma",back:"Tornar",conditional:"Condicional",entity:"Entitat",light:"Llum",menu:"Men\xFA",spacer:"Espai",template:"Plantilla",weather:"Oratge"}},conditional:{chip:"Xip"},sub_element_editor:{title:"Editor de xips"}},form:{alignment_picker:{values:{center:"Centre",default:"Alineaci\xF3 per defecte",end:"Final",justify:"Justifica",start:"Inici"}},color_picker:{values:{default:"Color per defecte"}},icon_type_picker:{values:{default:"Tipus per defecte","entity-picture":"Entitat d'imatge",icon:"Icona",none:"Cap"}},info_picker:{values:{default:"Informaci\xF3 per defecte","last-changed":"\xDAltim Canvi","last-updated":"\xDAltima Actualitzaci\xF3",name:"Nom",none:"Cap",state:"Estat"}},layout_picker:{values:{default:"Distribuci\xF3 per defecte",horizontal:"Distribuci\xF3 horitzontal",vertical:"Distribuci\xF3 vertical"}}}},af={card:of,editor:Hf}});var nC={};Z1(nC,{card:()=>Vf,default:()=>Lf,editor:()=>nf});var Vf,nf,Lf,ZL=d(()=>{Vf={not_found:"Entita nebyla nalezena"},nf={card:{chips:{alignment:"Zarovn\xE1n\xED"},climate:{hvac_modes:"Re\u017Eimy HVAC",show_temperature_control:"Ovl\xE1d\xE1n\xED teploty?"},cover:{show_buttons_control:"Zobrazit ovl\xE1dac\xED tla\u010D\xEDtka?",show_position_control:"Zobrazit ovl\xE1d\xE1n\xED polohy?",show_tilt_position_control:"Zobrazit ovl\xE1d\xE1n\xED n\xE1klonu?"},fan:{show_oscillate_control:"Ovl\xE1d\xE1n\xED oscilaceM",show_percentage_control:"Ovl\xE1d\xE1n\xED v procentech?"},generic:{collapsible_controls:"Pokud je vypnuto, skr\xFDt ovl\xE1dac\xED prvky",content_info:"Obsah",fill_container:"Vyplnit prostor",icon_animation:"Pokud je aktivn\xED, animovat ikonu?",icon_color:"Barva ikony",icon_type:"Typ ikony",layout:"Rozlo\u017Een\xED",primary_info:"Prim\xE1rn\xED informace",secondary_info:"Sekund\xE1rn\xED informace",use_entity_picture:"Pou\u017E\xEDt ikonu entity?"},humidifier:{show_target_humidity_control:"Ovl\xE1d\xE1n\xED vlhkosti?"},light:{incompatible_controls:"N\u011Bkter\xE9 ovl\xE1dac\xED prvky se nemus\xED zobrazit, pokud va\u0161e sv\u011Btlo tuto funkci nepodporuje.",show_brightness_control:"Ovl\xE1d\xE1n\xED jasu?",show_color_control:"Ovl\xE1d\xE1n\xED barvy sv\u011Btla?",show_color_temp_control:"Ovl\xE1d\xE1n\xED teploty sv\u011Btla?",use_light_color:"Ikona podle barvy sv\u011Btla?"},lock:{lock:"Zam\u010Deno",open:"Otev\u0159eno",unlock:"Odem\u010Deno"},"media-player":{media_controls:"Ovl\xE1d\xE1n\xED m\xE9di\xED",media_controls_list:{next:"Dal\u0161\xED stopa",on_off:"Zapnout/Vypnout",play_pause_stop:"P\u0159ehr\xE1t/Pauza/Zastavit",previous:"P\u0159edchoz\xED stopa",repeat:"Re\u017Eim opakov\xE1n\xED",shuffle:"Zam\xEDchat"},show_volume_level:"Zobrazit \xFArove\u0148 hlasitosti",use_media_artwork:"Pou\u017E\xEDt artwork z m\xE9dia",use_media_info:"Pou\u017E\xEDt informace z m\xE9dia",volume_controls:"Ovl\xE1d\xE1n\xED hlasitosti",volume_controls_list:{volume_buttons:"Tla\u010D\xEDtka hlasitosti",volume_mute:"Ztlumit",volume_set:"\xDArove\u0148 hlasitosti"}},number:{display_mode:"Re\u017Eim zobrazen\xED",display_mode_list:{buttons:"Tla\u010D\xEDtka",default:"V\xFDchoz\xED (posuvn\xEDk)",slider:"Posuvn\xEDk"}},template:{badge_color:"Barva odznaku",badge_icon:"Ikona odznaku",content:"Obsah",entity_extra:"Pou\u017Eito v \u0161ablon\xE1ch a akc\xEDch",multiline_secondary:"V\xEDce\u0159\xE1dkov\xE1 sekund\xE1rn\xED informace?",picture:"Obr\xE1zek (nahrad\xED ikonu)",primary:"Prim\xE1rn\xED informace",secondary:"Sekund\xE1rn\xED informace"},title:{subtitle:"Popis",subtitle_tap_action:"Akce p\u0159i klepnut\xED na popis",title:"Nadpis",title_tap_action:"Akce p\u0159i klepnut\xED na nadpis"},update:{show_buttons_control:"Zobrazit ovl\xE1dac\xED tla\u010D\xEDtka?"},vacuum:{commands:"P\u0159\xEDkazy",commands_list:{on_off:"Zapnout/Vypnout"}},weather:{show_conditions:"Zobrazit podm\xEDnky?",show_temperature:"Zobrazit teplotu?"}},chip:{"chip-picker":{add:"P\u0159idat tla\u010D\xEDtko",chips:"Tla\u010D\xEDtka",clear:"Vymazat",edit:"Upravit",select:"Vybrat tla\u010D\xEDtko",types:{action:"Akce","alarm-control-panel":"Alarm",back:"Zp\u011Bt",conditional:"Podm\xEDnka",entity:"Entita",light:"Sv\u011Btlo",menu:"Menu",spacer:"Mezera",template:"\u0160ablona",weather:"Po\u010Das\xED"}},conditional:{chip:"Tla\u010D\xEDtko"},sub_element_editor:{title:"Editor tla\u010D\xEDtek"}},form:{alignment_picker:{values:{center:"Na st\u0159ed",default:"V\xFDchoz\xED zarovn\xE1n\xED",end:"Na konec",justify:"Do bloku",start:"Na za\u010D\xE1tek"}},color_picker:{values:{default:"V\xFDchoz\xED barva"}},icon_type_picker:{values:{default:"V\xFDchoz\xED typ","entity-picture":"Ikona entity",icon:"Ikona",none:"Nic"}},info_picker:{values:{default:"V\xFDchoz\xED informace","last-changed":"Posledn\xED zm\u011Bna","last-updated":"Posledn\xED aktualizace",name:"N\xE1zev",none:"Nic",state:"Stav"}},layout_picker:{values:{default:"V\xFDchoz\xED rozlo\u017Een\xED",horizontal:"Vodorovn\xE9 rozlo\u017Een\xED",vertical:"Svisl\xE9 rozlo\u017Een\xED"}}}},Lf={card:Vf,editor:nf}});var sC={};Z1(sC,{card:()=>sf,default:()=>Mf,editor:()=>lf});var sf,lf,Mf,wL=d(()=>{sf={not_found:"Enhed ikke fundet"},lf={card:{chips:{alignment:"Justering"},climate:{hvac_modes:"HVAC-tilstande",show_temperature_control:"Temperaturkontrol?"},cover:{show_buttons_control:"Betjeningsknapper?",show_position_control:"Positionskontrol?",show_tilt_position_control:"Tiltkontrol?"},fan:{show_oscillate_control:"Oscillationskontrol?",show_percentage_control:"Procentkontrol?"},generic:{collapsible_controls:"Skjul kontroller n\xE5r slukket",color:"Farve",content_info:"Indhold",fill_container:"Fyld container",icon_animation:"Anim\xE9r ikon n\xE5r aktiv?",icon_color:"Ikon farve",icon_type:"Ikon type",layout:"Layout",primary_info:"Prim\xE6r information",secondary_info:"Sekund\xE6r information",use_entity_picture:"Brug enhedsbillede?"},humidifier:{show_target_humidity_control:"Luftfugtighedskontrol?"},light:{incompatible_controls:"Nogle kontroller vises muligvis ikke, hvis dit lys ikke underst\xF8tter funktionen.",show_brightness_control:"Lysstyrkekontrol?",show_color_control:"Farvekontrol?",show_color_temp_control:"Temperaturfarvekontrol?",use_light_color:"Brug lysfarve"},lock:{lock:"L\xE5s",open:"\xC5ben",unlock:"L\xE5s op"},"media-player":{media_controls:"Mediekontrol",media_controls_list:{next:"N\xE6ste nummer",on_off:"T\xE6nd/Sluk",play_pause_stop:"Afspil/Pause/Stop",previous:"Forrige nummer",repeat:"Gentagelsestilstand",shuffle:"Bland"},show_volume_level:"Vis lydstyrke",use_media_artwork:"Brug mediebilleder",use_media_info:"Brug medieinformation",volume_controls:"Lydstyrkekontrol",volume_controls_list:{volume_buttons:"Lydstyrkeknapper",volume_mute:"Lydl\xF8s",volume_set:"Lydstyrke"}},number:{display_mode:"Visningstilstand",display_mode_list:{buttons:"Knapper",default:"Standard (slider)",slider:"Slider"}},template:{badge_color:"Badge farve",badge_icon:"Badge ikon",content:"Indhold",entity_extra:"Anvendes i skabeloner og handlinger",label:"Label",multiline_secondary:"Multi-linje sekund\xE6r?",picture:"Billede (erstatter ikonet)",primary:"Prim\xE6r information",secondary:"Sekund\xE6r information"},title:{subtitle:"Undertitel",subtitle_tap_action:"Undertitel tryk handling",title:"Titel",title_tap_action:"Title tryk handling"},update:{show_buttons_control:"Betjeningsknapper?"},vacuum:{commands:"Kommandoer",commands_list:{on_off:"Sl\xE5 til/fra"}},weather:{show_conditions:"Vejrforhold?",show_temperature:"Temperatur?"}},chip:{"chip-picker":{add:"Tilf\xF8j chip",chips:"Chips",clear:"Nulstil",edit:"Rediger",select:"V\xE6lg chip",types:{action:"Handling","alarm-control-panel":"Alarm",back:"Tilbage",conditional:"Betinget",entity:"Enhed",light:"Lys",menu:"Menu",spacer:"Afstand",template:"Skabelon",weather:"Vejr"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip-editor"}},form:{alignment_picker:{values:{center:"Centrer",default:"Standard justering",end:"Slut",justify:"Lige margener",start:"Start"}},color_picker:{values:{default:"Standardfarve"}},icon_type_picker:{values:{default:"Standard type","entity-picture":"Enhedsbillede",icon:"Ikon",none:"Ingen"}},info_picker:{values:{default:"Standard information","last-changed":"Sidst \xE6ndret","last-updated":"Sidst opdateret",name:"Navn",none:"Ingen",state:"Status"}},layout_picker:{values:{default:"Standard layout",horizontal:"Horisontal layout",vertical:"Vertikal layout"}}}},Mf={card:sf,editor:lf}});var MC={};Z1(MC,{card:()=>cf,default:()=>pf,editor:()=>df});var cf,df,pf,kL=d(()=>{cf={not_found:"Entit\xE4t nicht gefunden"},df={card:{chips:{alignment:"Ausrichtung"},climate:{hvac_modes:"HVAC-Modi",show_temperature_control:"Temperatursteuerung?"},cover:{show_buttons_control:"Schaltfl\xE4chensteuerung?",show_position_control:"Positionssteuerung?",show_tilt_position_control:"Winkelsteuerung?"},empty:{no_config_options:"Diese Karte hat keine Optionen."},fan:{show_direction_control:"Richtungssteuerung?",show_oscillate_control:"Oszillationssteuerung?",show_percentage_control:"Prozentuale Kontrolle?"},generic:{collapsible_controls:"Schieberegler einklappen, wenn aus",color:"Farbe",content_info:"Inhalt",fill_container:"Container ausf\xFCllen",icon_animation:"Icon animieren, wenn aktiv?",icon_color:"Icon-Farbe",icon_type:"Icon-Typ",layout:"Layout",primary_info:"Prim\xE4re Information",secondary_info:"Sekund\xE4re Information",use_entity_picture:"Entit\xE4tsbild verwenden?"},humidifier:{show_target_humidity_control:"Luftfeuchtigkeitssteuerung?"},light:{incompatible_controls:"Einige Steuerelemente werden m\xF6glicherweise nicht angezeigt, wenn Ihr Licht diese Funktion nicht unterst\xFCtzt.",show_brightness_control:"Helligkeitsregelung?",show_color_control:"Farbsteuerung?",show_color_temp_control:"Farbtemperatursteuerung?",use_light_color:"Farbsteuerung verwenden"},lock:{lock:"Verriegeln",open:"\xD6ffnen",unlock:"Entriegeln"},"media-player":{media_controls:"Mediensteuerung",media_controls_list:{next:"N\xE4chster Titel",on_off:"Ein/Aus",play_pause_stop:"Play/Pause/Stop",previous:"Vorheriger Titel",repeat:"Wiederholen",shuffle:"Zuf\xE4llige Wiedergabe"},show_volume_level:"Lautst\xE4rke-Level anzeigen",use_media_artwork:"Mediengrafik verwenden",use_media_info:"Medieninfos verwenden",volume_controls:"Lautst\xE4rkesteuerung",volume_controls_list:{volume_buttons:"Lautst\xE4rke-Buttons",volume_mute:"Stumm",volume_set:"Lautst\xE4rke-Level"}},number:{display_mode:"Anzeigemodus",display_mode_list:{buttons:"Buttons",default:"Standard (Schieberegler)",slider:"Schieberegler"}},template:{badge_color:"Badge-Farbe",badge_icon:"Badge-Icon",content:"Inhalt",entity_extra:"Wird in Vorlagen und Aktionen verwendet",label:"Beschriftung",multiline_secondary:"Mehrzeilig sekund\xE4r?",picture:"Bild (ersetzt das Icon)",primary:"Prim\xE4re Information",secondary:"Sekund\xE4re Information"},title:{subtitle:"Untertitel",subtitle_tap_action:"Untertitel Tipp-Aktion",title:"Titel",title_tap_action:"Titel Tipp-Aktion"},update:{show_buttons_control:"Schaltfl\xE4chensteuerung?"},vacuum:{commands:"Befehle",commands_list:{on_off:"An/Ausschalten"}},weather:{show_conditions:"Bedingungen?",show_temperature:"Temperatur?"}},chip:{"chip-picker":{add:"Chip hinzuf\xFCgen",chips:"Chips",clear:"L\xF6schen",edit:"Editieren",select:"Chip ausw\xE4hlen",types:{action:"Aktion","alarm-control-panel":"Alarm",back:"Zur\xFCck",conditional:"Bedingung",entity:"Entit\xE4t",light:"Licht",menu:"Men\xFC",quickbar:"Quickbar",spacer:"Abstand",template:"Vorlage",weather:"Wetter"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip Editor"}},form:{alignment_picker:{values:{center:"Mitte",default:"Standard",end:"Ende",justify:"Ausrichten",start:"Anfang"}},color_picker:{values:{default:"Standardfarbe"}},icon_type_picker:{values:{default:"Standard-Typ","entity-picture":"Entit\xE4tsbild",icon:"Icon",none:"Keines"}},info_picker:{values:{default:"Standard-Information","last-changed":"Letzte \xC4nderung","last-updated":"Letzte Aktualisierung",name:"Name",none:"Keine",state:"Zustand"}},layout_picker:{values:{default:"Standard-Layout",horizontal:"Horizontales Layout",vertical:"Vertikales Layout"}}}},pf={card:cf,editor:df}});var dC={};Z1(dC,{default:()=>uf,editor:()=>mf});var mf,uf,EL=d(()=>{mf={card:{chips:{alignment:"\u0395\u03C5\u03B8\u03C5\u03B3\u03C1\u03AC\u03BC\u03BC\u03B9\u03C3\u03B7"},cover:{show_buttons_control:"\u0388\u03BB\u03B5\u03B3\u03C7\u03BF\u03C2 \u03BA\u03BF\u03C5\u03BC\u03C0\u03B9\u03CE\u03BD;",show_position_control:"\u0388\u03BB\u03B5\u03B3\u03C7\u03BF\u03C2 \u03B8\u03AD\u03C3\u03B7\u03C2;"},fan:{show_oscillate_control:"\u0388\u03BB\u03B5\u03B3\u03C7\u03BF\u03C2 \u03C4\u03B1\u03BB\u03AC\u03BD\u03C4\u03C9\u03C3\u03B7\u03C2;",show_percentage_control:"\u0388\u03BB\u03B5\u03B3\u03C7\u03BF\u03C2 \u03C0\u03BF\u03C3\u03BF\u03C3\u03C4\u03BF\u03CD;"},generic:{content_info:"\u03A0\u03B5\u03C1\u03B9\u03B5\u03C7\u03CC\u03BC\u03B5\u03BD\u03BF",icon_animation:"\u039A\u03AF\u03BD\u03B7\u03C3\u03B7 \u03B5\u03B9\u03BA\u03BF\u03BD\u03B9\u03B4\u03AF\u03BF\u03C5 \u03CC\u03C4\u03B1\u03BD \u03B5\u03AF\u03BD\u03B1\u03B9 \u03B5\u03BD\u03B5\u03C1\u03B3\u03CC;",icon_color:"\u03A7\u03C1\u03CE\u03BC\u03B1 \u03B5\u03B9\u03BA\u03BF\u03BD\u03B9\u03B4\u03AF\u03BF\u03C5",layout:"\u0394\u03B9\u03AC\u03C4\u03B1\u03BE\u03B7",primary_info:"\u03A0\u03C1\u03C9\u03C4\u03B5\u03CD\u03BF\u03C5\u03C3\u03B5\u03C2 \u03C0\u03BB\u03B7\u03C1\u03BF\u03C6\u03BF\u03C1\u03AF\u03B5\u03C2",secondary_info:"\u0394\u03B5\u03C5\u03C4\u03B5\u03C1\u03B5\u03CD\u03BF\u03C5\u03C3\u03B5\u03C2 \u03C0\u03BB\u03B7\u03C1\u03BF\u03C6\u03BF\u03C1\u03AF\u03B5\u03C2",use_entity_picture:"\u03A7\u03C1\u03AE\u03C3\u03B7 \u03B5\u03B9\u03BA\u03CC\u03BD\u03B1\u03C2 \u03BF\u03BD\u03C4\u03CC\u03C4\u03B7\u03C4\u03B1\u03C2;"},light:{incompatible_controls:"\u039F\u03C1\u03B9\u03C3\u03BC\u03AD\u03BD\u03B1 \u03C3\u03C4\u03BF\u03B9\u03C7\u03B5\u03AF\u03B1 \u03B5\u03BB\u03AD\u03B3\u03C7\u03BF\u03C5 \u03B5\u03BD\u03B4\u03AD\u03C7\u03B5\u03C4\u03B1\u03B9 \u03BD\u03B1 \u03BC\u03B7\u03BD \u03B5\u03BC\u03C6\u03B1\u03BD\u03AF\u03B6\u03BF\u03BD\u03C4\u03B1\u03B9 \u03B5\u03AC\u03BD \u03C4\u03BF \u03C6\u03C9\u03C4\u03B9\u03C3\u03C4\u03B9\u03BA\u03CC \u03C3\u03B1\u03C2 \u03B4\u03B5\u03BD \u03C5\u03C0\u03BF\u03C3\u03C4\u03B7\u03C1\u03AF\u03B6\u03B5\u03B9 \u03C4\u03B7 \u03BB\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1.",show_brightness_control:"\u0388\u03BB\u03B5\u03B3\u03C7\u03BF\u03C2 \u03C6\u03C9\u03C4\u03B5\u03B9\u03BD\u03CC\u03C4\u03B7\u03C4\u03B1\u03C2;",show_color_control:"\u0388\u03BB\u03B5\u03B3\u03C7\u03BF\u03C2 \u03C7\u03C1\u03CE\u03BC\u03B1\u03C4\u03BF\u03C2;",show_color_temp_control:"\u0388\u03BB\u03B5\u03B3\u03C7\u03BF\u03C2 \u03C7\u03C1\u03CE\u03BC\u03B1\u03C4\u03BF\u03C2 \u03B8\u03B5\u03C1\u03BC\u03BF\u03BA\u03C1\u03B1\u03C3\u03AF\u03B1\u03C2;",use_light_color:"\u03A7\u03C1\u03AE\u03C3\u03B7 \u03C7\u03C1\u03CE\u03BC\u03B1\u03C4\u03BF\u03C2 \u03C6\u03C9\u03C4\u03BF\u03C2"},"media-player":{media_controls:"\u0388\u03BB\u03B5\u03B3\u03C7\u03BF\u03C2 \u03C0\u03BF\u03BB\u03C5\u03BC\u03AD\u03C3\u03C9\u03BD",media_controls_list:{next:"\u0395\u03C0\u03CC\u03BC\u03B5\u03BD\u03BF \u03BA\u03BF\u03BC\u03BC\u03AC\u03C4\u03B9",on_off:"\u0395\u03BD\u03B5\u03C1\u03B3\u03BF\u03C0\u03BF\u03AF\u03B7\u03C3\u03B7/\u03B1\u03C0\u03B5\u03BD\u03B5\u03C1\u03B3\u03BF\u03C0\u03BF\u03AF\u03B7\u03C3\u03B7",play_pause_stop:"\u0391\u03BD\u03B1\u03C0\u03B1\u03C1\u03B1\u03B3\u03C9\u03B3\u03AE/\u03C0\u03B1\u03CD\u03C3\u03B7/\u03B4\u03B9\u03B1\u03BA\u03BF\u03C0\u03AE",previous:"\u03A0\u03C1\u03BF\u03B7\u03B3\u03BF\u03CD\u03BC\u03B5\u03BD\u03BF \u03BA\u03BF\u03BC\u03BC\u03AC\u03C4\u03B9",repeat:"\u039B\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1 \u03B5\u03C0\u03B1\u03BD\u03AC\u03BB\u03B7\u03C8\u03B7\u03C2",shuffle:"\u03A4\u03C5\u03C7\u03B1\u03AF\u03B1 \u03C3\u03B5\u03B9\u03C1\u03AC"},use_media_artwork:"\u03A7\u03C1\u03AE\u03C3\u03B7 \u03AD\u03C1\u03B3\u03C9\u03BD \u03C4\u03AD\u03C7\u03BD\u03B7\u03C2 \u03C0\u03BF\u03BB\u03C5\u03BC\u03AD\u03C3\u03C9\u03BD",use_media_info:"\u03A7\u03C1\u03AE\u03C3\u03B7 \u03C0\u03BB\u03B7\u03C1\u03BF\u03C6\u03BF\u03C1\u03B9\u03CE\u03BD \u03C0\u03BF\u03BB\u03C5\u03BC\u03AD\u03C3\u03C9\u03BD",volume_controls:"\u03A7\u03B5\u03B9\u03C1\u03B9\u03C3\u03C4\u03AE\u03C1\u03B9\u03B1 \u03AD\u03BD\u03C4\u03B1\u03C3\u03B7\u03C2 \u03AE\u03C7\u03BF\u03C5",volume_controls_list:{volume_buttons:"\u039A\u03BF\u03C5\u03BC\u03C0\u03B9\u03AC \u03AD\u03BD\u03C4\u03B1\u03C3\u03B7\u03C2 \u03AE\u03C7\u03BF\u03C5",volume_mute:"\u03A3\u03AF\u03B3\u03B1\u03C3\u03B7",volume_set:"\u0395\u03C0\u03AF\u03C0\u03B5\u03B4\u03BF \u03AD\u03BD\u03C4\u03B1\u03C3\u03B7\u03C2 \u03AE\u03C7\u03BF\u03C5"}},template:{content:"\u03A0\u03B5\u03C1\u03B9\u03B5\u03C7\u03CC\u03BC\u03B5\u03BD\u03BF",entity_extra:"\u03A7\u03C1\u03B7\u03C3\u03B9\u03BC\u03BF\u03C0\u03BF\u03B9\u03B5\u03AF\u03C4\u03B1\u03B9 \u03C3\u03B5 \u03C0\u03C1\u03CC\u03C4\u03C5\u03C0\u03B1 \u03BA\u03B1\u03B9 \u03B5\u03BD\u03AD\u03C1\u03B3\u03B5\u03B9\u03B5\u03C2",multiline_secondary:"\u0394\u03B5\u03C5\u03C4\u03B5\u03C1\u03B5\u03CD\u03BF\u03C5\u03C3\u03B5\u03C2 \u03C0\u03BF\u03BB\u03BB\u03B1\u03C0\u03BB\u03CE\u03BD \u03B3\u03C1\u03B1\u03BC\u03BC\u03CE\u03BD;",primary:"\u03A0\u03C1\u03C9\u03C4\u03B5\u03CD\u03BF\u03C5\u03C3\u03B5\u03C2 \u03C0\u03BB\u03B7\u03C1\u03BF\u03C6\u03BF\u03C1\u03AF\u03B5\u03C2",secondary:"\u0394\u03B5\u03C5\u03C4\u03B5\u03C1\u03B5\u03CD\u03BF\u03C5\u03C3\u03B5\u03C2 \u03C0\u03BB\u03B7\u03C1\u03BF\u03C6\u03BF\u03C1\u03AF\u03B5\u03C2"},title:{subtitle:"\u03A5\u03C0\u03CC\u03C4\u03B9\u03C4\u03BB\u03BF\u03C2",title:"\u03A4\u03AF\u03C4\u03BB\u03BF\u03C2"},update:{show_buttons_control:"\u0388\u03BB\u03B5\u03B3\u03C7\u03BF\u03C2 \u03BA\u03BF\u03C5\u03BC\u03C0\u03B9\u03CE\u03BD;"},vacuum:{commands:"\u0395\u03BD\u03C4\u03BF\u03BB\u03AD\u03C2"},weather:{show_conditions:"\u03A3\u03C5\u03BD\u03B8\u03AE\u03BA\u03B5\u03C2;",show_temperature:"\u0398\u03B5\u03C1\u03BC\u03BF\u03BA\u03C1\u03B1\u03C3\u03AF\u03B1;"}},chip:{"chip-picker":{add:"\u03A0\u03C1\u03BF\u03C3\u03B8\u03AE\u03BA\u03B7 chip",chips:"Chips",clear:"\u039A\u03B1\u03B8\u03B1\u03C1\u03B9\u03C3\u03BC\u03CC\u03C2",edit:"\u0395\u03C0\u03B5\u03BE\u03B5\u03C1\u03B3\u03B1\u03C3\u03AF\u03B1",select:"\u0395\u03C0\u03B9\u03BB\u03BF\u03B3\u03AE chip",types:{action:"\u0395\u03BD\u03AD\u03C1\u03B3\u03B5\u03B9\u03B1","alarm-control-panel":"\u03A3\u03C5\u03BD\u03B1\u03B3\u03B5\u03C1\u03BC\u03CC\u03C2",back:"\u03A0\u03AF\u03C3\u03C9",conditional:"\u03A5\u03C0\u03CC \u03C0\u03C1\u03BF\u03CB\u03C0\u03BF\u03B8\u03AD\u03C3\u03B5\u03B9\u03C2",entity:"\u039F\u03BD\u03C4\u03CC\u03C4\u03B7\u03C4\u03B1",light:"\u03A6\u03C9\u03C2",menu:"\u039C\u03B5\u03BD\u03BF\u03CD",template:"\u03A0\u03C1\u03CC\u03C4\u03C5\u03C0\u03BF",weather:"\u039A\u03B1\u03B9\u03C1\u03CC\u03C2"}},conditional:{chip:"Chip"},sub_element_editor:{title:"\u0395\u03C0\u03B5\u03BE\u03B5\u03C1\u03B3\u03B1\u03C3\u03C4\u03AE\u03C2 Chip"}},form:{alignment_picker:{values:{center:"\u03A3\u03C4\u03BF\u03AF\u03C7\u03B9\u03C3\u03B7 \u03C3\u03C4\u03BF \u03BA\u03AD\u03BD\u03C4\u03C1\u03BF",default:"\u03A0\u03C1\u03BF\u03B5\u03C0\u03B9\u03BB\u03B5\u03B3\u03BC\u03AD\u03BD\u03B7 \u03C3\u03C4\u03BF\u03AF\u03C7\u03B9\u03C3\u03B7",end:"\u03A3\u03C4\u03BF\u03AF\u03C7\u03B9\u03C3\u03B7 \u03B4\u03B5\u03BE\u03B9\u03AC",justify:"\u03A0\u03BB\u03AE\u03C1\u03B7\u03C2 \u03C3\u03C4\u03BF\u03AF\u03C7\u03B9\u03C3\u03B7",start:"\u03A3\u03C4\u03BF\u03AF\u03C7\u03B9\u03C3\u03B7 \u03B1\u03C1\u03B9\u03C3\u03C4\u03B5\u03C1\u03AC"}},color_picker:{values:{default:"\u03A0\u03C1\u03BF\u03B5\u03C0\u03B9\u03BB\u03B5\u03B3\u03BC\u03AD\u03BD\u03BF \u03C7\u03C1\u03CE\u03BC\u03B1"}},info_picker:{values:{default:"\u03A0\u03C1\u03BF\u03B5\u03C0\u03B9\u03BB\u03B5\u03B3\u03BC\u03AD\u03BD\u03B5\u03C2 \u03C0\u03BB\u03B7\u03C1\u03BF\u03C6\u03BF\u03C1\u03AF\u03B5\u03C2","last-changed":"\u03A4\u03B5\u03BB\u03B5\u03C5\u03C4\u03B1\u03AF\u03B1 \u03B1\u03BB\u03BB\u03B1\u03B3\u03AE","last-updated":"\u03A4\u03B5\u03BB\u03B5\u03C5\u03C4\u03B1\u03AF\u03B1 \u03B5\u03BD\u03B7\u03BC\u03AD\u03C1\u03C9\u03C3\u03B7",name:"\u038C\u03BD\u03BF\u03BC\u03B1",none:"\u03A4\u03AF\u03C0\u03BF\u03C4\u03B1",state:"\u039A\u03B1\u03C4\u03AC\u03C3\u03C4\u03B1\u03C3\u03B7"}},layout_picker:{values:{default:"\u03A0\u03C1\u03BF\u03B5\u03C0\u03B9\u03BB\u03B5\u03B3\u03BC\u03AD\u03BD\u03B7 \u03B4\u03B9\u03AC\u03C4\u03B1\u03BE\u03B7",horizontal:"\u039F\u03C1\u03B9\u03B6\u03CC\u03BD\u03C4\u03B9\u03B1 \u03B4\u03B9\u03AC\u03C4\u03B1\u03BE\u03B7",vertical:"\u039A\u03AC\u03B8\u03B5\u03C4\u03B7 \u03B4\u03B9\u03AC\u03C4\u03B1\u03BE\u03B7"}}}},uf={editor:mf}});var pC={};Z1(pC,{card:()=>Af,default:()=>vf,editor:()=>hf,migration:()=>ff});var Af,hf,ff,vf,TL=d(()=>{Af={not_found:"Entity not found"},hf={section:{context:"Context",content:"Content",features:"Features",interactions:"Interactions",layout:"Layout",badge:"Badge"},card:{chips:{alignment:"Alignment"},climate:{hvac_modes:"HVAC Modes",show_temperature_control:"Temperature control?"},cover:{show_buttons_control:"Control buttons?",show_position_control:"Position control?",show_tilt_position_control:"Tilt control?",end_margin:"End margin (within this % of fully closed / open counts as closed / open)"},empty:{no_config_options:"This card has no config options."},fan:{show_direction_control:"Direction control?",show_oscillate_control:"Oscillate control?",show_percentage_control:"Percentage control?"},generic:{entity:"Entity",area:"Area",color:"Color",content_info:"Content",fill_container:"Fill container",icon_animation:"Animate icon when active?",icon_color:"Icon color",icon_type:"Icon type",layout:"Layout",primary_info:"Primary information",secondary_info:"Secondary information",use_entity_picture:"Use entity picture?",collapsible_controls:"Collapse controls when off",picture:"Picture",picture_helper:"If set, it will replace the icon."},humidifier:{show_target_humidity_control:"Humidity control?"},light:{incompatible_controls:"Some controls may not be displayed if your light does not support the feature.",show_brightness_control:"Brightness control?",show_color_control:"Color control?",show_color_temp_control:"Color temperature control?",use_light_color:"Use light color"},lock:{lock:"Lock",open:"Open",unlock:"Unlock"},"media-player":{media_controls:"Media controls",media_controls_list:{next:"Next track",on_off:"Turn on/off",play_pause_stop:"Play/pause/stop",previous:"Previous track",repeat:"Repeat mode",shuffle:"Shuffle"},show_volume_level:"Show volume level",use_media_artwork:"Use media artwork",use_media_info:"Use media info",volume_controls:"Volume controls",volume_controls_list:{volume_buttons:"Volume buttons",volume_mute:"Mute",volume_set:"Volume level"}},number:{display_mode:"Display Mode",display_mode_list:{buttons:"Buttons",default:"Default (slider)",slider:"Slider"}},template:{area_helper:"Used in templates and features",area:"Area",badge_color:"Badge color",badge_icon:"Badge icon",badge_text_helper:"If set, it will replace the icon.",badge_text:"Badge text",badge:"Badge",content:"Content",entity_helper:"Used in templates, interactions and features",entity_helper_legacy:"Used in templates and interactions",label:"Label",layout:"Layout",multiline_secondary_helper:"The card may be taller to fit the text and will not always align with the grid system.",multiline_secondary:"Allow multiline secondary information",primary:"Primary information",secondary:"Secondary information"},title:{alignment:"Alignment",color:"Title color",subtitle:"Subtitle",subtitle_tap_action:"Subtitle tap action",title:"Title",title_tap_action:"Title tap action",variant:"Title style"},update:{show_buttons_control:"Control buttons?"},vacuum:{commands:"Commands",commands_list:{on_off:"Turn on/off"}},weather:{show_conditions:"Conditions?",show_temperature:"Temperature?"}},badge:{template:{label:"Label",content:"Content",entity_helper:"Used in templates and interactions",area_helper:"Used in templates"}},chip:{"chip-picker":{add:"Add chip",chips:"Chips",clear:"Clear",edit:"Edit",select:"Select chip",types:{action:"Action","alarm-control-panel":"Alarm",back:"Back",conditional:"Conditional",entity:"Entity",light:"Light",menu:"Menu",quickbar:"Quickbar",spacer:"Spacer",template:"Template",weather:"Weather"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip editor"}},form:{alignment_picker:{values:{center:"Center",default:"Default alignment",end:"End",justify:"Justify",start:"Start"}},color_picker:{values:{default:"Default color"}},icon_type_picker:{values:{default:"Default type","entity-picture":"Entity picture",icon:"Icon",none:"None"}},info_picker:{values:{default:"Default information","last-changed":"Last Changed","last-updated":"Last Updated",name:"Name",none:"None",state:"State"}},layout_picker:{values:{default:"Default layout",horizontal:"Horizontal layout",vertical:"Vertical layout"}},title_color_picker:{values:{default:"Green","app-pink":"Pink",purple:"Purple","app-blue":"Blue","app-yellow":"Yellow (default)","app-orange":"Orange","app-teal":"Teal","app-green":"Leaf green","app-red":"Red","lime-green":"Lime","yellow-green":"Yellow-green",brown:"Brown","warm-peach-pink":"Peach"}},title_variant_picker:{values:{ribbon:"Ribbon (default)",layer:"Layered paper",tab:"Folded tab"}}}},ff={title:"Card updated",description:"Your card\u2019s configuration has been migrated to the new version. You can find more information about the changes in {link}.",post:"the GitHub post",revert:"Revert",ok:"Ok"},vf={card:Af,editor:hf,migration:ff}});var mC={};Z1(mC,{card:()=>gf,default:()=>bf,editor:()=>xf});var gf,xf,bf,RL=d(()=>{gf={not_found:"Entidad no encontrada"},xf={card:{chips:{alignment:"Alineaci\xF3n"},climate:{hvac_modes:"Modos de climatizaci\xF3n",show_temperature_control:"\xBFControl de temperatura?"},cover:{show_buttons_control:"\xBFBotones de control?",show_position_control:"\xBFControl de posici\xF3n?",show_tilt_position_control:"\xBFControl de inclinaci\xF3n?"},empty:{no_config_options:"Esta carta no tiene opciones de config."},fan:{show_direction_control:"\xBFControl de direcci\xF3n?",show_oscillate_control:"\xBFControlar oscilaci\xF3n?",show_percentage_control:"\xBFControlar porcentaje?"},generic:{collapsible_controls:"Contraer controles cuando est\xE1 apagado",color:"Color",content_info:"Contenido",fill_container:"Rellenar",icon_animation:"\xBFIcono animado cuando est\xE1 activo?",icon_color:"Color de icono",icon_type:"Tipo de icono",layout:"Dise\xF1o",primary_info:"Informaci\xF3n primaria",secondary_info:"Informaci\xF3n secundaria",use_entity_picture:"\xBFUsar imagen de entidad?"},humidifier:{show_target_humidity_control:"\xBFControlar humedad?"},light:{incompatible_controls:"Es posible que algunos controles no se muestren si la luz no es compatible con esta funci\xF3n.",show_brightness_control:"\xBFControlar brillo?",show_color_control:"\xBFControlar color?",show_color_temp_control:"\xBFControlar temperatura del color?",use_light_color:"Usar color de la luz"},lock:{lock:"Bloquear",open:"Abrir",unlock:"Desbloquear"},"media-player":{media_controls:"Controles multimedia",media_controls_list:{next:"Pista siguiente",on_off:"Activar/desactivar",play_pause_stop:"Reproducir/pausa/parar",previous:"Pista anterior",repeat:"Modo de repetici\xF3n",shuffle:"Aleatoria"},show_volume_level:"Mostrar nivel de volumen",use_media_artwork:"Usar ilustraciones multimedia",use_media_info:"Usar informaci\xF3n multimedia",volume_controls:"Controles de volumen",volume_controls_list:{volume_buttons:"Botones de volumen",volume_mute:"Silenciar",volume_set:"Nivel de volumen"}},number:{display_mode:"Modo de visualizaci\xF3n",display_mode_list:{buttons:"Botones",default:"Por defecto (deslizante)",slider:"Control deslizante"}},template:{badge_color:"Color del distintivo",badge_icon:"Icono del distintivo",content:"Contenido",entity_extra:"Utilizado en plantillas y acciones",label:"Etiqueta",multiline_secondary:"\xBFSecundaria multil\xEDnea?",picture:"Imagen (sustituir\xE1 al icono)",primary:"Informaci\xF3n primaria",secondary:"Informaci\xF3n secundaria"},title:{subtitle:"Subt\xEDtulo",subtitle_tap_action:"Acci\xF3n al tocar el subt\xEDtulo",title:"T\xEDtulo",title_tap_action:"Acci\xF3n al tocar el t\xEDtulo"},update:{show_buttons_control:"\xBFBotones de control?"},vacuum:{commands:"Comandos",commands_list:{on_off:"Activar/desactivar"}},weather:{show_conditions:"\xBFCondiciones?",show_temperature:"\xBFTemperatura?"}},chip:{"chip-picker":{add:"A\xF1adir chip",chips:"Chips",clear:"Limpiar",edit:"Editar",select:"Seleccionar chip",types:{action:"Acci\xF3n","alarm-control-panel":"Alarma",back:"Volver",conditional:"Condicional",entity:"Entidad",light:"Luz",menu:"Men\xFA",spacer:"Espaciador",template:"Plantilla",weather:"Clima"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Editor de chip"}},form:{alignment_picker:{values:{center:"Centrado",default:"Alineaci\xF3n predeterminada",end:"Final",justify:"Justificado",start:"Inicio"}},color_picker:{values:{default:"Color predeterminado"}},icon_type_picker:{values:{default:"Por defecto","entity-picture":"Imagen de entidad",icon:"Icono",none:"Ninguno"}},info_picker:{values:{default:"Informaci\xF3n predeterminada","last-changed":"\xDAltimo cambio","last-updated":"\xDAltima actualizaci\xF3n",name:"Nombre",none:"Ninguno",state:"Estado"}},layout_picker:{values:{default:"Dise\xF1o predeterminado",horizontal:"Dise\xF1o horizontal",vertical:"Dise\xF1o vertical"}}}},bf={card:gf,editor:xf}});var AC={};Z1(AC,{card:()=>_f,default:()=>yf,editor:()=>Sf});var _f,Sf,yf,PL=d(()=>{_f={not_found:"Entiteetti\xE4 ei l\xF6ytynyt"},Sf={card:{chips:{alignment:"Asettelu"},climate:{hvac_modes:"HVAC-tilat",show_temperature_control:"L\xE4mp\xF6tilan s\xE4\xE4t\xF6?"},cover:{show_buttons_control:"Toimintopainikkeet?",show_position_control:"Sijainnin hallinta?",show_tilt_position_control:"Kallistuksen s\xE4\xE4t\xF6?"},fan:{show_oscillate_control:"Oskillaation s\xE4\xE4t\xF6?",show_percentage_control:"Prosentuaalinen s\xE4\xE4t\xF6?"},generic:{collapsible_controls:"Supista s\xE4\xE4timet ollessa pois-tilassa",color:"V\xE4ri",content_info:"Sis\xE4lt\xF6",fill_container:"T\xE4yt\xE4 alue",icon_animation:"Animoi kuvake, kun aktiivinen?",icon_color:"Ikonin v\xE4ri",icon_type:"Kuvakkeen tyyppi",layout:"Asettelu",primary_info:"Ensisijaiset tiedot",secondary_info:"Toissijaiset tiedot",use_entity_picture:"K\xE4yt\xE4 kohteen kuvaa?"},humidifier:{show_target_humidity_control:"Kosteudenhallinta?"},light:{incompatible_controls:"Jotkin toiminnot eiv\xE4t n\xE4y, jos valaisimesi ei tue niit\xE4.",show_brightness_control:"Kirkkauden s\xE4\xE4t\xF6?",show_color_control:"V\xE4rin s\xE4\xE4t\xF6?",show_color_temp_control:"V\xE4ril\xE4mp\xF6tilan s\xE4\xE4t\xF6?",use_light_color:"K\xE4yt\xE4 valaisimen v\xE4ri\xE4"},lock:{lock:"Lukitse",open:"Avaa",unlock:"Poista lukitus"},"media-player":{media_controls:"Toiminnot",media_controls_list:{next:"Seuraava kappale",on_off:"P\xE4\xE4lle/pois",play_pause_stop:"Toista/keskeyt\xE4/pys\xE4yt\xE4",previous:"Edellinen kappale",repeat:"Jatkuva toisto",shuffle:"Sekoita"},show_volume_level:"N\xE4yt\xE4 \xE4\xE4nenvoimakkuuden hallinta",use_media_artwork:"K\xE4yt\xE4 median kuvituksia",use_media_info:"K\xE4yt\xE4 median tietoja",volume_controls:"\xC4\xE4nenvoimakkuuden hallinta",volume_controls_list:{volume_buttons:"\xC4\xE4nenvoimakkuuspainikkeet",volume_mute:"Mykist\xE4",volume_set:"\xC4\xE4nenvoimakkuus"}},number:{display_mode:"N\xE4ytt\xF6tila",display_mode_list:{buttons:"Painikkeet",default:"Oletus (liukus\xE4\xE4din)",slider:"Liukus\xE4\xE4din"}},template:{badge_color:"Merkin v\xE4ri",badge_icon:"Merkin kuvake",content:"Sis\xE4lt\xF6",entity_extra:"K\xE4ytet\xE4\xE4n malleissa ja toiminnoissa",label:"Nimi\xF6",multiline_secondary:"Monirivinen toissijainen tieto?",picture:"Kuva (korvaa kuvakkeen)",primary:"Ensisijaiset tiedot",secondary:"Toissijaiset tiedot"},title:{subtitle:"Tekstitys",subtitle_tap_action:"Alaotsikon napautustoiminto",title:"Otsikko",title_tap_action:"Otsikkonapautustoiminto"},update:{show_buttons_control:"Toimintopainikkeet?"},vacuum:{commands:"Komennot",commands_list:{on_off:"Kytke p\xE4\xE4lle/pois"}},weather:{show_conditions:"Ehdot?",show_temperature:"L\xE4mp\xF6tila?"}},chip:{"chip-picker":{add:"Lis\xE4\xE4 merkki",chips:"Merkit",clear:"Tyhjenn\xE4",edit:"Muokkaa",select:"Valitse merkki",types:{action:"Toiminto","alarm-control-panel":"H\xE4lytys",back:"Takaisin",conditional:"Ehdollinen",entity:"Kohde",light:"Valaisin",menu:"Valikko",spacer:"V\xE4likappale",template:"Malli",weather:"S\xE4\xE4"}},conditional:{chip:"Merkki"},sub_element_editor:{title:"Merkkieditori"}},form:{alignment_picker:{values:{center:"Keskit\xE4",default:"Keskitys",end:"Loppu",justify:"Sovita",start:"Alku"}},color_picker:{values:{default:"Oletusv\xE4ri"}},icon_type_picker:{values:{default:"Oletustyyppi","entity-picture":"Kohteen kuva",icon:"Kuvake",none:"Ei mit\xE4\xE4n"}},info_picker:{values:{default:"Oletustiedot","last-changed":"Viimeksi muuttunut","last-updated":"Viimeksi p\xE4ivittynyt",name:"Nimi",none:"Ei mit\xE4\xE4n",state:"Tila"}},layout_picker:{values:{default:"Oletusasettelu",horizontal:"Vaakasuuntainen",vertical:"Pystysuuntainen"}}}},yf={card:_f,editor:Sf}});var fC={};Z1(fC,{card:()=>Zf,default:()=>Of,editor:()=>wf,migration:()=>kf});var Zf,wf,kf,Of,BL=d(()=>{Zf={not_found:"Entit\xE9 inconnue"},wf={badge:{template:{area_helper:"Utilis\xE9e dans les mod\xE8les",content:"Contenu",entity_helper:"Utilis\xE9e dans les mod\xE8les et les interactions",label:"Libell\xE9"}},card:{chips:{alignment:"Alignement"},climate:{hvac_modes:"Modes du thermostat",show_temperature_control:"Contr\xF4le de la temp\xE9rature\u202F?"},cover:{show_buttons_control:"Contr\xF4le avec boutons ?",show_position_control:"Contr\xF4le de la position ?",show_tilt_position_control:"Contr\xF4le de l'inclinaison ?"},empty:{no_config_options:"Cette carte n'a pas de param\xE8tres."},fan:{show_direction_control:"Contr\xF4le de la direction\u202F?",show_oscillate_control:"Contr\xF4le de l'oscillation ?",show_percentage_control:"Contr\xF4le de la vitesse ?"},generic:{area:"Pi\xE8ce",collapsible_controls:"Reduire les contr\xF4les quand \xE9teint",color:"Couleur",content_info:"Contenu",entity:"Entit\xE9",fill_container:"Remplir le conteneur",icon_animation:"Animation de l'ic\xF4ne ?",icon_color:"Couleur de l'ic\xF4ne",icon_type:"Type d'ic\xF4ne",layout:"Disposition",picture:"Image",picture_helper:"Si d\xE9finie, elle remplacera l'ic\xF4ne.",primary_info:"Information principale",secondary_info:"Information secondaire",use_entity_picture:"Utiliser l'image de l'entit\xE9 ?"},humidifier:{show_target_humidity_control:"Contr\xF4le d'humidit\xE9 ?"},light:{incompatible_controls:"Certains contr\xF4les peuvent ne pas \xEAtre affich\xE9s si votre lumi\xE8re ne supporte pas la fonctionnalit\xE9.",show_brightness_control:"Contr\xF4le de luminosit\xE9 ?",show_color_control:"Contr\xF4le de la couleur ?",show_color_temp_control:"Contr\xF4le de la temp\xE9rature\u202F?",use_light_color:"Utiliser la couleur de la lumi\xE8re"},lock:{lock:"Verrouiller",open:"Ouvrir",unlock:"D\xE9verrouiller"},"media-player":{media_controls:"Contr\xF4les du media",media_controls_list:{next:"Suivant",on_off:"Allumer/\xC9teindre",play_pause_stop:"Lecture/pause/stop",previous:"Pr\xE9c\xE9dent",repeat:"Mode de r\xE9p\xE9tition",shuffle:"Lecture al\xE9atoire"},show_volume_level:"Afficher le niveau de volume",use_media_artwork:"Utiliser l'illustration du media",use_media_info:"Utiliser les informations du media",volume_controls:"Contr\xF4les du volume",volume_controls_list:{volume_buttons:"Bouton de volume",volume_mute:"Muet",volume_set:"Niveau de volume"}},number:{display_mode:"Mode d'affichage",display_mode_list:{buttons:"Boutons",default:"Par d\xE9faut (Curseur)",slider:"Curseur"}},template:{area:"Pi\xE8ce",area_helper:"Utilis\xE9e dans les mod\xE8les et les fonctionnalit\xE9s",badge:"Badge",badge_color:"Couleur du badge",badge_icon:"Ic\xF4ne du badge",badge_text:"Texte du badge",badge_text_helper:"Si d\xE9finie, elle remplacera l'ic\xF4ne.",content:"Contenu",entity_extra:"Utilis\xE9e pour les mod\xE8les et les actions",entity_helper:"Utilis\xE9e dans les mod\xE8les, les interactions et les fonctionnalit\xE9s",entity_helper_legacy:"Utilis\xE9 dans les mod\xE8les et les interactions",label:"Libell\xE9",layout:"Disposition",multiline_secondary:"Autoriser les informations secondaires sur plusieurs lignes",multiline_secondary_helper:"La carte peut \xEAtre plus haute pour s'adapter au texte et ne s'alignera pas toujours avec le syst\xE8me de grille.",picture:"Image (remplacera l'ic\xF4ne)",primary:"Information principale",secondary:"Information secondaire"},title:{subtitle:"Sous-titre",subtitle_tap_action:"Appui sur le sous-titre",title:"Titre",title_tap_action:"Appui sur le titre"},update:{show_buttons_control:"Contr\xF4le avec boutons ?"},vacuum:{commands:"Commandes",commands_list:{on_off:"Allumer/\xC9teindre"}},weather:{show_conditions:"Conditions\u202F?",show_conditons:"Conditions ?",show_temperature:"Temp\xE9rature ?"}},chip:{"chip-picker":{add:'Ajouter une "chip"',chips:'"Chips"',clear:"Effacer",edit:"Modifier",select:'S\xE9lectionner une "chip"',types:{action:"Action","alarm-control-panel":"Alarme",back:"Retour",conditional:"Conditionnel",entity:"Entit\xE9",light:"Lumi\xE8re",menu:"Menu",quickbar:"Barre d'acc\xE8s rapide",spacer:"Espacement",template:"Mod\xE8le",weather:"M\xE9t\xE9o"}},conditional:{chip:"Chip"},sub_element_editor:{title:'\xC9diteur de "chip"'}},form:{alignment_picker:{values:{center:"Centr\xE9",default:"Alignement par d\xE9faut",end:"Fin",justify:"Justifi\xE9",start:"D\xE9but"}},color_picker:{values:{default:"Couleur par d\xE9faut"}},icon_type_picker:{values:{default:"Type par d\xE9faut","entity-picture":"Image de l'entit\xE9",icon:"Ic\xF4ne",none:"Aucune"}},info_picker:{values:{default:"Information par d\xE9faut","last-changed":"Derni\xE8re modification","last-updated":"Derni\xE8re mise \xE0 jour",name:"Nom",none:"Aucune",state:"\xC9tat"}},layout_picker:{values:{default:"Disposition par d\xE9fault",horizontal:"Disposition horizontale",vertical:"Disposition verticale"}}},section:{badge:"Badge",content:"Contenu",context:"Contexte",features:"Fonctionnalit\xE9s",interactions:"Interactions",layout:"Disposition"}},kf={description:"La configuration de votre carte a \xE9t\xE9 migr\xE9e vers la nouvelle version. Vous pouvez trouver plus d\u2019informations sur les changements dans {link}.",ok:"Ok",post:"l'article sur Github",revert:"Revenir en arri\xE8re",title:"Carte mise \xE0 jour"},Of={card:Zf,editor:wf,migration:kf}});var vC={};Z1(vC,{card:()=>Ef,default:()=>Rf,editor:()=>Tf});var Ef,Tf,Rf,$L=d(()=>{Ef={not_found:"\u05D4\u05D9\u05D9\u05E9\u05D5\u05EA \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D4"},Tf={card:{chips:{alignment:"\u05D9\u05D9\u05E9\u05D5\u05E8"},climate:{hvac_modes:"\u05DE\u05E6\u05D1\u05D9 \u05E9\u05D5\u05D0\u05D1 \u05D0\u05D1\u05E7",show_temperature_control:"\u05D1\u05E7\u05E8\u05EA \u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4?"},cover:{show_buttons_control:"\u05D4\u05E6\u05D2 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9 \u05E9\u05DC\u05D9\u05D8\u05D4?",show_position_control:"\u05D4\u05E6\u05D2 \u05E4\u05E7\u05D3\u05D9 \u05DE\u05D9\u05E7\u05D5\u05DD?",show_tilt_position_control:"\u05E9\u05DC\u05D9\u05D8\u05D4 \u05D1\u05D4\u05D8\u05D9\u05D9\u05D4?"},empty:{no_config_options:"\u05DC\u05DB\u05E8\u05D8\u05D9\u05E1\u05D9\u05D4 \u05D6\u05D5 \u05D0\u05D9\u05DF \u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05DC\u05D4\u05D2\u05D3\u05E8\u05D4."},fan:{show_direction_control:"\u05E9\u05DC\u05D9\u05D8\u05D4 \u05D1\u05DB\u05D9\u05D5\u05D5\u05DF?",show_oscillate_control:"\u05E9\u05DC\u05D9\u05D8\u05D4 \u05D1\u05D4\u05EA\u05E0\u05D3\u05E0\u05D3\u05D5\u05EA?",show_percentage_control:"\u05E9\u05DC\u05D9\u05D8\u05D4 \u05D1\u05D0\u05D7\u05D5\u05D6?"},generic:{collapsible_controls:"\u05D4\u05E1\u05EA\u05E8 \u05E9\u05DC\u05D9\u05D8\u05D4 \u05DB\u05E9\u05D0\u05E8 \u05DE\u05DB\u05D5\u05D1\u05D4",color:"\u05E6\u05D1\u05E2",content_info:"\u05EA\u05D5\u05DB\u05DF",fill_container:"\u05DE\u05DC\u05D0 \u05D2\u05D1\u05D5\u05DC\u05D5\u05EA",icon_animation:"\u05D4\u05E0\u05E4\u05E9 \u05E6\u05DC\u05DE\u05D9\u05EA \u05D0\u05DD \u05E4\u05E2\u05D9\u05DC?",icon_color:"\u05E6\u05D1\u05E2 \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF",icon_type:"\u05E1\u05D5\u05D2 \u05E6\u05DC\u05DE\u05D9\u05EA",layout:"\u05E1\u05D9\u05D3\u05D5\u05E8",primary_info:"\u05DE\u05D9\u05D3\u05E2 \u05E8\u05D0\u05E9\u05D9",secondary_info:"\u05DE\u05D9\u05D3\u05E2 \u05DE\u05D9\u05E9\u05E0\u05D9",use_entity_picture:"\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05EA\u05DE\u05D5\u05E0\u05EA \u05D4\u05D9\u05E9\u05D5\u05EA?"},humidifier:{show_target_humidity_control:"\u05D4\u05E6\u05D2 \u05E4\u05E7\u05D3\u05D9 \u05DC\u05D7\u05D5\u05EA?"},light:{incompatible_controls:"\u05D9\u05EA\u05DB\u05DF \u05D5\u05D7\u05DC\u05E7 \u05DE\u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DC\u05D0 \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05D0\u05DD \u05D4\u05EA\u05D0\u05D5\u05E8\u05D4 \u05D0\u05D9\u05E0\u05D4 \u05EA\u05D5\u05DE\u05DB\u05EA \u05D1\u05EA\u05DB\u05D5\u05E0\u05D4.",show_brightness_control:"\u05E9\u05DC\u05D9\u05D8\u05D4 \u05D1\u05D1\u05D4\u05D9\u05E8\u05D5\u05EA?",show_color_control:"\u05D4\u05E6\u05D2 \u05E4\u05E7\u05D3 \u05E6\u05D1\u05E2?",show_color_temp_control:"\u05D4\u05E6\u05D2 \u05E4\u05E7\u05D3 \u05D2\u05D5\u05D5\u05DF \u05EA\u05D0\u05D5\u05E8\u05D4?",use_light_color:"\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05E6\u05D1\u05E2 \u05D4\u05D0\u05D5\u05E8"},lock:{lock:"\u05E0\u05E2\u05DC",open:"\u05E4\u05EA\u05D7",unlock:"\u05D1\u05D8\u05DC \u05E0\u05E2\u05D9\u05DC\u05D4"},"media-player":{media_controls:"\u05E9\u05DC\u05D9\u05D8\u05D4 \u05D1\u05DE\u05D3\u05D9\u05D4",media_controls_list:{next:"\u05E8\u05E6\u05D5\u05E2\u05D4 \u05D4\u05D1\u05D0\u05D4",on_off:"\u05D4\u05D3\u05DC\u05E7/\u05DB\u05D1\u05D4",play_pause_stop:"\u05E0\u05D2\u05DF/\u05D4\u05E9\u05D4\u05D4/\u05D4\u05E4\u05E1\u05E7",previous:"\u05E8\u05E6\u05D5\u05E2\u05D4 \u05E7\u05D5\u05D3\u05DE\u05EA",repeat:"\u05D7\u05D6\u05E8\u05D4",shuffle:"\u05E2\u05E8\u05D1\u05D1"},show_volume_level:"\u05D4\u05E6\u05D2 \u05E9\u05DC\u05D9\u05D8\u05EA \u05D5\u05D5\u05DC\u05D9\u05D5\u05DD",use_media_artwork:"\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05D0\u05D5\u05DE\u05E0\u05D5\u05EA \u05DE\u05D3\u05D9\u05D4",use_media_info:"\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05DE\u05D9\u05D3\u05E2 \u05DE\u05D3\u05D9\u05D4",volume_controls:"\u05E9\u05DC\u05D9\u05D8\u05D4 \u05D1\u05D5\u05D5\u05DC\u05D9\u05D5\u05DD",volume_controls_list:{volume_buttons:"\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9 \u05D5\u05D5\u05DC\u05D9\u05D5\u05DD",volume_mute:"\u05D4\u05E9\u05EA\u05E7",volume_set:"\u05E8\u05DE\u05EA \u05D5\u05D5\u05DC\u05D9\u05D5\u05DD"}},number:{display_mode:"\u05D4\u05D2\u05D3\u05E8\u05EA \u05DE\u05E6\u05D1 \u05EA\u05E6\u05D5\u05D2\u05D4",display_mode_list:{buttons:"\u05DC\u05D7\u05E6\u05E0\u05D9\u05DD",default:"\u05D1\u05E8\u05D9\u05E8\u05EA \u05DE\u05D7\u05D3\u05DC (\u05E1\u05E8\u05D2\u05DC \u05D2\u05DC\u05D9\u05DC\u05D4)",slider:"\u05E1\u05E8\u05D2\u05DC \u05D2\u05DC\u05D9\u05DC\u05D4"}},template:{badge_color:"\u05E6\u05D1\u05E2 \u05EA\u05D2",badge_icon:"\u05E6\u05DC\u05DE\u05D9\u05EA \u05EA\u05D2",content:"\u05EA\u05D5\u05DB\u05DF",entity_extra:"\u05DE\u05E9\u05DE\u05E9 \u05D1\u05EA\u05D1\u05E0\u05D9\u05D5\u05EA \u05D5\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA",label:"\u05EA\u05D5\u05D5\u05D9\u05EA",multiline_secondary:"\u05DE\u05D9\u05D3\u05E2 \u05DE\u05E9\u05E0\u05D9 \u05D1\u05E9\u05D5\u05E8\u05D5\u05EA?",picture:"\u05EA\u05DE\u05D5\u05E0\u05D4 (\u05EA\u05D7\u05DC\u05D9\u05E3 \u05D0\u05EA \u05D4\u05E6\u05DC\u05DE\u05D9\u05EA)",primary:"\u05DE\u05D9\u05D3\u05E2 \u05E8\u05D0\u05E9\u05D9",secondary:"\u05DE\u05D9\u05D3\u05E2 \u05DE\u05D9\u05E9\u05E0\u05D9"},title:{subtitle:"\u05DB\u05EA\u05D5\u05D1\u05D9\u05EA",subtitle_tap_action:"\u05E4\u05E2\u05D5\u05DC\u05D4 \u05D1\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05DB\u05D5\u05EA\u05E8\u05EA \u05DE\u05E9\u05E0\u05D4",title:"\u05DB\u05D5\u05EA\u05E8\u05EA",title_tap_action:"\u05E4\u05E2\u05D5\u05DC\u05D4 \u05D1\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DB\u05D5\u05EA\u05E8\u05EA"},update:{show_buttons_control:"\u05D4\u05E6\u05D2 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9 \u05E9\u05DC\u05D9\u05D8\u05D4?"},vacuum:{commands:"\u05E4\u05E7\u05D5\u05D3\u05D5\u05EA",commands_list:{on_off:"\u05DB\u05D9\u05D1\u05D5\u05D9/\u05D4\u05D3\u05DC\u05E7\u05D4"},icon_animation:"\u05D4\u05E0\u05E4\u05E9\u05EA \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF"},weather:{show_conditions:"\u05D4\u05E6\u05D2 \u05EA\u05E0\u05D0\u05D9\u05DD?",show_temperature:"\u05D4\u05E6\u05D2 \u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4?"}},chip:{"chip-picker":{add:"\u05D4\u05D5\u05E1\u05E3 \u05E9\u05D1\u05D1",chips:"\u05E9\u05D1\u05D1\u05D9\u05DD",clear:"\u05E0\u05E7\u05D4",edit:"\u05E2\u05E8\u05D5\u05DA",select:"\u05D1\u05D7\u05E8 \u05E9\u05D1\u05D1",types:{action:"\u05E4\u05E2\u05D5\u05DC\u05D4","alarm-control-panel":"\u05D0\u05D6\u05E2\u05E7\u05D4",back:"\u05D7\u05D6\u05D5\u05E8",conditional:"\u05DE\u05D5\u05EA\u05E0\u05D4",entity:"\u05D9\u05E9\u05D5\u05EA",light:"\u05D0\u05D5\u05E8",menu:"\u05EA\u05E4\u05E8\u05D9\u05D8",spacer:"\u05DE\u05E8\u05D5\u05D5\u05D7",template:"\u05EA\u05D1\u05E0\u05D9\u05EA",weather:"\u05DE\u05D6\u05D2 \u05D0\u05D5\u05D5\u05D9\u05E8"}},conditional:{chip:"\u05E9\u05D1\u05D1"},sub_element_editor:{title:"\u05E2\u05D5\u05E8\u05DA \u05E9\u05D1\u05D1"}},form:{alignment_picker:{values:{center:"\u05D0\u05DE\u05E6\u05E2",default:"\u05D9\u05D9\u05E9\u05D5\u05E8 \u05D1\u05E8\u05D9\u05E8\u05EA \u05DE\u05D7\u05D3\u05DC",end:"\u05E1\u05D5\u05E3",justify:"\u05DE\u05D5\u05E6\u05D3\u05E7",start:"\u05D4\u05EA\u05D7\u05DC\u05D4"}},color_picker:{values:{default:"\u05E6\u05D1\u05E2 \u05D1\u05E8\u05D9\u05E8\u05EA \u05DE\u05D7\u05D3\u05DC"}},icon_type_picker:{values:{default:"\u05E1\u05D5\u05D2 \u05D1\u05E8\u05D9\u05E8\u05EA \u05DE\u05D7\u05D3\u05DC","entity-picture":"\u05EA\u05DE\u05D5\u05E0\u05EA \u05D9\u05D9\u05E9\u05D5\u05EA",icon:"\u05E6\u05DC\u05DE\u05D9\u05EA",none:"\u05E8\u05D9\u05E7"}},info_picker:{values:{default:"\u05DE\u05D9\u05D3\u05E2 \u05D1\u05E8\u05D9\u05E8\u05EA \u05DE\u05D7\u05D3\u05DC","last-changed":"\u05E9\u05D5\u05E0\u05D4 \u05DC\u05D0\u05D7\u05E8\u05D5\u05E0\u05D4","last-updated":"\u05E2\u05D5\u05D3\u05DB\u05DF \u05DC\u05D0\u05D7\u05E8\u05D5\u05E0\u05D4",name:"\u05E9\u05DD",none:"\u05E8\u05D9\u05E7",state:"\u05DE\u05E6\u05D1"}},layout_picker:{values:{default:"\u05E1\u05D9\u05D3\u05D5\u05E8 \u05D1\u05E8\u05D9\u05E8\u05EA \u05DE\u05D7\u05D3\u05DC",horizontal:"\u05E1\u05D9\u05D3\u05D5\u05E8 \u05DE\u05D0\u05D5\u05D6\u05DF",vertical:"\u05E1\u05D9\u05D3\u05D5\u05E8 \u05DE\u05D0\u05D5\u05E0\u05DA"}}}},Rf={card:Ef,editor:Tf}});var xC={};Z1(xC,{card:()=>Pf,default:()=>$f,editor:()=>Bf});var Pf,Bf,$f,IL=d(()=>{Pf={not_found:"Entit\xE1s nem tal\xE1lhat\xF3"},Bf={card:{chips:{alignment:"Rendez\xE9s"},climate:{hvac_modes:"HVAC m\xF3d",show_temperature_control:"H\u0151m\xE9rs\xE9klet vez\xE9rl\u0151"},cover:{show_buttons_control:"Vez\xE9rl\u0151 gombok",show_position_control:"Poz\xEDci\xF3 vez\xE9rl\u0151",show_tilt_position_control:"D\u0151l\xE9ssz\xF6g szab\xE1lyz\xF3"},fan:{show_oscillate_control:"Oszcill\xE1ci\xF3 vez\xE9rl\u0151",show_percentage_control:"Sz\xE1zal\xE9kos vez\xE9rl\u0151"},generic:{collapsible_controls:"Vez\xE9rl\u0151k \xF6sszez\xE1r\xE1sa kikapcsolt \xE1llapotban",content_info:"Tartalom",fill_container:"T\xE1rol\xF3 kit\xF6lt\xE9se",icon_animation:"Ikon anim\xE1l\xE1sa akt\xEDv \xE1llapotban",icon_color:"Ikon sz\xEDn",icon_type:"Ikon t\xEDpus",layout:"Elrendez\xE9s",primary_info:"Els\u0151dleges inform\xE1ci\xF3",secondary_info:"M\xE1sodlagos inform\xE1ci\xF3",use_entity_picture:"Entit\xE1s k\xE9p haszn\xE1lata"},humidifier:{show_target_humidity_control:"P\xE1ratartalom vez\xE9rl\u0151"},light:{incompatible_controls:"Azok a vez\xE9rl\u0151k nem lesznek megjelen\xEDtve, amelyeket a f\xE9nyforr\xE1s nem t\xE1mogat.",show_brightness_control:"F\xE9nyer\u0151 vez\xE9rl\u0151",show_color_control:"Sz\xEDn vez\xE9rl\u0151",show_color_temp_control:"Sz\xEDnh\u0151m\xE9rs\xE9klet vez\xE9rl\u0151",use_light_color:"F\xE9ny sz\xEDn haszn\xE1lata"},lock:{lock:"Z\xE1r",open:"Nyitva",unlock:"Nyit"},"media-player":{media_controls:"M\xE9dia vez\xE9rl\u0151k",media_controls_list:{next:"K\xF6vetkez\u0151 sz\xE1m",on_off:"Ki/bekapcsol\xE1s",play_pause_stop:"Lej\xE1tsz\xE1s/sz\xFCnet/\xE1llj",previous:"El\u0151z\u0151 sz\xE1m",repeat:"Ism\xE9tl\xE9s m\xF3dja",shuffle:"V\xE9letlen lej\xE1tsz\xE1s"},show_volume_level:"Hanger\u0151 mutat\xE1sa",use_media_artwork:"M\xE9dia bor\xEDt\xF3 haszn\xE1lata",use_media_info:"M\xE9dia inf\xF3 haszn\xE1lata",volume_controls:"Hanger\u0151 vez\xE9rl\u0151k",volume_controls_list:{volume_buttons:"Hanger\u0151 gombok",volume_mute:"N\xE9m\xEDt\xE1s",volume_set:"Hanger\u0151 szint"}},number:{display_mode:"Megjelen\xEDt\xE9si m\xF3d",display_mode_list:{buttons:"Gombok",default:"Alep\xE9rtelmezett (cs\xFAszka)",slider:"Cs\xFAszka"}},template:{badge_color:"Jelv\xE9ny sz\xEDn",badge_icon:"Jelv\xE9ny ikon",content:"Tartalom",entity_extra:"M\u0171veletek \xE9s sablonok haszn\xE1latakor",multiline_secondary:"M\xE1sodlagost t\xF6bb sorba?",picture:"K\xE9p (lecser\xE9li az ikont)",primary:"Els\u0151dleges inform\xE1ci\xF3",secondary:"M\xE1sodlagos inform\xE1ci\xF3"},title:{subtitle:"Alc\xEDm",subtitle_tap_action:"Alc\xEDmre koppint\xE1skor",title:"Fejl\xE9c",title_tap_action:"Fejl\xE9cre koppint\xE1skor"},update:{show_buttons_control:"Vez\xE9rl\u0151 gombok"},vacuum:{commands:"Utas\xEDt\xE1sok",commands_list:{on_off:"Ki/Bekapcsol\xE1s"}},weather:{show_conditions:"\xC1llapotok",show_temperature:"H\u0151m\xE9rs\xE9klet"}},chip:{"chip-picker":{add:"Chip hozz\xE1ad\xE1sa",chips:"Chip-ek",clear:"\xDCr\xEDt\xE9s",edit:"Szerkeszt\xE9s",select:"Chip kiv\xE1laszt\xE1sa",types:{action:"M\u0171velet","alarm-control-panel":"Riaszt\xF3",back:"Vissza",conditional:"Felt\xE9teles",entity:"Entit\xE1s",light:"F\xE9nyforr\xE1s",menu:"Men\xFC",spacer:"T\xE9rk\xF6z",template:"Sablon",weather:"Id\u0151j\xE1r\xE1s"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip szerkeszt\u0151"}},form:{alignment_picker:{values:{center:"K\xF6zepe",default:"Alap\xE9rtelmezett rendez\xE9s",end:"V\xE9ge",justify:"Sorkiz\xE1rt",start:"Kezdete"}},color_picker:{values:{default:"Alap\xE9rtelmezett sz\xEDn"}},icon_type_picker:{values:{default:"Alap\xE9rtelmezett t\xEDpus","entity-picture":"Entit\xE1s k\xE9p",icon:"Ikon",none:"Egyik sem"}},info_picker:{values:{default:"Alep\xE9rtelmezett inform\xE1ci\xF3","last-changed":"Utolj\xE1ra m\xF3dos\xEDtva","last-updated":"Utolj\xE1ra friss\xEDtve",name:"N\xE9v",none:"Egyik sem",state:"\xC1llapot"}},layout_picker:{values:{default:"Alap\xE9rtelmezet elrendez\xE9s",horizontal:"V\xEDzszintes elrendez\xE9s",vertical:"F\xFCgg\u0151leges elrendez\xE9s"}}}},$f={card:Pf,editor:Bf}});var _C={};Z1(_C,{card:()=>If,default:()=>Nf,editor:()=>Df});var If,Df,Nf,DL=d(()=>{If={not_found:"Entitas tidak ditemukan"},Df={card:{chips:{alignment:"Perataan"},climate:{hvac_modes:"Mode HVAC",show_temperature_control:"Kontrol suhu?"},cover:{show_buttons_control:"Tombol kontrol?",show_position_control:"Kontrol posisi?",show_tilt_position_control:"Kontrol kemiringan?"},fan:{show_oscillate_control:"Kontrol osilasi?",show_percentage_control:"Kontrol persentase?"},generic:{collapsible_controls:"Sembunyikan kontrol saat mati",color:"Warna",content_info:"Konten",fill_container:"Isi kontainer",icon_animation:"Animasikan ikon saat aktif?",icon_color:"Warna ikon",icon_type:"Tipe ikon",layout:"Tata letak",primary_info:"Informasi primer",secondary_info:"Informasi sekunder",use_entity_picture:"Gunakan gambar entitas?"},humidifier:{show_target_humidity_control:"Kontrol kelembapan?"},light:{incompatible_controls:"Beberapa kontrol mungkin tidak ditampilkan jika lampu Anda tidak mendukung fitur tersebut.",show_brightness_control:"Kontrol kecerahan?",show_color_control:"Kontrol warna?",show_color_temp_control:"Kontrol suhu warna?",use_light_color:"Gunakan warna lampu"},lock:{lock:"Kunci",open:"Buka",unlock:"Buka kunci"},"media-player":{media_controls:"Kontrol media",media_controls_list:{next:"Lagu berikutnya",on_off:"Nyalakan/Matikan",play_pause_stop:"Putar/jeda/stop",previous:"Lagu sebelumnya",repeat:"Mode pengulangan",shuffle:"Acak"},show_volume_level:"Tampilkan level volume",use_media_artwork:"Gunakan gambar seni media",use_media_info:"Gunakan info media",volume_controls:"Kontrol volume",volume_controls_list:{volume_buttons:"Tombol volume",volume_mute:"Bisukan",volume_set:"Level volume"}},number:{display_mode:"Mode Tampilan",display_mode_list:{buttons:"Tombol",default:"Bawaan (geser)",slider:"Geser"}},template:{badge_color:"Warna lencana",badge_icon:"Ikon lencana",content:"Konten",entity_extra:"Digunakan dalam templat dan tindakan",label:"Label",multiline_secondary:"Info sekunder multibaris?",picture:"Gambar (akan menggantikan ikon)",primary:"Informasi primer",secondary:"Informasi sekunder"},title:{subtitle:"Subjudul",subtitle_tap_action:"Tindakan ketuk subjudul",title:"Judul",title_tap_action:"Tindakan ketuk judul"},update:{show_buttons_control:"Tombol kontrol?"},vacuum:{commands:"Perintah",commands_list:{on_off:"Nyalakan/Matikan"}},weather:{show_conditions:"Kondisi?",show_temperature:"Suhu?"}},chip:{"chip-picker":{add:"Tambah cip",chips:"Cip",clear:"Hapus",edit:"Edit",select:"Pilih cip",types:{action:"Tindakan","alarm-control-panel":"Alarm",back:"Kembali",conditional:"Kondisional",entity:"Entitas",light:"Lampu",menu:"Menu",spacer:"Pemisah",template:"Templat",weather:"Cuaca"}},conditional:{chip:"Cip"},sub_element_editor:{title:"Editor cip"}},form:{alignment_picker:{values:{center:"Tengah",default:"Perataan bawaan",end:"Akhir",justify:"Rata kanan-kiri",start:"Awal"}},color_picker:{values:{default:"Warna bawaan"}},icon_type_picker:{values:{default:"Tipe bawaan","entity-picture":"Gambar entitas",icon:"Ikon",none:"Tidak ada"}},info_picker:{values:{default:"Informasi bawaan","last-changed":"Terakhir Diubah","last-updated":"Terakhir Diperbarui",name:"Nama",none:"Tidak ada",state:"Status"}},layout_picker:{values:{default:"Tata letak bawaan",horizontal:"Tata letak horizontal",vertical:"Tata letak vertikal"}}}},Nf={card:If,editor:Df}});var yC={};Z1(yC,{card:()=>Ff,default:()=>Uf,editor:()=>zf});var Ff,zf,Uf,NL=d(()=>{Ff={not_found:"Entit\xE0 non trovata"},zf={card:{chips:{alignment:"Allineamento"},climate:{hvac_modes:"Modalit\xE0 del termostato",show_temperature_control:"Controllo della temperatura?"},cover:{show_buttons_control:"Pulsanti di controllo",show_position_control:"Controllo percentuale apertura",show_tilt_position_control:"Controllo percentuale inclinazione"},fan:{show_oscillate_control:"Controllo oscillazione",show_percentage_control:"Controllo potenza"},generic:{collapsible_controls:"Nascondi i controlli quando spento",color:"Colore",content_info:"Contenuto",fill_container:"Riempi il contenitore",icon_animation:"Anima l'icona quando attiva",icon_color:"Colore dell'icona",icon_type:"Tipo icona",layout:"Disposizione",primary_info:"Informazione primaria",secondary_info:"Informazione secondaria",use_entity_picture:"Usa l'immagine dell'entit\xE0"},humidifier:{show_target_humidity_control:"Controllo umidit\xE0"},light:{incompatible_controls:"Alcuni controlli potrebbero non essere mostrati se la tua luce non li supporta.",show_brightness_control:"Controllo luminosit\xE0",show_color_control:"Controllo colore",show_color_temp_control:"Controllo temperatura",use_light_color:"Usa il colore della luce"},lock:{lock:"Blocca",open:"Aperto",unlock:"Sblocca"},"media-player":{media_controls:"Controlli media",media_controls_list:{next:"Traccia successiva",on_off:"Accendi/Spegni",play_pause_stop:"Play/Pausa/Stop",previous:"Traccia precedente",repeat:"Ciclo continuo",shuffle:"Riproduzione casuale"},show_volume_level:"Mostra volume",use_media_artwork:"Usa la copertina della sorgente",use_media_info:"Mostra le informazioni della sorgente",volume_controls:"Controlli del Volume",volume_controls_list:{volume_buttons:"Bottoni del volume",volume_mute:"Silenzia",volume_set:"Livello del volume"}},number:{display_mode:"Modalit\xE0 di visualizzazione",display_mode_list:{buttons:"Pulsanti",default:"Predefinito (cursore)",slider:"Cursore"}},template:{badge_color:"Colore del badge",badge_icon:"Icona del badge",content:"Contenuto",entity_extra:"Usato in templates ed azioni",label:"Etichetta",multiline_secondary:"Abilita frasi multilinea",picture:"Immagine (sostituir\xE0 l'icona)",primary:"Informazione primaria",secondary:"Informazione secondaria"},title:{subtitle:"Sottotitolo",subtitle_tap_action:"Azione di tap sul sottotitolo",title:"Titolo",title_tap_action:"Azione di tap sul titolo"},update:{show_buttons_control:"Pulsanti di controllo"},vacuum:{commands:"Comandi",commands_list:{on_off:"Accendi/Spegni"}},weather:{show_conditions:"Condizioni",show_temperature:"Temperatura"}},chip:{"chip-picker":{add:"Aggiungi chip",chips:"Chips",clear:"Rimuovi",edit:"Modifica",select:"Seleziona chip",types:{action:"Azione","alarm-control-panel":"Allarme",back:"Pulsante indietro",conditional:"Condizione",entity:"Entit\xE0",light:"Luce",menu:"Men\xF9",spacer:"Distanziere",template:"Modello",weather:"Meteo"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Editor di chip"}},form:{alignment_picker:{values:{center:"Centro",default:"Allineamento predefinito",end:"Fine",justify:"Giustificato",start:"Inizio"}},color_picker:{values:{default:"Colore predefinito"}},icon_type_picker:{values:{default:"Tipo predefinito","entity-picture":"Immagine dell'entit\xE0",icon:"Icona",none:"Nessuna"}},info_picker:{values:{default:"Informazione predefinita","last-changed":"Ultimo cambiamento","last-updated":"Ultimo aggiornamento",name:"Nome",none:"Nessuno",state:"Stato"}},layout_picker:{values:{default:"Disposizione predefinita",horizontal:"Disposizione orizzontale",vertical:"Disposizione verticale"}}}},Uf={card:Ff,editor:zf}});var wC={};Z1(wC,{default:()=>Wf,editor:()=>Gf});var Gf,Wf,zL=d(()=>{Gf={card:{chips:{alignment:"\uC815\uB82C"},climate:{hvac_modes:"HVAC \uBAA8\uB4DC",show_temperature_control:"\uC628\uB3C4 \uC870\uC808 \uD45C\uC2DC"},cover:{show_buttons_control:"\uCEE8\uD2B8\uB864 \uBC84\uD2BC \uD45C\uC2DC",show_position_control:"\uC704\uCE58 \uCEE8\uD2B8\uB864 \uD45C\uC2DC",show_tilt_position_control:"\uAE30\uC6B8\uAE30 \uCEE8\uD2B8\uB864 \uD45C\uC2DC"},fan:{show_oscillate_control:"\uC624\uC2E4\uB808\uC774\uD2B8 \uCEE8\uD2B8\uB864",show_percentage_control:"\uD37C\uC13C\uD2B8 \uCEE8\uD2B8\uB864"},generic:{collapsible_controls:"\uAEBC\uC838\uC788\uC744 \uB54C \uCEE8\uD2B8\uB864 \uC811\uAE30",content_info:"\uB0B4\uC6A9 \uC815\uBCF4",fill_container:"\uCF58\uD14C\uC774\uB108 \uCC44\uC6B0\uAE30",icon_animation:"\uD65C\uC131\uD654 \uC2DC \uC544\uC774\uCF58 \uC560\uB2C8\uBA54\uC774\uC158 \uC0AC\uC6A9",icon_color:"\uC544\uC774\uCF58 \uC0C9",icon_type:"\uC544\uC774\uCF58 \uD0C0\uC785",layout:"\uB808\uC774\uC544\uC6C3",primary_info:"\uAE30\uBCF8 \uC815\uBCF4",secondary_info:"\uBCF4\uC870 \uC815\uBCF4",use_entity_picture:"\uC5D4\uD2F0\uD2F0 \uC0AC\uC9C4 \uC0AC\uC6A9"},humidifier:{show_target_humidity_control:"\uC2B5\uB3C4 \uC870\uC808 \uD45C\uC2DC"},light:{incompatible_controls:"\uC870\uBA85\uC774 \uAE30\uB2A5\uC744 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uB294 \uACBD\uC6B0 \uC77C\uBD80 \uCEE8\uD2B8\uB864\uC774 \uD45C\uC2DC\uB418\uC9C0 \uC54A\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",show_brightness_control:"\uBC1D\uAE30 \uCEE8\uD2B8\uB864 \uD45C\uC2DC",show_color_control:"\uC0C9 \uCEE8\uD2B8\uB864 \uD45C\uC2DC",show_color_temp_control:"\uC0C9 \uC628\uB3C4 \uCEE8\uD2B8\uB864 \uD45C\uC2DC",use_light_color:"\uC870\uBA85 \uC0C9 \uC0AC\uC6A9"},lock:{lock:"\uC7A0\uAE08",open:"\uC5F4\uAE30",unlock:"\uC7A0\uAE08 \uD574\uC81C"},"media-player":{media_controls:"\uBBF8\uB514\uC5B4 \uCEE8\uD2B8\uB864",media_controls_list:{next:"\uB2E4\uC74C \uD2B8\uB799",on_off:"\uCF1C\uAE30/\uB044\uAE30",play_pause_stop:"\uC7AC\uC0DD/\uC77C\uC2DC \uC815\uC9C0/\uC815\uC9C0",previous:"\uC774\uC804 \uD2B8\uB799",repeat:"\uBC18\uBCF5 \uBAA8\uB4DC",shuffle:"\uC11E\uAE30"},show_volume_level:"\uBCFC\uB968 \uB808\uBCA8 \uD45C\uC2DC",use_media_artwork:"\uBBF8\uB514\uC5B4 \uC544\uD2B8\uC6CC\uD06C \uC0AC\uC6A9",use_media_info:"\uBBF8\uB514\uC5B4 \uC815\uBCF4 \uC0AC\uC6A9",volume_controls:"\uBCFC\uB968 \uCEE8\uD2B8\uB864",volume_controls_list:{volume_buttons:"\uBCFC\uB968 \uBC84\uD2BC",volume_mute:"\uC74C\uC18C\uAC70",volume_set:"\uBCFC\uB968 \uB808\uBCA8"}},template:{badge_color:"\uBC43\uC9C0 \uC0C9",badge_icon:"\uBC43\uC9C0 \uC544\uC774\uCF58",content:"\uB0B4\uC6A9",entity_extra:"\uD15C\uD50C\uB9BF \uBC0F \uC791\uC5C5\uC5D0 \uC0AC\uC6A9",multiline_secondary:"Multiline secondary?",picture:"\uADF8\uB9BC (\uC544\uC774\uCF58 \uB300\uCCB4)",primary:"\uAE30\uBCF8 \uC815\uBCF4",secondary:"\uBCF4\uC870 \uC815\uBCF4"},title:{subtitle:"\uBD80\uC81C\uBAA9",subtitle_tap_action:"\uBD80\uC81C\uBAA9 \uD0ED \uC561\uC158",title:"\uC81C\uBAA9",title_tap_action:"\uC81C\uBAA9 \uD0ED \uC561\uC158"},update:{show_buttons_control:"\uCEE8\uD2B8\uB864 \uBC84\uD2BC \uD45C\uC2DC"},vacuum:{commands:"\uBA85\uB839\uC5B4",commands_list:{on_off:"\uCF1C\uAE30/\uB044\uAE30"}},weather:{show_conditions:"\uC870\uAC74 \uD45C\uC2DC",show_temperature:"\uC628\uB3C4 \uD45C\uC2DC"}},chip:{"chip-picker":{add:"\uCE69 \uCD94\uAC00",chips:"\uCE69",clear:"\uD074\uB9AC\uC5B4",edit:"\uC218\uC815",select:"\uCE69 \uC120\uD0DD",types:{action:"\uC561\uC158","alarm-control-panel":"\uC54C\uB78C",back:"\uC774\uC804",conditional:"Conditional",entity:"\uC5D4\uD2F0\uD2F0",light:"\uC870\uBA85",menu:"\uBA54\uB274",template:"\uD15C\uD50C\uB9BF",weather:"\uB0A0\uC528"}},conditional:{chip:"\uCE69"},sub_element_editor:{title:"\uCE69 \uC5D0\uB514\uD130"}},form:{alignment_picker:{values:{center:"\uC911\uC559",default:"\uAE30\uBCF8 \uC815\uB82C",end:"\uB05D",justify:"\uD589 \uC815\uB82C",start:"\uC2DC\uC791"}},color_picker:{values:{default:"\uAE30\uBCF8 \uC0C9"}},icon_type_picker:{values:{default:"\uAE30\uBCF8 \uD0C0\uC785","entity-picture":"\uC5D4\uD2F0\uD2F0 \uC0AC\uC9C4",icon:"\uC544\uC774\uCF58",none:"\uC5C6\uC74C"}},info_picker:{values:{default:"\uAE30\uBCF8 \uC815\uBCF4","last-changed":"\uB9C8\uC9C0\uB9C9 \uBCC0\uACBD","last-updated":"\uB9C8\uC9C0\uB9C9 \uC5C5\uB370\uC774\uD2B8",name:"\uC774\uB984",none:"\uC5C6\uC74C",state:"\uC0C1\uD0DC"}},layout_picker:{values:{default:"\uAE30\uBCF8 \uB808\uC774\uC544\uC6C3",horizontal:"\uC218\uD3C9 \uB808\uC774\uC544\uC6C3",vertical:"\uC218\uC9C1 \uB808\uC774\uC544\uC6C3"}}}},Wf={editor:Gf}});var kC={};Z1(kC,{card:()=>jf,default:()=>Yf,editor:()=>Kf});var jf,Kf,Yf,UL=d(()=>{jf={not_found:"Enhet ikke funnet"},Kf={card:{chips:{alignment:"Justering"},climate:{hvac_modes:"HVAC-moduser",show_temperature_control:"Temperaturkontroll?"},cover:{show_buttons_control:"Kontrollere med knapper?",show_position_control:"Posisjonskontroll?",show_tilt_position_control:"Vippe kontroll?"},fan:{show_oscillate_control:"Oscillerende kontroll?",show_percentage_control:"Prosentvis kontroll?"},generic:{collapsible_controls:"Skjul kontroller n\xE5r av",color:"Farge",content_info:"Innhold",fill_container:"Fyll beholder",icon_animation:"Animer ikon n\xE5r aktivt?",icon_color:"Ikon farge",icon_type:"Ikontype",layout:"Oppsett",primary_info:"Prim\xE6rinformasjon",secondary_info:"Sekund\xE6rinformasjon",use_entity_picture:"Bruk enhetsbilde?"},humidifier:{show_target_humidity_control:"Fuktighetskontroll?"},light:{incompatible_controls:"Noen kontroller vises kanskje ikke hvis lyset ditt ikke st\xF8tter denne funksjonen.",show_brightness_control:"Lysstyrkekontroll?",show_color_control:"Fargekontroll?",show_color_temp_control:"Temperatur fargekontroll?",use_light_color:"Bruk lys farge"},lock:{lock:"L\xE5s",open:"\xC5pne",unlock:"L\xE5s opp"},"media-player":{media_controls:"Media kontroller",media_controls_list:{next:"Neste spor",on_off:"Sl\xE5 p\xE5/av",play_pause_stop:"Spill/pause/stopp",previous:"Forrige spor",repeat:"Gjenta",shuffle:"Bland"},show_volume_level:"Vis volumniv\xE5",use_media_artwork:"Bruk mediabilde",use_media_info:"Bruk mediainformasjon",volume_controls:"Volumkontroller",volume_controls_list:{volume_buttons:"Volumknapper",volume_mute:"Demp",volume_set:"Volumniv\xE5"}},number:{display_mode:"Visningsmodus",display_mode_list:{buttons:"Knapper",default:"Standard (skyveknapp)",slider:"Skyveknapp"}},template:{badge_color:"Badge farge",badge_icon:"Badge ikon",content:"Innhold",entity_extra:"Brukes i maler og handlinger",label:"Etikett",multiline_secondary:"Multilinje sekund\xE6r?",picture:"Bilde (erstatter ikonet)",primary:"Prim\xE6rinformasjon",secondary:"Sekund\xE6rinformasjon"},title:{subtitle:"Undertekst",subtitle_tap_action:"Undertekst tap action",title:"Tittel",title_tap_action:"Tittel tap action"},update:{show_buttons_control:"Kontroller knapper?"},vacuum:{commands:"Kommandoer",commands_list:{on_off:"Sl\xE5 p\xE5/av"}},weather:{show_conditions:"Forhold?",show_temperature:"Temperatur?"}},chip:{"chip-picker":{add:"Legg til chip",chips:"Chips",clear:"Klare",edit:"Endre",select:"Velg chip",types:{action:"Handling","alarm-control-panel":"Alarm",back:"Tilbake",conditional:"Betinget",entity:"Entitet",light:"Lys",menu:"Meny",spacer:"Mellomrom",template:"Mal",weather:"V\xE6r"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip redakt\xF8r"}},form:{alignment_picker:{values:{center:"Senter",default:"Standard justering",end:"Slutt",justify:"Blokkjuster",start:"Start"}},color_picker:{values:{default:"Standard farge"}},icon_type_picker:{values:{default:"Standard type","entity-picture":"Enhetsbilde",icon:"Ikon",none:"Ingen"}},info_picker:{values:{default:"Standard informasjon","last-changed":"Sist endret","last-updated":"Sist oppdatert",name:"Navn",none:"Ingen",state:"Tilstand"}},layout_picker:{values:{default:"Standardoppsett",horizontal:"Horisontalt oppsett",vertical:"Vertikalt oppsett"}}}},Yf={card:jf,editor:Kf}});var EC={};Z1(EC,{card:()=>qf,default:()=>Qf,editor:()=>Xf});var qf,Xf,Qf,GL=d(()=>{qf={not_found:"Entiteit niet gevonden"},Xf={card:{chips:{alignment:"Uitlijning"},climate:{hvac_modes:"HVAC-Modi",show_temperature_control:"Temperatuur bediening?"},cover:{show_buttons_control:"Bedieningsknoppen?",show_position_control:"Positie bediening?",show_tilt_position_control:"Kantel bediening?"},empty:{no_config_options:"Deze kaart heeft geen configuratie opties."},fan:{show_direction_control:"Richting bediening?",show_oscillate_control:"Oscillatie bediening?",show_percentage_control:"Bediening middels percentage?"},generic:{collapsible_controls:"Bedieningselementen verbergen wanneer uitgeschakeld",color:"Kleur",content_info:"Inhoud",fill_container:"Vul container",icon_animation:"Icoon animeren indien actief?",icon_color:"Icoon kleur",icon_type:"Icoon type",layout:"Lay-out",primary_info:"Primaire informatie",secondary_info:"Secundaire informatie",use_entity_picture:"Gebruik afbeelding van entiteit?"},humidifier:{show_target_humidity_control:"Vochtigheid bediening?"},light:{incompatible_controls:"Sommige bedieningselementen worden mogelijk niet weergegeven als uw lamp deze functie niet ondersteunt.",show_brightness_control:"Helderheidsbediening?",show_color_control:"Kleur bediening?",show_color_temp_control:"Kleurtemperatuur bediening?",use_light_color:"Gebruik licht kleur"},lock:{lock:"Vergrendel",open:"Open",unlock:"Ontgrendel"},"media-player":{media_controls:"Mediabediening",media_controls_list:{next:"Volgende nummer",on_off:"Zet aan/uit",play_pause_stop:"Speel/pauze/stop",previous:"Vorige nummer",repeat:"Herhalen",shuffle:"Willekeurig afspelen"},show_volume_level:"Toon volumeniveau",use_media_artwork:"Gebruik media omslag",use_media_info:"Gebruik media informatie",volume_controls:"Volumebediening",volume_controls_list:{volume_buttons:"Volume knoppen",volume_mute:"Dempen",volume_set:"Volumeniveau"}},number:{display_mode:"Weergave Modus",display_mode_list:{buttons:"Knoppen",default:"Standaard (schuifbalk)",slider:"Schuifbalk"}},template:{badge_color:"Badge kleur",badge_icon:"Badge icoon",content:"Inhoud",entity_extra:"Gebruikt in sjablonen en acties",label:"Label",multiline_secondary:"Secundaire informatie op meerdere regels tonen?",picture:"Afbeelding (zal het icoon vervangen)",primary:"Primaire informatie",secondary:"Secundaire informatie"},title:{subtitle:"Ondertitel",subtitle_tap_action:"Ondertitel tik actie",title:"Titel",title_tap_action:"Titel tik actie"},update:{show_buttons_control:"Bedieningsknoppen?"},vacuum:{commands:"Commando's",commands_list:{on_off:"Zet aan/uit"}},weather:{show_conditions:"Weersomstandigheden?",show_temperature:"Temperatuur?"}},chip:{"chip-picker":{add:"Toevoegen chip",chips:"Chips",clear:"Maak leeg",edit:"Bewerk",select:"Selecteer chip",types:{action:"Actie","alarm-control-panel":"Alarm",back:"Terug",conditional:"Voorwaardelijk",entity:"Entiteit",light:"Licht",menu:"Menu",spacer:"Afstandhouder",template:"Sjabloon",weather:"Weer"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip-editor"}},form:{alignment_picker:{values:{center:"Midden",default:"Standaard uitlijning",end:"Einde",justify:"Uitlijnen",start:"Begin"}},color_picker:{values:{default:"Standaard kleur"}},icon_type_picker:{values:{default:"Standaard icoon type","entity-picture":"Entiteit afbeelding",icon:"Icoon",none:"Geen"}},info_picker:{values:{default:"Standaard informatie","last-changed":"Laatst gewijzigd","last-updated":"Laatst bijgewerkt",name:"Naam",none:"Geen",state:"Staat"}},layout_picker:{values:{default:"Standaard lay-out",horizontal:"Horizontale lay-out",vertical:"Verticale lay-out"}}}},Qf={card:qf,editor:Xf}});var RC={};Z1(RC,{card:()=>Jf,default:()=>tv,editor:()=>ev});var Jf,ev,tv,WL=d(()=>{Jf={not_found:"Nie znaleziono encji"},ev={card:{chips:{alignment:"Wyr\xF3wnanie"},climate:{hvac_modes:"Tryby urz\u0105dzenia",show_temperature_control:"Sterowanie temperatur\u0105?"},cover:{show_buttons_control:"Przyciski steruj\u0105ce?",show_position_control:"Sterowanie po\u0142o\u017Ceniem?",show_tilt_position_control:"Sterowanie poziomem otwarcia?"},fan:{show_direction_control:"Kontrola kierunku?",show_oscillate_control:"Sterowanie oscylacj\u0105?",show_percentage_control:"Sterowanie procentowe?"},generic:{collapsible_controls:"Zwi\u0144 sterowanie, je\u015Bli wy\u0142\u0105czone",color:"Kolor",content_info:"Zawarto\u015B\u0107",fill_container:"Wype\u0142nij zawarto\u015Bci\u0105",icon_animation:"Animowa\u0107, gdy aktywny?",icon_color:"Kolor ikony",icon_type:"Typ ikony",layout:"Uk\u0142ad",primary_info:"Informacje g\u0142\xF3wne",secondary_info:"Informacje drugorz\u0119dne",use_entity_picture:"U\u017Cy\u0107 obrazu encji?"},humidifier:{show_target_humidity_control:"Sterowanie wilgotno\u015Bci\u0105?"},light:{incompatible_controls:"Niekt\xF3re funkcje s\u0105 niewidoczne, je\u015Bli \u015Bwiat\u0142o ich nie obs\u0142uguje.",show_brightness_control:"Sterowanie jasno\u015Bci\u0105?",show_color_control:"Sterowanie kolorami?",show_color_temp_control:"Sterowanie temperatur\u0105 \u015Bwiat\u0142a?",use_light_color:"U\u017Cyj koloru \u015Bwiat\u0142a"},lock:{lock:"Zablokuj",open:"Otw\xF3rz",unlock:"Odblokuj"},"media-player":{media_controls:"Sterowanie multimediami",media_controls_list:{next:"Nast\u0119pne nagranie",on_off:"W\u0142\u0105cz/wy\u0142\u0105cz",play_pause_stop:"Odtw\xF3rz/Pauza/Zatrzymaj",previous:"Poprzednie nagranie",repeat:"Powtarzanie",shuffle:"Losowo"},show_volume_level:"Wy\u015Bwietl poziom g\u0142o\u015Bno\u015Bci",use_media_artwork:"U\u017Cyj ok\u0142adek multimedi\xF3w",use_media_info:"U\u017Cyj informacji o multimediach",volume_controls:"Sterowanie g\u0142o\u015Bno\u015Bci\u0105",volume_controls_list:{volume_buttons:"Przyciski g\u0142o\u015Bno\u015Bci",volume_mute:"Wycisz",volume_set:"Poziom g\u0142o\u015Bno\u015Bci"}},number:{display_mode:"Spos\xF3b wy\u015Bwietlania",display_mode_list:{buttons:"Przyciski",default:"Domy\u015Blnie (suwak)",slider:"Suwak"}},template:{badge_color:"Kolor odznaki",badge_icon:"Ikona odznaki",content:"Zawarto\u015B\u0107",entity_extra:"U\u017Cywane w szablonach i akcjach",label:"Etykieta",multiline_secondary:"Drugorz\u0119dne wielowierszowe?",picture:"Obraz (zamiast ikony)",primary:"Informacje g\u0142\xF3wne",secondary:"Informacje drugorz\u0119dne"},title:{subtitle:"Podtytu\u0142",subtitle_tap_action:"Akcja na podtytule",title:"Tytu\u0142",title_tap_action:"Akcja na tytule"},update:{show_buttons_control:"Przyciski steruj\u0105ce?"},vacuum:{commands:"Polecenia",commands_list:{on_off:"W\u0142\u0105cz/Wy\u0142\u0105cz"}},weather:{show_conditions:"Warunki?",show_temperature:"Temperatura?"}},chip:{"chip-picker":{add:"Dodaj czip",chips:"Czipy",clear:"Wyczy\u015B\u0107",edit:"Edytuj",select:"Wybierz czip",types:{action:"Akcja","alarm-control-panel":"Alarm",back:"Wstecz",conditional:"Warunkowy",entity:"Encja",light:"\u015Awiat\u0142o",menu:"Menu",spacer:"Odst\u0119p",template:"Szablon",weather:"Pogoda"}},conditional:{chip:"Czip"},sub_element_editor:{title:"Edytor czip\xF3w"}},form:{alignment_picker:{values:{center:"Wy\u015Brodkowanie",default:"Wyr\xF3wnanie domy\u015Blne",end:"Wyr\xF3wnanie do prawej",justify:"Justowanie",start:"Wyr\xF3wnanie do lewej"}},color_picker:{values:{default:"Domy\u015Blny kolor"}},icon_type_picker:{values:{default:"Domy\u015Blny typ","entity-picture":"Obraz encji",icon:"Ikona",none:"Brak"}},info_picker:{values:{default:"Domy\u015Blne informacje","last-changed":"Ostatnia zmiana","last-updated":"Ostatnia aktualizacja",name:"Nazwa",none:"Brak",state:"Stan"}},layout_picker:{values:{default:"Uk\u0142ad domy\u015Blny",horizontal:"Uk\u0142ad poziomy",vertical:"Uk\u0142ad pionowy"}}}},tv={card:Jf,editor:ev}});var BC={};Z1(BC,{card:()=>rv,default:()=>ov,editor:()=>Cv,migration:()=>iv});var rv,Cv,iv,ov,jL=d(()=>{rv={not_found:"Entidade n\xE3o encontrada"},Cv={badge:{template:{area_helper:"Usada em modelos",content:"Conte\xFAdo",entity_helper:"Usada em modelos e intera\xE7\xF5es",label:"R\xF3tulo"}},card:{chips:{alignment:"Alinhamento"},climate:{hvac_modes:"Modos do HVAC",show_temperature_control:"Controle de temperatura?"},cover:{show_buttons_control:"Bot\xF5es de controle?",show_position_control:"Controle de posi\xE7\xE3o?",show_tilt_position_control:"Controle de inclina\xE7\xE3o?"},empty:{no_config_options:"Esse card n\xE3o possui op\xE7\xF5es de configura\xE7\xE3o."},fan:{show_direction_control:"Controle de dire\xE7\xE3o?",show_oscillate_control:"Controle de oscila\xE7\xE3o?",show_percentage_control:"Controle de porcentagem?"},generic:{area:"\xC1rea",collapsible_controls:"Recolher controles quando desligado",color:"Cor",content_info:"Conte\xFAdo",entity:"Entidade",fill_container:"Preencher espa\xE7o",icon_animation:"Animar \xEDcone quando ativo?",icon_color:"Cor do \xEDcone",icon_type:"Tipo do \xEDcone",layout:"Layout",picture:"Imagem",picture_helper:"Se definida, ir\xE1 substituir o \xEDcone.",primary_info:"Informa\xE7\xE3o prim\xE1ria",secondary_info:"Informa\xE7\xE3o secund\xE1ria",use_entity_picture:"Usar imagem da entidade?"},humidifier:{show_target_humidity_control:"Controle de umidade?"},light:{incompatible_controls:"Alguns controles podem n\xE3o ser exibidos se sua luz n\xE3o suportar o recurso.",show_brightness_control:"Controle de brilho?",show_color_control:"Controle de cor?",show_color_temp_control:"Controle de temperatura de cor?",use_light_color:"Usar cor da luz"},lock:{lock:"Bloquear",open:"Abrir",unlock:"Desbloquear"},"media-player":{media_controls:"Controles de m\xEDdia",media_controls_list:{next:"Pr\xF3xima faixa",on_off:"Ligar/Desligar",play_pause_stop:"Reproduzir/pausar/parar",previous:"Faixa anterior",repeat:"Modo repeti\xE7\xE3o",shuffle:"Embaralhar"},show_volume_level:"Mostrar n\xEDvel de volume",use_media_artwork:"Usar arte da m\xEDdia",use_media_info:"Usar informa\xE7\xE3o da m\xEDdia",volume_controls:"Controles de volume",volume_controls_list:{volume_buttons:"Bot\xF5es de volume",volume_mute:"Mudo",volume_set:"N\xEDvel de volume"}},number:{display_mode:"Modo de exibi\xE7\xE3o",display_mode_list:{buttons:"Bot\xF5es",default:"Padr\xE3o (deslizante)",slider:"Deslizante"}},template:{area:"\xC1rea",area_helper:"Usada em modelos e recursos",badge:"Badge",badge_color:"Cor do badge",badge_icon:"\xCDcone do badge",badge_text:"Texto do badge",badge_text_helper:"Se definido, ir\xE1 substituir o \xEDcone.",content:"Conte\xFAdo",entity_extra:"Usado em modelos e a\xE7\xF5es",entity_helper:"Usada em modelos, intera\xE7\xF5es e recursos",entity_helper_legacy:"Usada em modelos e intera\xE7\xF5es",label:"R\xF3tulo",layout:"Layout",multiline_secondary:"Permitir informa\xE7\xE3o secund\xE1ria em v\xE1rias linhas",multiline_secondary_helper:"O card pode ficar mais alto para acomodar o texto e nem sempre ir\xE1 se alinhar ao sistema de grade.",picture:"Imagem (ir\xE1 substituir o \xEDcone)",primary:"Informa\xE7\xE3o prim\xE1ria",secondary:"Informa\xE7\xE3o secund\xE1ria"},title:{alignment:"Alinhamento",subtitle:"Legenda",subtitle_tap_action:"A\xE7\xE3o de toque na legenda",title:"T\xEDtulo",title_tap_action:"A\xE7\xE3o de toque no t\xEDtulo"},update:{show_buttons_control:"Bot\xF5es de controle?"},vacuum:{commands:"Comandos",commands_list:{on_off:"Ligar/Desligar"}},weather:{show_conditions:"Condi\xE7\xF5es?",show_temperature:"Temperatura?"}},chip:{"chip-picker":{add:"Adicionar chip",chips:"Chips",clear:"Limpar",edit:"Editar",select:"Selecionar chip",types:{action:"A\xE7\xE3o","alarm-control-panel":"Alarme",back:"Voltar",conditional:"Condicional",entity:"Entidade",light:"Luz",menu:"Menu",quickbar:"Barra r\xE1pida",spacer:"Espa\xE7ador",template:"Template",weather:"Clima"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Editor de chip"}},form:{alignment_picker:{values:{center:"Centro",default:"Alinhamento padr\xE3o",end:"Fim",justify:"Justificado",start:"In\xEDcio"}},color_picker:{values:{default:"Cor padr\xE3o"}},icon_type_picker:{values:{default:"Tipo padr\xE3o","entity-picture":"Imagem da entidade",icon:"\xCDcone",none:"Nenhum"}},info_picker:{values:{default:"Informa\xE7\xE3o padr\xE3o","last-changed":"\xDAltima altera\xE7\xE3o","last-updated":"\xDAltima atualiza\xE7\xE3o",name:"Nome",none:"Nenhum",state:"Estado"}},layout_picker:{values:{default:"Layout padr\xE3o",horizontal:"Layout horizontal",vertical:"Layout vertical"}}},section:{badge:"Badge",content:"Conte\xFAdo",context:"Contexto",features:"Recursos",interactions:"Intera\xE7\xF5es",layout:"Layout"}},iv={description:"A configura\xE7\xE3o do seu card foi migrada para a nova vers\xE3o. Voc\xEA encontra mais informa\xE7\xF5es sobre as mudan\xE7as {link}.",ok:"Ok",post:"no post do GitHub",revert:"Reverter",title:"Card atualizado"},ov={card:rv,editor:Cv,migration:iv}});var $C={};Z1($C,{card:()=>Hv,default:()=>Vv,editor:()=>av});var Hv,av,Vv,KL=d(()=>{Hv={not_found:"Entidade n\xE3o encontrada"},av={card:{chips:{alignment:"Alinhamento"},climate:{hvac_modes:"Modos HVAC",show_temperature_control:"Controlo de temperatura?"},cover:{show_buttons_control:"Bot\xF5es de controlo?",show_position_control:"Controlo de posi\xE7\xE3o?",show_tilt_position_control:"Controlo de inclina\xE7\xE3o?"},fan:{show_oscillate_control:"Controlo de oscila\xE7\xE3o?",show_percentage_control:"Controlo de percentagem?"},generic:{collapsible_controls:"Colapsar controlos quando desligado",color:"Cor",content_info:"Conte\xFAdo",fill_container:"Preencher contentor",icon_animation:"Animar \xEDcone quando ativo?",icon_color:"Cor do \xEDcone",icon_type:"Tipo de \xEDcone",layout:"Layout",primary_info:"Informa\xE7\xE3o principal",secondary_info:"Informa\xE7\xE3o secund\xE1ria",use_entity_picture:"Usar imagem da entidade?"},humidifier:{show_target_humidity_control:"Controlo de humidade?"},light:{incompatible_controls:"Alguns controlos podem n\xE3o ser exibidos se a luz n\xE3o suportar a funcionalidade.",show_brightness_control:"Controlo de brilho?",show_color_control:"Controlo de cor?",show_color_temp_control:"Controlo de temperatura da cor?",use_light_color:"Usar cor da luz"},lock:{lock:"Trancar",open:"Aberto",unlock:"Destrancar"},"media-player":{media_controls:"Controlos de media",media_controls_list:{next:"Pr\xF3xima faixa",on_off:"Ligar/Desligar",play_pause_stop:"Tocar/pausa/stop",previous:"Faixa anterior",repeat:"Modo repetir",shuffle:"Baralhar"},show_volume_level:"Mostrar n\xEDvel do volume",use_media_artwork:"Usar arte do media",use_media_info:"Usar informa\xE7\xE3o do media",volume_controls:"Controlos de volume",volume_controls_list:{volume_buttons:"Bot\xF5es de volume",volume_mute:"Calar",volume_set:"N\xEDvel do volume"}},number:{display_mode:"Modo de exibi\xE7\xE3o",display_mode_list:{buttons:"Bot\xF5es",default:"Por defeito (slider)",slider:"Deslizador"}},template:{badge_color:"Cor do crach\xE1",badge_icon:"Ic\xF3ne do crach\xE1",content:"Conte\xFAdo",entity_extra:"Usado em modelos e a\xE7\xF5es",label:"R\xF3tulo",multiline_secondary:"Secund\xE1ria multilinha?",picture:"Imagem (ir\xE1 substituir o \xEDcone)",primary:"Informa\xE7\xE3o principal",secondary:"Informa\xE7\xE3o secund\xE1ria"},title:{subtitle:"Subt\xEDtulo",subtitle_tap_action:"A\xE7\xE3o ao tocar no subt\xEDtulo",title:"T\xEDtulo",title_tap_action:"A\xE7\xE3o ao tocar no t\xEDtulo"},update:{show_buttons_control:"Bot\xF5es de controlo?"},vacuum:{commands:"Comandos",commands_list:{on_off:"Ligar/Desligar"}},weather:{show_conditions:"Condi\xE7\xF5es?",show_temperature:"Temperatura?"}},chip:{"chip-picker":{add:"Adicionar ficha",chips:"Fichas",clear:"Limpar",edit:"Editar",select:"Selecionar ficha",types:{action:"A\xE7\xE3o","alarm-control-panel":"Alarme",back:"Voltar",conditional:"Condicional",entity:"Entidade",light:"Ilumina\xE7\xE3o",menu:"Menu",spacer:"Espa\xE7ador",template:"Modelo",weather:"Clima"}},conditional:{chip:"Ficha"},sub_element_editor:{title:"Editor de fichas"}},form:{alignment_picker:{values:{center:"Centrado",default:"Alinhamento predefinido",end:"Fim",justify:"Justificado",start:"In\xEDcio"}},color_picker:{values:{default:"Cor padr\xE3o"}},icon_type_picker:{values:{default:"Tipo predefinido","entity-picture":"Entidade de imagem",icon:"\xCDcone",none:"Nenhum"}},info_picker:{values:{default:"Informa\xE7\xF5es padr\xE3o","last-changed":"\xDAltima altera\xE7\xE3o","last-updated":"\xDAltima atualiza\xE7\xE3o",name:"Nome",none:"Nenhum",state:"Estado"}},layout_picker:{values:{default:"Layout padr\xE3o",horizontal:"Layout horizontal",vertical:"Layout vertical"}}}},Vv={card:Hv,editor:av}});var DC={};Z1(DC,{default:()=>Lv,editor:()=>nv});var nv,Lv,qL=d(()=>{nv={card:{chips:{alignment:"Aliniere"},climate:{hvac_modes:"Moduri HVAC",show_temperature_control:"Comenzi temperatur\u0103?"},cover:{show_buttons_control:"Comenzi pentru control?",show_position_control:"Comand\u0103 pentru pozi\u021Bie?",show_tilt_position_control:"Comand\u0103 pentru \xEEnclinare?"},fan:{icon_animation:"Animare pictograma la activare?",show_oscillate_control:"Comand\u0103 oscila\u021Bie?",show_percentage_control:"Comand\u0103 procent?"},generic:{collapsible_controls:"Restr\xE2ngere la dezactivare",content_info:"Con\u021Binut",fill_container:"Umplere container",icon_color:"Culoare pictogram\u0103",icon_type:"Tip pictogram\u0103",layout:"Aranjare",primary_info:"Informa\u021Bie principal\u0103",secondary_info:"Informa\u021Bie secundar\u0103",use_entity_picture:"Imagine?"},humidifier:{show_target_humidity_control:"Comenzi umiditate?"},light:{incompatible_controls:"Unele comenzi ar putea s\u0103 nu fie afi\u0219ate dac\u0103 lumina nu suport\u0103 aceast\u0103 caracteristic\u0103.",show_brightness_control:"Comand\u0103 pentru str\u0103lucire?",show_color_control:"Comand\u0103 pentru culoare?",show_color_temp_control:"Comand\u0103 pentru temperatur\u0103 de culoare?",use_light_color:"Folose\u0219te culoarea luminii"},lock:{lock:"\xCEncuie",open:"Deschide",unlock:"Descuie"},"media-player":{media_controls:"Comenzi media",media_controls_list:{next:"Pista urm\u0103toare",on_off:"Pornit/Oprit",play_pause_stop:"Redare/Pauz\u0103/Stop",previous:"Pista anterioar\u0103",repeat:"Mod repetare",shuffle:"Amestecare"},show_volume_level:"Nivel volum",use_media_artwork:"Grafic\u0103 media",use_media_info:"Informa\u021Bii media",volume_controls:"Comenzi volum",volume_controls_list:{volume_buttons:"Comenzi volum",volume_mute:"Dezactivare sunet",volume_set:"Nivel volum"}},template:{badge_color:"Culoare insign\u0103",badge_icon:"Pictogram\u0103 insign\u0103",content:"Con\u021Binut",entity_extra:"Folosit\u0103 \xEEn \u0219abloane \u0219i ac\u021Biuni",multiline_secondary:"Informa\u021Bie secundar\u0103 pe mai multe linii?",picture:"Imagine (inlocuie\u0219te pictograma)",primary:"Informa\u021Bie principal\u0103",secondary:"Informa\u021Bie secundar\u0103"},title:{subtitle:"Subtitlu",title:"Titlu"},update:{show_buttons_control:"Comenzi control?"},vacuum:{commands:"Comenzi"},weather:{show_conditions:"Condi\u021Bii?",show_temperature:"Temperatur\u0103?"}},chip:{"chip-picker":{add:"Adaug\u0103 jeton",chips:"Jetoane",clear:"\u0218terge",edit:"Modific\u0103",select:"Alege jeton",types:{action:"Ac\u021Biune","alarm-control-panel":"Alarm\u0103",back:"\xCEnapoi",conditional:"Condi\u021Bional",entity:"Entitate",light:"Lumin\u0103",menu:"Meniu",template:"\u0218ablon",weather:"Vreme"}},conditional:{chip:"Jeton"},sub_element_editor:{title:"Editor jeton"}},form:{alignment_picker:{values:{center:"Centrat",default:"Aliniere implicit\u0103",end:"Dreapta",justify:"Umplere",start:"St\xE2nga"}},color_picker:{values:{default:"Culoare implicit\u0103"}},icon_type_picker:{values:{default:"Tip implicit","entity-picture":"Imagine",icon:"Pictogram\u0103",none:"Niciuna"}},info_picker:{values:{default:"Informa\u021Bie implicit\u0103","last-changed":"Ultima modificare","last-updated":"Ultima actulizare",name:"Nume",none:"Niciuna",state:"Stare"}},layout_picker:{values:{default:"Aranjare implicit\u0103",horizontal:"Orizontal\u0103",vertical:"Vertical\u0103"}}}},Lv={editor:nv}});var NC={};Z1(NC,{card:()=>sv,default:()=>Mv,editor:()=>lv});var sv,lv,Mv,XL=d(()=>{sv={not_found:"\u0421\u0443\u0449\u043D\u043E\u0441\u0442\u044C \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430"},lv={card:{chips:{alignment:"\u0412\u044B\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u043D\u0438\u0435"},climate:{hvac_modes:"\u0420\u0435\u0436\u0438\u043C\u044B \u0440\u0430\u0431\u043E\u0442\u044B",show_temperature_control:"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u0446\u0435\u043B\u0435\u0432\u043E\u0439 \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u043E\u0439?"},cover:{show_buttons_control:"\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0438 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F?",show_position_control:"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u043F\u043E\u0437\u0438\u0446\u0438\u0435\u0439?",show_tilt_position_control:"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u043D\u0430\u043A\u043B\u043E\u043D\u043E\u043C?"},empty:{no_config_options:"\u042D\u0442\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043D\u0435 \u0438\u043C\u0435\u0435\u0442 \u043E\u043F\u0446\u0438\u0439 \u043A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438."},fan:{icon_animation:"\u0410\u043D\u0438\u043C\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438\u043A\u043E\u043D\u043A\u0443 \u043A\u043E\u0433\u0434\u0430 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E?",show_direction_control:"\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435?",show_oscillate_control:"Oscillate control?",show_percentage_control:"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u043F\u0440\u043E\u0446\u0435\u043D\u0442\u0430\u043C\u0438?"},generic:{collapsible_controls:"\u0421\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0442\u044C \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u043F\u0440\u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0438",color:"\u0426\u0432\u0435\u0442",content_info:"\u0421\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435",fill_container:"\u0417\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435",icon_animation:"\u0410\u043D\u0438\u043C\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438\u043A\u043E\u043D\u043A\u0443, \u043A\u043E\u0433\u0434\u0430 \u0430\u043A\u0442\u0438\u0432\u043D\u0430?",icon_color:"\u0426\u0432\u0435\u0442 \u0438\u043A\u043E\u043D\u043A\u0438",icon_type:"\u0422\u0438\u043F \u0438\u043A\u043E\u043D\u043A\u0438",layout:"\u0420\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435",primary_info:"\u041E\u0441\u043D\u043E\u0432\u043D\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F",secondary_info:"\u0412\u0442\u043E\u0440\u043E\u0441\u0442\u0435\u043F\u0435\u043D\u043D\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F",use_entity_picture:"\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043E\u0431\u044A\u0435\u043A\u0442\u0430?"},humidifier:{show_target_humidity_control:"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u0446\u0435\u043B\u0435\u0432\u044B\u043C \u0443\u0440\u043E\u0432\u0435\u043D\u0435\u043C \u0432\u043B\u0430\u0436\u043D\u043E\u0441\u0442\u0438?"},light:{incompatible_controls:"\u041D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u043C\u043E\u0433\u0443\u0442 \u043D\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0442\u044C\u0441\u044F, \u0435\u0441\u043B\u0438 \u0432\u0430\u0448 \u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u044D\u0442\u0438 \u0444\u0443\u043D\u043A\u0446\u0438\u0438.",show_brightness_control:"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u044F\u0440\u043A\u043E\u0441\u0442\u044C\u044E?",show_color_control:"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u0446\u0432\u0435\u0442\u043E\u043C?",show_color_temp_control:"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u0446\u0432\u0435\u0442\u043E\u0432\u043E\u0439 \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u043E\u0439?",use_light_color:"\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u0446\u0432\u0435\u0442 \u0441\u0432\u0435\u0442\u0430"},lock:{lock:"\u0417\u0430\u043A\u0440\u044B\u0442\u043E",open:"\u041E\u0442\u043A\u0440\u044B\u0442\u043E",unlock:"\u0420\u0430\u0437\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043E"},"media-player":{media_controls:"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043C\u0435\u0434\u0438\u0430-\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E\u043C",media_controls_list:{next:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",on_off:"\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435/\u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435",play_pause_stop:"\u0412\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0434\u0435\u043D\u0438\u0435/\u043F\u0430\u0443\u0437\u0430/\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",previous:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",repeat:"\u0420\u0435\u0436\u0438\u043C \u043F\u043E\u0432\u0442\u043E\u0440\u0430",shuffle:"\u041F\u0435\u0440\u0435\u043C\u0435\u0448\u0438\u0432\u0430\u043D\u0438\u0435"},show_volume_level:"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u0438",use_media_artwork:"\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443 \u0441 \u043C\u0435\u0434\u0438\u0430-\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430",use_media_info:"\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044E \u0441 \u043C\u0435\u0434\u0438\u0430-\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430",volume_controls:"\u0420\u0435\u0433\u0443\u043B\u044F\u0442\u043E\u0440 \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u0438",volume_controls_list:{volume_buttons:"\u041A\u043D\u043E\u043F\u043A\u0438 \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u0438",volume_mute:"\u0411\u0435\u0437 \u0437\u0432\u0443\u043A\u0430",volume_set:"\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u0438"}},number:{display_mode:"\u0420\u0435\u0436\u0438\u043C \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F",display_mode_list:{buttons:"\u041A\u043D\u043E\u043F\u043A\u0438",default:"\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u043E (\u0441\u043B\u0430\u0439\u0434\u0435\u0440)",slider:"\u0421\u043B\u0430\u0439\u0434\u0435\u0440"}},template:{badge_color:"\u0426\u0432\u0435\u0442 \u0437\u043D\u0430\u0447\u043A\u0430",badge_icon:"\u0418\u043A\u043E\u043D\u043A\u0430 \u0437\u043D\u0430\u0447\u043A\u0430",content:"\u0421\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435",entity_extra:"\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0432 \u0448\u0430\u0431\u043B\u043E\u043D\u0430\u0445 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F\u0445",label:"\u042F\u0440\u043B\u044B\u043A",multiline_secondary:"\u041C\u043D\u043E\u0433\u043E\u0441\u0442\u0440\u043E\u0447\u043D\u0430\u044F \u0412\u0442\u043E\u0440\u043E\u0441\u0442\u0435\u043F\u0435\u043D\u043D\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F?",picture:"\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 (\u0437\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043A\u043E\u043D\u043A\u0443)",primary:"\u041E\u0441\u043D\u043E\u0432\u043D\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F",secondary:"\u0412\u0442\u043E\u0440\u043E\u0441\u0442\u0435\u043F\u0435\u043D\u043D\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F"},title:{subtitle:"\u041F\u043E\u0434\u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",subtitle_tap_action:"\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043F\u0440\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u0438 \u043D\u0430 \u043F\u043E\u0434\u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",title:"\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",title_tap_action:"\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043F\u0440\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u0438 \u043D\u0430 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A"},update:{show_buttons_control:"\u041A\u043D\u043E\u043F\u043A\u0438 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F?"},vacuum:{commands:"\u041A\u043E\u043C\u0430\u043D\u0434\u044B",commands_list:{on_off:"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C/\u0432\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C"}},weather:{show_conditions:"\u0423\u0441\u043B\u043E\u0432\u0438\u044F?",show_temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430?"}},chip:{"chip-picker":{add:"\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043C\u0438\u043D\u0438-\u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443",chips:"\u041C\u0438\u043D\u0438-\u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",clear:"\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C",edit:"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C",select:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043C\u0438\u043D\u0438-\u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443",types:{action:"\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435","alarm-control-panel":"\u0422\u0440\u0435\u0432\u043E\u0433\u0430",back:"\u041D\u0430\u0437\u0430\u0434",conditional:"\u0423\u0441\u043B\u043E\u0432\u0438\u044F",entity:"\u041E\u0431\u044A\u0435\u043A\u0442",light:"\u041E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435",menu:"\u041C\u0435\u043D\u044E",quickbar:"\u041F\u0430\u043D\u0435\u043B\u044C \u0431\u044B\u0441\u0442\u0440\u043E\u0433\u043E \u0434\u043E\u0441\u0442\u0443\u043F\u0430",spacer:"\u041F\u0440\u043E\u0431\u0435\u043B",template:"\u0428\u0430\u0431\u043B\u043E\u043D",weather:"\u041F\u043E\u0433\u043E\u0434\u0430"}},conditional:{chip:"\u041C\u0438\u043D\u0438-\u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430"},sub_element_editor:{title:"\u0420\u0435\u0434\u0430\u043A\u0442\u043E\u0440 \u043C\u0438\u043D\u0438-\u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A"}},form:{alignment_picker:{values:{center:"\u041F\u043E \u0446\u0435\u043D\u0442\u0440\u0443",default:"\u0412\u044B\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u043D\u0438\u0435 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",end:"\u041A \u043A\u043E\u043D\u0446\u0443",justify:"\u041D\u0430 \u0432\u0441\u044E \u0448\u0438\u0440\u0438\u043D\u0443",start:"\u041A \u043D\u0430\u0447\u0430\u043B\u0443"}},color_picker:{values:{default:"\u0426\u0432\u0435\u0442 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E"}},icon_type_picker:{values:{default:"\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E","entity-picture":"\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435",icon:"\u0418\u043A\u043E\u043D\u043A\u0430",none:"\u041D\u0435\u0442"}},info_picker:{values:{default:"\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E","last-changed":"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435","last-updated":"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435",name:"\u0418\u043C\u044F",none:"\u041D\u0435\u0442",state:"\u0421\u0442\u0430\u0442\u0443\u0441"}},layout_picker:{values:{default:"\u0420\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",horizontal:"\u0413\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435",vertical:"\u0412\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435"}}}},Mv={card:sv,editor:lv}});var zC={};Z1(zC,{card:()=>cv,default:()=>mv,editor:()=>dv,migration:()=>pv});var cv,dv,pv,mv,QL=d(()=>{cv={not_found:"Entita nen\xE1jden\xE1"},dv={badge:{template:{area_helper:"Pou\u017E\xEDva sa v \u0161abl\xF3nach",content:"Obsah",entity_helper:"Pou\u017E\xEDva sa v \u0161abl\xF3nach a interakci\xE1ch",label:"N\xE1pis"}},card:{chips:{alignment:"Zarovnanie"},climate:{hvac_modes:"HVAC m\xF3d",show_temperature_control:"Ovl\xE1danie teploty?"},cover:{show_buttons_control:"Zobrazi\u0165 ovl\xE1dacie tla\u010Didl\xE1?",show_position_control:"Ovl\xE1danie poz\xEDcie?",show_tilt_position_control:"Ovl\xE1danie nato\u010Denia?"},empty:{no_config_options:"T\xE1to karta nem\xE1 \u017Eiadne mo\u017Enosti konfigur\xE1cie."},fan:{show_direction_control:"Ovl\xE1danie smeru?",show_oscillate_control:"Ovl\xE1danie oscil\xE1cie?",show_percentage_control:"Ovl\xE1danie r\xFDchlosti v percent\xE1ch?"},generic:{area:"Oblas\u0165",collapsible_controls:"Skry\u0165 ovl\xE1danie v stave VYP",color:"Farba",content_info:"Obsah",entity:"Entita",fill_container:"Vyplni\u0165 priestor",icon_animation:"Animovan\xE1 ikona v stave ZAP?",icon_color:"Farba ikony",icon_type:"Typ ikony",layout:"Rozlo\u017Eenie",picture:"Obr\xE1zok",picture_helper:"Ak je nastaven\xE9, nahrad\xED ikonu.",primary_info:"Z\xE1kladn\xE9 info",secondary_info:"Doplnkov\xE9 info",use_entity_picture:"Pou\u017Ei\u0165 obr\xE1zok entity?"},humidifier:{show_target_humidity_control:"Ovl\xE1danie vlhkosti?"},light:{incompatible_controls:"Niektor\xE9 ovl\xE1dacie prvky sa nemusia zobrazi\u0165, pokia\u013E ich svetlo nepodporuje.",show_brightness_control:"Ovl\xE1danie jasu?",show_color_control:"Ovl\xE1danie farby?",show_color_temp_control:"Ovl\xE1danie teploty farby?",use_light_color:"Pou\u017Ei\u0165 farbu svetla"},lock:{lock:"Zamknut\xE9",open:"Otvoren\xE9",unlock:"Odomknut\xE9"},"media-player":{media_controls:"Ovl\xE1danie m\xE9dia",media_controls_list:{next:"\u010Eal\u0161ia",on_off:"Zap / Vyp",play_pause_stop:"Spusti\u0165/pauza/stop",previous:"Predch\xE1dzaj\xFAca",repeat:"Opakova\u0165",shuffle:"Premie\u0161a\u0165"},show_volume_level:"Zobrazi\u0165 \xFArove\u0148 hlasitosti",use_media_artwork:"Pou\u017Ei\u0165 obr\xE1zok z m\xE9dia",use_media_info:"Pou\u017Ei\u0165 info o m\xE9diu",volume_controls:"Ovl\xE1danie hlasitosti",volume_controls_list:{volume_buttons:"Tla\u010Didl\xE1 hlasitosti",volume_mute:"Stlmi\u0165",volume_set:"\xDArove\u0148 hlasitosti"}},number:{display_mode:"Re\u017Eim zobrazenia",display_mode_list:{buttons:"Tla\u010Didl\xE1",default:"Predvolen\xE9 (pos\xFAva\u010D)",slider:"Pos\xFAva\u010D"}},template:{area:"Oblas\u0165",area_helper:"Pou\u017E\xEDva sa v \u0161abl\xF3nach a funkci\xE1ch",badge:"Odznak",badge_color:"Farba odznaku",badge_icon:"Ikona odznaku",badge_text:"Text odznaku",badge_text_helper:"Ak je nastaven\xE9, nahrad\xED ikonu.",content:"Obsah",entity_extra:"Pou\u017Eit\xE1 v \u0161abl\xF3nach a akci\xE1ch",entity_helper:"Pou\u017E\xEDva sa v \u0161abl\xF3nach, interakci\xE1ch a funkci\xE1ch",entity_helper_legacy:"Pou\u017E\xEDva sa v \u0161abl\xF3nach a interakci\xE1ch",label:"\u0160t\xEDtok",layout:"Rozlo\u017Eenie",multiline_secondary:"Povoli\u0165 viacriadkov\xE9 doplnkov\xE9 inform\xE1cie",multiline_secondary_helper:"Karta m\xF4\u017Ee by\u0165 vy\u0161\u0161ia, aby sa do nej vo\u0161iel text, a nemus\xED by\u0165 v\u017Edy zarovnan\xE1 s mrie\u017Ekov\xFDm syst\xE9mom.",picture:"Obr\xE1zok (nahr\xE1dza ikonu)",primary:"Z\xE1kladn\xE9 info",secondary:"Doplnkov\xE9 info"},title:{subtitle:"Podnadpis",subtitle_tap_action:"Akcia klepnutia na titulky",title:"Nadpis",title_tap_action:"Akcia klepnutia na n\xE1zov"},update:{show_buttons_control:"Zobrazi\u0165 ovl\xE1dacie tla\u010Didl\xE1?"},vacuum:{commands:"Pr\xEDkazy",commands_list:{on_off:"Zapn\xFA\u0165/Vypn\xFA\u0165"}},weather:{show_conditions:"Zobrazi\u0165 podmienky?",show_temperature:"Zobrazi\u0165 teplotu?"}},chip:{"chip-picker":{add:"Prida\u0165 \u0161t\xEDtok",chips:"\u0160t\xEDtky",clear:"Vymaza\u0165",edit:"Editova\u0165",select:"Vybra\u0165 \u0161t\xEDtok",types:{action:"Akcia","alarm-control-panel":"Alarm",back:"Sp\xE4\u0165",conditional:"Podmienen\xE9",entity:"Entita",light:"Svetlo",menu:"Menu",quickbar:"R\xFDchla li\u0161ta",spacer:"Medzera",template:"\u0160abl\xF3na",weather:"Po\u010Dasie"}},conditional:{chip:"\u010Cip"},sub_element_editor:{title:"Editor \u0161t\xEDtkov"}},form:{alignment_picker:{values:{center:"Stred",default:"Predvolen\xE9 zarovnanie",end:"Koniec",justify:"Vyplni\u0165",start:"Za\u010Diatok"}},color_picker:{values:{default:"Predvolen\xE1 farba"}},icon_type_picker:{values:{default:"Predvolen\xFD typ","entity-picture":"Obr\xE1zok entity",icon:"Ikona",none:"\u017Diadny"}},info_picker:{values:{default:"Predvolen\xE9 inform\xE1cie","last-changed":"Posledn\xE1 zmena","last-updated":"Posledn\xE1 aktualiz\xE1cia",name:"N\xE1zov",none:"\u017Diadna",state:"Stav"}},layout_picker:{values:{default:"Predvolen\xE9 rozlo\u017Eenie",horizontal:"Vodorovn\xE9 rozlo\u017Eenie",vertical:"Zvisl\xE9 rozlo\u017Eenie"}}},section:{badge:"Odznak",content:"Obsah",context:"Kontext",features:"Funkcie",interactions:"Interakcie",layout:"Rozlo\u017Eenie"}},pv={description:"Nastavenie va\u0161ej karty bolo prenesen\xE9 do novej verzie. Viac inform\xE1ci\xED o zmen\xE1ch n\xE1jdete na {link}.",ok:"Ok",post:"pr\xEDspevku na GitHub",revert:"Vr\xE1ti\u0165 sp\xE4\u0165",title:"Karta aktualizovan\xE1"},mv={card:cv,editor:dv,migration:pv}});var UC={};Z1(UC,{card:()=>uv,default:()=>hv,editor:()=>Av});var uv,Av,hv,JL=d(()=>{uv={not_found:"Entiteta ni najdena"},Av={card:{chips:{alignment:"Poravnava"},climate:{hvac_modes:"HVAC na\u010Dini",show_temperature_control:"Nadzor temperature?"},cover:{show_buttons_control:"Gumbi za upravljanje?",show_position_control:"Nadzor polo\u017Eaja?",show_tilt_position_control:"Nadzor nagiba?"},fan:{show_oscillate_control:"Kontrola nihanja?",show_percentage_control:"Kontrola v odstotkih?"},generic:{collapsible_controls:"Strni kontrolnike, ko so izklopljeni",content_info:"Vsebina",fill_container:"Zapolnitev prostora",icon_animation:"Animacija ikone, ko je aktivna?",icon_color:"Barva ikone",icon_type:"Vrsta ikone",layout:"Postavitev",primary_info:"Primarna informacija",secondary_info:"Sekundarna informacija",use_entity_picture:"Uporabi sliko entitete?"},humidifier:{show_target_humidity_control:"Nadzor vla\u017Enosti?"},light:{incompatible_controls:"Nekateri kontrolniki morda ne bodo prikazani, \u010De va\u0161a lu\u010D ne podpira te funkcije.",show_brightness_control:"Nadzor svetlosti?",show_color_control:"Nadzor barv?",show_color_temp_control:"Nadzor temperature barve?",use_light_color:"Uporabi svetlo barvo"},lock:{lock:"Zaklepanje",open:"Odprto",unlock:"Odkleni"},"media-player":{media_controls:"Nadzor medijev",media_controls_list:{next:"Naslednja skladba",on_off:"Vklop/izklop",play_pause_stop:"Predvajaj/pavza/ustavi",previous:"Prej\u0161nja skladba",repeat:"Ponavljajo\u010Di na\u010Din",shuffle:"Naklju\u010Dno"},show_volume_level:"Poka\u017Ei raven glasnosti",use_media_artwork:"Uporabite medijsko umetni\u0161ko delo",use_media_info:"Uporabite informacije o medijih",volume_controls:"Kontrole glasnosti",volume_controls_list:{volume_buttons:"Gumbi za glasnost",volume_mute:"Tiho",volume_set:"Raven glasnosti"}},number:{display_mode:"Na\u010Din prikaza",display_mode_list:{buttons:"Gumbi",default:"Privzeto (drsnik)",slider:"Drsnik"}},template:{badge_color:"Barva zna\u010Dke",badge_icon:"Ikona zna\u010Dke",content:"Vsebina",entity_extra:"Uporablja se v predlogah in dejanjih",multiline_secondary:"Ve\u010Dvrsti\u010Dni sekundarni?",picture:"Slika (nadomestila bo ikono)",primary:"Primarna informacija",secondary:"Sekundarna informacija"},title:{subtitle:"Podnaslov",subtitle_tap_action:"Dejanje dotika podnapisov",title:"Naziv",title_tap_action:"Dejanje dotika naslova"},update:{show_buttons_control:"Gumbi za upravljanje?"},vacuum:{commands:"Ukazi",commands_list:{on_off:"Vklop/izklop"}},weather:{show_conditions:"Pogoji?",show_temperature:"Temperatura?"}},chip:{"chip-picker":{add:"Dodaj \u010Dip",chips:"\u010Cipi",clear:"Pobri\u0161i",edit:"Uredi",select:"Izbira \u010Dipa",types:{action:"Dejanje","alarm-control-panel":"Alarm",back:"Nazaj",conditional:"Pogojno",entity:"Entiteta",light:"Svetloba",menu:"Meni",spacer:"Distan\u010Dnik",template:"Predloga",weather:"Vreme"}},conditional:{chip:"\u0106i\u0161"},sub_element_editor:{title:"Urejevalnik \u010Dipov"}},form:{alignment_picker:{values:{center:"Center",default:"Privzeta poravnava",end:"Konec",justify:"Poravnava",start:"Pri\u010Detek"}},color_picker:{values:{default:"Privzeta barva"}},icon_type_picker:{values:{default:"Privzeta vrsta","entity-picture":"Slika entitete",icon:"Ikona",none:"Brez"}},info_picker:{values:{default:"Privzete informacije","last-changed":"Zadnja sprememba","last-updated":"Zadnja posodobitev",name:"Naziv",none:"Brez",state:"Stanje"}},layout_picker:{values:{default:"Privzeta postavitev",horizontal:"Horizontalna postavitev",vertical:"Vertikalna postavitev"}}}},hv={card:uv,editor:Av}});var WC={};Z1(WC,{card:()=>fv,default:()=>gv,editor:()=>vv});var fv,vv,gv,es=d(()=>{fv={not_found:"Enheten hittades inte"},vv={card:{chips:{alignment:"Justering"},climate:{hvac_modes:"HVAC-l\xE4gen",show_temperature_control:"Temperaturkontroll?"},cover:{show_buttons_control:"Visa kontrollknappar?",show_position_control:"Visa positionskontroll?",show_tilt_position_control:"Visa lutningskontroll?"},empty:{no_config_options:"Detta kort har inga konfigurationsalternativ."},fan:{show_direction_control:"Riktningskontroll?",show_oscillate_control:"Kontroll f\xF6r oscillera?",show_percentage_control:"Procentuell kontroll?"},generic:{collapsible_controls:"D\xF6lj kontroller n\xE4r enheten \xE4r av",color:"F\xE4rg",content_info:"Inneh\xE5ll",fill_container:"Fyll container",icon_animation:"Animera ikonen n\xE4r enheten \xE4r p\xE5?",icon_color:"Ikonens f\xE4rg",icon_type:"Ikontyp",layout:"Layout",primary_info:"Prim\xE4r information",secondary_info:"Sekund\xE4r information",use_entity_picture:"Anv\xE4nd enhetens bild?"},humidifier:{show_target_humidity_control:"Fuktkontroll?"},light:{incompatible_controls:"Kontroller som inte st\xF6ds av enheten kommer inte visas.",show_brightness_control:"Styr ljushet?",show_color_control:"Styr f\xE4rg?",show_color_temp_control:"F\xE4rgtemperaturkontroll?",use_light_color:"Styr ljusets f\xE4rg"},lock:{lock:"L\xE5s",open:"\xD6ppna",unlock:"L\xE5s upp"},"media-player":{media_controls:"Mediakontroller",media_controls_list:{next:"N\xE4sta sp\xE5r",on_off:"Sl\xE5 p\xE5/av",play_pause_stop:"Spela/pausa/stoppa",previous:"F\xF6reg\xE5ende sp\xE5r",repeat:"Upprepa",shuffle:"Blanda"},show_volume_level:"Volymkontroll",use_media_artwork:"Visa mediaomslag",use_media_info:"Anv\xE4nd media information",volume_controls:"Volymkontroller",volume_controls_list:{volume_buttons:"Volymknappar",volume_mute:"Ljud av",volume_set:"Volymniv\xE5"}},number:{display_mode:"Visningsl\xE4ge",display_mode_list:{buttons:"Knappar",default:"Standard (skjutreglage)",slider:"Skjutreglage"}},template:{badge_color:"F\xE4rg p\xE5 m\xE4rke",badge_icon:"M\xE4rke ikon",content:"Inneh\xE5ll",entity_extra:"Anv\xE4nds i mallar och \xE5tg\xE4rder",label:"Etikett",multiline_secondary:"Sekund\xE4r med flera rader?",picture:"Bild (ers\xE4tter ikonen)",primary:"Prim\xE4r information",secondary:"Sekund\xE4r information"},title:{subtitle:"Underrubrik",subtitle_tap_action:"Subtitle tap action",title:"Rubrik",title_tap_action:"Titel tryck \xE5tg\xE4rd"},update:{show_buttons_control:"Visa kontrollknappar?"},vacuum:{commands:"Kommandon",commands_list:{on_off:"Sl\xE5 av/p\xE5"}},weather:{show_conditions:"F\xF6rh\xE5llanden?",show_temperature:"Temperatur?"}},chip:{"chip-picker":{add:"L\xE4gg till chip",chips:"Chips",clear:"Rensa",edit:"Redigera",select:"V\xE4lj chip",types:{action:"\xC5tg\xE4rd","alarm-control-panel":"Alarm",back:"Bak\xE5t",conditional:"Villkorad",entity:"Enhet",light:"Ljus",menu:"Meny",quickbar:"Snabbf\xE4lt",spacer:"Avst\xE5ndsh\xE5llare",template:"Mall",weather:"V\xE4der"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chipredigerare"}},form:{alignment_picker:{values:{center:"Centrerad",default:"Standard (b\xF6rjan)",end:"Slutet",justify:"Anpassa",start:"Starta"}},color_picker:{values:{default:"Standardf\xE4rg"}},icon_type_picker:{values:{default:"Standard typ","entity-picture":"Enhetsbild",icon:"Ikon",none:"Ingen"}},info_picker:{values:{default:"F\xF6rvald information","last-changed":"Sist \xE4ndrad","last-updated":"Sist uppdaterad",name:"Namn",none:"Ingen",state:"Status"}},layout_picker:{values:{default:"Standard",horizontal:"Horisontell",vertical:"Vertikal"}}}},gv={card:fv,editor:vv}});var KC={};Z1(KC,{card:()=>xv,default:()=>_v,editor:()=>bv});var xv,bv,_v,ts=d(()=>{xv={not_found:"Varl\u0131k bulunamad\u0131"},bv={card:{chips:{alignment:"Hizalama"},climate:{hvac_modes:"HVAC Modlar\u0131",show_temperature_control:"S\u0131cakl\u0131k kontrol\xFC?"},cover:{show_buttons_control:"D\xFC\u011Fme kontrolleri?",show_position_control:"Pozisyon kontrol\xFC?",show_tilt_position_control:"E\u011Fim kontrol\xFC?"},empty:{no_config_options:"Bu kart\u0131n yap\u0131land\u0131rma se\xE7ene\u011Fi yok."},fan:{show_direction_control:"Y\xF6n kontrol\xFC?",show_oscillate_control:"Sal\u0131n\u0131m kontrol\xFC?",show_percentage_control:"Y\xFCzde kontrol\xFC?"},generic:{collapsible_controls:"Kapal\u0131yken kontrolleri daralt",color:"Renk",content_info:"\u0130\xE7erik",fill_container:"Alan\u0131 doldur",icon_animation:"Aktif oldu\u011Funda simgeyi hareket ettir?",icon_color:"Simge renki",icon_type:"\u0130kon tipi",layout:"D\xFCzen",primary_info:"Birinci bilgi",secondary_info:"\u0130kinci bilgi",use_entity_picture:"Varl\u0131k resmi kullan\u0131ls\u0131n?"},humidifier:{show_target_humidity_control:"Nem kontrol\xFC?"},light:{incompatible_controls:"Kulland\u0131\u011F\u0131n\u0131z lamba bu \xF6zellikleri desteklemiyorsa baz\u0131 kontroller g\xF6r\xFCnt\xFClenemeyebilir.",show_brightness_control:"Parlakl\u0131k kontrol\xFC?",show_color_control:"Renk kontrol\xFC?",show_color_temp_control:"Renk \u0131s\u0131s\u0131 kontrol\xFC?",use_light_color:"I\u015F\u0131k rengini kullan"},lock:{lock:"Kilitle",open:"A\xE7",unlock:"Kilidi a\xE7"},"media-player":{media_controls:"Medya kontrolleri",media_controls_list:{next:"Sonraki par\xE7a",on_off:"A\xE7/Kapat",play_pause_stop:"Oynat/duraklat/durdur",previous:"\xD6nceki par\xE7a",repeat:"Tekrarlama modu",shuffle:"Kar\u0131\u015F\u0131k \xE7al"},show_volume_level:"Ses seviyesini g\xF6ster",use_media_artwork:"Medya resimlerini kullan",use_media_info:"Medya bilgilerini kullan",volume_controls:"Ses seviyesi kontrolleri",volume_controls_list:{volume_buttons:"Ses butonlar\u0131",volume_mute:"Sessize al",volume_set:"Ses seviyesi"}},number:{display_mode:"G\xF6r\xFCnt\xFCleme Modu",display_mode_list:{buttons:"Butonlar",default:"Varsay\u0131lan (kayan)",slider:"Kayan"}},template:{badge_color:"Rozet rengi",badge_icon:"Rozet simgesi",content:"\u0130\xE7erik",entity_extra:"\u015Eablonlarda ve eylemlerde kullan\u0131ls\u0131n",label:"Etiket",multiline_secondary:"\u0130kinci bilgi \xE7ok sat\u0131r olsun?",picture:"Resim (ikonun yerine ge\xE7ecek)",primary:"Birinci bilgi",secondary:"\u0130kinci bilgi"},title:{subtitle:"Altba\u015Fl\u0131k",subtitle_tap_action:"Dokunma eylemi alt ba\u015Fl\u0131\u011F\u0131",title:"Ba\u015Fl\u0131k",title_tap_action:"Dokunma eylemi ba\u015Fl\u0131\u011F\u0131"},update:{show_buttons_control:"D\xFC\u011Fme kontrol\xFC?"},vacuum:{commands:"Komutlar",commands_list:{on_off:"A\xE7/Kapat"}},weather:{show_conditions:"Hava ko\u015Fulu?",show_temperature:"S\u0131cakl\u0131k?"}},chip:{"chip-picker":{add:"Chip ekle",chips:"Chipler",clear:"Temizle",edit:"D\xFCzenle",select:"Chip se\xE7",types:{action:"Eylem","alarm-control-panel":"Alarm",back:"Geri",conditional:"Ko\u015Fullu",entity:"Varl\u0131k",light:"I\u015F\u0131k",menu:"Men\xFC",spacer:"Bo\u015Fluk",template:"\u015Eablon",weather:"Hava Durumu"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip d\xFCzenleyici"}},form:{alignment_picker:{values:{center:"Ortala",default:"Varsay\u0131lan hizalama",end:"Sa\u011Fa yasla",justify:"\u0130ki yana yasla",start:"Sola yasla"}},color_picker:{values:{default:"Varsay\u0131lan renk"}},icon_type_picker:{values:{default:"Varsay\u0131lan tip","entity-picture":"Varl\u0131k resmi",icon:"Simge",none:"Hi\xE7biri"}},info_picker:{values:{default:"Varsay\u0131lan bilgi","last-changed":"Son De\u011Fi\u015Fim","last-updated":"Son G\xFCncelleme",name:"\u0130sim",none:"None",state:"Durum"}},layout_picker:{values:{default:"Varsay\u0131lan d\xFCzen",horizontal:"Yatay d\xFCzen",vertical:"Dikey d\xFCzen"}}}},_v={card:xv,editor:bv}});var qC={};Z1(qC,{card:()=>Sv,default:()=>Zv,editor:()=>yv});var Sv,yv,Zv,rs=d(()=>{Sv={not_found:"\u0421\u0443\u0442\u043D\u0456\u0441\u0442\u044C \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E"},yv={card:{chips:{alignment:"\u0412\u0438\u0440\u0456\u0432\u043D\u044E\u0432\u0430\u043D\u043D\u044F"},climate:{hvac_modes:"\u0420\u0435\u0436\u0438\u043C\u0438",show_temperature_control:"\u041A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u043E\u044E?"},cover:{show_buttons_control:"\u041A\u043D\u043E\u043F\u043A\u0438 \u043A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F?",show_position_control:"\u041A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u043F\u043E\u0437\u0438\u0446\u0456\u0454\u044E?",show_tilt_position_control:"\u041A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u043D\u0430\u0445\u0438\u043B\u043E\u043C?"},fan:{show_oscillate_control:"\u041A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u043F\u043E\u0432\u0440\u043E\u0442\u043E\u043C?",show_percentage_control:"\u041A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u0448\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044E?"},generic:{collapsible_controls:"\u041F\u0440\u0438\u0445\u043E\u0432\u0443\u0432\u0430\u0442\u0438 \u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0438 \u043A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u043A\u043E\u043B\u0438 \u0432\u0438\u043C\u043A\u043D\u0435\u043D\u043E?",content_info:"\u0412\u043C\u0456\u0441\u0442",fill_container:"\u0417\u0430\u043F\u043E\u0432\u043D\u0438\u0442\u0438 \u043A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440",icon_animation:"\u0410\u043D\u0456\u043C\u0443\u0432\u0430\u0442\u0438 \u0456\u043A\u043E\u043D\u043A\u0443 \u043F\u0440\u0438 \u0430\u043A\u0442\u0438\u0432\u0430\u0446\u0456\u0457?",icon_color:"\u041A\u043E\u043B\u0456\u0440 \u0456\u043A\u043E\u043D\u043A\u0438",icon_type:"\u0422\u0438\u043F \u0456\u043A\u043E\u043D\u043A\u0438",layout:"\u0420\u043E\u0437\u0442\u0430\u0448\u0443\u0432\u0430\u043D\u043D\u044F",primary_info:"\u0413\u043E\u043B\u043E\u0432\u043D\u0430 \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044F",secondary_info:"\u0414\u043E\u0434\u0430\u0442\u043A\u043E\u0432\u0430 \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044F",use_entity_picture:"\u0412\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u043E\u0432\u0443\u0432\u0430\u0442\u0438 \u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u043D\u044F \u0441\u0443\u0442\u043D\u043E\u0441\u0442\u0456?"},humidifier:{show_target_humidity_control:"\u041A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u0432\u043E\u043B\u043E\u0433\u0456\u0441\u0442\u044E?"},light:{incompatible_controls:"\u0414\u0435\u044F\u043A\u0456 \u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0438 \u043A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u043C\u043E\u0436\u0443\u0442\u044C \u043D\u0435 \u0432\u0456\u0434\u043E\u0431\u0440\u0430\u0436\u0430\u0442\u0438\u0441\u044C \u044F\u043A\u0449\u043E \u0432\u0430\u0448 \u043F\u0440\u0438\u0441\u0442\u0440\u0456\u0439 \u043D\u0435 \u043F\u0456\u0434\u0442\u0440\u0438\u043C\u0443\u0454 \u0446\u044E \u0444\u0443\u043D\u043A\u0446\u0456\u044E.",show_brightness_control:"\u041A\u043E\u043D\u0442\u0440\u043E\u043B\u044C \u044F\u0441\u043A\u0440\u0430\u0432\u043E\u0441\u0442\u0456?",show_color_control:"\u041A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u043A\u043E\u043B\u044C\u043E\u0440\u043E\u043C \u0441\u0432\u0456\u0442\u043B\u0430?",show_color_temp_control:"\u041A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u043E\u044E \u0441\u0432\u0456\u0442\u043B\u0430?",use_light_color:"\u0412\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u043E\u0432\u0443\u0432\u0430\u0442\u0438 \u043A\u043E\u043B\u0456\u0440 \u0441\u0432\u0456\u0442\u043B\u0430"},lock:{lock:"\u0417\u0430\u0447\u0438\u043D\u0438\u0442\u0438",open:"\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438",unlock:"\u0412\u0456\u0434\u0447\u0438\u043D\u0438\u0442\u0438"},"media-player":{media_controls:"\u041A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u043C\u0435\u0434\u0456\u0430",media_controls_list:{next:"\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u0442\u0440\u0435\u043A",on_off:"\u0423\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438/\u0412\u0438\u043C\u043A\u043D\u0443\u0442\u0438",play_pause_stop:"\u0412\u0456\u0434\u0442\u0432\u043E\u0440\u0438\u0442\u0438/\u043F\u0430\u0443\u0437\u0430/\u0441\u0442\u043E\u043F",previous:"\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u0456\u0439 \u0442\u0440\u0435\u043A",repeat:"\u0420\u0435\u0436\u0438\u043C \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u043D\u044F",shuffle:"\u041F\u0435\u0440\u0435\u043C\u0456\u0448\u0430\u0442\u0438"},show_volume_level:"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0438 \u0440\u0456\u0432\u0435\u043D\u044C \u0433\u0443\u0447\u043D\u043E\u0441\u0442\u0456",use_media_artwork:"\u0412\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u043E\u0432\u0443\u0432\u0430\u0442\u0438 \u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u043D\u044F \u043C\u0435\u0434\u0456\u0430",use_media_info:"\u0412\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u043E\u0432\u0443\u0432\u0430\u0442\u0438 \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044E \u043C\u0435\u0434\u0456\u0430",volume_controls:"\u0415\u043B\u0435\u043C\u0435\u043D\u0442\u0438 \u043A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u0433\u0443\u0447\u043D\u0456\u0441\u0442\u044E",volume_controls_list:{volume_buttons:"\u041A\u043D\u043E\u043F\u043A\u0438 \u0433\u0443\u0447\u043D\u043E\u0441\u0442\u0456",volume_mute:"\u0412\u0438\u043C\u043A. \u0437\u0432\u0443\u043A",volume_set:"\u0420\u0456\u0432\u0435\u043D\u044C \u0433\u0443\u0447\u043D\u043E\u0441\u0442\u0456"}},number:{display_mode:"\u0412\u0456\u0434\u043E\u0431\u0440\u0430\u0436\u0430\u0442\u0438 \u0440\u0435\u0436\u0438\u043C",display_mode_list:{buttons:"\u041A\u043D\u043E\u043F\u043A\u0438",default:"\u0417\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C (\u043F\u043E\u0432\u0437\u0443\u043D\u043E\u043A)",slider:"\u041F\u043E\u0432\u0437\u0443\u043D\u043E\u043A"}},template:{badge_color:"\u041A\u043E\u043B\u0456\u0440 \u0437\u043D\u0430\u0447\u043A\u0430",badge_icon:"\u0406\u043A\u043E\u043D\u043A\u0430 \u0437\u043D\u0430\u0447\u043A\u0430",content:"\u0412\u043C\u0456\u0441\u0442",entity_extra:"\u0412\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u043E\u0432\u0443\u0454\u0442\u044C\u0441\u044F \u0432 \u0448\u0430\u0431\u043B\u043E\u043D\u0430\u0445 \u0442\u0430 \u0434\u0456\u044F\u0445",multiline_secondary:"\u0411\u0430\u0433\u0430\u0442\u043E\u0440\u044F\u0434\u043A\u043E\u0432\u0430 \u0434\u043E\u0434\u0430\u0442\u043A\u043E\u0432\u0430 \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044F?",picture:"\u0417\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u043D\u044F (\u0437\u0430\u043C\u0456\u043D\u0438\u0442\u044C \u0456\u043A\u043E\u043D\u043A\u0443)",primary:"\u0413\u043E\u043B\u043E\u0432\u043D\u0430 \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044F",secondary:"\u0414\u043E\u0434\u0430\u0442\u043A\u043E\u0432\u0430 \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044F"},title:{subtitle:"\u041F\u0456\u0434\u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",subtitle_tap_action:"\u0414\u0456\u044F \u043F\u0440\u0438 \u0434\u043E\u0442\u0438\u043A\u0443 \u0434\u043E \u043F\u0456\u0434\u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0443",title:"\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",title_tap_action:"\u0414\u0456\u044F \u043F\u0440\u0438 \u0434\u043E\u0442\u0438\u043A\u0443 \u0434\u043E \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0443"},update:{show_buttons_control:"\u041A\u043D\u043E\u043F\u043A\u0438 \u043A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F?"},vacuum:{commands:"\u041A\u043E\u043C\u0430\u043D\u0434\u0438",commands_list:{on_off:"\u0423\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438/\u0412\u0438\u043C\u043A\u043D\u0443\u0442\u0438"}},weather:{show_conditions:"\u0423\u043C\u043E\u0432\u0438?",show_temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430?"}},chip:{"chip-picker":{add:"\u0414\u043E\u0434\u0430\u0442\u0438 \u043C\u0456\u043D\u0456-\u043A\u0430\u0440\u0442\u043A\u0443",chips:"\u041C\u0456\u043D\u0456-\u043A\u0430\u0440\u0442\u043A\u0438",clear:"\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u0438",edit:"\u0420\u0435\u0434\u0430\u0433\u0443\u0432\u0430\u0442\u0438",select:"\u041E\u0431\u0440\u0430\u0442\u0438 \u043C\u0456\u043D\u0456-\u043A\u0430\u0440\u0442\u043A\u0443",types:{action:"\u0414\u0456\u044F","alarm-control-panel":"\u0421\u0438\u0433\u043D\u0430\u043B\u0456\u0437\u0430\u0446\u0456\u044F",back:"\u041D\u0430\u0437\u0430\u0434",conditional:"\u0423\u043C\u043E\u0432\u043D\u0430",entity:"\u0421\u0443\u0442\u043D\u0456\u0441\u0442\u044C",light:"\u0421\u0432\u0456\u0442\u043B\u043E",menu:"\u041C\u0435\u043D\u044E",spacer:"\u041F\u043E\u0440\u043E\u0436\u043D\u0454 \u043C\u0456\u0441\u0446\u0435",template:"\u0412\u0440\u0443\u0447\u043D\u0443",weather:"\u041F\u043E\u0433\u043E\u0434\u0430"}},conditional:{chip:"\u041C\u0456\u043D\u0456-\u043A\u0430\u0440\u0442\u043A\u0430"},sub_element_editor:{title:"\u0420\u0435\u0434\u0430\u043A\u0442\u043E\u0440 \u043C\u0456\u043D\u0456-\u043A\u0430\u0440\u0442\u043E\u043A"}},form:{alignment_picker:{values:{center:"\u041F\u043E \u0446\u0435\u043D\u0442\u0440\u0443",default:"\u0412\u0438\u0440\u0456\u0432\u043D\u044E\u0432\u0430\u043D\u043D\u044F \u0437\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C",end:"\u0412 \u043A\u0456\u043D\u0446\u0456",justify:"\u0412\u0438\u0440\u0456\u0432\u043D\u044F\u0442\u0438",start:"\u041D\u0430 \u043F\u043E\u0447\u0430\u0442\u043A\u0443"}},color_picker:{values:{default:"\u041A\u043E\u043B\u0456\u0440 \u0437\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C"}},icon_type_picker:{values:{default:"\u0417\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C","entity-picture":"\u0417\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u043D\u044F \u0441\u0443\u0442\u043D\u043E\u0441\u0442\u0456",icon:"\u0406\u043A\u043E\u043D\u043A\u0430",none:"\u041D\u0456\u0447\u043E\u0433\u043E"}},info_picker:{values:{default:"\u0406\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044F \u0437\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C","last-changed":"\u0412\u043E\u0441\u0442\u0430\u043D\u043D\u0454 \u0437\u043C\u0456\u043D\u0435\u043D\u043E","last-updated":"\u0412\u043E\u0441\u0442\u0430\u043D\u043D\u0454 \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043E",name:"\u041D\u0430\u0437\u0432\u0430",none:"\u041D\u0456\u0447\u043E\u0433\u043E",state:"\u0421\u0442\u0430\u043D"}},layout_picker:{values:{default:"\u0420\u043E\u0437\u0442\u0430\u0448\u0443\u0432\u0430\u043D\u043D\u044F \u0437\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C",horizontal:"\u0413\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u0435 \u0440\u043E\u0437\u0442\u0430\u0448\u0443\u0432\u0430\u043D\u043D\u044F",vertical:"\u0412\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u0435 \u0440\u043E\u0437\u0442\u0430\u0448\u0443\u0432\u0430\u043D\u043D\u044F"}}}},Zv={card:Sv,editor:yv}});var QC={};Z1(QC,{card:()=>wv,default:()=>Ev,editor:()=>kv,migration:()=>Ov});var wv,kv,Ov,Ev,Cs=d(()=>{wv={not_found:"Kh\xF4ng t\xECm th\u1EA5y th\u1EF1c th\u1EC3"},kv={section:{context:"Ng\u1EEF c\u1EA3nh",content:"N\u1ED9i dung",features:"T\xEDnh n\u0103ng",interactions:"T\u01B0\u01A1ng t\xE1c",layout:"B\u1ED1 c\u1EE5c",badge:"Huy hi\u1EC7u"},card:{chips:{alignment:"C\u0103n ch\u1EC9nh"},climate:{hvac_modes:"Ch\u1EBF \u0111\u1ED9 \u0111i\u1EC1u h\xF2a",show_temperature_control:"\u0110i\u1EC1u khi\u1EC3n nhi\u1EC7t \u0111\u1ED9?"},cover:{show_buttons_control:"\u0110i\u1EC1u khi\u1EC3n n\xFAt b\u1EA5m?",show_position_control:"\u0110i\u1EC1u khi\u1EC3n v\u1ECB tr\xED?",show_tilt_position_control:"\u0110i\u1EC1u khi\u1EC3n \u0111\u1ED9 nghi\xEAng?"},empty:{no_config_options:"Th\u1EBB n\xE0y kh\xF4ng c\xF3 t\xF9y ch\u1ECDn c\u1EA5u h\xECnh."},fan:{show_direction_control:"\u0110i\u1EC1u khi\u1EC3n h\u01B0\u1EDBng?",show_oscillate_control:"\u0110i\u1EC1u khi\u1EC3n xoay?",show_percentage_control:"\u0110i\u1EC1u khi\u1EC3n ph\u1EA7n tr\u0103m?"},generic:{entity:"Th\u1EF1c th\u1EC3",area:"Khu v\u1EF1c",color:"M\xE0u",content_info:"N\u1ED9i dung",fill_container:"L\xE0m \u0111\u1EA7y \xF4 ch\u1EE9a",icon_animation:"Bi\u1EC3u t\u01B0\u1EE3ng chuy\u1EC3n \u0111\u1ED9ng khi k\xEDch ho\u1EA1t?",icon_color:"M\xE0u bi\u1EC3u t\u01B0\u1EE3ng",icon_type:"Ki\u1EC3u bi\u1EC3u t\u01B0\u1EE3ng",layout:"B\u1ED1 c\u1EE5c",primary_info:"Th\xF4ng tin ch\xEDnh",secondary_info:"Th\xF4ng tin ph\u1EE5",use_entity_picture:"D\xF9ng \u1EA3nh c\u1EE7a th\u1EF1c th\u1EC3?",collapsible_controls:"Thu nh\u1ECF \u0111i\u1EC1u ki\u1EC3n khi t\u1EAFt",picture:"H\xECnh \u1EA3nh",picture_helper:"N\u1EBFu \u0111\u1EB7t, n\xF3 s\u1EBD thay cho bi\u1EC3u t\u01B0\u1EE3ng."},humidifier:{show_target_humidity_control:"\u0110i\u1EC1u khi\u1EC3n \u0111\u1ED9 \u1EA9m?"},light:{incompatible_controls:"M\u1ED9t s\u1ED1 \u0111i\u1EC1u khi\u1EC3n s\u1EBD kh\xF4ng \u0111\u01B0\u1EE3c hi\u1EC3n th\u1ECB n\u1EBFu \u0111\xE8n c\u1EE7a b\u1EA1n kh\xF4ng h\u1ED7 tr\u1EE3 t\xEDnh n\u0103ng \u0111\xF3.",show_brightness_control:"\u0110i\u1EC1u khi\u1EC3n \u0111\u1ED9 s\xE1ng?",show_color_control:"\u0110i\u1EC1u khi\u1EC3n m\xE0u s\u1EAFc?",show_color_temp_control:"\u0110i\u1EC1u khi\u1EC3n nhi\u1EC7t \u0111\u1ED9 m\xE0u?",use_light_color:"D\xF9ng m\xE0u \u0111\xE8n"},lock:{lock:"Kh\xF3a",open:"M\u1EDF",unlock:"M\u1EDF kh\xF3a"},"media-player":{media_controls:"\u0110i\u1EC1u khi\u1EC3n \u0111a ph\u01B0\u01A1ng ti\u1EC7n",media_controls_list:{next:"B\xE0i ti\u1EBFp theo",on_off:"B\u1EADt/t\u1EAFt",play_pause_stop:"Ph\xE1t/t\u1EA1m d\u1EEBng/d\u1EEBng",previous:"B\xE0i tr\u01B0\u1EDBc",repeat:"Ch\u1EBF \u0111\u1ED9 l\u1EB7p l\u1EA1i",shuffle:"X\xE1o tr\u1ED9n"},show_volume_level:"Hi\u1EC7n m\u1EE9c \xE2m l\u01B0\u1EE3ng",use_media_artwork:"D\xF9ng \u1EA3nh \u0111a ph\u01B0\u01A1ng ti\u1EC7n",use_media_info:"D\xF9ng th\xF4ng tin \u0111a ph\u01B0\u01A1ng ti\u1EC7n",volume_controls:"\u0110i\u1EC1u khi\u1EC3n \xE2m l\u01B0\u1EE3ng",volume_controls_list:{volume_buttons:"N\xFAt \xE2m l\u01B0\u1EE3ng",volume_mute:"Im l\u1EB7ng",volume_set:"M\u1EE9c \xE2m l\u01B0\u1EE3ng"}},number:{display_mode:"Ch\u1EBF \u0111\u1ED9 hi\u1EC3n th\u1ECB",display_mode_list:{buttons:"N\xFAt",default:"M\u1EB7c \u0111\u1ECBnh (thanh tr\u01B0\u1EE3t)",slider:"Thanh tr\u01B0\u1EE3t"}},template:{area_helper:"D\xF9ng trong b\u1EA3n m\u1EABu v\xE0 t\xEDnh n\u0103ng",area:"Khu v\u1EF1c",badge_color:"M\xE0u huy hi\u1EC7u",badge_icon:"Bi\u1EC3u t\u01B0\u1EE3ng huy hi\u1EC7u",badge_text_helper:"N\u1EBFu \u0111\u1EB7t, n\xF3 s\u1EBD thay th\u1EBF bi\u1EC3u t\u01B0\u1EE3ng.",badge_text:"Ch\u1EEF trong huy hi\u1EC7u",badge:"Huy hi\u1EC7u",content:"N\u1ED9i dung",entity_helper:"D\xF9ng trong b\u1EA3n m\u1EABu, t\u01B0\u01A1ng t\xE1c v\xE0 t\xEDnh n\u0103ng",entity_helper_legacy:"D\xF9ng trong b\u1EA3n m\u1EABu v\xE0 t\u01B0\u01A1ng t\xE1c",label:"Nh\xE3n",layout:"B\u1ED1 c\u1EE5c",multiline_secondary_helper:"Th\u1EBB c\xF3 th\u1EC3 \u0111\u01B0\u1EE3c k\xE9o cao l\xEAn \u0111\u1EC3 v\u1EEBa v\u1EDBi v\u0103n b\u1EA3n v\xE0 kh\xF4ng ph\u1EA3i l\xFAc n\xE0o c\u0169ng v\u1EEBa v\u1EB7n v\u1EDBi h\u1EC7 th\u1ED1ng l\u01B0\u1EDBi.",multiline_secondary:"Cho ph\xE9p nhi\u1EC1u d\xF2ng th\xF4ng tin ph\u1EE5",primary:"Th\xF4ng tin ch\xEDnh",secondary:"Th\xF4ng tin ph\u1EE5"},title:{subtitle:"Ph\u1EE5 \u0111\u1EC1",subtitle_tap_action:"H\xE0nh \u0111\u1ED9ng khi nh\u1EA5p ph\u1EE5 \u0111\u1EC1",title:"Ti\xEAu \u0111\u1EC1",title_tap_action:"H\xE0nh \u0111\u1ED9ng khi nh\u1EA5p ti\xEAu \u0111\u1EC1"},update:{show_buttons_control:"\u0110i\u1EC1u khi\u1EC3n n\xFAt b\u1EA5m?"},vacuum:{commands:"M\u1EC7nh l\u1EC7nh",commands_list:{on_off:"B\u1EADt/t\u1EAFt"}},weather:{show_conditions:"\u0110i\u1EC1u ki\u1EC7n?",show_temperature:"Nhi\u1EC7t \u0111\u1ED9?"}},badge:{template:{label:"Nh\xE3n",content:"N\u1ED9i dung",entity_helper:"D\xF9ng trong b\u1EA3n m\u1EABu v\xE0 t\u01B0\u01A1ng t\xE1c",area_helper:"D\xF9ng trong b\u1EA3n m\u1EABu"}},chip:{"chip-picker":{add:"Th\xEAm ph\u1EC9nh",chips:"Ph\u1EC9nh",clear:"T\u1EA9y tr\u1ED1ng",edit:"Ch\u1EC9nh s\u1EEDa",select:"Ch\u1ECDn ph\u1EC9nh",types:{action:"H\xE0nh \u0111\u1ED9ng","alarm-control-panel":"B\xE1o \u0111\u1ED9ng",back:"Quay v\u1EC1",conditional:"\u0110i\u1EC1u ki\u1EC7n",entity:"Th\u1EF1c th\u1EC3",light:"\u0110\xE8n",menu:"Tr\xECnh \u0111\u01A1n",quickbar:"Thanh nhanh",spacer:"Ng\u0103n c\xE1ch",template:"M\u1EABu",weather:"Th\u1EDDi ti\u1EBFt"}},conditional:{chip:"Ph\u1EC9nh"},sub_element_editor:{title:"Tr\xECnh so\u1EA1n ph\u1EC9nh"}},form:{alignment_picker:{values:{center:"C\u0103n gi\u1EEFa",default:"C\u0103n ch\u1EC9nh m\u1EB7c \u0111\u1ECBnh",end:"C\u0103n cu\u1ED1i",justify:"C\u0103n hai b\xEAn",start:"C\u0103n \u0111\u1EA7u"}},color_picker:{values:{default:"M\xE0u m\u1EB7c \u0111\u1ECBnh"}},icon_type_picker:{values:{default:"Ki\u1EC3u m\u1EB7c \u0111\u1ECBnh","entity-picture":"\u1EA2nh th\u1EF1c th\u1EC3",icon:"Bi\u1EC3u t\u01B0\u1EE3ng",none:"Kh\xF4ng c\xF3"}},info_picker:{values:{default:"Th\xF4ng tin m\u1EB7c \u0111\u1ECBnh","last-changed":"L\u1EA7n thay \u0111\u1ED5i cu\u1ED1i","last-updated":"L\u1EA7n c\u1EADp nh\u1EADt cu\u1ED1i",name:"T\xEAn",none:"Kh\xF4ng c\xF3",state:"Tr\u1EA1ng th\xE1i"}},layout_picker:{values:{default:"B\u1ED1 c\u1EE5c m\u1EB7c \u0111\u1ECBnh",horizontal:"B\u1ED1 c\u1EE5c ngang",vertical:"B\u1ED1 c\u1EE5c d\u1ECDc"}}}},Ov={title:"Th\u1EBB \u0111\xE3 c\u1EADp nh\u1EADt",description:"C\u1EA5u h\xECnh th\u1EBB c\u1EE7a b\u1EA1n \u0111\xE3 \u0111\u01B0\u1EE3c nh\u1EADp th\xE0nh phi\xEAn b\u1EA3n m\u1EDBi. B\u1EA1n c\xF3 th\u1EC3 t\xECm th\xEAm th\xF4ng tin v\u1EC1 thay \u0111\u1ED5i t\u1EA1i {link}.",post:"b\xE0i tr\xEAn GitHub",revert:"\u0110\u1EA3o ng\u01B0\u1EE3c",ok:"Ok"},Ev={card:wv,editor:kv,migration:Ov}});var JC={};Z1(JC,{card:()=>Tv,default:()=>Pv,editor:()=>Rv});var Tv,Rv,Pv,is=d(()=>{Tv={not_found:"\u672A\u627E\u5230\u5B9E\u4F53"},Rv={card:{chips:{alignment:"\u5BF9\u9F50"},climate:{hvac_modes:"\u7A7A\u8C03\u6A21\u5F0F",show_temperature_control:"\u6E29\u5EA6\u63A7\u5236?"},cover:{show_buttons_control:"\u6309\u94AE\u63A7\u5236?",show_position_control:"\u4F4D\u7F6E\u63A7\u5236?",show_tilt_position_control:"\u89D2\u5EA6\u63A7\u5236?",end_margin:"\u4E24\u7AEF\u4F59\u91CF\uFF08\u79BB\u5168\u5173 / \u5168\u5F00\u591A\u5C11 % \u4EE5\u5185\u7B97\u5173 / \u5F00\uFF09"},empty:{no_config_options:"\u8FD9\u4E2A\u5361\u7247\u6CA1\u6709\u53EF\u914D\u7F6E\u7684\u9009\u9879\u3002"},fan:{show_direction_control:"\u65B9\u5411\u63A7\u5236\uFF1F",show_oscillate_control:"\u6446\u52A8\u63A7\u5236?",show_percentage_control:"\u767E\u5206\u6BD4\u63A7\u5236?"},generic:{collapsible_controls:"\u5173\u95ED\u65F6\u9690\u85CF\u63A7\u5236\u5668",color:"\u989C\u8272",content_info:"\u5185\u5BB9",fill_container:"\u586B\u6EE1\u5BB9\u5668",icon_animation:"\u6FC0\u6D3B\u65F6\u4F7F\u7528\u52A8\u6001\u56FE\u6807?",icon_color:"\u56FE\u6807\u989C\u8272",icon_type:"\u56FE\u6807\u7C7B\u578B",layout:"\u5E03\u5C40",primary_info:"\u9996\u8981\u4FE1\u606F",secondary_info:"\u6B21\u8981\u4FE1\u606F",use_entity_picture:"\u4F7F\u7528\u5B9E\u4F53\u56FE\u7247?"},humidifier:{show_target_humidity_control:"\u6E7F\u5EA6\u63A7\u5236?"},light:{incompatible_controls:"\u8BBE\u5907\u4E0D\u652F\u6301\u7684\u63A7\u5236\u5668\u5C06\u4E0D\u4F1A\u663E\u793A\u3002",show_brightness_control:"\u4EAE\u5EA6\u63A7\u5236?",show_color_control:"\u989C\u8272\u63A7\u5236?",show_color_temp_control:"\u8272\u6E29\u63A7\u5236?",use_light_color:"\u4F7F\u7528\u706F\u5149\u989C\u8272"},lock:{lock:"\u9501\u5B9A",open:"\u6253\u5F00",unlock:"\u89E3\u9501"},"media-player":{media_controls:"\u5A92\u4F53\u63A7\u5236",media_controls_list:{next:"\u4E0B\u4E00\u66F2",on_off:"\u5F00\u542F/\u5173\u95ED",play_pause_stop:"\u64AD\u653E/\u6682\u505C/\u505C\u6B62",previous:"\u4E0A\u4E00\u66F2",repeat:"\u5FAA\u73AF\u6A21\u5F0F",shuffle:"\u968F\u673A"},show_volume_level:"\u663E\u793A\u97F3\u91CF\u5927\u5C0F",use_media_artwork:"\u4F7F\u7528\u5A92\u4F53\u63D2\u56FE",use_media_info:"\u4F7F\u7528\u5A92\u4F53\u4FE1\u606F",volume_controls:"\u97F3\u91CF\u63A7\u5236",volume_controls_list:{volume_buttons:"\u97F3\u91CF\u6309\u94AE",volume_mute:"\u9759\u97F3",volume_set:"\u97F3\u91CF\u7B49\u7EA7"}},number:{display_mode:"\u663E\u793A\u6A21\u5F0F",display_mode_list:{buttons:"\u6309\u94AE",default:"\u9ED8\u8BA4 (\u6ED1\u5757)",slider:"\u6ED1\u5757"}},template:{badge_color:"\u5FBD\u6807\u989C\u8272",badge_icon:"\u5FBD\u6807\u56FE\u6807",content:"\u5185\u5BB9",entity_extra:"\u7528\u4E8E\u6A21\u677F\u548C\u52A8\u4F5C",label:"\u6807\u7B7E",multiline_secondary:"\u591A\u884C\u6B21\u8981\u4FE1\u606F?",picture:"\u56FE\u7247 (\u5C06\u4F1A\u66FF\u4EE3\u56FE\u6807)",primary:"\u9996\u8981\u4FE1\u606F",secondary:"\u6B21\u8981\u4FE1\u606F"},title:{color:"\u6807\u9898\u989C\u8272",subtitle:"\u5B50\u6807\u9898",subtitle_tap_action:"\u5B50\u6807\u9898\u70B9\u51FB\u52A8\u4F5C",title:"\u6807\u9898",title_tap_action:"\u6807\u9898\u70B9\u51FB\u52A8\u4F5C",variant:"\u6807\u9898\u6837\u5F0F"},update:{show_buttons_control:"\u63A7\u5236\u6309\u94AE?"},vacuum:{commands:"\u547D\u4EE4",commands_list:{on_off:"\u5F00/\u5173"}},weather:{show_conditions:"\u6761\u4EF6?",show_temperature:"\u6E29\u5EA6?"}},chip:{"chip-picker":{add:"\u6DFB\u52A0 chip",chips:"\u5C0F\u5361\u7247",clear:"\u6E05\u9664",edit:"\u7F16\u8F91",select:"\u9009\u62E9 chip",types:{action:"\u52A8\u4F5C","alarm-control-panel":"\u8B66\u6212\u63A7\u5236\u53F0",back:"\u8FD4\u56DE",conditional:"\u6761\u4EF6\u663E\u793A",entity:"\u5B9E\u4F53",light:"\u706F\u5149",menu:"\u83DC\u5355",quickbar:"\u5FEB\u6377\u680F",spacer:"\u5360\u4F4D\u7B26",template:"\u6A21\u677F",weather:"\u5929\u6C14"}},conditional:{chip:"\u5C0F\u5361\u7247"},sub_element_editor:{title:"Chip \u7F16\u8F91"}},form:{alignment_picker:{values:{center:"\u5C45\u4E2D\u5BF9\u9F50",default:"\u9ED8\u8BA4",end:"\u53F3\u5BF9\u9F50",justify:"\u4E24\u7AEF\u5BF9\u9F50",start:"\u5DE6\u5BF9\u9F50"}},color_picker:{values:{default:"\u9ED8\u8BA4\u989C\u8272"}},icon_type_picker:{values:{default:"\u9ED8\u8BA4\u7C7B\u578B","entity-picture":"\u5B9E\u4F53\u56FE\u7247",icon:"\u56FE\u6807",none:"\u65E0"}},info_picker:{values:{default:"\u9ED8\u8BA4\u4FE1\u606F","last-changed":"\u53D8\u66F4\u65F6\u95F4","last-updated":"\u66F4\u65B0\u65F6\u95F4",name:"\u540D\u79F0",none:"\u65E0",state:"\u72B6\u6001"}},layout_picker:{values:{default:"\u9ED8\u8BA4\u5E03\u5C40",horizontal:"\u6C34\u5E73\u5E03\u5C40",vertical:"\u5782\u76F4\u5E03\u5C40"}},title_color_picker:{values:{default:"\u7EFF\u8272","app-pink":"\u7C89\u8272",purple:"\u7D2B\u8272","app-blue":"\u84DD\u8272","app-yellow":"\u9EC4\u8272\uFF08\u9ED8\u8BA4\uFF09","app-orange":"\u6A59\u8272","app-teal":"\u9752\u7EFF","app-green":"\u53F6\u7EFF","app-red":"\u7EA2\u8272","lime-green":"\u9752\u67E0","yellow-green":"\u9EC4\u7EFF",brown:"\u68D5\u8272","warm-peach-pink":"\u871C\u6843"}},title_variant_picker:{values:{ribbon:"\u6298\u7EB8\u98D8\u5E26\uFF08\u9ED8\u8BA4\uFF09",layer:"\u53CC\u5C42\u7EB8",tab:"\u6298\u89D2\u4FBF\u7B7E"}}}},Pv={card:Tv,editor:Rv}});var ti={};Z1(ti,{card:()=>Bv,default:()=>Iv,editor:()=>$v});var Bv,$v,Iv,os=d(()=>{Bv={not_found:"\u672A\u627E\u5230\u5BE6\u9AD4"},$v={card:{chips:{alignment:"\u5C0D\u9F4A"},climate:{hvac_modes:"\u7A7A\u8ABF\u6A21\u5F0F",show_temperature_control:"\u6EAB\u5EA6\u63A7\u5236?"},cover:{show_buttons_control:"\u6309\u9215\u63A7\u5236?",show_position_control:"\u4F4D\u7F6E\u63A7\u5236?",show_tilt_position_control:"\u89D2\u5EA6\u63A7\u5236?",end_margin:"\u5169\u7AEF\u9918\u91CF\uFF08\u96E2\u5168\u95DC / \u5168\u958B\u591A\u5C11 % \u4EE5\u5167\u7B97\u95DC / \u958B\uFF09"},fan:{show_oscillate_control:"\u64FA\u982D\u63A7\u5236?",show_percentage_control:"\u767E\u5206\u6BD4\u63A7\u5236?"},generic:{collapsible_controls:"\u95DC\u9589\u6642\u96B1\u85CF\u63A7\u5236\u9805",color:"\u984F\u8272",content_info:"\u5167\u5BB9",fill_container:"\u586B\u6EFF\u5BB9\u5668",icon_animation:"\u555F\u52D5\u6642\u4F7F\u7528\u52D5\u614B\u5716\u793A?",icon_color:"\u5716\u793A\u984F\u8272",icon_type:"\u5716\u793A\u6A23\u5F0F",layout:"\u4F48\u5C40",primary_info:"\u4E3B\u8981\u8A0A\u606F",secondary_info:"\u6B21\u8981\u8A0A\u606F",use_entity_picture:"\u4F7F\u7528\u5BE6\u9AD4\u5716\u7247?"},humidifier:{show_target_humidity_control:"\u6EBC\u5EA6\u63A7\u5236?"},light:{incompatible_controls:"\u4E0D\u6703\u986F\u793A\u88DD\u7F6E\u4E0D\u652F\u63F4\u7684\u63A7\u5236\u3002",show_brightness_control:"\u4EAE\u5EA6\u63A7\u5236?",show_color_control:"\u8272\u5F69\u63A7\u5236?",show_color_temp_control:"\u8272\u6EAB\u63A7\u5236?",use_light_color:"\u4F7F\u7528\u71C8\u5149\u984F\u8272"},lock:{lock:"\u4E0A\u9396",open:"\u6253\u958B",unlock:"\u89E3\u9396"},"media-player":{media_controls:"\u5A92\u9AD4\u63A7\u5236",media_controls_list:{next:"\u4E0B\u4E00\u9996",on_off:"\u958B\u555F\u3001\u95DC\u9589",play_pause_stop:"\u64AD\u653E\u3001\u66AB\u505C\u3001\u505C\u6B62",previous:"\u4E0A\u4E00\u9996",repeat:"\u91CD\u8907\u64AD\u653E",shuffle:"\u96A8\u6A5F\u64AD\u653E"},show_volume_level:"\u986F\u793A\u97F3\u91CF\u5927\u5C0F",use_media_artwork:"\u4F7F\u7528\u5A92\u9AD4\u63D2\u5716",use_media_info:"\u4F7F\u7528\u5A92\u9AD4\u8CC7\u8A0A",volume_controls:"\u97F3\u91CF\u63A7\u5236",volume_controls_list:{volume_buttons:"\u97F3\u91CF\u6309\u9215",volume_mute:"\u975C\u97F3",volume_set:"\u97F3\u91CF\u7B49\u7D1A"}},number:{display_mode:"\u986F\u793A\u6A21\u5F0F",display_mode_list:{buttons:"\u6309\u9215",default:"\u9810\u8A2D (\u6ED1\u687F)",slider:"\u6ED1\u687F"}},template:{badge_color:"\u89D2\u6A19\u984F\u8272",badge_icon:"\u89D2\u6A19\u5716\u793A",content:"\u5167\u5BB9",entity_extra:"\u7528\u65BC\u6A21\u677F\u8207\u52D5\u4F5C",label:"\u6A19\u7C64",multiline_secondary:"\u591A\u884C\u6B21\u8981\u8A0A\u606F?",picture:"\u5716\u7247 (\u5C07\u6703\u53D6\u4EE3\u5716\u793A)",primary:"\u4E3B\u8981\u8A0A\u606F",secondary:"\u6B21\u8981\u8A0A\u606F"},title:{color:"\u6A19\u984C\u984F\u8272",subtitle:"\u526F\u6A19\u984C",subtitle_tap_action:"\u526F\u6A19\u984C\u9EDE\u64CA\u52D5\u4F5C",title:"\u6A19\u984C",title_tap_action:"\u6A19\u984C\u9EDE\u64CA\u52D5\u4F5C",variant:"\u6A19\u984C\u6A23\u5F0F"},update:{show_buttons_control:"\u6309\u9215\u63A7\u5236?"},vacuum:{commands:"\u6307\u4EE4",commands_list:{on_off:"\u958B\u555F\u3001\u95DC\u9589"}},weather:{show_conditions:"\u72C0\u6CC1?",show_temperature:"\u6EAB\u5EA6?"}},chip:{"chip-picker":{add:"\u65B0\u589E\u5C0F\u5361\u7247",chips:"\u5C0F\u5361\u7247",clear:"\u6E05\u9664",edit:"\u7DE8\u8F2F",select:"\u9078\u64C7\u5C0F\u5361\u7247",types:{action:"\u52D5\u4F5C","alarm-control-panel":"\u8B66\u5831\u5668\u63A7\u5236",back:"\u8FD4\u56DE",conditional:"\u689D\u4EF6",entity:"\u5BE6\u9AD4",light:"\u71C8\u5149",menu:"\u9078\u55AE",spacer:"\u4F54\u4F4D\u7B26",template:"\u6A21\u677F",weather:"\u5929\u6C23"}},conditional:{chip:"\u5C0F\u5361\u7247"},sub_element_editor:{title:"\u5C0F\u5361\u7247\u7DE8\u8F2F\u5668"}},form:{alignment_picker:{values:{center:"\u5C45\u4E2D\u5C0D\u9F4A",default:"\u9810\u8A2D\u5C0D\u9F4A",end:"\u5C45\u53F3\u5C0D\u9F4A",justify:"\u5169\u7AEF\u5C0D\u9F4A",start:"\u5C45\u5DE6\u5C0D\u9F4A"}},color_picker:{values:{default:"\u9810\u8A2D\u984F\u8272"}},icon_type_picker:{values:{default:"\u9810\u8A2D\u6A23\u5F0F","entity-picture":"\u5BE6\u9AD4\u5716\u7247",icon:"\u5716\u793A",none:"\u7121"}},info_picker:{values:{default:"\u9810\u8A2D\u8A0A\u606F","last-changed":"\u6700\u8FD1\u8B8A\u52D5\u6642\u9593","last-updated":"\u6700\u8FD1\u66F4\u65B0\u6642\u9593",name:"\u540D\u7A31",none:"\u7121",state:"\u72C0\u614B"}},layout_picker:{values:{default:"\u9810\u8A2D\u4F48\u5C40",horizontal:"\u6C34\u5E73\u4F48\u5C40",vertical:"\u5782\u76F4\u4F48\u5C40"}},title_color_picker:{values:{default:"\u7DA0\u8272","app-pink":"\u7C89\u8272",purple:"\u7D2B\u8272","app-blue":"\u85CD\u8272","app-yellow":"\u9EC3\u8272\uFF08\u9810\u8A2D\uFF09","app-orange":"\u6A59\u8272","app-teal":"\u9752\u7DA0","app-green":"\u8449\u7DA0","app-red":"\u7D05\u8272","lime-green":"\u9752\u6AB8","yellow-green":"\u9EC3\u7DA0",brown:"\u68D5\u8272","warm-peach-pink":"\u871C\u6843"}},title_variant_picker:{values:{ribbon:"\u647A\u7D19\u98C4\u5E36\uFF08\u9810\u8A2D\uFF09",layer:"\u96D9\u5C64\u7D19",tab:"\u6298\u89D2\u4FBF\u7C64"}}}},Iv={card:Bv,editor:$v}});function as(r,e){try{return r.split(".").reduce((t,C)=>t[C],Dv[e])}catch{return}}function p1(r){return function(e,t={}){let C=r?.locale.language??Hs,i=as(e,C);if(i||(i=as(e,Hs)),!i)return e;try{return new gL(i,C).format(t)}catch(o){return console.error(`Error formatting message for key "${e}" with lang "${C}":`,o),i}}}var Dv,Hs,v2=d(()=>{xL();bL();SL();yL();ZL();wL();kL();EL();TL();RL();PL();BL();$L();IL();DL();NL();zL();UL();GL();WL();jL();KL();qL();XL();QL();JL();es();ts();rs();Cs();is();os();Dv={ar:iC,bg:HC,ca:aC,cs:nC,da:sC,de:MC,el:dC,en:pC,es:mC,fi:AC,fr:fC,he:vC,hu:xC,id:_C,it:yC,"ko-KR":wC,nb:kC,nl:EC,pl:RC,"pt-BR":BC,"pt-PT":$C,ro:DC,ru:NC,sl:UC,sk:zC,sv:WC,tr:KC,uk:qC,vi:QC,"zh-Hans":JC,"zh-Hant":ti},Hs="en"});var D9,e0=d(()=>{k1();e1();L1();_2();D9=class extends j{constructor(){super(...arguments);this.picture_url=""}render(){return c`
      <div class=${_1({container:!0})}>
        <img class="picture" src=${this.picture_url} />
      </div>
    `}static get styles(){return[P`
      :host {
        --main-color: var(--primary-text-color);
        --icon-color-disabled: rgb(var(--rgb-disabled));
        --shape-color: rgba(var(--rgb-primary-text-color), 0.05);
        --shape-color-disabled: rgba(var(--rgb-disabled), 0.2);
        flex: none;
      }
      .container {
        position: relative;
        width: var(--icon-size);
        height: var(--icon-size);
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .picture {
        width: 100%;
        height: 100%;
        border-radius: var(--icon-border-radius);
      }
    `,Q("src/shared/shape-avatar.ts")]}};s([k()],D9.prototype,"picture_url",2),D9=s([w("island-shape-avatar")],D9)});var Nv,W8,Ci=d(()=>{Nv=(r,e)=>{if(typeof r=="number"){if(e===3)return{mode:"rgb",r:(r>>8&15|r>>4&240)/255,g:(r>>4&15|r&240)/255,b:(r&15|r<<4&240)/255};if(e===4)return{mode:"rgb",r:(r>>12&15|r>>8&240)/255,g:(r>>8&15|r>>4&240)/255,b:(r>>4&15|r&240)/255,alpha:(r&15|r<<4&240)/255};if(e===6)return{mode:"rgb",r:(r>>16&255)/255,g:(r>>8&255)/255,b:(r&255)/255};if(e===8)return{mode:"rgb",r:(r>>24&255)/255,g:(r>>16&255)/255,b:(r>>8&255)/255,alpha:(r&255)/255}}},W8=Nv});var Fv,Vs,ns=d(()=>{Fv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs=Fv});var zv,Ls,ss=d(()=>{Ci();ns();zv=r=>W8(Vs[r.toLowerCase()],6),Ls=zv});var Uv,Gv,ls,Ms=d(()=>{Ci();Uv=/^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i,Gv=r=>{let e;return(e=r.match(Uv))?W8(parseInt(e[1],16),e[1].length):void 0},ls=Gv});var $5,HT,t4,aT,N9,Wv,cs,VT,l3,nT,ii=d(()=>{$5="([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)",HT=`(?:${$5}|none)`,t4=`${$5}%`,aT=`(?:${$5}%|none)`,N9=`(?:${$5}%|${$5})`,Wv=`(?:${$5}%|${$5}|none)`,cs=`(?:${$5}(deg|grad|rad|turn)|${$5})`,VT=`(?:${$5}(deg|grad|rad|turn)|${$5}|none)`,l3="\\s*,\\s*",nT=new RegExp("^"+Wv+"$")});var jv,Kv,Yv,ds,ps=d(()=>{ii();jv=new RegExp(`^rgba?\\(\\s*${$5}${l3}${$5}${l3}${$5}\\s*(?:,\\s*${N9}\\s*)?\\)$`),Kv=new RegExp(`^rgba?\\(\\s*${t4}${l3}${t4}${l3}${t4}\\s*(?:,\\s*${N9}\\s*)?\\)$`),Yv=r=>{let e={mode:"rgb"},t;if(t=r.match(jv))t[1]!==void 0&&(e.r=t[1]/255),t[2]!==void 0&&(e.g=t[2]/255),t[3]!==void 0&&(e.b=t[3]/255);else if(t=r.match(Kv))t[1]!==void 0&&(e.r=t[1]/100),t[2]!==void 0&&(e.g=t[2]/100),t[3]!==void 0&&(e.b=t[3]/100);else return;return t[4]!==void 0?e.alpha=Math.max(0,Math.min(1,t[4]/100)):t[5]!==void 0&&(e.alpha=Math.max(0,Math.min(1,+t[5]))),e},ds=Yv});var qv,ms,us=d(()=>{Q0();qv=(r,e)=>r===void 0?void 0:typeof r!="object"?oi(r):r.mode!==void 0?r:e?{...r,mode:e}:void 0,ms=qv});var Xv,As,hs=d(()=>{j8();us();Xv=(r="rgb")=>e=>(e=ms(e,r))!==void 0?e.mode===r?e:x0[e.mode][r]?x0[e.mode][r](e):r==="rgb"?x0[e.mode].rgb(e):x0.rgb[r](x0[e.mode].rgb(e)):void 0,As=Xv});var x0,fs,F9,Hi,Qv,S2,vs,Jv,j8=d(()=>{hs();x0={},fs={},F9=[],Hi={},Qv=r=>r,S2=r=>(x0[r.mode]={...x0[r.mode],...r.toMode},Object.keys(r.fromMode||{}).forEach(e=>{x0[e]||(x0[e]={}),x0[e][r.mode]=r.fromMode[e]}),r.ranges||(r.ranges={}),r.difference||(r.difference={}),r.channels.forEach(e=>{if(r.ranges[e]===void 0&&(r.ranges[e]=[0,1]),!r.interpolate[e])throw new Error(`Missing interpolator for: ${e}`);typeof r.interpolate[e]=="function"&&(r.interpolate[e]={use:r.interpolate[e]}),r.interpolate[e].fixup||(r.interpolate[e].fixup=Qv)}),fs[r.mode]=r,(r.parse||[]).forEach(e=>{Jv(e,r.mode)}),As(r.mode)),vs=r=>fs[r],Jv=(r,e)=>{if(typeof r=="string"){if(!e)throw new Error("'mode' required when 'parser' is a string");Hi[r]=e}else typeof r=="function"&&F9.indexOf(r)<0&&F9.push(r)}});function K8(r){let e=r[z1],t=r[z1+1];return e==="-"||e==="+"?/\d/.test(t)||t==="."&&/\d/.test(r[z1+2]):e==="."?/\d/.test(t):/\d/.test(e)}function Vi(r){if(z1>=r.length)return!1;let e=r[z1];if(ai.test(e))return!0;if(e==="-"){if(r.length-z1<2)return!1;let t=r[z1+1];return!!(t==="-"||ai.test(t))}return!1}function z9(r){let e="";if((r[z1]==="-"||r[z1]==="+")&&(e+=r[z1++]),e+=Y8(r),r[z1]==="."&&/\d/.test(r[z1+1])&&(e+=r[z1++]+Y8(r)),(r[z1]==="e"||r[z1]==="E")&&((r[z1+1]==="-"||r[z1+1]==="+")&&/\d/.test(r[z1+2])?e+=r[z1++]+r[z1++]+Y8(r):/\d/.test(r[z1+1])&&(e+=r[z1++]+Y8(r))),Vi(r)){let t=q8(r);return t==="deg"||t==="rad"||t==="turn"||t==="grad"?{type:V1.Hue,value:e*tg[t]}:void 0}return r[z1]==="%"?(z1++,{type:V1.Percentage,value:+e}):{type:V1.Number,value:+e}}function Y8(r){let e="";for(;/\d/.test(r[z1]);)e+=r[z1++];return e}function q8(r){let e="";for(;z1<r.length&&eg.test(r[z1]);)e+=r[z1++];return e}function rg(r){let e=q8(r);return r[z1]==="("?(z1++,{type:V1.Function,value:e}):e==="none"?{type:V1.None,value:void 0}:{type:V1.Ident,value:e}}function Cg(r=""){let e=r.trim(),t=[],C;for(z1=0;z1<e.length;){if(C=e[z1++],C===`
`||C==="	"||C===" "){for(;z1<e.length&&(e[z1]===`
`||e[z1]==="	"||e[z1]===" ");)z1++;continue}if(C===",")return;if(C===")"){t.push({type:V1.ParenClose});continue}if(C==="+"){if(z1--,K8(e)){t.push(z9(e));continue}return}if(C==="-"){if(z1--,K8(e)){t.push(z9(e));continue}if(Vi(e)){t.push({type:V1.Ident,value:q8(e)});continue}return}if(C==="."){if(z1--,K8(e)){t.push(z9(e));continue}return}if(C==="/"){for(;z1<e.length&&(e[z1]===`
`||e[z1]==="	"||e[z1]===" ");)z1++;let i;if(K8(e)&&(i=z9(e),i.type!==V1.Hue)){t.push({type:V1.Alpha,value:i});continue}if(Vi(e)&&q8(e)==="none"){t.push({type:V1.Alpha,value:{type:V1.None,value:void 0}});continue}return}if(/\d/.test(C)){z1--,t.push(z9(e));continue}if(ai.test(C)){z1--,t.push(rg(e));continue}return}return t}function ig(r){r._i=0;let e=r[r._i++];if(!e||e.type!==V1.Function||e.value!=="color"||(e=r[r._i++],e.type!==V1.Ident))return;let t=Hi[e.value];if(!t)return;let C={mode:t},i=gs(r,!1);if(!i)return;let o=vs(t).channels;for(let H=0,V,n;H<o.length;H++)V=i[H],n=o[H],V.type!==V1.None&&(C[n]=V.type===V1.Number?V.value:V.value/100,n==="alpha"&&(C[n]=Math.max(0,Math.min(1,C[n]))));return C}function gs(r,e){let t=[],C;for(;r._i<r.length;){if(C=r[r._i++],C.type===V1.None||C.type===V1.Number||C.type===V1.Alpha||C.type===V1.Percentage||e&&C.type===V1.Hue){t.push(C);continue}if(C.type===V1.ParenClose){if(r._i<r.length)return;continue}return}if(!(t.length<3||t.length>4)){if(t.length===4){if(t[3].type!==V1.Alpha)return;t[3]=t[3].value}return t.length===3&&t.push({type:V1.None,value:void 0}),t.every(i=>i.type!==V1.Alpha)?t:void 0}}function og(r,e){r._i=0;let t=r[r._i++];if(!t||t.type!==V1.Function)return;let C=gs(r,e);if(C)return C.unshift(t.value),C}var ai,eg,V1,z1,tg,Hg,oi,Q0=d(()=>{j8();ai=/[^\x00-\x7F]|[a-zA-Z_]/,eg=/[^\x00-\x7F]|[-\w]/,V1={Function:"function",Ident:"ident",Number:"number",Percentage:"percentage",ParenClose:")",None:"none",Hue:"hue",Alpha:"alpha"},z1=0;tg={deg:1,rad:180/Math.PI,grad:9/10,turn:360};Hg=r=>{if(typeof r!="string")return;let e=Cg(r),t=e?og(e,!0):void 0,C,i=0,o=F9.length;for(;i<o;)if((C=F9[i++](r,t))!==void 0)return C;return e?ig(e):void 0},oi=Hg});function ag(r,e){if(!e||e[0]!=="rgb"&&e[0]!=="rgba")return;let t={mode:"rgb"},[,C,i,o,H]=e;if(!(C.type===V1.Hue||i.type===V1.Hue||o.type===V1.Hue))return C.type!==V1.None&&(t.r=C.type===V1.Number?C.value/255:C.value/100),i.type!==V1.None&&(t.g=i.type===V1.Number?i.value/255:i.value/100),o.type!==V1.None&&(t.b=o.type===V1.Number?o.value/255:o.value/100),H.type!==V1.None&&(t.alpha=Math.min(1,Math.max(0,H.type===V1.Number?H.value:H.value/100))),t}var xs,bs=d(()=>{Q0();xs=ag});var Vg,_s,Ss=d(()=>{Vg=r=>r==="transparent"?{mode:"rgb",r:0,g:0,b:0,alpha:0}:void 0,_s=Vg});var ys,Zs=d(()=>{ys=(r,e,t)=>r+t*(e-r)});var ng,ws,ks=d(()=>{ng=r=>{let e=[];for(let t=0;t<r.length-1;t++){let C=r[t],i=r[t+1];C===void 0&&i===void 0?e.push(void 0):C!==void 0&&i!==void 0?e.push([C,i]):e.push(C!==void 0?[C,C]:[i,i])}return e},ws=r=>e=>{let t=ng(e);return C=>{let i=C*t.length,o=C>=1?t.length-1:Math.max(Math.floor(i),0),H=t[o];return H===void 0?void 0:r(H[0],H[1],i-o)}}});var s1,V5=d(()=>{Zs();ks();s1=ws(ys)});var s2,n5=d(()=>{s2=r=>{let e=!1,t=r.map(C=>C!==void 0?(e=!0,C):1);return e?t:r}});var Lg,L0,r4=d(()=>{ss();Ms();ps();bs();Ss();V5();n5();Lg={mode:"rgb",channels:["r","g","b","alpha"],parse:[xs,ls,ds,Ls,_s,"srgb"],serialize:"srgb",interpolate:{r:s1,g:s1,b:s1,alpha:{use:s1,fixup:s2}},gamut:!0,white:{r:1,g:1,b:1},black:{r:0,g:0,b:0}},L0=Lg});var ni,sg,Li,Os=d(()=>{ni=(r=0)=>Math.pow(Math.abs(r),2.19921875)*Math.sign(r),sg=r=>{let e=ni(r.r),t=ni(r.g),C=ni(r.b),i={mode:"xyz65",x:.5766690429101305*e+.1855582379065463*t+.1882286462349947*C,y:.297344975250536*e+.6273635662554661*t+.0752914584939979*C,z:.0270313613864123*e+.0706888525358272*t+.9913375368376386*C};return r.alpha!==void 0&&(i.alpha=r.alpha),i},Li=sg});var si,lg,li,Es=d(()=>{si=r=>Math.pow(Math.abs(r),.4547069271758437)*Math.sign(r),lg=({x:r,y:e,z:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i={mode:"a98",r:si(r*2.0415879038107465-e*.5650069742788597-.3447313507783297*t),g:si(r*-.9692436362808798+e*1.8759675015077206+.0415550574071756*t),b:si(r*.0134442806320312-e*.1183623922310184+1.0151749943912058*t)};return C!==void 0&&(i.alpha=C),i},li=lg});var Mi,Mg,s0,C4=d(()=>{Mi=(r=0)=>{let e=Math.abs(r);return e<=.04045?r/12.92:(Math.sign(r)||1)*Math.pow((e+.055)/1.055,2.4)},Mg=({r,g:e,b:t,alpha:C})=>{let i={mode:"lrgb",r:Mi(r),g:Mi(e),b:Mi(t)};return C!==void 0&&(i.alpha=C),i},s0=Mg});var cg,W5,M3=d(()=>{C4();cg=r=>{let{r:e,g:t,b:C,alpha:i}=s0(r),o={mode:"xyz65",x:.4123907992659593*e+.357584339383878*t+.1804807884018343*C,y:.2126390058715102*e+.715168678767756*t+.0721923153607337*C,z:.0193308187155918*e+.119194779794626*t+.9505321522496607*C};return i!==void 0&&(o.alpha=i),o},W5=cg});var ci,dg,l0,i4=d(()=>{ci=(r=0)=>{let e=Math.abs(r);return e>.0031308?(Math.sign(r)||1)*(1.055*Math.pow(e,.4166666666666667)-.055):r*12.92},dg=({r,g:e,b:t,alpha:C},i="rgb")=>{let o={mode:i,r:ci(r),g:ci(e),b:ci(t)};return C!==void 0&&(o.alpha=C),o},l0=dg});var pg,j5,c3=d(()=>{i4();pg=({x:r,y:e,z:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=l0({r:r*3.2409699419045226-e*1.537383177570094-.4986107602930034*t,g:r*-.9692436362808796+e*1.8759675015077204+.0415550574071756*t,b:r*.0556300796969936-e*.2039769588889765+1.0569715142428784*t});return C!==void 0&&(i.alpha=C),i},j5=pg});var mg,Ts,Rs=d(()=>{r4();Os();Es();M3();c3();mg={...L0,mode:"a98",parse:["a98-rgb"],serialize:"a98-rgb",fromMode:{rgb:r=>li(W5(r)),xyz65:li},toMode:{rgb:r=>j5(Li(r)),xyz65:Li}},Ts=mg});var ug,O2,M0=d(()=>{ug=r=>(r=r%360)<0?r+360:r,O2=ug});var Ag,f5,R0=d(()=>{M0();Ag=(r,e)=>r.map((t,C,i)=>{if(t===void 0)return t;let o=O2(t);return C===0||r[C-1]===void 0?o:e(o-O2(i[C-1]))}).reduce((t,C)=>!t.length||C===void 0||t[t.length-1]===void 0?(t.push(C),t):(t.push(C+t[t.length-1]),t),[]),f5=r=>Ag(r,e=>Math.abs(e)<=180?e:e-360*Math.sign(e))});var L5,Ps,Bs,di=d(()=>{L5=[-.14861,1.78277,-.29227,-.90649,1.97294,0],Ps=Math.PI/180,Bs=180/Math.PI});var $s,Is,Ds,hg,Ns,Fs=d(()=>{di();$s=L5[3]*L5[4],Is=L5[1]*L5[4],Ds=L5[1]*L5[2]-L5[0]*L5[3],hg=({r,g:e,b:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=(Ds*t+r*$s-e*Is)/(Ds+$s-Is),o=t-i,H=(L5[4]*(e-i)-L5[2]*o)/L5[3],V={mode:"cubehelix",l:i,s:i===0||i===1?void 0:Math.sqrt(o*o+H*H)/(L5[4]*i*(1-i))};return V.s&&(V.h=Math.atan2(H,o)*Bs-120),C!==void 0&&(V.alpha=C),V},Ns=hg});var fg,zs,Us=d(()=>{di();fg=({h:r,s:e,l:t,alpha:C})=>{let i={mode:"rgb"};r=(r===void 0?0:r+120)*Ps,t===void 0&&(t=0);let o=e===void 0?0:e*t*(1-t),H=Math.cos(r),V=Math.sin(r);return i.r=t+o*(L5[0]*H+L5[1]*V),i.g=t+o*(L5[2]*H+L5[3]*V),i.b=t+o*(L5[4]*H+L5[5]*V),C!==void 0&&(i.alpha=C),i},zs=fg});var d3,Gs,p3,P0=d(()=>{M0();d3=(r,e)=>{if(r.h===void 0||e.h===void 0||!r.s||!e.s)return 0;let t=O2(r.h),C=O2(e.h),i=Math.sin((C-t+360)/2*Math.PI/180);return 2*Math.sqrt(r.s*e.s)*i},Gs=(r,e)=>{if(r.h===void 0||e.h===void 0)return 0;let t=O2(r.h),C=O2(e.h);return Math.abs(C-t)>180?t-(C-360*Math.sign(C-t)):C-t},p3=(r,e)=>{if(r.h===void 0||e.h===void 0||!r.c||!e.c)return 0;let t=O2(r.h),C=O2(e.h),i=Math.sin((C-t+360)/2*Math.PI/180);return 2*Math.sqrt(r.c*e.c)*i}});var v5,B0=d(()=>{v5=r=>{let e=r.reduce((C,i)=>{if(i!==void 0){let o=i*Math.PI/180;C.sin+=Math.sin(o),C.cos+=Math.cos(o)}return C},{sin:0,cos:0}),t=Math.atan2(e.sin,e.cos)*180/Math.PI;return t<0?360+t:t}});var vg,Ws,js=d(()=>{R0();n5();V5();Fs();Us();P0();B0();vg={mode:"cubehelix",channels:["h","s","l","alpha"],parse:["--cubehelix"],serialize:"--cubehelix",ranges:{h:[0,360],s:[0,4.614],l:[0,1]},fromMode:{rgb:Ns},toMode:{rgb:zs},interpolate:{h:{use:s1,fixup:f5},s:s1,l:s1,alpha:{use:s1,fixup:s2}},difference:{h:d3},average:{h:v5}},Ws=vg});var gg,t0,K4=d(()=>{M0();gg=({l:r,a:e,b:t,alpha:C},i="lch")=>{e===void 0&&(e=0),t===void 0&&(t=0);let o=Math.sqrt(e*e+t*t),H={mode:i,l:r,c:o};return o&&(H.h=O2(Math.atan2(t,e)*180/Math.PI)),C!==void 0&&(H.alpha=C),H},t0=gg});var xg,r0,Y4=d(()=>{xg=({l:r,c:e,h:t,alpha:C},i="lab")=>{t===void 0&&(t=0);let o={mode:i,l:r,a:e?e*Math.cos(t/180*Math.PI):0,b:e?e*Math.sin(t/180*Math.PI):0};return C!==void 0&&(o.alpha=C),o},r0=xg});var X8,Q8,pi=d(()=>{X8=Math.pow(29,3)/Math.pow(3,3),Q8=Math.pow(6,3)/Math.pow(29,3)});var G2,m3,vR,gR,o4=d(()=>{G2={X:.9642956764295677,Y:1,Z:.8251046025104602},m3={X:.3127/.329,Y:1,Z:(1-.3127-.329)/.329},vR=Math.pow(29,3)/Math.pow(3,3),gR=Math.pow(6,3)/Math.pow(29,3)});var mi,bg,J8,ui=d(()=>{pi();o4();mi=r=>Math.pow(r,3)>Q8?Math.pow(r,3):(116*r-16)/X8,bg=({l:r,a:e,b:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=(r+16)/116,o=e/500+i,H=i-t/200,V={mode:"xyz65",x:mi(o)*m3.X,y:mi(i)*m3.Y,z:mi(H)*m3.Z};return C!==void 0&&(V.alpha=C),V},J8=bg});var _g,u3,U9=d(()=>{ui();c3();_g=r=>j5(J8(r)),u3=_g});var Ai,Sg,ee,hi=d(()=>{pi();o4();Ai=r=>r>Q8?Math.cbrt(r):(X8*r+16)/116,Sg=({x:r,y:e,z:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=Ai(r/m3.X),o=Ai(e/m3.Y),H=Ai(t/m3.Z),V={mode:"lab65",l:116*o-16,a:500*(i-o),b:200*(o-H)};return C!==void 0&&(V.alpha=C),V},ee=Sg});var yg,A3,G9=d(()=>{M3();hi();yg=r=>{let e=ee(W5(r));return r.r===r.b&&r.b===r.g&&(e.a=e.b=0),e},A3=yg});var H4,q4,X4,te,fi=d(()=>{H4=.14444444444444443*Math.PI,q4=Math.cos(H4),X4=Math.sin(H4),te=100/Math.log(139/100)});var Zg,j9,gi=d(()=>{fi();Zg=({l:r,c:e,h:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i={mode:"lab65",l:(Math.exp(r*1/te)-1)/.0039},o=(Math.exp(.0435*e*1*1)-1)/.075,H=o*Math.cos(t/180*Math.PI-H4),V=o*Math.sin(t/180*Math.PI-H4);return i.a=H*q4-V/.83*X4,i.b=H*X4+V/.83*q4,C!==void 0&&(i.alpha=C),i},j9=Zg});var wg,K9,xi=d(()=>{fi();M0();wg=({l:r,a:e,b:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=e*q4+t*X4,o=.83*(t*q4-e*X4),H=Math.sqrt(i*i+o*o),V={mode:"dlch",l:te/1*Math.log(1+.0039*r),c:Math.log(1+.075*H)/(.0435*1*1)};return V.c&&(V.h=O2((Math.atan2(o,i)+H4)/Math.PI*180)),C!==void 0&&(V.alpha=C),V},K9=wg});var Ks,Ys,kg,qs,Xs=d(()=>{K4();Y4();U9();G9();gi();xi();V5();n5();Ks=r=>j9(t0(r,"dlch")),Ys=r=>r0(K9(r),"dlab"),kg={mode:"dlab",parse:["--din99o-lab"],serialize:"--din99o-lab",toMode:{lab65:Ks,rgb:r=>u3(Ks(r))},fromMode:{lab65:Ys,rgb:r=>Ys(A3(r))},channels:["l","a","b","alpha"],ranges:{l:[0,100],a:[-40.09,45.501],b:[-40.469,44.344]},interpolate:{l:s1,a:s1,b:s1,alpha:{use:s1,fixup:s2}}},qs=kg});var Og,Qs,Js=d(()=>{K4();Y4();gi();xi();U9();G9();R0();n5();V5();P0();B0();Og={mode:"dlch",parse:["--din99o-lch"],serialize:"--din99o-lch",toMode:{lab65:j9,dlab:r=>r0(r,"dlab"),rgb:r=>u3(j9(r))},fromMode:{lab65:K9,dlab:r=>t0(r,"dlch"),rgb:r=>K9(A3(r))},channels:["l","c","h","alpha"],ranges:{l:[0,100],c:[0,51.484],h:[0,360]},interpolate:{l:s1,c:s1,h:{use:s1,fixup:f5},alpha:{use:s1,fixup:s2}},difference:{h:p3},average:{h:v5}},Qs=Og});function bi({h:r,s:e,i:t,alpha:C}){r=O2(r!==void 0?r:0),e===void 0&&(e=0),t===void 0&&(t=0);let i=Math.abs(r/60%2-1),o;switch(Math.floor(r/60)){case 0:o={r:t*(1+e*(3/(2-i)-1)),g:t*(1+e*(3*(1-i)/(2-i)-1)),b:t*(1-e)};break;case 1:o={r:t*(1+e*(3*(1-i)/(2-i)-1)),g:t*(1+e*(3/(2-i)-1)),b:t*(1-e)};break;case 2:o={r:t*(1-e),g:t*(1+e*(3/(2-i)-1)),b:t*(1+e*(3*(1-i)/(2-i)-1))};break;case 3:o={r:t*(1-e),g:t*(1+e*(3*(1-i)/(2-i)-1)),b:t*(1+e*(3/(2-i)-1))};break;case 4:o={r:t*(1+e*(3*(1-i)/(2-i)-1)),g:t*(1-e),b:t*(1+e*(3/(2-i)-1))};break;case 5:o={r:t*(1+e*(3/(2-i)-1)),g:t*(1-e),b:t*(1+e*(3*(1-i)/(2-i)-1))};break;default:o={r:t*(1-e),g:t*(1-e),b:t*(1-e)}}return o.mode="rgb",C!==void 0&&(o.alpha=C),o}var el=d(()=>{M0()});function _i({r,g:e,b:t,alpha:C}){r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=Math.max(r,e,t),o=Math.min(r,e,t),H={mode:"hsi",s:r+e+t===0?0:1-3*o/(r+e+t),i:(r+e+t)/3};return i-o!==0&&(H.h=(i===r?(e-t)/(i-o)+(e<t)*6:i===e?(t-r)/(i-o)+2:(r-e)/(i-o)+4)*60),C!==void 0&&(H.alpha=C),H}var tl=d(()=>{});var Eg,rl,Cl=d(()=>{el();tl();R0();n5();V5();P0();B0();Eg={mode:"hsi",toMode:{rgb:bi},parse:["--hsi"],serialize:"--hsi",fromMode:{rgb:_i},channels:["h","s","i","alpha"],ranges:{h:[0,360]},gamut:"rgb",interpolate:{h:{use:s1,fixup:f5},s:s1,i:s1,alpha:{use:s1,fixup:s2}},difference:{h:d3},average:{h:v5}},rl=Eg});function Si({h:r,s:e,l:t,alpha:C}){r=O2(r!==void 0?r:0),e===void 0&&(e=0),t===void 0&&(t=0);let i=t+e*(t<.5?t:1-t),o=i-(i-t)*2*Math.abs(r/60%2-1),H;switch(Math.floor(r/60)){case 0:H={r:i,g:o,b:2*t-i};break;case 1:H={r:o,g:i,b:2*t-i};break;case 2:H={r:2*t-i,g:i,b:o};break;case 3:H={r:2*t-i,g:o,b:i};break;case 4:H={r:o,g:2*t-i,b:i};break;case 5:H={r:i,g:2*t-i,b:o};break;default:H={r:2*t-i,g:2*t-i,b:2*t-i}}return H.mode="rgb",C!==void 0&&(H.alpha=C),H}var il=d(()=>{M0()});function yi({r,g:e,b:t,alpha:C}){r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=Math.max(r,e,t),o=Math.min(r,e,t),H={mode:"hsl",s:i===o?0:(i-o)/(1-Math.abs(i+o-1)),l:.5*(i+o)};return i-o!==0&&(H.h=(i===r?(e-t)/(i-o)+(e<t)*6:i===e?(t-r)/(i-o)+2:(r-e)/(i-o)+4)*60),C!==void 0&&(H.alpha=C),H}var ol=d(()=>{});var Tg,Hl,al=d(()=>{Tg=(r,e)=>{switch(e){case"deg":return+r;case"rad":return r/Math.PI*180;case"grad":return r/10*9;case"turn":return r*360}},Hl=Tg});var Rg,Pg,Vl,nl=d(()=>{al();ii();Rg=new RegExp(`^hsla?\\(\\s*${cs}${l3}${t4}${l3}${t4}\\s*(?:,\\s*${N9}\\s*)?\\)$`),Pg=r=>{let e=r.match(Rg);if(!e)return;let t={mode:"hsl"};return e[3]!==void 0?t.h=+e[3]:e[1]!==void 0&&e[2]!==void 0&&(t.h=Hl(e[1],e[2])),e[4]!==void 0&&(t.s=Math.min(Math.max(0,e[4]/100),1)),e[5]!==void 0&&(t.l=Math.min(Math.max(0,e[5]/100),1)),e[6]!==void 0?t.alpha=Math.max(0,Math.min(1,e[6]/100)):e[7]!==void 0&&(t.alpha=Math.max(0,Math.min(1,+e[7]))),t},Vl=Pg});function Bg(r,e){if(!e||e[0]!=="hsl"&&e[0]!=="hsla")return;let t={mode:"hsl"},[,C,i,o,H]=e;if(C.type!==V1.None){if(C.type===V1.Percentage)return;t.h=C.value}if(i.type!==V1.None){if(i.type===V1.Hue)return;t.s=i.value/100}if(o.type!==V1.None){if(o.type===V1.Hue)return;t.l=o.value/100}return H.type!==V1.None&&(t.alpha=Math.min(1,Math.max(0,H.type===V1.Number?H.value:H.value/100))),t}var Ll,sl=d(()=>{Q0();Ll=Bg});var $g,re,Zi=d(()=>{il();ol();nl();sl();R0();n5();V5();P0();B0();$g={mode:"hsl",toMode:{rgb:Si},fromMode:{rgb:yi},channels:["h","s","l","alpha"],ranges:{h:[0,360]},gamut:"rgb",parse:[Ll,Vl],serialize:r=>`hsl(${r.h!==void 0?r.h:"none"} ${r.s!==void 0?r.s*100+"%":"none"} ${r.l!==void 0?r.l*100+"%":"none"}${r.alpha<1?` / ${r.alpha}`:""})`,interpolate:{h:{use:s1,fixup:f5},s:s1,l:s1,alpha:{use:s1,fixup:s2}},difference:{h:d3},average:{h:v5}},re=$g});function Y9({h:r,s:e,v:t,alpha:C}){r=O2(r!==void 0?r:0),e===void 0&&(e=0),t===void 0&&(t=0);let i=Math.abs(r/60%2-1),o;switch(Math.floor(r/60)){case 0:o={r:t,g:t*(1-e*i),b:t*(1-e)};break;case 1:o={r:t*(1-e*i),g:t,b:t*(1-e)};break;case 2:o={r:t*(1-e),g:t,b:t*(1-e*i)};break;case 3:o={r:t*(1-e),g:t*(1-e*i),b:t};break;case 4:o={r:t*(1-e*i),g:t*(1-e),b:t};break;case 5:o={r:t,g:t*(1-e),b:t*(1-e*i)};break;default:o={r:t*(1-e),g:t*(1-e),b:t*(1-e)}}return o.mode="rgb",C!==void 0&&(o.alpha=C),o}var wi=d(()=>{M0()});function q9({r,g:e,b:t,alpha:C}){r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=Math.max(r,e,t),o=Math.min(r,e,t),H={mode:"hsv",s:i===0?0:1-o/i,v:i};return i-o!==0&&(H.h=(i===r?(e-t)/(i-o)+(e<t)*6:i===e?(t-r)/(i-o)+2:(r-e)/(i-o)+4)*60),C!==void 0&&(H.alpha=C),H}var ki=d(()=>{});var Ig,Ce,Oi=d(()=>{wi();ki();R0();n5();V5();P0();B0();Ig={mode:"hsv",toMode:{rgb:Y9},parse:["--hsv"],serialize:"--hsv",fromMode:{rgb:q9},channels:["h","s","v","alpha"],ranges:{h:[0,360]},gamut:"rgb",interpolate:{h:{use:s1,fixup:f5},s:s1,v:s1,alpha:{use:s1,fixup:s2}},difference:{h:d3},average:{h:v5}},Ce=Ig});function Ei({h:r,w:e,b:t,alpha:C}){if(e===void 0&&(e=0),t===void 0&&(t=0),e+t>1){let i=e+t;e/=i,t/=i}return Y9({h:r,s:t===1?1:1-e/(1-t),v:1-t,alpha:C})}var ll=d(()=>{wi()});function Ti(r){let e=q9(r);if(e===void 0)return;let t=e.s!==void 0?e.s:0,C=e.v!==void 0?e.v:0,i={mode:"hwb",w:(1-t)*C,b:1-C};return e.h!==void 0&&(i.h=e.h),e.alpha!==void 0&&(i.alpha=e.alpha),i}var Ml=d(()=>{ki()});function Dg(r,e){if(!e||e[0]!=="hwb")return;let t={mode:"hwb"},[,C,i,o,H]=e;if(C.type!==V1.None){if(C.type===V1.Percentage)return;t.h=C.value}if(i.type!==V1.None){if(i.type===V1.Hue)return;t.w=i.value/100}if(o.type!==V1.None){if(o.type===V1.Hue)return;t.b=o.value/100}return H.type!==V1.None&&(t.alpha=Math.min(1,Math.max(0,H.type===V1.Number?H.value:H.value/100))),t}var cl,dl=d(()=>{Q0();cl=Dg});var Ng,pl,ml=d(()=>{ll();Ml();dl();R0();n5();V5();P0();B0();Ng={mode:"hwb",toMode:{rgb:Ei},fromMode:{rgb:Ti},channels:["h","w","b","alpha"],ranges:{h:[0,360]},gamut:"rgb",parse:[cl],serialize:r=>`hwb(${r.h!==void 0?r.h:"none"} ${r.w!==void 0?r.w*100+"%":"none"} ${r.b!==void 0?r.b*100+"%":"none"}${r.alpha<1?` / ${r.alpha}`:""})`,interpolate:{h:{use:s1,fixup:f5},w:s1,b:s1,alpha:{use:s1,fixup:s2}},difference:{h:Gs},average:{h:v5}},pl=Ng});function ie(r){if(r<0)return 0;let e=Math.pow(r,1/ul);return 1e4*Math.pow(Math.max(0,e-J4)/(e7-t7*e),1/Q4)}function oe(r){if(r<0)return 0;let e=Math.pow(r/1e4,Q4);return Math.pow((J4+e7*e)/(1+t7*e),ul)}var Q4,ul,J4,e7,t7,X9=d(()=>{Q4=.1593017578125,ul=78.84375,J4=.8359375,e7=18.8515625,t7=18.6875});var Ri,zg,Pi,Al=d(()=>{X9();Ri=r=>Math.max(r/203,0),zg=({i:r,t:e,p:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=ie(r+.008609037037932761*e+.11102962500302593*t),o=ie(r-.00860903703793275*e-.11102962500302599*t),H=ie(r+.5600313357106791*e-.32062717498731885*t),V={mode:"xyz65",x:Ri(2.070152218389422*i-1.3263473389671556*o+.2066510476294051*H),y:Ri(.3647385209748074*i+.680566024947227*o-.0453045459220346*H),z:Ri(-.049747207535812*i-.0492609666966138*o+1.1880659249923042*H)};return C!==void 0&&(V.alpha=C),V},Pi=zg});var Bi,Ug,$i,hl=d(()=>{X9();Bi=(r=0)=>Math.max(r*203,0),Ug=({x:r,y:e,z:t,alpha:C})=>{let i=Bi(r),o=Bi(e),H=Bi(t),V=oe(.3592832590121217*i+.6976051147779502*o-.0358915932320289*H),n=oe(-.1920808463704995*i+1.1004767970374323*o+.0753748658519118*H),L=oe(.0070797844607477*i+.0748396662186366*o+.8433265453898765*H),M=.5*V+.5*n,u=1.61376953125*V-3.323486328125*n+1.709716796875*L,f=4.378173828125*V-4.24560546875*n-.132568359375*L,E={mode:"itp",i:M,t:u,p:f};return C!==void 0&&(E.alpha=C),E},$i=Ug});var Gg,fl,vl=d(()=>{V5();n5();Al();hl();M3();c3();Gg={mode:"itp",channels:["i","t","p","alpha"],parse:["--ictcp"],serialize:"--ictcp",toMode:{xyz65:Pi,rgb:r=>j5(Pi(r))},fromMode:{xyz65:$i,rgb:r=>$i(W5(r))},ranges:{i:[0,.581],t:[-.369,.272],p:[-.164,.331]},interpolate:{i:s1,t:s1,p:s1,alpha:{use:s1,fixup:s2}}},fl=Gg});var Wg,jg,Ii,Di,Kg,He,Ni=d(()=>{X9();Wg=134.03437499999998,jg=16295499532821565e-27,Ii=r=>{if(r<0)return 0;let e=Math.pow(r/1e4,Q4);return Math.pow((J4+e7*e)/(1+t7*e),Wg)},Di=(r=0)=>Math.max(r*203,0),Kg=({x:r,y:e,z:t,alpha:C})=>{r=Di(r),e=Di(e),t=Di(t);let i=1.15*r-.15*t,o=.66*e+.34*r,H=Ii(.41478972*i+.579999*o+.014648*t),V=Ii(-.20151*i+1.120649*o+.0531008*t),n=Ii(-.0166008*i+.2648*o+.6684799*t),L=(H+V)/2,M={mode:"jab",j:.44*L/(1-.56*L)-jg,a:3.524*H-4.066708*V+.542708*n,b:.199076*H+1.096799*V-1.295875*n};return C!==void 0&&(M.alpha=C),M},He=Kg});var Yg,gl,Fi,zi,qg,ae,Ui=d(()=>{X9();Yg=134.03437499999998,gl=16295499532821565e-27,Fi=r=>{if(r<0)return 0;let e=Math.pow(r,1/Yg);return 1e4*Math.pow((J4-e)/(t7*e-e7),1/Q4)},zi=r=>r/203,qg=({j:r,a:e,b:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=(r+gl)/(.44+.56*(r+gl)),o=Fi(i+.13860504*e+.058047316*t),H=Fi(i-.13860504*e-.058047316*t),V=Fi(i-.096019242*e-.8118919*t),n={mode:"xyz65",x:zi(1.661373024652174*o-.914523081304348*H+.23136208173913045*V),y:zi(-.3250758611844533*o+1.571847026732543*H-.21825383453227928*V),z:zi(-.090982811*o-.31272829*H+1.5227666*V)};return C!==void 0&&(n.alpha=C),n},ae=qg});var Xg,Ve,Gi=d(()=>{Ni();M3();Xg=r=>{let e=He(W5(r));return r.r===r.b&&r.b===r.g&&(e.a=e.b=0),e},Ve=Xg});var Qg,ne,Wi=d(()=>{c3();Ui();Qg=r=>j5(ae(r)),ne=Qg});var Jg,xl,bl=d(()=>{Ni();Ui();Gi();Wi();V5();n5();Jg={mode:"jab",channels:["j","a","b","alpha"],parse:["--jzazbz"],serialize:"--jzazbz",fromMode:{rgb:Ve,xyz65:He},toMode:{rgb:ne,xyz65:ae},ranges:{j:[0,.222],a:[-.109,.129],b:[-.185,.134]},interpolate:{j:s1,a:s1,b:s1,alpha:{use:s1,fixup:s2}}},xl=Jg});var ex,ji,_l=d(()=>{M0();ex=({j:r,a:e,b:t,alpha:C})=>{e===void 0&&(e=0),t===void 0&&(t=0);let i=Math.sqrt(e*e+t*t),o={mode:"jch",j:r,c:i};return i&&(o.h=O2(Math.atan2(t,e)*180/Math.PI)),C!==void 0&&(o.alpha=C),o},ji=ex});var tx,Ki,Sl=d(()=>{tx=({j:r,c:e,h:t,alpha:C})=>{t===void 0&&(t=0);let i={mode:"jab",j:r,a:e?e*Math.cos(t/180*Math.PI):0,b:e?e*Math.sin(t/180*Math.PI):0};return C!==void 0&&(i.alpha=C),i},Ki=tx});var rx,yl,Zl=d(()=>{_l();Sl();Wi();Gi();R0();n5();V5();P0();B0();rx={mode:"jch",parse:["--jzczhz"],serialize:"--jzczhz",toMode:{jab:Ki,rgb:r=>ne(Ki(r))},fromMode:{rgb:r=>ji(Ve(r)),jab:ji},channels:["j","c","h","alpha"],ranges:{j:[0,.221],c:[0,.19],h:[0,360]},interpolate:{h:{use:s1,fixup:f5},c:s1,j:s1,alpha:{use:s1,fixup:s2}},difference:{h:p3},average:{h:v5}},yl=rx});var h3,r7,Q9=d(()=>{h3=Math.pow(29,3)/Math.pow(3,3),r7=Math.pow(6,3)/Math.pow(29,3)});var Yi,Cx,C7,Le=d(()=>{Q9();o4();Yi=r=>Math.pow(r,3)>r7?Math.pow(r,3):(116*r-16)/h3,Cx=({l:r,a:e,b:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=(r+16)/116,o=e/500+i,H=i-t/200,V={mode:"xyz50",x:Yi(o)*G2.X,y:Yi(i)*G2.Y,z:Yi(H)*G2.Z};return C!==void 0&&(V.alpha=C),V},C7=Cx});var ix,$0,i7=d(()=>{i4();ix=({x:r,y:e,z:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=l0({r:r*3.1341359569958707-e*1.6173863321612538-.4906619460083532*t,g:r*-.978795502912089+e*1.916254567259524+.03344273116131949*t,b:r*.07195537988411677-e*.2289768264158322+1.405386058324125*t});return C!==void 0&&(i.alpha=C),i},$0=ix});var ox,se,qi=d(()=>{Le();i7();ox=r=>$0(C7(r)),se=ox});var Hx,I0,o7=d(()=>{C4();Hx=r=>{let{r:e,g:t,b:C,alpha:i}=s0(r),o={mode:"xyz50",x:.436065742824811*e+.3851514688337912*t+.14307845442264197*C,y:.22249319175623702*e+.7168870538238823*t+.06061979053616537*C,z:.013923904500943465*e+.09708128566574634*t+.7140993584005155*C};return i!==void 0&&(o.alpha=i),o},I0=Hx});var Xi,ax,H7,le=d(()=>{Q9();o4();Xi=r=>r>r7?Math.cbrt(r):(h3*r+16)/116,ax=({x:r,y:e,z:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=Xi(r/G2.X),o=Xi(e/G2.Y),H=Xi(t/G2.Z),V={mode:"lab",l:116*o-16,a:500*(i-o),b:200*(o-H)};return C!==void 0&&(V.alpha=C),V},H7=ax});var Vx,Me,Qi=d(()=>{o7();le();Vx=r=>{let e=H7(I0(r));return r.r===r.b&&r.b===r.g&&(e.a=e.b=0),e},Me=Vx});function nx(r,e){if(!e||e[0]!=="lab")return;let t={mode:"lab"},[,C,i,o,H]=e;if(!(C.type===V1.Hue||i.type===V1.Hue||o.type===V1.Hue))return C.type!==V1.None&&(t.l=Math.min(Math.max(0,C.value),100)),i.type!==V1.None&&(t.a=i.type===V1.Number?i.value:i.value*125/100),o.type!==V1.None&&(t.b=o.type===V1.Number?o.value:o.value*125/100),H.type!==V1.None&&(t.alpha=Math.min(1,Math.max(0,H.type===V1.Number?H.value:H.value/100))),t}var wl,kl=d(()=>{Q0();wl=nx});var Lx,a7,ce=d(()=>{qi();Le();Qi();le();kl();V5();n5();Lx={mode:"lab",toMode:{xyz50:C7,rgb:se},fromMode:{xyz50:H7,rgb:Me},channels:["l","a","b","alpha"],ranges:{l:[0,100],a:[-125,125],b:[-125,125]},parse:[wl],serialize:r=>`lab(${r.l!==void 0?r.l:"none"} ${r.a!==void 0?r.a:"none"} ${r.b!==void 0?r.b:"none"}${r.alpha<1?` / ${r.alpha}`:""})`,interpolate:{l:s1,a:s1,b:s1,alpha:{use:s1,fixup:s2}}},a7=Lx});var sx,Ol,El=d(()=>{U9();ui();G9();hi();ce();sx={...a7,mode:"lab65",parse:["--lab-d65"],serialize:"--lab-d65",toMode:{xyz65:J8,rgb:u3},fromMode:{xyz65:ee,rgb:A3},ranges:{l:[0,100],a:[-125,125],b:[-125,125]}},Ol=sx});function lx(r,e){if(!e||e[0]!=="lch")return;let t={mode:"lch"},[,C,i,o,H]=e;if(C.type!==V1.None){if(C.type===V1.Hue)return;t.l=Math.min(Math.max(0,C.value),100)}if(i.type!==V1.None&&(t.c=Math.max(0,i.type===V1.Number?i.value:i.value*150/100)),o.type!==V1.None){if(o.type===V1.Percentage)return;t.h=o.value}return H.type!==V1.None&&(t.alpha=Math.min(1,Math.max(0,H.type===V1.Number?H.value:H.value/100))),t}var Tl,Rl=d(()=>{Q0();Tl=lx});var Mx,V7,de=d(()=>{K4();Y4();qi();Qi();Rl();R0();n5();V5();P0();B0();Mx={mode:"lch",toMode:{lab:r0,rgb:r=>se(r0(r))},fromMode:{rgb:r=>t0(Me(r)),lab:t0},channels:["l","c","h","alpha"],ranges:{l:[0,100],c:[0,150],h:[0,360]},parse:[Tl],serialize:r=>`lch(${r.l!==void 0?r.l:"none"} ${r.c!==void 0?r.c:"none"} ${r.h!==void 0?r.h:"none"}${r.alpha<1?` / ${r.alpha}`:""})`,interpolate:{h:{use:s1,fixup:f5},c:s1,l:s1,alpha:{use:s1,fixup:s2}},difference:{h:p3},average:{h:v5}},V7=Mx});var cx,Pl,Bl=d(()=>{K4();Y4();U9();G9();de();cx={...V7,mode:"lch65",parse:["--lch-d65"],serialize:"--lch-d65",toMode:{lab65:r=>r0(r,"lab65"),rgb:r=>u3(r0(r,"lab65"))},fromMode:{rgb:r=>t0(A3(r),"lch65"),lab65:r=>t0(r,"lch65")},ranges:{l:[0,100],c:[0,150],h:[0,360]}},Pl=cx});var dx,Ji,$l=d(()=>{M0();dx=({l:r,u:e,v:t,alpha:C})=>{e===void 0&&(e=0),t===void 0&&(t=0);let i=Math.sqrt(e*e+t*t),o={mode:"lchuv",l:r,c:i};return i&&(o.h=O2(Math.atan2(t,e)*180/Math.PI)),C!==void 0&&(o.alpha=C),o},Ji=dx});var px,eo,Il=d(()=>{px=({l:r,c:e,h:t,alpha:C})=>{t===void 0&&(t=0);let i={mode:"luv",l:r,u:e?e*Math.cos(t/180*Math.PI):0,v:e?e*Math.sin(t/180*Math.PI):0};return C!==void 0&&(i.alpha=C),i},eo=px});var Dl,Nl,mx,ux,Ax,hx,J9,to=d(()=>{Q9();o4();Dl=(r,e,t)=>4*r/(r+15*e+3*t),Nl=(r,e,t)=>9*e/(r+15*e+3*t),mx=Dl(G2.X,G2.Y,G2.Z),ux=Nl(G2.X,G2.Y,G2.Z),Ax=r=>r<=r7?h3*r:116*Math.cbrt(r)-16,hx=({x:r,y:e,z:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=Ax(e/G2.Y),o=Dl(r,e,t),H=Nl(r,e,t);!isFinite(o)||!isFinite(H)?i=o=H=0:(o=13*i*(o-mx),H=13*i*(H-ux));let V={mode:"luv",l:i,u:o,v:H};return C!==void 0&&(V.alpha=C),V},J9=hx});var fx,vx,gx,xx,bx,e6,ro=d(()=>{Q9();o4();fx=(r,e,t)=>4*r/(r+15*e+3*t),vx=(r,e,t)=>9*e/(r+15*e+3*t),gx=fx(G2.X,G2.Y,G2.Z),xx=vx(G2.X,G2.Y,G2.Z),bx=({l:r,u:e,v:t,alpha:C})=>{if(r===void 0&&(r=0),r===0)return{mode:"xyz50",x:0,y:0,z:0};e===void 0&&(e=0),t===void 0&&(t=0);let i=e/(13*r)+gx,o=t/(13*r)+xx,H=G2.Y*(r<=8?r/h3:Math.pow((r+16)/116,3)),V=H*(9*i)/(4*o),n=H*(12-3*i-20*o)/(4*o),L={mode:"xyz50",x:V,y:H,z:n};return C!==void 0&&(L.alpha=C),L},e6=bx});var _x,Sx,yx,Fl,zl=d(()=>{$l();Il();to();ro();i7();o7();R0();n5();V5();P0();B0();_x=r=>Ji(J9(I0(r))),Sx=r=>$0(e6(eo(r))),yx={mode:"lchuv",toMode:{luv:eo,rgb:Sx},fromMode:{rgb:_x,luv:Ji},channels:["l","c","h","alpha"],parse:["--lchuv"],serialize:"--lchuv",ranges:{l:[0,100],c:[0,176.956],h:[0,360]},interpolate:{h:{use:s1,fixup:f5},c:s1,l:s1,alpha:{use:s1,fixup:s2}},difference:{h:p3},average:{h:v5}},Fl=yx});var Zx,Ul,Gl=d(()=>{r4();C4();i4();Zx={...L0,mode:"lrgb",toMode:{rgb:l0},fromMode:{rgb:s0},parse:["srgb-linear"],serialize:"srgb-linear"},Ul=Zx});var wx,Wl,jl=d(()=>{to();ro();i7();o7();V5();n5();wx={mode:"luv",toMode:{xyz50:e6,rgb:r=>$0(e6(r))},fromMode:{xyz50:J9,rgb:r=>J9(I0(r))},channels:["l","u","v","alpha"],parse:["--luv"],serialize:"--luv",ranges:{l:[0,100],u:[-84.936,175.042],v:[-125.882,87.243]},interpolate:{l:s1,u:s1,v:s1,alpha:{use:s1,fixup:s2}}},Wl=wx});var kx,pe,Co=d(()=>{kx=({r,g:e,b:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=Math.cbrt(.412221469470763*r+.5363325372617348*e+.0514459932675022*t),o=Math.cbrt(.2119034958178252*r+.6806995506452344*e+.1073969535369406*t),H=Math.cbrt(.0883024591900564*r+.2817188391361215*e+.6299787016738222*t),V={mode:"oklab",l:.210454268309314*i+.7936177747023054*o-.0040720430116193*H,a:1.9779985324311684*i-2.42859224204858*o+.450593709617411*H,b:.0259040424655478*i+.7827717124575296*o-.8086757549230774*H};return C!==void 0&&(V.alpha=C),V},pe=kx});var Ox,f3,t6=d(()=>{C4();Co();Ox=r=>{let e=pe(s0(r));return r.r===r.b&&r.b===r.g&&(e.a=e.b=0),e},f3=Ox});var Ex,D0,n7=d(()=>{Ex=({l:r,a:e,b:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=Math.pow(r+.3963377773761749*e+.2158037573099136*t,3),o=Math.pow(r-.1055613458156586*e-.0638541728258133*t,3),H=Math.pow(r-.0894841775298119*e-1.2914855480194092*t,3),V={mode:"lrgb",r:4.076741636075957*i-3.3077115392580616*o+.2309699031821044*H,g:-1.2684379732850317*i+2.6097573492876887*o-.3413193760026573*H,b:-.0041960761386756*i-.7034186179359362*o+1.7076146940746117*H};return C!==void 0&&(V.alpha=C),V},D0=Ex});var Tx,v3,r6=d(()=>{i4();n7();Tx=r=>l0(D0(r)),v3=Tx});function C6(r){let C=1.170873786407767;return .5*(C*r-.206+Math.sqrt((C*r-.206)*(C*r-.206)+4*.03*C*r))}function a4(r){return(r*r+.206*r)/(1.170873786407767*(r+.03))}function Rx(r,e){let t,C,i,o,H,V,n,L;-1.88170328*r-.80936493*e>1?(t=1.19086277,C=1.76576728,i=.59662641,o=.75515197,H=.56771245,V=4.0767416621,n=-3.3077115913,L=.2309699292):1.81444104*r-1.19445276*e>1?(t=.73956515,C=-.45954404,i=.08285427,o=.1254107,H=.14503204,V=-1.2684380046,n=2.6097574011,L=-.3413193965):(t=1.35733652,C=-.00915799,i=-1.1513021,o=-.50559606,H=.00692167,V=-.0041960863,n=-.7034186147,L=1.707614701);let M=t+C*r+i*e+o*r*r+H*r*e,u=.3963377774*r+.2158037573*e,f=-.1055613458*r-.0638541728*e,E=-.0894841775*r-1.291485548*e;{let S=1+M*u,B=1+M*f,K=1+M*E,G=S*S*S,I=B*B*B,C1=K*K*K,y=3*u*S*S,N=3*f*B*B,v=3*E*K*K,_=6*u*u*S,h=6*f*f*B,T=6*E*E*K,D=V*G+n*I+L*C1,f1=V*y+n*N+L*v,S1=V*_+n*h+L*T;M=M-D*f1/(f1*f1-.5*D*S1)}return M}function io(r,e){let t=Rx(r,e),C=D0({l:1,a:t*r,b:t*e}),i=Math.cbrt(1/Math.max(C.r,C.g,C.b)),o=i*t;return[i,o]}function Px(r,e,t,C,i,o=null){o||(o=io(r,e));let H;if((t-i)*o[1]-(o[0]-i)*C<=0)H=o[1]*i/(C*o[0]+o[1]*(i-t));else{H=o[1]*(i-1)/(C*(o[0]-1)+o[1]*(i-t));{let V=t-i,n=C,L=.3963377774*r+.2158037573*e,M=-.1055613458*r-.0638541728*e,u=-.0894841775*r-1.291485548*e,f=V+n*L,E=V+n*M,S=V+n*u;{let B=i*(1-H)+H*t,K=H*C,G=B+K*L,I=B+K*M,C1=B+K*u,y=G*G*G,N=I*I*I,v=C1*C1*C1,_=3*f*G*G,h=3*E*I*I,T=3*S*C1*C1,D=6*f*f*G,f1=6*E*E*I,S1=6*S*S*C1,y1=4.0767416621*y-3.3077115913*N+.2309699292*v-1,l1=4.0767416621*_-3.3077115913*h+.2309699292*T,H2=4.0767416621*D-3.3077115913*f1+.2309699292*S1,M1=l1/(l1*l1-.5*y1*H2),r2=-y1*M1,U1=-1.2684380046*y+2.6097574011*N-.3413193965*v-1,C5=-1.2684380046*_+2.6097574011*h-.3413193965*T,P5=-1.2684380046*D+2.6097574011*f1-.3413193965*S1,i5=C5/(C5*C5-.5*U1*P5),k5=-U1*i5,x5=-.0041960863*y-.7034186147*N+1.707614701*v-1,N5=-.0041960863*_-.7034186147*h+1.707614701*T,o5=-.0041960863*D-.7034186147*f1+1.707614701*S1,H1=N5/(N5*N5-.5*x5*o5),m=-x5*H1;r2=M1>=0?r2:1e6,k5=i5>=0?k5:1e6,m=H1>=0?m:1e6,H+=Math.min(r2,Math.min(k5,m))}}}return H}function i6(r,e,t=null){t||(t=io(r,e));let C=t[0],i=t[1];return[i/C,i/(1-C)]}function me(r,e,t){let C=io(e,t),i=Px(e,t,r,1,r,C),o=i6(e,t,C),H=.11516993+1/(7.4477897+4.1590124*t+e*(-2.19557347+1.75198401*t+e*(-2.13704948-10.02301043*t+e*(-4.24894561+5.38770819*t+4.69891013*e)))),V=.11239642+1/(1.6132032-.68124379*t+e*(.40370612+.90148123*t+e*(-.27087943+.6122399*t+e*(.00299215-.45399568*t-.14661872*e)))),n=i/Math.min(r*o[0],(1-r)*o[1]),L=r*H,M=(1-r)*V,u=.9*n*Math.sqrt(Math.sqrt(1/(1/(L*L*L*L)+1/(M*M*M*M))));return L=r*.4,M=(1-r)*.8,[Math.sqrt(1/(1/(L*L)+1/(M*M))),u,i]}var o6=d(()=>{n7()});function ue(r){let e=r.l!==void 0?r.l:0,t=r.a!==void 0?r.a:0,C=r.b!==void 0?r.b:0,i={mode:"okhsl",l:C6(e)};r.alpha!==void 0&&(i.alpha=r.alpha);let o=Math.sqrt(t*t+C*C);if(!o)return i.s=0,i;let[H,V,n]=me(e,t/o,C/o),L;if(o<V){let M=0,u=.8*H,f=1-u/V;L=(o-M)/(u+f*(o-M))*.8}else{let M=V,u=.2*V*V*1.25*1.25/H,f=1-u/(n-V);L=.8+.2*((o-M)/(u+f*(o-M)))}return L&&(i.s=L,i.h=O2(Math.atan2(C,t)*180/Math.PI)),i}var Kl=d(()=>{M0();o6()});function Ae(r){let e=r.h!==void 0?r.h:0,t=r.s!==void 0?r.s:0,C=r.l!==void 0?r.l:0,i={mode:"oklab",l:a4(C)};if(r.alpha!==void 0&&(i.alpha=r.alpha),!t||C===1)return i.a=i.b=0,i;let o=Math.cos(e/180*Math.PI),H=Math.sin(e/180*Math.PI),[V,n,L]=me(i.l,o,H),M,u,f,E;t<.8?(M=1.25*t,u=0,f=.8*V,E=1-f/n):(M=5*(t-.8),u=n,f=.2*n*n*1.25*1.25/V,E=1-f/(L-n));let S=u+M*f/(1-E*M);return i.a=S*o,i.b=S*H,i}var Yl=d(()=>{o6()});var Bx,ql,Xl=d(()=>{t6();r6();Kl();Yl();Zi();Bx={...re,mode:"okhsl",channels:["h","s","l","alpha"],parse:["--okhsl"],serialize:"--okhsl",fromMode:{oklab:ue,rgb:r=>ue(f3(r))},toMode:{oklab:Ae,rgb:r=>v3(Ae(r))}},ql=Bx});function he(r){let e=r.l!==void 0?r.l:0,t=r.a!==void 0?r.a:0,C=r.b!==void 0?r.b:0,i=Math.sqrt(t*t+C*C),o=i?t/i:1,H=i?C/i:1,[V,n]=i6(o,H),L=.5,M=1-L/V,u=n/(i+e*n),f=u*e,E=u*i,S=a4(f),B=E*S/f,K=D0({l:S,a:o*B,b:H*B}),G=Math.cbrt(1/Math.max(K.r,K.g,K.b,0));e=e/G,i=i/G*C6(e)/e,e=C6(e);let I={mode:"okhsv",s:i?(L+n)*E/(n*L+n*M*E):0,v:e?e/f:0};return I.s&&(I.h=O2(Math.atan2(C,t)*180/Math.PI)),r.alpha!==void 0&&(I.alpha=r.alpha),I}var Ql=d(()=>{M0();n7();o6()});function fe(r){let e={mode:"oklab"};r.alpha!==void 0&&(e.alpha=r.alpha);let t=r.h!==void 0?r.h:0,C=r.s!==void 0?r.s:0,i=r.v!==void 0?r.v:0,o=Math.cos(t/180*Math.PI),H=Math.sin(t/180*Math.PI),[V,n]=i6(o,H),L=.5,M=1-L/V,u=1-C*L/(L+n-n*M*C),f=C*n*L/(L+n-n*M*C),E=a4(u),S=f*E/u,B=D0({l:E,a:o*S,b:H*S}),K=Math.cbrt(1/Math.max(B.r,B.g,B.b,0)),G=a4(i*u),I=f*G/u;return e.l=G*K,e.a=I*o*K,e.b=I*H*K,e}var Jl=d(()=>{n7();o6()});var $x,eM,tM=d(()=>{t6();r6();Ql();Jl();Oi();$x={...Ce,mode:"okhsv",channels:["h","s","v","alpha"],parse:["--okhsv"],serialize:"--okhsv",fromMode:{oklab:he,rgb:r=>he(f3(r))},toMode:{oklab:fe,rgb:r=>v3(fe(r))}},eM=$x});function Ix(r,e){if(!e||e[0]!=="oklab")return;let t={mode:"oklab"},[,C,i,o,H]=e;if(!(C.type===V1.Hue||i.type===V1.Hue||o.type===V1.Hue))return C.type!==V1.None&&(t.l=Math.min(Math.max(0,C.type===V1.Number?C.value:C.value/100),1)),i.type!==V1.None&&(t.a=i.type===V1.Number?i.value:i.value*.4/100),o.type!==V1.None&&(t.b=o.type===V1.Number?o.value:o.value*.4/100),H.type!==V1.None&&(t.alpha=Math.min(1,Math.max(0,H.type===V1.Number?H.value:H.value/100))),t}var rM,CM=d(()=>{Q0();rM=Ix});var Dx,iM,oM=d(()=>{n7();Co();t6();r6();CM();ce();Dx={...a7,mode:"oklab",toMode:{lrgb:D0,rgb:v3},fromMode:{lrgb:pe,rgb:f3},ranges:{l:[0,1],a:[-.4,.4],b:[-.4,.4]},parse:[rM],serialize:r=>`oklab(${r.l!==void 0?r.l:"none"} ${r.a!==void 0?r.a:"none"} ${r.b!==void 0?r.b:"none"}${r.alpha<1?` / ${r.alpha}`:""})`},iM=Dx});function Nx(r,e){if(!e||e[0]!=="oklch")return;let t={mode:"oklch"},[,C,i,o,H]=e;if(C.type!==V1.None){if(C.type===V1.Hue)return;t.l=Math.min(Math.max(0,C.type===V1.Number?C.value:C.value/100),1)}if(i.type!==V1.None&&(t.c=Math.max(0,i.type===V1.Number?i.value:i.value*.4/100)),o.type!==V1.None){if(o.type===V1.Percentage)return;t.h=o.value}return H.type!==V1.None&&(t.alpha=Math.min(1,Math.max(0,H.type===V1.Number?H.value:H.value/100))),t}var HM,aM=d(()=>{Q0();HM=Nx});var Fx,VM,nM=d(()=>{de();K4();Y4();r6();t6();aM();Fx={...V7,mode:"oklch",toMode:{oklab:r=>r0(r,"oklab"),rgb:r=>v3(r0(r,"oklab"))},fromMode:{rgb:r=>t0(f3(r),"oklch"),oklab:r=>t0(r,"oklch")},parse:[HM],serialize:r=>`oklch(${r.l!==void 0?r.l:"none"} ${r.c!==void 0?r.c:"none"} ${r.h!==void 0?r.h:"none"}${r.alpha<1?` / ${r.alpha}`:""})`,ranges:{l:[0,1],c:[0,.4],h:[0,360]}},VM=Fx});var zx,oo,LM=d(()=>{C4();zx=r=>{let{r:e,g:t,b:C,alpha:i}=s0(r),o={mode:"xyz65",x:.486570948648216*e+.265667693169093*t+.1982172852343625*C,y:.2289745640697487*e+.6917385218365062*t+.079286914093745*C,z:0*e+.0451133818589026*t+1.043944368900976*C};return i!==void 0&&(o.alpha=i),o},oo=zx});var Ux,Ho,sM=d(()=>{i4();Ux=({x:r,y:e,z:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=l0({r:r*2.4934969119414263-e*.9313836179191242-.402710784450717*t,g:r*-.8294889695615749+e*1.7626640603183465+.0236246858419436*t,b:r*.0358458302437845-e*.0761723892680418+.9568845240076871*t},"p3");return C!==void 0&&(i.alpha=C),i},Ho=Ux});var Gx,lM,MM=d(()=>{r4();LM();sM();M3();c3();Gx={...L0,mode:"p3",parse:["display-p3"],serialize:"display-p3",fromMode:{rgb:r=>Ho(W5(r)),xyz65:Ho},toMode:{rgb:r=>j5(oo(r)),xyz65:oo}},lM=Gx});var ao,Wx,Vo,cM=d(()=>{ao=r=>{let e=Math.abs(r);return e>=.001953125?Math.sign(r)*Math.pow(e,.5555555555555556):16*r},Wx=({x:r,y:e,z:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i={mode:"prophoto",r:ao(r*1.3457868816471585-e*.2555720873797946-.0511018649755453*t),g:ao(r*-.5446307051249019+e*1.5082477428451466+.0205274474364214*t),b:ao(r*0+e*0+1.2119675456389452*t)};return C!==void 0&&(i.alpha=C),i},Vo=Wx});var no,jx,Lo,dM=d(()=>{no=(r=0)=>{let e=Math.abs(r);return e>=.03125?Math.sign(r)*Math.pow(e,1.8):r/16},jx=r=>{let e=no(r.r),t=no(r.g),C=no(r.b),i={mode:"xyz50",x:.7977666449006423*e+.1351812974005331*t+.0313477341283922*C,y:.2880748288194013*e+.7118352342418731*t+899369387256e-16*C,z:0*e+0*t+.8251046025104602*C};return r.alpha!==void 0&&(i.alpha=r.alpha),i},Lo=jx});var Kx,pM,mM=d(()=>{r4();cM();dM();i7();o7();Kx={...L0,mode:"prophoto",parse:["prophoto-rgb"],serialize:"prophoto-rgb",fromMode:{xyz50:Vo,rgb:r=>Vo(I0(r))},toMode:{xyz50:Lo,rgb:r=>$0(Lo(r))}},pM=Kx});var uM,Yx,so,qx,lo,AM=d(()=>{uM=1.09929682680944,Yx=.018053968510807,so=r=>{let e=Math.abs(r);return e>Yx?(Math.sign(r)||1)*(uM*Math.pow(e,.45)-(uM-1)):4.5*r},qx=({x:r,y:e,z:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i={mode:"rec2020",r:so(r*1.7166511879712683-e*.3556707837763925-.2533662813736599*t),g:so(r*-.6666843518324893+e*1.6164812366349395+.0157685458139111*t),b:so(r*.0176398574453108-e*.0427706132578085+.9421031212354739*t)};return C!==void 0&&(i.alpha=C),i},lo=qx});var hM,Xx,Mo,Qx,co,fM=d(()=>{hM=1.09929682680944,Xx=.018053968510807,Mo=(r=0)=>{let e=Math.abs(r);return e<Xx*4.5?r/4.5:(Math.sign(r)||1)*Math.pow((e+hM-1)/hM,1/.45)},Qx=r=>{let e=Mo(r.r),t=Mo(r.g),C=Mo(r.b),i={mode:"xyz65",x:.6369580483012911*e+.1446169035862083*t+.1688809751641721*C,y:.262700212011267*e+.6779980715188708*t+.059301716469862*C,z:0*e+.0280726930490874*t+1.0609850577107909*C};return r.alpha!==void 0&&(i.alpha=r.alpha),i},co=Qx});var Jx,vM,gM=d(()=>{r4();AM();fM();M3();c3();Jx={...L0,mode:"rec2020",fromMode:{xyz65:lo,rgb:r=>lo(W5(r))},toMode:{xyz65:co,rgb:r=>j5(co(r))},parse:["rec2020"],serialize:"rec2020"},vM=Jx});var J0,ve,po=d(()=>{J0=.0037930732552754493,ve=Math.cbrt(J0)});var mo,eb,xM,bM=d(()=>{C4();po();mo=r=>Math.cbrt(r)-ve,eb=r=>{let{r:e,g:t,b:C,alpha:i}=s0(r),o=mo(.3*e+.622*t+.078*C+J0),H=mo(.23*e+.692*t+.078*C+J0),V=mo(.2434226892454782*e+.2047674442449682*t+.5518098665095535*C+J0),n={mode:"xyb",x:(o-H)/2,y:(o+H)/2,b:V-(o+H)/2};return i!==void 0&&(n.alpha=i),n},xM=eb});var uo,tb,_M,SM=d(()=>{i4();po();uo=r=>Math.pow(r+ve,3),tb=({x:r,y:e,b:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i=uo(r+e)-J0,o=uo(e-r)-J0,H=uo(t+e)-J0,V=l0({r:11.031566904639861*i-9.866943908131562*o-.16462299650829934*H,g:-3.2541473810744237*i+4.418770377582723*o-.16462299650829934*H,b:-3.6588512867136815*i+2.7129230459360922*o+1.9459282407775895*H});return C!==void 0&&(V.alpha=C),V},_M=tb});var rb,yM,ZM=d(()=>{V5();n5();bM();SM();rb={mode:"xyb",channels:["x","y","b","alpha"],parse:["--xyb"],serialize:"--xyb",toMode:{rgb:_M},fromMode:{rgb:xM},ranges:{x:[-.0154,.0281],y:[0,.8453],b:[-.2778,.388]},interpolate:{x:s1,y:s1,b:s1,alpha:{use:s1,fixup:s2}}},yM=rb});var Cb,wM,kM=d(()=>{i7();le();o7();Le();V5();n5();Cb={mode:"xyz50",parse:["xyz-d50"],serialize:"xyz-d50",toMode:{rgb:$0,lab:H7},fromMode:{rgb:I0,lab:C7},channels:["x","y","z","alpha"],ranges:{x:[0,.964],y:[0,.999],z:[0,.825]},interpolate:{x:s1,y:s1,z:s1,alpha:{use:s1,fixup:s2}}},wM=Cb});var ib,OM,EM=d(()=>{ib=r=>{let{x:e,y:t,z:C,alpha:i}=r;e===void 0&&(e=0),t===void 0&&(t=0),C===void 0&&(C=0);let o={mode:"xyz50",x:1.0479298208405488*e+.0229467933410191*t-.0501922295431356*C,y:.0296278156881593*e+.990434484573249*t-.0170738250293851*C,z:-.0092430581525912*e+.0150551448965779*t+.7518742899580008*C};return i!==void 0&&(o.alpha=i),o},OM=ib});var ob,TM,RM=d(()=>{ob=r=>{let{x:e,y:t,z:C,alpha:i}=r;e===void 0&&(e=0),t===void 0&&(t=0),C===void 0&&(C=0);let o={mode:"xyz65",x:.9554734527042182*e-.0230985368742614*t+.0632593086610217*C,y:-.0283697069632081*e+1.0099954580058226*t+.021041398966943*C,z:.0123140016883199*e-.0205076964334779*t+1.3303659366080753*C};return i!==void 0&&(o.alpha=i),o},TM=ob});var Hb,PM,BM=d(()=>{c3();M3();EM();RM();V5();n5();Hb={mode:"xyz65",toMode:{rgb:j5,xyz50:OM},fromMode:{rgb:W5,xyz50:TM},ranges:{x:[0,.95],y:[0,1],z:[0,1.088]},channels:["x","y","z","alpha"],parse:["xyz","xyz-d65"],serialize:"xyz-d65",interpolate:{x:s1,y:s1,z:s1,alpha:{use:s1,fixup:s2}}},PM=Hb});var ab,$M,IM=d(()=>{ab=({r,g:e,b:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i={mode:"yiq",y:.29889531*r+.58662247*e+.11448223*t,i:.59597799*r-.2741761*e-.32180189*t,q:.21147017*r-.52261711*e+.31114694*t};return C!==void 0&&(i.alpha=C),i},$M=ab});var Vb,DM,NM=d(()=>{Vb=({y:r,i:e,q:t,alpha:C})=>{r===void 0&&(r=0),e===void 0&&(e=0),t===void 0&&(t=0);let i={mode:"rgb",r:r+.95608445*e+.6208885*t,g:r-.27137664*e-.6486059*t,b:r-1.10561724*e+1.70250126*t};return C!==void 0&&(i.alpha=C),i},DM=Vb});var nb,FM,zM=d(()=>{IM();NM();V5();n5();nb={mode:"yiq",toMode:{rgb:DM},fromMode:{rgb:$M},channels:["y","i","q","alpha"],parse:["--yiq"],serialize:"--yiq",ranges:{i:[-.595,.595],q:[-.522,.522]},interpolate:{y:s1,i:s1,q:s1,alpha:{use:s1,fixup:s2}}},FM=nb});var lF,MF,cF,dF,pF,mF,UM,uF,AF,hF,fF,vF,gF,xF,bF,_F,SF,yF,ZF,wF,kF,OF,EF,TF,RF,ge,PF,BF,$F,IF,xe=d(()=>{Rs();js();Xs();Js();Cl();Zi();Oi();ml();vl();bl();Zl();ce();El();de();Bl();zl();Gl();jl();Xl();tM();oM();nM();MM();mM();gM();r4();ZM();kM();BM();zM();j8();lF=S2(Ts),MF=S2(Ws),cF=S2(qs),dF=S2(Qs),pF=S2(rl),mF=S2(re),UM=S2(Ce),uF=S2(pl),AF=S2(fl),hF=S2(xl),fF=S2(yl),vF=S2(a7),gF=S2(Ol),xF=S2(V7),bF=S2(Pl),_F=S2(Fl),SF=S2(Ul),yF=S2(Wl),ZF=S2(ql),wF=S2(eM),kF=S2(iM),OF=S2(VM),EF=S2(lM),TF=S2(pM),RF=S2(vM),ge=S2(L0),PF=S2(yM),BF=S2(wM),$F=S2(PM),IF=S2(FM)});function J2(r){if(r==="primary"||r==="accent")return`var(--rgb-${r}-color)`;if(Lb.includes(r))return`var(--rgb-${r})`;if(r.startsWith("#"))try{let e=ge(r);if(e){let{r:t,g:C,b:i}=e;return`${Math.round(t*255)}, ${Math.round(C*255)}, ${Math.round(i*255)}`}return""}catch{return""}return r}var Lb,GM,WM,b0=d(()=>{xe();e1();Lb=["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"];GM=P`
  --default-red: 244, 67, 54;
  --default-pink: 233, 30, 99;
  --default-purple: 146, 107, 199;
  --default-deep-purple: 110, 65, 171;
  --default-indigo: 63, 81, 181;
  --default-blue: 33, 150, 243;
  --default-light-blue: 3, 169, 244;
  --default-cyan: 0, 188, 212;
  --default-teal: 0, 150, 136;
  --default-green: 76, 175, 80;
  --default-light-green: 139, 195, 74;
  --default-lime: 205, 220, 57;
  --default-yellow: 255, 235, 59;
  --default-amber: 255, 193, 7;
  --default-orange: 255, 152, 0;
  --default-deep-orange: 255, 111, 34;
  --default-brown: 121, 85, 72;
  --default-light-grey: 189, 189, 189;
  --default-grey: 158, 158, 158;
  --default-dark-grey: 96, 96, 96;
  --default-blue-grey: 96, 125, 139;
  --default-black: 0, 0, 0;
  --default-white: 255, 255, 255;
  --default-disabled: 189, 189, 189;
`,WM=P`
  --default-disabled: 111, 111, 111;
`});var jM,KM,YM=d(()=>{e1();jM=P`
  --spacing: var(--mush-spacing, 10px);

  /* Title */
  --title-padding: var(--mush-title-padding, 24px 12px 8px);
  --title-spacing: var(--mush-title-spacing, 8px);
  --title-font-size: var(--mush-title-font-size, 24px);
  --title-font-weight: var(--mush-title-font-weight, normal);
  --title-line-height: var(--mush-title-line-height, 32px);
  --title-color: var(--mush-title-color, var(--primary-text-color));
  --title-letter-spacing: var(--mush-title-letter-spacing, -0.288px);
  --subtitle-font-size: var(--mush-subtitle-font-size, 16px);
  --subtitle-font-weight: var(--mush-subtitle-font-weight, normal);
  --subtitle-line-height: var(--mush-subtitle-line-height, 24px);
  --subtitle-color: var(--mush-subtitle-color, var(--secondary-text-color));
  --subtitle-letter-spacing: var(--mush-subtitle-letter-spacing, 0px);

  /* Card */
  --card-primary-font-size: var(--mush-card-primary-font-size, 14px);
  --card-secondary-font-size: var(--mush-card-secondary-font-size, 12px);
  --card-primary-font-weight: var(--mush-card-primary-font-weight, 500);
  --card-secondary-font-weight: var(--mush-card-secondary-font-weight, 400);
  --card-primary-line-height: var(--mush-card-primary-line-height, 20px);
  --card-secondary-line-height: var(--mush-card-secondary-line-height, 16px);
  --card-primary-color: var(
    --mush-card-primary-color,
    var(--primary-text-color)
  );
  --card-secondary-color: var(
    --mush-card-secondary-color,
    var(--primary-text-color)
  );
  --card-primary-letter-spacing: var(--mush-card-primary-letter-spacing, 0.1px);
  --card-secondary-letter-spacing: var(
    --mush-card-secondary-letter-spacing,
    0.4px
  );

  /* Chips */
  --chip-spacing: var(--mush-chip-spacing, 8px);
  --chip-padding: var(--mush-chip-padding, 0 0.25em);
  --chip-height: var(--mush-chip-height, 36px);
  --chip-border-radius: var(--mush-chip-border-radius, 19px);
  --chip-border-width: var(
    --mush-chip-border-width,
    var(--ha-card-border-width, 1px)
  );
  --chip-border-color: var(
    --mush-chip-border-color,
    var(--ha-card-border-color, var(--divider-color))
  );
  --chip-box-shadow: var(
    --mush-chip-box-shadow,
    var(--ha-card-box-shadow, "none")
  );
  --chip-font-size: var(--mush-chip-font-size, 0.3em);
  --chip-font-weight: var(--mush-chip-font-weight, bold);
  --chip-icon-size: var(--mush-chip-icon-size, 0.5em);
  --chip-avatar-padding: var(--mush-chip-avatar-padding, 0.1em);
  --chip-avatar-border-radius: var(--mush-chip-avatar-border-radius, 50%);
  --chip-background: var(
    --mush-chip-background,
    var(--ha-card-background, var(--card-background-color, white))
  );
  /* Controls */
  --control-border-radius: var(--mush-control-border-radius, 12px);
  --control-height: var(--mush-control-height, 42px);
  --control-button-ratio: var(--mush-control-button-ratio, 1);
  --control-icon-size: var(--mush-control-icon-size, 0.5em);
  --control-spacing: var(--mush-control-spacing, 12px);

  /* Slider */
  --slider-threshold: var(--mush-slider-threshold);

  /* Input Number */
  --input-number-debounce: var(--mush-input-number-debounce);

  /* Layout */
  --layout-align: var(--mush-layout-align, center);

  /* Badge */
  --badge-size: var(--mush-badge-size, 16px);
  --badge-icon-size: var(--mush-badge-icon-size, 0.75em);
  --badge-border-radius: var(--mush-badge-border-radius, 50%);

  /* Icon */
  --icon-border-radius: var(--mush-icon-border-radius, 50%);
  --icon-size: var(--mush-icon-size, 36px);
  --icon-symbol-size: var(--mush-icon-symbol-size, 0.667em);
`,KM=P`
  /* RGB */
  /* Standard colors */
  --rgb-red: var(--mush-rgb-red, var(--default-red));
  --rgb-pink: var(--mush-rgb-pink, var(--default-pink));
  --rgb-purple: var(--mush-rgb-purple, var(--default-purple));
  --rgb-deep-purple: var(--mush-rgb-deep-purple, var(--default-deep-purple));
  --rgb-indigo: var(--mush-rgb-indigo, var(--default-indigo));
  --rgb-blue: var(--mush-rgb-blue, var(--default-blue));
  --rgb-light-blue: var(--mush-rgb-light-blue, var(--default-light-blue));
  --rgb-cyan: var(--mush-rgb-cyan, var(--default-cyan));
  --rgb-teal: var(--mush-rgb-teal, var(--default-teal));
  --rgb-green: var(--mush-rgb-green, var(--default-green));
  --rgb-light-green: var(--mush-rgb-light-green, var(--default-light-green));
  --rgb-lime: var(--mush-rgb-lime, var(--default-lime));
  --rgb-yellow: var(--mush-rgb-yellow, var(--default-yellow));
  --rgb-amber: var(--mush-rgb-amber, var(--default-amber));
  --rgb-orange: var(--mush-rgb-orange, var(--default-orange));
  --rgb-deep-orange: var(--mush-rgb-deep-orange, var(--default-deep-orange));
  --rgb-brown: var(--mush-rgb-brown, var(--default-brown));
  --rgb-light-grey: var(--mush-rgb-light-grey, var(--default-light-grey));
  --rgb-grey: var(--mush-rgb-grey, var(--default-grey));
  --rgb-dark-grey: var(--mush-rgb-dark-grey, var(--default-dark-grey));
  --rgb-blue-grey: var(--mush-rgb-blue-grey, var(--default-blue-grey));
  --rgb-black: var(--mush-rgb-black, var(--default-black));
  --rgb-white: var(--mush-rgb-white, var(--default-white));
  --rgb-disabled: var(--mush-rgb-disabled, var(--default-disabled));

  /* Action colors */
  --rgb-info: var(--mush-rgb-info, var(--rgb-blue));
  --rgb-success: var(--mush-rgb-success, var(--rgb-green));
  --rgb-warning: var(--mush-rgb-warning, var(--rgb-orange));
  --rgb-danger: var(--mush-rgb-danger, var(--rgb-red));

  /* State colors */
  --rgb-state-vacuum: var(--mush-rgb-state-vacuum, var(--rgb-teal));
  --rgb-state-fan: var(--mush-rgb-state-fan, var(--rgb-green));
  --rgb-state-light: var(--mush-rgb-state-light, var(--rgb-orange));
  --rgb-state-entity: var(--mush-rgb-state-entity, var(--rgb-blue));
  --rgb-state-media-player: var(
    --mush-rgb-state-media-player,
    var(--rgb-indigo)
  );
  --rgb-state-lock: var(--mush-rgb-state-lock, var(--rgb-blue));
  --rgb-state-number: var(--mush-rgb-state-number, var(--rgb-blue));
  --rgb-state-humidifier: var(--mush-rgb-state-humidifier, var(--rgb-purple));

  /* State alarm colors */
  --rgb-state-alarm-disarmed: var(
    --mush-rgb-state-alarm-disarmed,
    var(--rgb-info)
  );
  --rgb-state-alarm-armed: var(
    --mush-rgb-state-alarm-armed,
    var(--rgb-success)
  );
  --rgb-state-alarm-triggered: var(
    --mush-rgb-state-alarm-triggered,
    var(--rgb-danger)
  );

  /* State person colors */
  --rgb-state-person-home: var(
    --mush-rgb-state-person-home,
    var(--rgb-success)
  );
  --rgb-state-person-not-home: var(
    --mush-rgb-state-person-not-home,
    var(--rgb-danger)
  );
  --rgb-state-person-zone: var(--mush-rgb-state-person-zone, var(--rgb-info));
  --rgb-state-person-unknown: var(
    --mush-rgb-state-person-unknown,
    var(--rgb-grey)
  );

  /* State update colors */
  --rgb-state-update-on: var(--mush-rgb-state-update-on, var(--rgb-orange));
  --rgb-state-update-off: var(--mush-rgb-update-off, var(--rgb-green));
  --rgb-state-update-installing: var(
    --mush-rgb-update-installing,
    var(--rgb-blue)
  );

  /* State lock colors */
  --rgb-state-lock-locked: var(--mush-rgb-state-lock-locked, var(--rgb-green));
  --rgb-state-lock-unlocked: var(
    --mush-rgb-state-lock-unlocked,
    var(--rgb-red)
  );
  --rgb-state-lock-pending: var(
    --mush-rgb-state-lock-pending,
    var(--rgb-orange)
  );

  /* State cover colors */
  --rgb-state-cover-open: var(--mush-rgb-state-cover-open, var(--rgb-blue));
  --rgb-state-cover-closed: var(
    --mush-rgb-state-cover-closed,
    var(--rgb-disabled)
  );

  /* State climate colors */
  --rgb-state-climate-auto: var(
    --mush-rgb-state-climate-auto,
    var(--rgb-green)
  );
  --rgb-state-climate-cool: var(--mush-rgb-state-climate-cool, var(--rgb-blue));
  --rgb-state-climate-dry: var(--mush-rgb-state-climate-dry, var(--rgb-orange));
  --rgb-state-climate-fan-only: var(
    --mush-rgb-state-climate-fan-only,
    var(--rgb-teal)
  );
  --rgb-state-climate-heat: var(
    --mush-rgb-state-climate-heat,
    var(--rgb-deep-orange)
  );
  --rgb-state-climate-heat-cool: var(
    --mush-rgb-state-climate-heat-cool,
    var(--rgb-green)
  );
  --rgb-state-climate-idle: var(
    --mush-rgb-state-climate-idle,
    var(--rgb-disabled)
  );
  --rgb-state-climate-off: var(
    --mush-rgb-state-climate-off,
    var(--rgb-disabled)
  );
`});function H6(r){return r?r.themes.darkMode:!1}var D1,D2=d(()=>{k1();e1();L1();_5();S5();e0();a5();A5();h5();P9();b0();YM();D1=class extends j{updated(e){if(super.updated(e),e.has("hass")&&this.hass){let t=H6(e.get("hass")),C=H6(this.hass);t!==C&&this.toggleAttribute("dark-mode",C)}}static get styles(){return[[j4,P`
        :host {
          ${GM}
        }
        :host([dark-mode]) {
          ${WM}
        }
        :host {
          ${KM}
          ${jM}
        }
      `],Q("src/utils/base-element.ts")]}};s([k({attribute:!1})],D1.prototype,"hass",2)});function e3(r,e,t,C,i){switch(r){case"name":return e;case"state":let o=C.entity_id.split(".")[0];return(C.attributes.device_class==="timestamp"||sb.includes(o))&&E1(C)&&!XV(C)?c`
          <ha-relative-time
            .hass=${i}
            .datetime=${C.state}
            capitalize
          ></ha-relative-time>
        `:t;case"last-changed":return c`
        <ha-relative-time
          .hass=${i}
          .datetime=${C.last_changed}
          capitalize
        ></ha-relative-time>
      `;case"last-updated":return c`
        <ha-relative-time
          .hass=${i}
          .datetime=${C.last_updated}
          capitalize
        ></ha-relative-time>
      `;case"none":return}}function E2(r,e){return e==="entity-picture"?O8(r):void 0}var sb,be,Ao,s5=d(()=>{e1();c1();sb=["button","input_button","scene"],be=["name","state","last-changed","last-updated","none"],Ao=["icon","entity-picture","none"]});function c2(r){let e=window;e.customCards=e.customCards||[];let t=r.type.replace("-card","").replace("island-","");e.customCards.push({...r,preview:!0,documentationURL:`${lb.url}/blob/v5.2.3/docs/cards/${t}.md`})}var lb,c5=d(()=>{lb={url:"https://github.com/piitaya/lovelace-mushroom"}});var n2,l5=d(()=>{n2="island"});var a6,_e,g3,qM,XM,L7=d(()=>{l5();a6=`${n2}-alarm-control-panel-card`,_e=`${a6}-editor`,g3=["alarm_control_panel"],qM={disarmed:"var(--rgb-state-alarm-disarmed)",armed:"var(--rgb-state-alarm-armed)",triggered:"var(--rgb-state-alarm-triggered)",unavailable:"var(--rgb-warning)"},XM="var(--rgb-grey)"});var b2,e2,l2=d(()=>{Y1();c1();b2=x1({tap_action:O(y2),hold_action:O(y2),double_tap_action:O(y2)}),e2=r=>[{name:"tap_action",selector:{ui_action:{actions:r}}},{name:"hold_action",selector:{ui_action:{actions:r}}},{name:"double_tap_action",selector:{ui_action:{actions:r}}}]});var ec,tc,rc=d(()=>{Y1();ec=["default","horizontal","vertical"],tc=H5([Q2("horizontal"),Q2("vertical"),Q2("default")])});function Cc(r){return r.charAt(0).toUpperCase()+r.slice(1)}function x3(r){return be.map(e=>({value:e,label:r(`editor.form.info_picker.values.${e}`)||Cc(e)}))}function Mb(r){return Ao.map(e=>({value:e,label:r(`editor.form.icon_type_picker.values.${e}`)||Cc(e)}))}function Ze(r){return["start","center","end","justify"].map(t=>({value:t,label:r(`editor.form.alignment_picker.values.${t}`)}))}function ho(r){return ec.map(e=>({value:e,label:r(`editor.form.layout_picker.values.${e}`)}))}function T2(r){return[{type:"grid",name:"",schema:[{name:"layout",selector:{select:{options:ho(r),mode:"dropdown"}}},{name:"fill_container",selector:{boolean:{}}}]},{type:"grid",name:"",schema:[{name:"primary_info",selector:{select:{options:x3(r),mode:"dropdown"}}},{name:"secondary_info",selector:{select:{options:x3(r),mode:"dropdown"}}},{name:"icon_type",selector:{select:{options:Mb(r),mode:"dropdown"}}}]}]}var Z2,d2=d(()=>{Y1();s5();rc();Z2=x1({layout:O(tc),fill_container:O(G1()),primary_info:O(u5(be)),secondary_info:O(u5(be)),icon_type:O(u5(Ao))})});var q1,we,W2=d(()=>{q1=["color","icon_color","layout","fill_container","primary_info","secondary_info","icon_type","content_info","use_entity_picture","collapsible_controls","icon_animation","picture"],we=["picture"]});var f2,g5=d(()=>{c1();f2=r=>v8(r,2026,4)?{name:"name",selector:{entity_name:{}},context:{entity:"entity"}}:{name:"name",selector:{text:{}}}});var C2,ic,e5=d(()=>{C2=()=>{(!customElements.get("ha-form")||!customElements.get("hui-card-features-editor"))&&customElements.get("hui-tile-card")?.getConfigElement(),customElements.get("ha-entity-picker")||customElements.get("hui-entities-card")?.getConfigElement(),customElements.get("ha-card-conditions-editor")||customElements.get("hui-conditional-card")?.getConfigElement()},ic=async r=>{let e=customElements.get(r);return e||(await customElements.whenDefined(r),customElements.get(r))}});var oc,ke,R2,O5=d(()=>{Y1();oc=H5([x1({type:u5(["entity","device","area","floor"])}),x1({type:Q2("text"),text:i1()})]),ke=H5([i1(),oc,w2(oc)]),R2=x1({entity:O(i1()),name:O(ke),icon:O(i1())})});var p2,d5=d(()=>{Y1();p2=x1({index:O(w9()),view_index:O(w9()),view_layout:n0(),type:i1(),layout_options:n0(),grid_options:n0(),visibility:n0()})});var Hc,ac=d(()=>{Y1();l2();d2();O5();d5();Hc=$1(p2,$1(R2,Z2,b2),x1({states:O(w2())}))});var Vc={};Z1(Vc,{SwitchCardEditor:()=>s7});var cb,db,pb,s7,nc=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();ac();L7();cb=["more-info","navigate","url","perform-action","assist","none"],db=["armed_home","armed_away","armed_night","armed_vacation","armed_custom_bypass"],pb=T1((r,e,t)=>[{name:"entity",selector:{entity:{domain:g3}}},f2(t),{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...T2(e),{type:"multi_select",name:"states",options:db.map(C=>[C,r(`ui.card.alarm_control_panel.${C.replace("armed","arm")}`)])},...e2(cb)]),s7=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):t.name==="states"?this.hass.localize("ui.panel.lovelace.editor.card.alarm-panel.available_states"):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,Hc),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=pb(this.hass.localize,t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],s7.prototype,"_config",2),s7=s([w(_e)],s7)});function N2(r){return`${n2}-${r}-chip`}function i2(r){return`${n2}-${r}-chip-editor`}var Ee,j2=d(()=>{l5();Ee=r=>{try{let e=N2(r.type);if(customElements.get(e)){let C=document.createElement(e,r);return C.setConfig(r),C}let t=document.createElement(e);return customElements.whenDefined(e).then(()=>{try{customElements.upgrade(t),t.setConfig(r)}catch{}}),t}catch(e){console.error(e);return}}});var Lc={};Z1(Lc,{EntityChipEditor:()=>V4});var mb,V4,sc=d(()=>{e1();L1();$2();c1();v2();l2();d2();W2();g5();j2();mb=T1((r,e)=>[{name:"entity",selector:{entity:{}}},f2(e),{name:"content_info",selector:{select:{options:x3(r),mode:"dropdown"}}},{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}}]},{name:"use_entity_picture",selector:{boolean:{}}},...e2()]),V4=class extends j{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}setConfig(t){this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=mb(t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([k({attribute:!1})],V4.prototype,"hass",2),s([z()],V4.prototype,"_config",2),V4=s([w(i2("entity"))],V4)});var ub,Ab,hb,fb,vb,N0,Te,n4=d(()=>{e1();ub=new Set(["partlycloudy","cloudy","fog","windy","windy-variant","hail","rainy","snowy","snowy-rainy","pouring","lightning","lightning-rainy"]),Ab=new Set(["hail","rainy","pouring"]),hb=new Set(["windy","windy-variant"]),fb=new Set(["snowy","snowy-rainy"]),vb=new Set(["lightning","lightning-rainy"]),N0=P`
  .rain {
    fill: var(--weather-icon-rain-color, #30b3ff);
  }
  .sun {
    fill: var(--weather-icon-sun-color, #fdd93c);
  }
  .moon {
    fill: var(--weather-icon-moon-color, #fcf497);
  }
  .cloud-back {
    fill: var(--weather-icon-cloud-back-color, #d4d4d4);
  }
  .cloud-front {
    fill: var(--weather-icon-cloud-front-color, #f9f9f9);
  }
`,Te=(r,e)=>F5`
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 17 17"
  >
  ${r==="sunny"?F5`
          <path
            class="sun"
            d="m 14.39303,8.4033507 c 0,3.3114723 -2.684145,5.9956173 -5.9956169,5.9956173 -3.3114716,0 -5.9956168,-2.684145 -5.9956168,-5.9956173 0,-3.311471 2.6841452,-5.995617 5.9956168,-5.995617 3.3114719,0 5.9956169,2.684146 5.9956169,5.995617"
          />
        `:""}
  ${r==="clear-night"?F5`
          <path
            class="moon"
            d="m 13.502891,11.382935 c -1.011285,1.859223 -2.976664,3.121381 -5.2405751,3.121381 -3.289929,0 -5.953329,-2.663833 -5.953329,-5.9537625 0,-2.263911 1.261724,-4.228856 3.120948,-5.240575 -0.452782,0.842738 -0.712753,1.806363 -0.712753,2.832381 0,3.289928 2.663833,5.9533275 5.9533291,5.9533275 1.026017,0 1.989641,-0.259969 2.83238,-0.712752"
          />
        `:""}
  ${r==="partlycloudy"&&e?F5`
          <path
            class="moon"
            d="m14.981 4.2112c0 1.9244-1.56 3.4844-3.484 3.4844-1.9244 0-3.4844-1.56-3.4844-3.4844s1.56-3.484 3.4844-3.484c1.924 0 3.484 1.5596 3.484 3.484"
          />
        `:r==="partlycloudy"?F5`
          <path
            class="sun"
            d="m14.981 4.2112c0 1.9244-1.56 3.4844-3.484 3.4844-1.9244 0-3.4844-1.56-3.4844-3.4844s1.56-3.484 3.4844-3.484c1.924 0 3.484 1.5596 3.484 3.484"
          />
        `:""}
  ${ub.has(r)?F5`
          <path
            class="cloud-back"
            d="m3.8863 5.035c-0.54892 0.16898-1.04 0.46637-1.4372 0.8636-0.63077 0.63041-1.0206 1.4933-1.0206 2.455 0 1.9251 1.5589 3.4682 3.4837 3.4682h6.9688c1.9251 0 3.484-1.5981 3.484-3.5232 0-1.9251-1.5589-3.5232-3.484-3.5232h-1.0834c-0.25294-1.6916-1.6986-2.9083-3.4463-2.9083-1.7995 0-3.2805 1.4153-3.465 3.1679"
          />
          <path
            class="cloud-front"
            d="m4.1996 7.6995c-0.33902 0.10407-0.64276 0.28787-0.88794 0.5334-0.39017 0.38982-0.63147 0.92322-0.63147 1.5176 0 1.1896 0.96414 2.1431 2.1537 2.1431h4.3071c1.1896 0 2.153-0.98742 2.153-2.1777 0-1.1896-0.96344-2.1777-2.153-2.1777h-0.66992c-0.15593-1.0449-1.0499-1.7974-2.1297-1.7974-1.112 0-2.0274 0.87524-2.1417 1.9586"
          />
        `:""}
  ${Ab.has(r)?F5`
          <path
            class="rain"
            d="m5.2852 14.734c-0.22401 0.24765-0.57115 0.2988-0.77505 0.11395-0.20391-0.1845-0.18732-0.53481 0.036689-0.78281 0.14817-0.16298 0.59126-0.32914 0.87559-0.42369 0.12453-0.04092 0.22684 0.05186 0.19791 0.17956-0.065617 0.2921-0.18732 0.74965-0.33514 0.91299"
          />
          <path
            class="rain"
            d="m11.257 14.163c-0.22437 0.24765-0.57115 0.2988-0.77505 0.11395-0.2039-0.1845-0.18768-0.53481 0.03669-0.78281 0.14817-0.16298 0.59126-0.32914 0.8756-0.42369 0.12453-0.04092 0.22684 0.05186 0.19791 0.17956-0.06562 0.2921-0.18732 0.74965-0.33514 0.91299"
          />
          <path
            class="rain"
            d="m8.432 15.878c-0.15452 0.17039-0.3937 0.20567-0.53446 0.07867-0.14041-0.12735-0.12876-0.36865 0.025753-0.53975 0.10195-0.11218 0.40711-0.22684 0.60325-0.29175 0.085725-0.02858 0.15628 0.03563 0.13652 0.12382-0.045508 0.20108-0.12912 0.51647-0.23107 0.629"
          />
          <path
            class="rain"
            d="m7.9991 14.118c-0.19226 0.21237-0.49001 0.25612-0.66499 0.09737-0.17462-0.15804-0.16051-0.45861 0.03175-0.67098 0.12665-0.14005 0.50729-0.28293 0.75071-0.36336 0.10689-0.03563 0.19473 0.0441 0.17004 0.15346-0.056092 0.25082-0.16051 0.64347-0.28751 0.78352"
          />
        `:""}
  ${r==="pouring"?F5`
          <path
            class="rain"
            d="m10.648 16.448c-0.19226 0.21449-0.49001 0.25894-0.66499 0.09878-0.17498-0.16016-0.16087-0.4639 0.03175-0.67874 0.12665-0.14146 0.50694-0.2854 0.75071-0.36724 0.10689-0.03563 0.19473 0.0448 0.17004 0.15558-0.05645 0.25365-0.16051 0.65017-0.28751 0.79163"
          />
          <path
            class="rain"
            d="m5.9383 16.658c-0.22437 0.25012-0.5715 0.30162-0.77505 0.11501-0.20391-0.18627-0.18768-0.54046 0.036689-0.79093 0.14817-0.1651 0.59126-0.33267 0.87559-0.42827 0.12418-0.04127 0.22648 0.05221 0.19791 0.18168-0.065617 0.29528-0.18732 0.75741-0.33514 0.92251"
          />
        `:""}
  ${hb.has(r)?F5`
          <path
            class="cloud-back"
            d="m 13.59616,15.30968 c 0,0 -0.09137,-0.0071 -0.250472,-0.0187 -0.158045,-0.01235 -0.381353,-0.02893 -0.64382,-0.05715 -0.262466,-0.02716 -0.564444,-0.06385 -0.877358,-0.124531 -0.156986,-0.03034 -0.315383,-0.06844 -0.473781,-0.111478 -0.157691,-0.04551 -0.313266,-0.09842 -0.463902,-0.161219 l -0.267406,-0.0949 c -0.09984,-0.02646 -0.205669,-0.04904 -0.305153,-0.06738 -0.193322,-0.02716 -0.3838218,-0.03316 -0.5640912,-0.02011 -0.3626556,0.02611 -0.6847417,0.119239 -0.94615,0.226483 -0.2617611,0.108656 -0.4642556,0.230364 -0.600075,0.324203 -0.1358195,0.09419 -0.2049639,0.160514 -0.2049639,0.160514 0,0 0.089958,-0.01623 0.24765,-0.04445 0.1559278,-0.02575 0.3764139,-0.06174 0.6367639,-0.08714 0.2596444,-0.02646 0.5591527,-0.0441 0.8678333,-0.02328 0.076905,0.0035 0.1538111,0.01658 0.2321278,0.02293 0.077611,0.01058 0.1534581,0.02893 0.2314221,0.04022 0.07267,0.01834 0.1397,0.03986 0.213078,0.05644 l 0.238125,0.08925 c 0.09207,0.03281 0.183444,0.07055 0.275872,0.09878 0.09243,0.0261 0.185208,0.05327 0.277636,0.07161 0.184856,0.0388 0.367947,0.06174 0.543983,0.0702 0.353131,0.01905 0.678745,-0.01341 0.951442,-0.06456 0.27305,-0.05292 0.494595,-0.123119 0.646642,-0.181681 0.152047,-0.05785 0.234597,-0.104069 0.234597,-0.104069"
          />
          <path
            class="cloud-back"
            d="m 4.7519154,13.905801 c 0,0 0.091369,-0.0032 0.2511778,-0.0092 0.1580444,-0.0064 0.3820583,-0.01446 0.6455833,-0.03281 0.2631722,-0.01729 0.5662083,-0.04269 0.8812389,-0.09137 0.1576916,-0.02434 0.3175,-0.05609 0.4776611,-0.09384 0.1591027,-0.03951 0.3167944,-0.08643 0.4699,-0.14358 l 0.2702277,-0.08467 c 0.1008945,-0.02222 0.2074334,-0.04127 0.3072695,-0.05574 0.1943805,-0.01976 0.3848805,-0.0187 0.5651499,0.0014 0.3608917,0.03951 0.67945,0.144639 0.936625,0.261761 0.2575278,0.118534 0.4554364,0.247297 0.5873754,0.346781 0.132291,0.09913 0.198966,0.168275 0.198966,0.168275 0,0 -0.08925,-0.01976 -0.245886,-0.05397 C 9.9423347,14.087088 9.7232597,14.042988 9.4639681,14.00736 9.2057347,13.97173 8.9072848,13.94245 8.5978986,13.95162 c -0.077258,7.06e-4 -0.1541638,0.01058 -0.2328333,0.01411 -0.077964,0.0078 -0.1545166,0.02328 -0.2331861,0.03175 -0.073025,0.01588 -0.1404055,0.03422 -0.2141361,0.04798 l -0.2420055,0.08008 c -0.093486,0.02963 -0.1859139,0.06421 -0.2794,0.0889 C 7.3028516,14.23666 7.2093653,14.2603 7.116232,14.27512 6.9303181,14.30722 6.7465209,14.3231 6.5697792,14.32486 6.2166487,14.33046 5.8924459,14.28605 5.6218654,14.224318 5.3505793,14.161565 5.1318571,14.082895 4.9822793,14.01869 4.8327015,13.95519 4.7519154,13.905801 4.7519154,13.905801"
          />
        `:""}
  ${fb.has(r)?F5`
          <path
            class="rain"
            d="m 8.4319893,15.348341 c 0,0.257881 -0.209197,0.467079 -0.467078,0.467079 -0.258586,0 -0.46743,-0.209198 -0.46743,-0.467079 0,-0.258233 0.208844,-0.467431 0.46743,-0.467431 0.257881,0 0.467078,0.209198 0.467078,0.467431"
          />
          <path
            class="rain"
            d="m 11.263878,14.358553 c 0,0.364067 -0.295275,0.659694 -0.659695,0.659694 -0.364419,0 -0.6596937,-0.295627 -0.6596937,-0.659694 0,-0.364419 0.2952747,-0.659694 0.6596937,-0.659694 0.36442,0 0.659695,0.295275 0.659695,0.659694"
          />
          <path
            class="rain"
            d="m 5.3252173,13.69847 c 0,0.364419 -0.295275,0.660047 -0.659695,0.660047 -0.364067,0 -0.659694,-0.295628 -0.659694,-0.660047 0,-0.364067 0.295627,-0.659694 0.659694,-0.659694 0.36442,0 0.659695,0.295627 0.659695,0.659694"
          />
        `:""}
  ${vb.has(r)?F5`
          <path
            class="sun"
            d="m 9.9252695,10.935875 -1.6483986,2.341014 1.1170184,0.05929 -1.2169864,2.02141 3.0450261,-2.616159 H 9.8864918 L 10.97937,11.294651 10.700323,10.79794 h -0.508706 l -0.2663475,0.137936"
          />
        `:""}
  </svg>`});var lc={};Z1(lc,{WeatherChipEditor:()=>L4});var gb,xb,bb,_b,L4,Mc=d(()=>{e1();L1();$2();c1();v2();l2();W2();j2();gb=["weather"],xb=["show_conditions","show_temperature"],bb=["more-info","navigate","url","perform-action","assist","none"],_b=T1(()=>[{name:"entity",selector:{entity:{domain:gb}}},{type:"grid",name:"",schema:[{name:"show_conditions",selector:{boolean:{}}},{name:"show_temperature",selector:{boolean:{}}}]},...e2(bb)]),L4=class extends j{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):xb.includes(t.name)?C(`editor.card.weather.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}setConfig(t){this._config=t}render(){if(!this.hass||!this._config)return x;let t=_b();return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${t}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([k({attribute:!1})],L4.prototype,"hass",2),s([z()],L4.prototype,"_config",2),L4=s([w(i2("weather"))],L4)});var cc={};Z1(cc,{BackChipEditor:()=>s4});var Sb,s4,dc=d(()=>{e1();L1();c1();j2();vo();Sb=[{name:"icon",selector:{icon:{placeholder:fo}}}],s4=class extends j{constructor(){super(...arguments);this._computeLabel=t=>this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}setConfig(t){this._config=t}render(){return!this.hass||!this._config?x:c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Sb}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([k({attribute:!1})],s4.prototype,"hass",2),s([z()],s4.prototype,"_config",2),s4=s([w(i2("back"))],s4)});var fo,M7,vo=d(()=>{k1();e1();L1();c1();j2();fo="mdi:arrow-left",M7=class extends j{static async getConfigElement(){return await Promise.resolve().then(()=>(dc(),cc)),document.createElement(i2("back"))}static async getStubConfig(e){return{type:"back"}}setConfig(e){this._config=e}_handleAction(){window.history.back()}render(){if(!this.hass||!this._config)return x;let e=this._config.icon||fo,t=v1(this.hass);return c`
      <island-chip
        ?rtl=${t}
        @action=${this._handleAction}
        .actionHandler=${R1()}
      >
        <island-state-icon .hass=${this.hass} .icon=${e}></island-state-icon>
      </island-chip>
    `}static get styles(){return[P`
      island-chip {
        cursor: pointer;
      }
    `,Q("src/cards/chips-card/chips/back-chip.ts")]}};s([k({attribute:!1})],M7.prototype,"hass",2),s([z()],M7.prototype,"_config",2),M7=s([w(N2("back"))],M7)});var pc={};Z1(pc,{EntityChipEditor:()=>l4});var yb,Zb,l4,mc=d(()=>{e1();L1();$2();c1();v2();l2();W2();j2();xo();yb=["navigate","url","perform-action","assist","none"],Zb=T1(()=>[{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{placeholder:go}}},{name:"icon_color",selector:{ui_color:{}}}]},...e2(yb)]),l4=class extends j{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}setConfig(t){this._config=t}render(){if(!this.hass||!this._config)return x;let t=Zb();return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${t}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([k({attribute:!1})],l4.prototype,"hass",2),s([z()],l4.prototype,"_config",2),l4=s([w(i2("action"))],l4)});var go,c7,xo=d(()=>{k1();e1();L1();B2();c1();b0();j2();go="mdi:flash",c7=class extends j{static async getConfigElement(){return await Promise.resolve().then(()=>(mc(),pc)),document.createElement(i2("action"))}static async getStubConfig(e){return{type:"action"}}setConfig(e){this._config=e}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this.hass||!this._config)return x;let e=this._config.icon||go,t=this._config.icon_color,C={};if(t){let o=J2(t);C["--color"]=`rgb(${o})`}let i=v1(this.hass);return c`
      <island-chip
        ?rtl=${i}
        @action=${this._handleAction}
        .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
      >
        <island-state-icon
          .hass=${this.hass}
          .icon=${e}
          style=${O1(C)}
        ></island-state-icon>
      </island-chip>
    `}static get styles(){return[P`
      island-chip {
        cursor: pointer;
      }
      island-state-icon {
        color: var(--color);
      }
    `,Q("src/cards/chips-card/chips/action-chip.ts")]}};s([k({attribute:!1})],c7.prototype,"hass",2),s([z()],c7.prototype,"_config",2),c7=s([w(N2("action"))],c7)});var uc={};Z1(uc,{MenuChipEditor:()=>M4});var wb,M4,Ac=d(()=>{e1();L1();c1();j2();_o();wb=[{name:"icon",selector:{icon:{placeholder:bo}}}],M4=class extends j{constructor(){super(...arguments);this._computeLabel=t=>this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}setConfig(t){this._config=t}render(){return!this.hass||!this._config?x:c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${wb}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([k({attribute:!1})],M4.prototype,"hass",2),s([z()],M4.prototype,"_config",2),M4=s([w(i2("menu"))],M4)});var bo,d7,_o=d(()=>{k1();e1();L1();c1();j2();bo="mdi:menu",d7=class extends j{static async getConfigElement(){return await Promise.resolve().then(()=>(Ac(),uc)),document.createElement(i2("menu"))}static async getStubConfig(e){return{type:"menu"}}setConfig(e){this._config=e}_handleAction(){m1(this,"hass-toggle-menu")}render(){if(!this.hass||!this._config)return x;let e=this._config.icon||bo,t=v1(this.hass);return c`
      <island-chip
        ?rtl=${t}
        @action=${this._handleAction}
        .actionHandler=${R1()}
      >
        <island-state-icon .hass=${this.hass} .icon=${e}></island-state-icon>
      </island-chip>
    `}static get styles(){return[P`
      island-chip {
        cursor: pointer;
      }
    `,Q("src/cards/chips-card/chips/menu-chip.ts")]}};s([k({attribute:!1})],d7.prototype,"hass",2),s([z()],d7.prototype,"_config",2),d7=s([w(N2("menu"))],d7)});var Re,V6=d(()=>{Re=["action","alarm-control-panel","back","conditional","entity","light","menu","quickbar","spacer","template","weather"]});var hc={};Z1(hc,{QuickBarChipEditor:()=>c4});var Ob,c4,fc=d(()=>{e1();L1();c1();j2();V6();yo();Ob=[{name:"icon",selector:{icon:{placeholder:So}}},{name:"mode",selector:{select:{options:[{value:"entity",label:"Entity"},{value:"device",label:"Device"},{value:"command",label:"Command"}]}}}],c4=class extends j{constructor(){super(...arguments);this._computeLabel=t=>this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}setConfig(t){this._config=t}render(){return!this.hass||!this._config?x:c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Ob}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([k({attribute:!1})],c4.prototype,"hass",2),s([z()],c4.prototype,"_config",2),c4=s([w(i2("quickbar"))],c4)});var So,Eb,p7,yo=d(()=>{k1();e1();L1();c1();j2();V6();So="mdi:magnify",Eb="entity",p7=class extends j{static async getConfigElement(){return await Promise.resolve().then(()=>(fc(),hc)),document.createElement(i2("quickbar"))}static async getStubConfig(e){return{type:"quickbar"}}setConfig(e){this._config=e}_handleAction(){if(!this.hass||!this._config)return;let e=this._config.mode||Eb,t;switch(e){case"command":t="c";break;case"device":t="d";break;case"entity":t="e";break}let C=new KeyboardEvent("keydown",{bubbles:!0,composed:!0,key:t});this.dispatchEvent(C)}render(){if(!this.hass||!this._config)return x;let e=this._config.icon||So,t=v1(this.hass);return c`
      <island-chip
        ?rtl=${t}
        @action=${this._handleAction}
        .actionHandler=${R1()}
      >
        <island-state-icon .hass=${this.hass} .icon=${e}></island-state-icon>
      </island-chip>
    `}static get styles(){return[P`
      island-chip {
        cursor: pointer;
      }
    `,Q("src/cards/chips-card/chips/quickbar-chip.ts")]}};s([k({attribute:!1})],p7.prototype,"hass",2),s([z()],p7.prototype,"_config",2),p7=s([w(N2("quickbar"))],p7)});var m7=va((vc,gc)=>{(function(r){var e;typeof vc=="object"?gc.exports=r():typeof define=="function"&&define.amd?define(r):(typeof window<"u"?e=window:typeof global<"u"?e=global:typeof self<"u"&&(e=self),e.objectHash=r())})(function(){return(function r(e,t,C){function i(V,n){if(!t[V]){if(!e[V]){var L=typeof a9=="function"&&a9;if(!n&&L)return L(V,!0);if(o)return o(V,!0);throw new Error("Cannot find module '"+V+"'")}n=t[V]={exports:{}},e[V][0].call(n.exports,function(M){var u=e[V][1][M];return i(u||M)},n,n.exports,r,e,t,C)}return t[V].exports}for(var o=typeof a9=="function"&&a9,H=0;H<C.length;H++)i(C[H]);return i})({1:[function(r,e,t){(function(C,i,o,H,V,n,L,M,u){"use strict";var f=r("crypto");function E(y,N){N=K(y,N);var v;return(v=N.algorithm!=="passthrough"?f.createHash(N.algorithm):new C1).write===void 0&&(v.write=v.update,v.end=v.update),I(N,v).dispatch(y),v.update||v.end(""),v.digest?v.digest(N.encoding==="buffer"?void 0:N.encoding):(y=v.read(),N.encoding!=="buffer"?y.toString(N.encoding):y)}(t=e.exports=E).sha1=function(y){return E(y)},t.keys=function(y){return E(y,{excludeValues:!0,algorithm:"sha1",encoding:"hex"})},t.MD5=function(y){return E(y,{algorithm:"md5",encoding:"hex"})},t.keysMD5=function(y){return E(y,{algorithm:"md5",encoding:"hex",excludeValues:!0})};var S=f.getHashes?f.getHashes().slice():["sha1","md5"],B=(S.push("passthrough"),["buffer","hex","binary","base64"]);function K(y,N){var v={};if(v.algorithm=(N=N||{}).algorithm||"sha1",v.encoding=N.encoding||"hex",v.excludeValues=!!N.excludeValues,v.algorithm=v.algorithm.toLowerCase(),v.encoding=v.encoding.toLowerCase(),v.ignoreUnknown=N.ignoreUnknown===!0,v.respectType=N.respectType!==!1,v.respectFunctionNames=N.respectFunctionNames!==!1,v.respectFunctionProperties=N.respectFunctionProperties!==!1,v.unorderedArrays=N.unorderedArrays===!0,v.unorderedSets=N.unorderedSets!==!1,v.unorderedObjects=N.unorderedObjects!==!1,v.replacer=N.replacer||void 0,v.excludeKeys=N.excludeKeys||void 0,y===void 0)throw new Error("Object argument required.");for(var _=0;_<S.length;++_)S[_].toLowerCase()===v.algorithm.toLowerCase()&&(v.algorithm=S[_]);if(S.indexOf(v.algorithm)===-1)throw new Error('Algorithm "'+v.algorithm+'"  not supported. supported values: '+S.join(", "));if(B.indexOf(v.encoding)===-1&&v.algorithm!=="passthrough")throw new Error('Encoding "'+v.encoding+'"  not supported. supported values: '+B.join(", "));return v}function G(y){if(typeof y=="function")return/^function\s+\w*\s*\(\s*\)\s*{\s+\[native code\]\s+}$/i.exec(Function.prototype.toString.call(y))!=null}function I(y,N,v){v=v||[];function _(h){return N.update?N.update(h,"utf8"):N.write(h,"utf8")}return{dispatch:function(h){return this["_"+((h=y.replacer?y.replacer(h):h)===null?"null":typeof h)](h)},_object:function(h){var T,D=Object.prototype.toString.call(h),f1=/\[object (.*)\]/i.exec(D);if(f1=(f1=f1?f1[1]:"unknown:["+D+"]").toLowerCase(),0<=(D=v.indexOf(h)))return this.dispatch("[CIRCULAR:"+D+"]");if(v.push(h),o!==void 0&&o.isBuffer&&o.isBuffer(h))return _("buffer:"),_(h);if(f1==="object"||f1==="function"||f1==="asyncfunction")return D=Object.keys(h),y.unorderedObjects&&(D=D.sort()),y.respectType===!1||G(h)||D.splice(0,0,"prototype","__proto__","constructor"),y.excludeKeys&&(D=D.filter(function(S1){return!y.excludeKeys(S1)})),_("object:"+D.length+":"),T=this,D.forEach(function(S1){T.dispatch(S1),_(":"),y.excludeValues||T.dispatch(h[S1]),_(",")});if(!this["_"+f1]){if(y.ignoreUnknown)return _("["+f1+"]");throw new Error('Unknown object type "'+f1+'"')}this["_"+f1](h)},_array:function(h,S1){S1=S1!==void 0?S1:y.unorderedArrays!==!1;var D=this;if(_("array:"+h.length+":"),!S1||h.length<=1)return h.forEach(function(y1){return D.dispatch(y1)});var f1=[],S1=h.map(function(y1){var l1=new C1,H2=v.slice();return I(y,l1,H2).dispatch(y1),f1=f1.concat(H2.slice(v.length)),l1.read().toString()});return v=v.concat(f1),S1.sort(),this._array(S1,!1)},_date:function(h){return _("date:"+h.toJSON())},_symbol:function(h){return _("symbol:"+h.toString())},_error:function(h){return _("error:"+h.toString())},_boolean:function(h){return _("bool:"+h.toString())},_string:function(h){_("string:"+h.length+":"),_(h.toString())},_function:function(h){_("fn:"),G(h)?this.dispatch("[native]"):this.dispatch(h.toString()),y.respectFunctionNames!==!1&&this.dispatch("function-name:"+String(h.name)),y.respectFunctionProperties&&this._object(h)},_number:function(h){return _("number:"+h.toString())},_xml:function(h){return _("xml:"+h.toString())},_null:function(){return _("Null")},_undefined:function(){return _("Undefined")},_regexp:function(h){return _("regex:"+h.toString())},_uint8array:function(h){return _("uint8array:"),this.dispatch(Array.prototype.slice.call(h))},_uint8clampedarray:function(h){return _("uint8clampedarray:"),this.dispatch(Array.prototype.slice.call(h))},_int8array:function(h){return _("int8array:"),this.dispatch(Array.prototype.slice.call(h))},_uint16array:function(h){return _("uint16array:"),this.dispatch(Array.prototype.slice.call(h))},_int16array:function(h){return _("int16array:"),this.dispatch(Array.prototype.slice.call(h))},_uint32array:function(h){return _("uint32array:"),this.dispatch(Array.prototype.slice.call(h))},_int32array:function(h){return _("int32array:"),this.dispatch(Array.prototype.slice.call(h))},_float32array:function(h){return _("float32array:"),this.dispatch(Array.prototype.slice.call(h))},_float64array:function(h){return _("float64array:"),this.dispatch(Array.prototype.slice.call(h))},_arraybuffer:function(h){return _("arraybuffer:"),this.dispatch(new Uint8Array(h))},_url:function(h){return _("url:"+h.toString())},_map:function(h){return _("map:"),h=Array.from(h),this._array(h,y.unorderedSets!==!1)},_set:function(h){return _("set:"),h=Array.from(h),this._array(h,y.unorderedSets!==!1)},_file:function(h){return _("file:"),this.dispatch([h.name,h.size,h.type,h.lastModfied])},_blob:function(){if(y.ignoreUnknown)return _("[blob]");throw Error(`Hashing Blob objects is currently not supported
(see https://github.com/puleos/object-hash/issues/26)
Use "options.replacer" or "options.ignoreUnknown"
`)},_domwindow:function(){return _("domwindow")},_bigint:function(h){return _("bigint:"+h.toString())},_process:function(){return _("process")},_timer:function(){return _("timer")},_pipe:function(){return _("pipe")},_tcp:function(){return _("tcp")},_udp:function(){return _("udp")},_tty:function(){return _("tty")},_statwatcher:function(){return _("statwatcher")},_securecontext:function(){return _("securecontext")},_connection:function(){return _("connection")},_zlib:function(){return _("zlib")},_context:function(){return _("context")},_nodescript:function(){return _("nodescript")},_httpparser:function(){return _("httpparser")},_dataview:function(){return _("dataview")},_signal:function(){return _("signal")},_fsevent:function(){return _("fsevent")},_tlswrap:function(){return _("tlswrap")}}}function C1(){return{buf:"",write:function(y){this.buf+=y},end:function(y){this.buf+=y},read:function(){return this.buf}}}t.writeToStream=function(y,N,v){return v===void 0&&(v=N,N={}),I(N=K(y,N),v).dispatch(y)}}).call(this,r("lYpoI2"),typeof self<"u"?self:typeof window<"u"?window:{},r("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/fake_9a5aa49d.js","/")},{buffer:3,crypto:5,lYpoI2:11}],2:[function(r,e,t){(function(C,i,o,H,V,n,L,M,u){(function(f){"use strict";var E=typeof Uint8Array<"u"?Uint8Array:Array,S=43,B=47,K=48,G=97,I=65,C1=45,y=95;function N(v){return v=v.charCodeAt(0),v===S||v===C1?62:v===B||v===y?63:v<K?-1:v<K+10?v-K+26+26:v<I+26?v-I:v<G+26?v-G+26:void 0}f.toByteArray=function(v){var _,h;if(0<v.length%4)throw new Error("Invalid string. Length must be a multiple of 4");var T=v.length,T=v.charAt(T-2)==="="?2:v.charAt(T-1)==="="?1:0,D=new E(3*v.length/4-T),f1=0<T?v.length-4:v.length,S1=0;function y1(l1){D[S1++]=l1}for(_=0;_<f1;_+=4,0)y1((16711680&(h=N(v.charAt(_))<<18|N(v.charAt(_+1))<<12|N(v.charAt(_+2))<<6|N(v.charAt(_+3))))>>16),y1((65280&h)>>8),y1(255&h);return T==2?y1(255&(h=N(v.charAt(_))<<2|N(v.charAt(_+1))>>4)):T==1&&(y1((h=N(v.charAt(_))<<10|N(v.charAt(_+1))<<4|N(v.charAt(_+2))>>2)>>8&255),y1(255&h)),D},f.fromByteArray=function(v){var _,h,T,D,f1=v.length%3,S1="";function y1(l1){return"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(l1)}for(_=0,T=v.length-f1;_<T;_+=3)h=(v[_]<<16)+(v[_+1]<<8)+v[_+2],S1+=y1((D=h)>>18&63)+y1(D>>12&63)+y1(D>>6&63)+y1(63&D);switch(f1){case 1:S1=(S1+=y1((h=v[v.length-1])>>2))+y1(h<<4&63)+"==";break;case 2:S1=(S1=(S1+=y1((h=(v[v.length-2]<<8)+v[v.length-1])>>10))+y1(h>>4&63))+y1(h<<2&63)+"="}return S1}})(t===void 0?this.base64js={}:t)}).call(this,r("lYpoI2"),typeof self<"u"?self:typeof window<"u"?window:{},r("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/base64-js/lib/b64.js","/node_modules/gulp-browserify/node_modules/base64-js/lib")},{buffer:3,lYpoI2:11}],3:[function(r,e,t){(function(C,i,S,H,V,n,L,M,u){var f=r("base64-js"),E=r("ieee754");function S(m,g,Z){if(!(this instanceof S))return new S(m,g,Z);var q,t1,u1,j1,u2=typeof m;if(g==="base64"&&u2=="string")for(m=(j1=m).trim?j1.trim():j1.replace(/^\s+|\s+$/g,"");m.length%4!=0;)m+="=";if(u2=="number")q=M1(m);else if(u2=="string")q=S.byteLength(m,g);else{if(u2!="object")throw new Error("First argument needs to be a number, array or string.");q=M1(m.length)}if(S._useTypedArrays?t1=S._augment(new Uint8Array(q)):((t1=this).length=q,t1._isBuffer=!0),S._useTypedArrays&&typeof m.byteLength=="number")t1._set(m);else if(r2(j1=m)||S.isBuffer(j1)||j1&&typeof j1=="object"&&typeof j1.length=="number")for(u1=0;u1<q;u1++)S.isBuffer(m)?t1[u1]=m.readUInt8(u1):t1[u1]=m[u1];else if(u2=="string")t1.write(m,0,g);else if(u2=="number"&&!S._useTypedArrays&&!Z)for(u1=0;u1<q;u1++)t1[u1]=0;return t1}function B(m,g,Z,q){return S._charsWritten=i5((function(t1){for(var u1=[],j1=0;j1<t1.length;j1++)u1.push(255&t1.charCodeAt(j1));return u1})(g),m,Z,q)}function K(m,g,Z,q){return S._charsWritten=i5((function(t1){for(var u1,j1,u2=[],A2=0;A2<t1.length;A2++)j1=t1.charCodeAt(A2),u1=j1>>8,j1=j1%256,u2.push(j1),u2.push(u1);return u2})(g),m,Z,q)}function G(m,g,Z){var q="";Z=Math.min(m.length,Z);for(var t1=g;t1<Z;t1++)q+=String.fromCharCode(m[t1]);return q}function I(m,g,Z,u1){u1||(H1(typeof Z=="boolean","missing or invalid endian"),H1(g!=null,"missing offset"),H1(g+1<m.length,"Trying to read beyond buffer length"));var t1,u1=m.length;if(!(u1<=g))return Z?(t1=m[g],g+1<u1&&(t1|=m[g+1]<<8)):(t1=m[g]<<8,g+1<u1&&(t1|=m[g+1])),t1}function C1(m,g,Z,u1){u1||(H1(typeof Z=="boolean","missing or invalid endian"),H1(g!=null,"missing offset"),H1(g+3<m.length,"Trying to read beyond buffer length"));var t1,u1=m.length;if(!(u1<=g))return Z?(g+2<u1&&(t1=m[g+2]<<16),g+1<u1&&(t1|=m[g+1]<<8),t1|=m[g],g+3<u1&&(t1+=m[g+3]<<24>>>0)):(g+1<u1&&(t1=m[g+1]<<16),g+2<u1&&(t1|=m[g+2]<<8),g+3<u1&&(t1|=m[g+3]),t1+=m[g]<<24>>>0),t1}function y(m,g,Z,q){if(q||(H1(typeof Z=="boolean","missing or invalid endian"),H1(g!=null,"missing offset"),H1(g+1<m.length,"Trying to read beyond buffer length")),!(m.length<=g))return q=I(m,g,Z,!0),32768&q?-1*(65535-q+1):q}function N(m,g,Z,q){if(q||(H1(typeof Z=="boolean","missing or invalid endian"),H1(g!=null,"missing offset"),H1(g+3<m.length,"Trying to read beyond buffer length")),!(m.length<=g))return q=C1(m,g,Z,!0),2147483648&q?-1*(4294967295-q+1):q}function v(m,g,Z,q){return q||(H1(typeof Z=="boolean","missing or invalid endian"),H1(g+3<m.length,"Trying to read beyond buffer length")),E.read(m,g,Z,23,4)}function _(m,g,Z,q){return q||(H1(typeof Z=="boolean","missing or invalid endian"),H1(g+7<m.length,"Trying to read beyond buffer length")),E.read(m,g,Z,52,8)}function h(m,g,Z,q,t1){if(t1||(H1(g!=null,"missing value"),H1(typeof q=="boolean","missing or invalid endian"),H1(Z!=null,"missing offset"),H1(Z+1<m.length,"trying to write beyond buffer length"),x5(g,65535)),t1=m.length,!(t1<=Z))for(var u1=0,j1=Math.min(t1-Z,2);u1<j1;u1++)m[Z+u1]=(g&255<<8*(q?u1:1-u1))>>>8*(q?u1:1-u1)}function T(m,g,Z,q,t1){if(t1||(H1(g!=null,"missing value"),H1(typeof q=="boolean","missing or invalid endian"),H1(Z!=null,"missing offset"),H1(Z+3<m.length,"trying to write beyond buffer length"),x5(g,4294967295)),t1=m.length,!(t1<=Z))for(var u1=0,j1=Math.min(t1-Z,4);u1<j1;u1++)m[Z+u1]=g>>>8*(q?u1:3-u1)&255}function D(m,g,Z,q,t1){t1||(H1(g!=null,"missing value"),H1(typeof q=="boolean","missing or invalid endian"),H1(Z!=null,"missing offset"),H1(Z+1<m.length,"Trying to write beyond buffer length"),N5(g,32767,-32768)),m.length<=Z||h(m,0<=g?g:65535+g+1,Z,q,t1)}function f1(m,g,Z,q,t1){t1||(H1(g!=null,"missing value"),H1(typeof q=="boolean","missing or invalid endian"),H1(Z!=null,"missing offset"),H1(Z+3<m.length,"Trying to write beyond buffer length"),N5(g,2147483647,-2147483648)),m.length<=Z||T(m,0<=g?g:4294967295+g+1,Z,q,t1)}function S1(m,g,Z,q,t1){t1||(H1(g!=null,"missing value"),H1(typeof q=="boolean","missing or invalid endian"),H1(Z!=null,"missing offset"),H1(Z+3<m.length,"Trying to write beyond buffer length"),o5(g,34028234663852886e22,-34028234663852886e22)),m.length<=Z||E.write(m,g,Z,q,23,4)}function y1(m,g,Z,q,t1){t1||(H1(g!=null,"missing value"),H1(typeof q=="boolean","missing or invalid endian"),H1(Z!=null,"missing offset"),H1(Z+7<m.length,"Trying to write beyond buffer length"),o5(g,17976931348623157e292,-17976931348623157e292)),m.length<=Z||E.write(m,g,Z,q,52,8)}t.Buffer=S,t.SlowBuffer=S,t.INSPECT_MAX_BYTES=50,S.poolSize=8192,S._useTypedArrays=(function(){try{var m=new ArrayBuffer(0),g=new Uint8Array(m);return g.foo=function(){return 42},g.foo()===42&&typeof g.subarray=="function"}catch{return!1}})(),S.isEncoding=function(m){switch(String(m).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"binary":case"base64":case"raw":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}},S.isBuffer=function(m){return!(m==null||!m._isBuffer)},S.byteLength=function(m,g){var Z;switch(m+="",g||"utf8"){case"hex":Z=m.length/2;break;case"utf8":case"utf-8":Z=C5(m).length;break;case"ascii":case"binary":case"raw":Z=m.length;break;case"base64":Z=P5(m).length;break;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":Z=2*m.length;break;default:throw new Error("Unknown encoding")}return Z},S.concat=function(m,g){if(H1(r2(m),`Usage: Buffer.concat(list, [totalLength])
list should be an Array.`),m.length===0)return new S(0);if(m.length===1)return m[0];if(typeof g!="number")for(t1=g=0;t1<m.length;t1++)g+=m[t1].length;for(var Z=new S(g),q=0,t1=0;t1<m.length;t1++){var u1=m[t1];u1.copy(Z,q),q+=u1.length}return Z},S.prototype.write=function(m,g,Z,q){isFinite(g)?isFinite(Z)||(q=Z,Z=void 0):(A2=q,q=g,g=Z,Z=A2),g=Number(g)||0;var t1,u1,j1,u2,A2=this.length-g;switch((!Z||A2<(Z=Number(Z)))&&(Z=A2),q=String(q||"utf8").toLowerCase()){case"hex":t1=(function(z2,P2,X2,k2){X2=Number(X2)||0;var L2=z2.length-X2;(!k2||L2<(k2=Number(k2)))&&(k2=L2),H1((L2=P2.length)%2==0,"Invalid hex string"),L2/2<k2&&(k2=L2/2);for(var Q5=0;Q5<k2;Q5++){var i3=parseInt(P2.substr(2*Q5,2),16);H1(!isNaN(i3),"Invalid hex string"),z2[X2+Q5]=i3}return S._charsWritten=2*Q5,Q5})(this,m,g,Z);break;case"utf8":case"utf-8":u1=this,j1=g,u2=Z,t1=S._charsWritten=i5(C5(m),u1,j1,u2);break;case"ascii":case"binary":t1=B(this,m,g,Z);break;case"base64":u1=this,j1=g,u2=Z,t1=S._charsWritten=i5(P5(m),u1,j1,u2);break;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":t1=K(this,m,g,Z);break;default:throw new Error("Unknown encoding")}return t1},S.prototype.toString=function(m,g,Z){var q,t1,u1,j1,u2=this;if(m=String(m||"utf8").toLowerCase(),g=Number(g)||0,(Z=Z!==void 0?Number(Z):u2.length)===g)return"";switch(m){case"hex":q=(function(A2,z2,P2){var X2=A2.length;(!z2||z2<0)&&(z2=0),(!P2||P2<0||X2<P2)&&(P2=X2);for(var k2="",L2=z2;L2<P2;L2++)k2+=U1(A2[L2]);return k2})(u2,g,Z);break;case"utf8":case"utf-8":q=(function(A2,z2,P2){var X2="",k2="";P2=Math.min(A2.length,P2);for(var L2=z2;L2<P2;L2++)A2[L2]<=127?(X2+=k5(k2)+String.fromCharCode(A2[L2]),k2=""):k2+="%"+A2[L2].toString(16);return X2+k5(k2)})(u2,g,Z);break;case"ascii":case"binary":q=G(u2,g,Z);break;case"base64":t1=u2,j1=Z,q=(u1=g)===0&&j1===t1.length?f.fromByteArray(t1):f.fromByteArray(t1.slice(u1,j1));break;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":q=(function(A2,z2,P2){for(var X2=A2.slice(z2,P2),k2="",L2=0;L2<X2.length;L2+=2)k2+=String.fromCharCode(X2[L2]+256*X2[L2+1]);return k2})(u2,g,Z);break;default:throw new Error("Unknown encoding")}return q},S.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}},S.prototype.copy=function(m,g,Z,q){if(g=g||0,(q=q||q===0?q:this.length)!==(Z=Z||0)&&m.length!==0&&this.length!==0){H1(Z<=q,"sourceEnd < sourceStart"),H1(0<=g&&g<m.length,"targetStart out of bounds"),H1(0<=Z&&Z<this.length,"sourceStart out of bounds"),H1(0<=q&&q<=this.length,"sourceEnd out of bounds"),q>this.length&&(q=this.length);var t1=(q=m.length-g<q-Z?m.length-g+Z:q)-Z;if(t1<100||!S._useTypedArrays)for(var u1=0;u1<t1;u1++)m[u1+g]=this[u1+Z];else m._set(this.subarray(Z,Z+t1),g)}},S.prototype.slice=function(m,g){var Z=this.length;if(m=H2(m,Z,0),g=H2(g,Z,Z),S._useTypedArrays)return S._augment(this.subarray(m,g));for(var q=g-m,t1=new S(q,void 0,!0),u1=0;u1<q;u1++)t1[u1]=this[u1+m];return t1},S.prototype.get=function(m){return console.log(".get() is deprecated. Access using array indexes instead."),this.readUInt8(m)},S.prototype.set=function(m,g){return console.log(".set() is deprecated. Access using array indexes instead."),this.writeUInt8(m,g)},S.prototype.readUInt8=function(m,g){if(g||(H1(m!=null,"missing offset"),H1(m<this.length,"Trying to read beyond buffer length")),!(m>=this.length))return this[m]},S.prototype.readUInt16LE=function(m,g){return I(this,m,!0,g)},S.prototype.readUInt16BE=function(m,g){return I(this,m,!1,g)},S.prototype.readUInt32LE=function(m,g){return C1(this,m,!0,g)},S.prototype.readUInt32BE=function(m,g){return C1(this,m,!1,g)},S.prototype.readInt8=function(m,g){if(g||(H1(m!=null,"missing offset"),H1(m<this.length,"Trying to read beyond buffer length")),!(m>=this.length))return 128&this[m]?-1*(255-this[m]+1):this[m]},S.prototype.readInt16LE=function(m,g){return y(this,m,!0,g)},S.prototype.readInt16BE=function(m,g){return y(this,m,!1,g)},S.prototype.readInt32LE=function(m,g){return N(this,m,!0,g)},S.prototype.readInt32BE=function(m,g){return N(this,m,!1,g)},S.prototype.readFloatLE=function(m,g){return v(this,m,!0,g)},S.prototype.readFloatBE=function(m,g){return v(this,m,!1,g)},S.prototype.readDoubleLE=function(m,g){return _(this,m,!0,g)},S.prototype.readDoubleBE=function(m,g){return _(this,m,!1,g)},S.prototype.writeUInt8=function(m,g,Z){Z||(H1(m!=null,"missing value"),H1(g!=null,"missing offset"),H1(g<this.length,"trying to write beyond buffer length"),x5(m,255)),g>=this.length||(this[g]=m)},S.prototype.writeUInt16LE=function(m,g,Z){h(this,m,g,!0,Z)},S.prototype.writeUInt16BE=function(m,g,Z){h(this,m,g,!1,Z)},S.prototype.writeUInt32LE=function(m,g,Z){T(this,m,g,!0,Z)},S.prototype.writeUInt32BE=function(m,g,Z){T(this,m,g,!1,Z)},S.prototype.writeInt8=function(m,g,Z){Z||(H1(m!=null,"missing value"),H1(g!=null,"missing offset"),H1(g<this.length,"Trying to write beyond buffer length"),N5(m,127,-128)),g>=this.length||(0<=m?this.writeUInt8(m,g,Z):this.writeUInt8(255+m+1,g,Z))},S.prototype.writeInt16LE=function(m,g,Z){D(this,m,g,!0,Z)},S.prototype.writeInt16BE=function(m,g,Z){D(this,m,g,!1,Z)},S.prototype.writeInt32LE=function(m,g,Z){f1(this,m,g,!0,Z)},S.prototype.writeInt32BE=function(m,g,Z){f1(this,m,g,!1,Z)},S.prototype.writeFloatLE=function(m,g,Z){S1(this,m,g,!0,Z)},S.prototype.writeFloatBE=function(m,g,Z){S1(this,m,g,!1,Z)},S.prototype.writeDoubleLE=function(m,g,Z){y1(this,m,g,!0,Z)},S.prototype.writeDoubleBE=function(m,g,Z){y1(this,m,g,!1,Z)},S.prototype.fill=function(m,g,Z){if(g=g||0,Z=Z||this.length,H1(typeof(m=typeof(m=m||0)=="string"?m.charCodeAt(0):m)=="number"&&!isNaN(m),"value is not a number"),H1(g<=Z,"end < start"),Z!==g&&this.length!==0){H1(0<=g&&g<this.length,"start out of bounds"),H1(0<=Z&&Z<=this.length,"end out of bounds");for(var q=g;q<Z;q++)this[q]=m}},S.prototype.inspect=function(){for(var m=[],g=this.length,Z=0;Z<g;Z++)if(m[Z]=U1(this[Z]),Z===t.INSPECT_MAX_BYTES){m[Z+1]="...";break}return"<Buffer "+m.join(" ")+">"},S.prototype.toArrayBuffer=function(){if(typeof Uint8Array>"u")throw new Error("Buffer.toArrayBuffer not supported in this browser");if(S._useTypedArrays)return new S(this).buffer;for(var m=new Uint8Array(this.length),g=0,Z=m.length;g<Z;g+=1)m[g]=this[g];return m.buffer};var l1=S.prototype;function H2(m,g,Z){return typeof m!="number"?Z:g<=(m=~~m)?g:0<=m||0<=(m+=g)?m:0}function M1(m){return(m=~~Math.ceil(+m))<0?0:m}function r2(m){return(Array.isArray||function(g){return Object.prototype.toString.call(g)==="[object Array]"})(m)}function U1(m){return m<16?"0"+m.toString(16):m.toString(16)}function C5(m){for(var g=[],Z=0;Z<m.length;Z++){var q=m.charCodeAt(Z);if(q<=127)g.push(m.charCodeAt(Z));else for(var t1=Z,u1=(55296<=q&&q<=57343&&Z++,encodeURIComponent(m.slice(t1,Z+1)).substr(1).split("%")),j1=0;j1<u1.length;j1++)g.push(parseInt(u1[j1],16))}return g}function P5(m){return f.toByteArray(m)}function i5(m,g,Z,q){for(var t1=0;t1<q&&!(t1+Z>=g.length||t1>=m.length);t1++)g[t1+Z]=m[t1];return t1}function k5(m){try{return decodeURIComponent(m)}catch{return"\uFFFD"}}function x5(m,g){H1(typeof m=="number","cannot write a non-number as a number"),H1(0<=m,"specified a negative value for writing an unsigned value"),H1(m<=g,"value is larger than maximum value for type"),H1(Math.floor(m)===m,"value has a fractional component")}function N5(m,g,Z){H1(typeof m=="number","cannot write a non-number as a number"),H1(m<=g,"value larger than maximum allowed value"),H1(Z<=m,"value smaller than minimum allowed value"),H1(Math.floor(m)===m,"value has a fractional component")}function o5(m,g,Z){H1(typeof m=="number","cannot write a non-number as a number"),H1(m<=g,"value larger than maximum allowed value"),H1(Z<=m,"value smaller than minimum allowed value")}function H1(m,g){if(!m)throw new Error(g||"Failed assertion")}S._augment=function(m){return m._isBuffer=!0,m._get=m.get,m._set=m.set,m.get=l1.get,m.set=l1.set,m.write=l1.write,m.toString=l1.toString,m.toLocaleString=l1.toString,m.toJSON=l1.toJSON,m.copy=l1.copy,m.slice=l1.slice,m.readUInt8=l1.readUInt8,m.readUInt16LE=l1.readUInt16LE,m.readUInt16BE=l1.readUInt16BE,m.readUInt32LE=l1.readUInt32LE,m.readUInt32BE=l1.readUInt32BE,m.readInt8=l1.readInt8,m.readInt16LE=l1.readInt16LE,m.readInt16BE=l1.readInt16BE,m.readInt32LE=l1.readInt32LE,m.readInt32BE=l1.readInt32BE,m.readFloatLE=l1.readFloatLE,m.readFloatBE=l1.readFloatBE,m.readDoubleLE=l1.readDoubleLE,m.readDoubleBE=l1.readDoubleBE,m.writeUInt8=l1.writeUInt8,m.writeUInt16LE=l1.writeUInt16LE,m.writeUInt16BE=l1.writeUInt16BE,m.writeUInt32LE=l1.writeUInt32LE,m.writeUInt32BE=l1.writeUInt32BE,m.writeInt8=l1.writeInt8,m.writeInt16LE=l1.writeInt16LE,m.writeInt16BE=l1.writeInt16BE,m.writeInt32LE=l1.writeInt32LE,m.writeInt32BE=l1.writeInt32BE,m.writeFloatLE=l1.writeFloatLE,m.writeFloatBE=l1.writeFloatBE,m.writeDoubleLE=l1.writeDoubleLE,m.writeDoubleBE=l1.writeDoubleBE,m.fill=l1.fill,m.inspect=l1.inspect,m.toArrayBuffer=l1.toArrayBuffer,m}}).call(this,r("lYpoI2"),typeof self<"u"?self:typeof window<"u"?window:{},r("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/buffer/index.js","/node_modules/gulp-browserify/node_modules/buffer")},{"base64-js":2,buffer:3,ieee754:10,lYpoI2:11}],4:[function(r,e,t){(function(C,i,f,H,V,n,L,M,u){var f=r("buffer").Buffer,E=4,S=new f(E);S.fill(0),e.exports={hash:function(B,K,G,I){for(var C1=K((function(h,T){h.length%E!=0&&(D=h.length+(E-h.length%E),h=f.concat([h,S],D));for(var D,f1=[],S1=T?h.readInt32BE:h.readInt32LE,y1=0;y1<h.length;y1+=E)f1.push(S1.call(h,y1));return f1})(B=f.isBuffer(B)?B:new f(B),I),8*B.length),K=I,y=new f(G),N=K?y.writeInt32BE:y.writeInt32LE,v=0;v<C1.length;v++)N.call(y,C1[v],4*v,!0);return y}}}).call(this,r("lYpoI2"),typeof self<"u"?self:typeof window<"u"?window:{},r("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/helpers.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{buffer:3,lYpoI2:11}],5:[function(r,e,t){(function(C,i,f,H,V,n,L,M,u){var f=r("buffer").Buffer,E=r("./sha"),S=r("./sha256"),B=r("./rng"),K={sha1:E,sha256:S,md5:r("./md5")},G=64,I=new f(G);function C1(h,T){var D=K[h=h||"sha1"],f1=[];return D||y("algorithm:",h,"is not yet supported"),{update:function(S1){return f.isBuffer(S1)||(S1=new f(S1)),f1.push(S1),S1.length,this},digest:function(S1){var y1=f.concat(f1),y1=T?(function(l1,H2,M1){f.isBuffer(H2)||(H2=new f(H2)),f.isBuffer(M1)||(M1=new f(M1)),H2.length>G?H2=l1(H2):H2.length<G&&(H2=f.concat([H2,I],G));for(var r2=new f(G),U1=new f(G),C5=0;C5<G;C5++)r2[C5]=54^H2[C5],U1[C5]=92^H2[C5];return M1=l1(f.concat([r2,M1])),l1(f.concat([U1,M1]))})(D,T,y1):D(y1);return f1=null,S1?y1.toString(S1):y1}}}function y(){var h=[].slice.call(arguments).join(" ");throw new Error([h,"we accept pull requests","http://github.com/dominictarr/crypto-browserify"].join(`
`))}I.fill(0),t.createHash=function(h){return C1(h)},t.createHmac=C1,t.randomBytes=function(h,T){if(!T||!T.call)return new f(B(h));try{T.call(this,void 0,new f(B(h)))}catch(D){T(D)}};var N,v=["createCredentials","createCipher","createCipheriv","createDecipher","createDecipheriv","createSign","createVerify","createDiffieHellman","pbkdf2"],_=function(h){t[h]=function(){y("sorry,",h,"is not implemented yet")}};for(N in v)_(v[N],N)}).call(this,r("lYpoI2"),typeof self<"u"?self:typeof window<"u"?window:{},r("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/index.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{"./md5":6,"./rng":7,"./sha":8,"./sha256":9,buffer:3,lYpoI2:11}],6:[function(r,e,t){(function(C,i,o,H,V,n,L,M,u){var f=r("./helpers");function E(y,N){y[N>>5]|=128<<N%32,y[14+(N+64>>>9<<4)]=N;for(var v=1732584193,_=-271733879,h=-1732584194,T=271733878,D=0;D<y.length;D+=16){var f1=v,S1=_,y1=h,l1=T,v=B(v,_,h,T,y[D+0],7,-680876936),T=B(T,v,_,h,y[D+1],12,-389564586),h=B(h,T,v,_,y[D+2],17,606105819),_=B(_,h,T,v,y[D+3],22,-1044525330);v=B(v,_,h,T,y[D+4],7,-176418897),T=B(T,v,_,h,y[D+5],12,1200080426),h=B(h,T,v,_,y[D+6],17,-1473231341),_=B(_,h,T,v,y[D+7],22,-45705983),v=B(v,_,h,T,y[D+8],7,1770035416),T=B(T,v,_,h,y[D+9],12,-1958414417),h=B(h,T,v,_,y[D+10],17,-42063),_=B(_,h,T,v,y[D+11],22,-1990404162),v=B(v,_,h,T,y[D+12],7,1804603682),T=B(T,v,_,h,y[D+13],12,-40341101),h=B(h,T,v,_,y[D+14],17,-1502002290),v=K(v,_=B(_,h,T,v,y[D+15],22,1236535329),h,T,y[D+1],5,-165796510),T=K(T,v,_,h,y[D+6],9,-1069501632),h=K(h,T,v,_,y[D+11],14,643717713),_=K(_,h,T,v,y[D+0],20,-373897302),v=K(v,_,h,T,y[D+5],5,-701558691),T=K(T,v,_,h,y[D+10],9,38016083),h=K(h,T,v,_,y[D+15],14,-660478335),_=K(_,h,T,v,y[D+4],20,-405537848),v=K(v,_,h,T,y[D+9],5,568446438),T=K(T,v,_,h,y[D+14],9,-1019803690),h=K(h,T,v,_,y[D+3],14,-187363961),_=K(_,h,T,v,y[D+8],20,1163531501),v=K(v,_,h,T,y[D+13],5,-1444681467),T=K(T,v,_,h,y[D+2],9,-51403784),h=K(h,T,v,_,y[D+7],14,1735328473),v=G(v,_=K(_,h,T,v,y[D+12],20,-1926607734),h,T,y[D+5],4,-378558),T=G(T,v,_,h,y[D+8],11,-2022574463),h=G(h,T,v,_,y[D+11],16,1839030562),_=G(_,h,T,v,y[D+14],23,-35309556),v=G(v,_,h,T,y[D+1],4,-1530992060),T=G(T,v,_,h,y[D+4],11,1272893353),h=G(h,T,v,_,y[D+7],16,-155497632),_=G(_,h,T,v,y[D+10],23,-1094730640),v=G(v,_,h,T,y[D+13],4,681279174),T=G(T,v,_,h,y[D+0],11,-358537222),h=G(h,T,v,_,y[D+3],16,-722521979),_=G(_,h,T,v,y[D+6],23,76029189),v=G(v,_,h,T,y[D+9],4,-640364487),T=G(T,v,_,h,y[D+12],11,-421815835),h=G(h,T,v,_,y[D+15],16,530742520),v=I(v,_=G(_,h,T,v,y[D+2],23,-995338651),h,T,y[D+0],6,-198630844),T=I(T,v,_,h,y[D+7],10,1126891415),h=I(h,T,v,_,y[D+14],15,-1416354905),_=I(_,h,T,v,y[D+5],21,-57434055),v=I(v,_,h,T,y[D+12],6,1700485571),T=I(T,v,_,h,y[D+3],10,-1894986606),h=I(h,T,v,_,y[D+10],15,-1051523),_=I(_,h,T,v,y[D+1],21,-2054922799),v=I(v,_,h,T,y[D+8],6,1873313359),T=I(T,v,_,h,y[D+15],10,-30611744),h=I(h,T,v,_,y[D+6],15,-1560198380),_=I(_,h,T,v,y[D+13],21,1309151649),v=I(v,_,h,T,y[D+4],6,-145523070),T=I(T,v,_,h,y[D+11],10,-1120210379),h=I(h,T,v,_,y[D+2],15,718787259),_=I(_,h,T,v,y[D+9],21,-343485551),v=C1(v,f1),_=C1(_,S1),h=C1(h,y1),T=C1(T,l1)}return Array(v,_,h,T)}function S(y,N,v,_,h,T){return C1((N=C1(C1(N,y),C1(_,T)))<<h|N>>>32-h,v)}function B(y,N,v,_,h,T,D){return S(N&v|~N&_,y,N,h,T,D)}function K(y,N,v,_,h,T,D){return S(N&_|v&~_,y,N,h,T,D)}function G(y,N,v,_,h,T,D){return S(N^v^_,y,N,h,T,D)}function I(y,N,v,_,h,T,D){return S(v^(N|~_),y,N,h,T,D)}function C1(y,N){var v=(65535&y)+(65535&N);return(y>>16)+(N>>16)+(v>>16)<<16|65535&v}e.exports=function(y){return f.hash(y,E,16)}}).call(this,r("lYpoI2"),typeof self<"u"?self:typeof window<"u"?window:{},r("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/md5.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{"./helpers":4,buffer:3,lYpoI2:11}],7:[function(r,e,t){(function(C,i,o,H,V,n,L,M,u){var f;e.exports=f||function(E){for(var S,B=new Array(E),K=0;K<E;K++)(3&K)==0&&(S=4294967296*Math.random()),B[K]=S>>>((3&K)<<3)&255;return B}}).call(this,r("lYpoI2"),typeof self<"u"?self:typeof window<"u"?window:{},r("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/rng.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{buffer:3,lYpoI2:11}],8:[function(r,e,t){(function(C,i,o,H,V,n,L,M,u){var f=r("./helpers");function E(K,G){K[G>>5]|=128<<24-G%32,K[15+(G+64>>9<<4)]=G;for(var I,C1,y,N=Array(80),v=1732584193,_=-271733879,h=-1732584194,T=271733878,D=-1009589776,f1=0;f1<K.length;f1+=16){for(var S1=v,y1=_,l1=h,H2=T,M1=D,r2=0;r2<80;r2++){N[r2]=r2<16?K[f1+r2]:B(N[r2-3]^N[r2-8]^N[r2-14]^N[r2-16],1);var U1=S(S(B(v,5),(U1=_,C1=h,y=T,(I=r2)<20?U1&C1|~U1&y:!(I<40)&&I<60?U1&C1|U1&y|C1&y:U1^C1^y)),S(S(D,N[r2]),(I=r2)<20?1518500249:I<40?1859775393:I<60?-1894007588:-899497514)),D=T,T=h,h=B(_,30),_=v,v=U1}v=S(v,S1),_=S(_,y1),h=S(h,l1),T=S(T,H2),D=S(D,M1)}return Array(v,_,h,T,D)}function S(K,G){var I=(65535&K)+(65535&G);return(K>>16)+(G>>16)+(I>>16)<<16|65535&I}function B(K,G){return K<<G|K>>>32-G}e.exports=function(K){return f.hash(K,E,20,!0)}}).call(this,r("lYpoI2"),typeof self<"u"?self:typeof window<"u"?window:{},r("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/sha.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{"./helpers":4,buffer:3,lYpoI2:11}],9:[function(r,e,t){(function(C,i,o,H,V,n,L,M,u){function f(G,I){var C1=(65535&G)+(65535&I);return(G>>16)+(I>>16)+(C1>>16)<<16|65535&C1}function E(G,I){var C1,y=new Array(1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298),N=new Array(1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225),v=new Array(64);G[I>>5]|=128<<24-I%32,G[15+(I+64>>9<<4)]=I;for(var _,h,T=0;T<G.length;T+=16){for(var D=N[0],f1=N[1],S1=N[2],y1=N[3],l1=N[4],H2=N[5],M1=N[6],r2=N[7],U1=0;U1<64;U1++)v[U1]=U1<16?G[U1+T]:f(f(f((h=v[U1-2],B(h,17)^B(h,19)^K(h,10)),v[U1-7]),(h=v[U1-15],B(h,7)^B(h,18)^K(h,3))),v[U1-16]),C1=f(f(f(f(r2,B(h=l1,6)^B(h,11)^B(h,25)),l1&H2^~l1&M1),y[U1]),v[U1]),_=f(B(_=D,2)^B(_,13)^B(_,22),D&f1^D&S1^f1&S1),r2=M1,M1=H2,H2=l1,l1=f(y1,C1),y1=S1,S1=f1,f1=D,D=f(C1,_);N[0]=f(D,N[0]),N[1]=f(f1,N[1]),N[2]=f(S1,N[2]),N[3]=f(y1,N[3]),N[4]=f(l1,N[4]),N[5]=f(H2,N[5]),N[6]=f(M1,N[6]),N[7]=f(r2,N[7])}return N}var S=r("./helpers"),B=function(G,I){return G>>>I|G<<32-I},K=function(G,I){return G>>>I};e.exports=function(G){return S.hash(G,E,32,!0)}}).call(this,r("lYpoI2"),typeof self<"u"?self:typeof window<"u"?window:{},r("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/sha256.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{"./helpers":4,buffer:3,lYpoI2:11}],10:[function(r,e,t){(function(C,i,o,H,V,n,L,M,u){t.read=function(f,E,S,B,T){var G,I,C1=8*T-B-1,y=(1<<C1)-1,N=y>>1,v=-7,_=S?T-1:0,h=S?-1:1,T=f[E+_];for(_+=h,G=T&(1<<-v)-1,T>>=-v,v+=C1;0<v;G=256*G+f[E+_],_+=h,v-=8);for(I=G&(1<<-v)-1,G>>=-v,v+=B;0<v;I=256*I+f[E+_],_+=h,v-=8);if(G===0)G=1-N;else{if(G===y)return I?NaN:1/0*(T?-1:1);I+=Math.pow(2,B),G-=N}return(T?-1:1)*I*Math.pow(2,G-B)},t.write=function(f,E,S,B,K,D){var I,C1,y=8*D-K-1,N=(1<<y)-1,v=N>>1,_=K===23?Math.pow(2,-24)-Math.pow(2,-77):0,h=B?0:D-1,T=B?1:-1,D=E<0||E===0&&1/E<0?1:0;for(E=Math.abs(E),isNaN(E)||E===1/0?(C1=isNaN(E)?1:0,I=N):(I=Math.floor(Math.log(E)/Math.LN2),E*(B=Math.pow(2,-I))<1&&(I--,B*=2),2<=(E+=1<=I+v?_/B:_*Math.pow(2,1-v))*B&&(I++,B/=2),N<=I+v?(C1=0,I=N):1<=I+v?(C1=(E*B-1)*Math.pow(2,K),I+=v):(C1=E*Math.pow(2,v-1)*Math.pow(2,K),I=0));8<=K;f[S+h]=255&C1,h+=T,C1/=256,K-=8);for(I=I<<K|C1,y+=K;0<y;f[S+h]=255&I,h+=T,I/=256,y-=8);f[S+h-T]|=128*D}}).call(this,r("lYpoI2"),typeof self<"u"?self:typeof window<"u"?window:{},r("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/ieee754/index.js","/node_modules/gulp-browserify/node_modules/ieee754")},{buffer:3,lYpoI2:11}],11:[function(r,e,t){(function(C,i,o,H,V,n,L,M,u){var f,E,S;function B(){}(C=e.exports={}).nextTick=(E=typeof window<"u"&&window.setImmediate,S=typeof window<"u"&&window.postMessage&&window.addEventListener,E?function(K){return window.setImmediate(K)}:S?(f=[],window.addEventListener("message",function(K){var G=K.source;G!==window&&G!==null||K.data!=="process-tick"||(K.stopPropagation(),0<f.length&&f.shift()())},!0),function(K){f.push(K),window.postMessage("process-tick","*")}):function(K){setTimeout(K,0)}),C.title="browser",C.browser=!0,C.env={},C.argv=[],C.on=B,C.addListener=B,C.once=B,C.off=B,C.removeListener=B,C.removeAllListeners=B,C.emit=B,C.binding=function(K){throw new Error("process.binding is not supported")},C.cwd=function(){return"/"},C.chdir=function(K){throw new Error("process.chdir is not supported")}}).call(this,r("lYpoI2"),typeof self<"u"?self:typeof window<"u"?window:{},r("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/process/browser.js","/node_modules/gulp-browserify/node_modules/process")},{buffer:3,lYpoI2:11}]},{},[1])(1)})});var c0,u7=d(()=>{c0=class{constructor(e){this._cache=new Map;this._expiration=e}get(e){return this._cache.get(e)}set(e,t){this._cache.set(e,t),this._expiration&&window.setTimeout(()=>this._cache.delete(e),this._expiration)}has(e){return this._cache.has(e)}}});var Tb,S3,n6=d(()=>{n4();Tb=new Set(["clear-night","cloudy","fog","lightning","lightning-rainy","partlycloudy","pouring","rainy","hail","snowy","snowy-rainy","sunny","windy","windy-variant"]),S3=r=>{if(!r||!r.startsWith("weather-"))return;let e=r.replace("weather-","");if(Tb.has(e))return Te(e,!0)}});var Pe,Be,Zo=d(()=>{l5();Pe=`${n2}-legacy-template-card`,Be=`${Pe}-editor`});var xc,bc=d(()=>{Y1();l2();d2();d5();xc=$1(p2,$1(Z2,b2),x1({entity:O(i1()),icon:O(i1()),icon_color:O(i1()),primary:O(i1()),secondary:O(i1()),badge_icon:O(i1()),badge_color:O(i1()),picture:O(i1()),multiline_secondary:O(G1()),entity_id:O(H5([i1(),w2(i1())]))}))});var _c={};Z1(_c,{TEMPLATE_LABELS:()=>$e,TemplateCardEditor:()=>A7});var $e,Rb,A7,wo=d(()=>{e1();L1();Y1();c1();v2();l2();d2();D2();W2();e5();Zo();bc();$e=["badge_icon","badge_color","content","primary","secondary","multiline_secondary","picture"],Rb=r=>[{name:"entity",selector:{entity:{}}},{name:"icon",selector:{template:{}}},{name:"icon_color",selector:{template:{}}},{name:"primary",selector:{template:{}}},{name:"secondary",selector:{template:{}}},{name:"badge_icon",selector:{template:{}}},{name:"badge_color",selector:{template:{}}},{name:"picture",selector:{template:{}}},{type:"grid",name:"",schema:[{name:"layout",selector:{select:{options:ho(r),mode:"dropdown"}}},{name:"fill_container",selector:{boolean:{}}},{name:"multiline_secondary",selector:{boolean:{}}}]},...e2()],A7=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return t.name==="entity"?`${this.hass.localize("ui.panel.lovelace.editor.card.generic.entity")}`:q1.includes(t.name)?C(`editor.card.generic.${t.name}`):$e.includes(t.name)?C(`editor.card.template.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)};this._computeHelper=t=>{let C=p1(this.hass);if(t.name==="entity")return C("editor.card.template.entity_helper_legacy")}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,xc),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=Rb(t);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],A7.prototype,"_config",2),A7=s([w(Be)],A7)});var Sc={};Z1(Sc,{EntityChipEditor:()=>d4});var Pb,d4,yc=d(()=>{e1();L1();c1();v2();l2();W2();j2();wo();Pb=[{name:"entity",selector:{entity:{}}},{name:"icon",selector:{template:{}}},{name:"icon_color",selector:{template:{}}},{name:"picture",selector:{template:{}}},{name:"content",selector:{template:{}}},...e2()],d4=class extends j{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return t.name==="entity"?`${this.hass.localize("ui.panel.lovelace.editor.card.generic.entity")} (${C("editor.card.template.entity_helper")})`:q1.includes(t.name)?C(`editor.card.generic.${t.name}`):$e.includes(t.name)?C(`editor.card.template.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}setConfig(t){this._config=t}render(){return!this.hass||!this._config?x:c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Pb}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([k({attribute:!1})],d4.prototype,"hass",2),s([z()],d4.prototype,"_config",2),d4=s([w(i2("template"))],d4)});function Bb(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}function L6(){if(wc)return Z3;wc=1;function r(H){return typeof H>"u"||H===null}function e(H){return typeof H=="object"&&H!==null}function t(H){return Array.isArray(H)?H:r(H)?[]:[H]}function C(H,V){if(V){let n=Object.keys(V);for(let L=0,M=n.length;L<M;L+=1){let u=n[L];H[u]=V[u]}}return H}function i(H,V){let n="";for(let L=0;L<V;L+=1)n+=H;return n}function o(H){return H===0&&Number.NEGATIVE_INFINITY===1/H}return Z3.isNothing=r,Z3.isObject=e,Z3.toArray=t,Z3.repeat=i,Z3.isNegativeZero=o,Z3.extend=C,Z3}function s6(){if(kc)return Eo;kc=1;function r(t,C){let i="",o=t.reason||"(unknown reason)";return t.mark?(t.mark.name&&(i+='in "'+t.mark.name+'" '),i+="("+(t.mark.line+1)+":"+(t.mark.column+1)+")",!C&&t.mark.snippet&&(i+=`

`+t.mark.snippet),o+" "+i):o}function e(t,C){Error.call(this),this.name="YAMLException",this.reason=t,this.mark=C,this.message=r(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}return e.prototype=Object.create(Error.prototype),e.prototype.constructor=e,e.prototype.toString=function(C){return this.name+": "+r(this,C)},Eo=e,Eo}function $b(){if(Oc)return To;Oc=1;let r=L6();function e(i,o,H,V,n){let L="",M="",u=Math.floor(n/2)-1;return V-o>u&&(L=" ... ",o=V-u+L.length),H-V>u&&(M=" ...",H=V+u-M.length),{str:L+i.slice(o,H).replace(/\t/g,"\u2192")+M,pos:V-o+L.length}}function t(i,o){return r.repeat(" ",o-i.length)+i}function C(i,o){if(o=Object.create(o||null),!i.buffer)return null;o.maxLength||(o.maxLength=79),typeof o.indent!="number"&&(o.indent=1),typeof o.linesBefore!="number"&&(o.linesBefore=3),typeof o.linesAfter!="number"&&(o.linesAfter=2);let H=/\r?\n|\r|\0/g,V=[0],n=[],L,M=-1;for(;L=H.exec(i.buffer);)n.push(L.index),V.push(L.index+L[0].length),i.position<=L.index&&M<0&&(M=V.length-2);M<0&&(M=V.length-1);let u="",f=Math.min(i.line+o.linesAfter,n.length).toString().length,E=o.maxLength-(o.indent+f+3);for(let B=1;B<=o.linesBefore&&!(M-B<0);B++){let K=e(i.buffer,V[M-B],n[M-B],i.position-(V[M]-V[M-B]),E);u=r.repeat(" ",o.indent)+t((i.line-B+1).toString(),f)+" | "+K.str+`
`+u}let S=e(i.buffer,V[M],n[M],i.position,E);u+=r.repeat(" ",o.indent)+t((i.line+1).toString(),f)+" | "+S.str+`
`,u+=r.repeat("-",o.indent+f+3+S.pos)+`^
`;for(let B=1;B<=o.linesAfter&&!(M+B>=n.length);B++){let K=e(i.buffer,V[M+B],n[M+B],i.position-(V[M]-V[M+B]),E);u+=r.repeat(" ",o.indent)+t((i.line+B+1).toString(),f)+" | "+K.str+`
`}return u.replace(/\n$/,"")}return To=C,To}function I5(){if(Ec)return Ro;Ec=1;let r=s6(),e=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],t=["scalar","sequence","mapping"];function C(o){let H={};return o!==null&&Object.keys(o).forEach(function(V){o[V].forEach(function(n){H[String(n)]=V})}),H}function i(o,H){if(H=H||{},Object.keys(H).forEach(function(V){if(e.indexOf(V)===-1)throw new r('Unknown option "'+V+'" is met in definition of "'+o+'" YAML type.')}),this.options=H,this.tag=o,this.kind=H.kind||null,this.resolve=H.resolve||function(){return!0},this.construct=H.construct||function(V){return V},this.instanceOf=H.instanceOf||null,this.predicate=H.predicate||null,this.represent=H.represent||null,this.representName=H.representName||null,this.defaultStyle=H.defaultStyle||null,this.multi=H.multi||!1,this.styleAliases=C(H.styleAliases||null),t.indexOf(this.kind)===-1)throw new r('Unknown kind "'+this.kind+'" is specified for "'+o+'" YAML type.')}return Ro=i,Ro}function td(){if(Tc)return Po;Tc=1;let r=s6(),e=I5();function t(o,H){let V=[];return o[H].forEach(function(n){let L=V.length;V.forEach(function(M,u){M.tag===n.tag&&M.kind===n.kind&&M.multi===n.multi&&(L=u)}),V[L]=n}),V}function C(){let o={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}};function H(V){V.multi?(o.multi[V.kind].push(V),o.multi.fallback.push(V)):o[V.kind][V.tag]=o.fallback[V.tag]=V}for(let V=0,n=arguments.length;V<n;V+=1)arguments[V].forEach(H);return o}function i(o){return this.extend(o)}return i.prototype.extend=function(H){let V=[],n=[];if(H instanceof e)n.push(H);else if(Array.isArray(H))n=n.concat(H);else if(H&&(Array.isArray(H.implicit)||Array.isArray(H.explicit)))H.implicit&&(V=V.concat(H.implicit)),H.explicit&&(n=n.concat(H.explicit));else throw new r("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");V.forEach(function(M){if(!(M instanceof e))throw new r("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(M.loadKind&&M.loadKind!=="scalar")throw new r("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(M.multi)throw new r("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),n.forEach(function(M){if(!(M instanceof e))throw new r("Specified list of YAML types (or a single Type object) contains a non-Type object.")});let L=Object.create(i.prototype);return L.implicit=(this.implicit||[]).concat(V),L.explicit=(this.explicit||[]).concat(n),L.compiledImplicit=t(L,"implicit"),L.compiledExplicit=t(L,"explicit"),L.compiledTypeMap=C(L.compiledImplicit,L.compiledExplicit),L},Po=i,Po}function rd(){if(Rc)return Bo;Rc=1;let r=I5();return Bo=new r("tag:yaml.org,2002:str",{kind:"scalar",construct:function(e){return e!==null?e:""}}),Bo}function Cd(){if(Pc)return $o;Pc=1;let r=I5();return $o=new r("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(e){return e!==null?e:[]}}),$o}function id(){if(Bc)return Io;Bc=1;let r=I5();return Io=new r("tag:yaml.org,2002:map",{kind:"mapping",construct:function(e){return e!==null?e:{}}}),Io}function od(){if($c)return Do;$c=1;let r=td();return Do=new r({explicit:[rd(),Cd(),id()]}),Do}function Hd(){if(Ic)return No;Ic=1;let r=I5();function e(i){if(i===null)return!0;let o=i.length;return o===1&&i==="~"||o===4&&(i==="null"||i==="Null"||i==="NULL")}function t(){return null}function C(i){return i===null}return No=new r("tag:yaml.org,2002:null",{kind:"scalar",resolve:e,construct:t,predicate:C,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"}),No}function ad(){if(Dc)return Fo;Dc=1;let r=I5();function e(i){if(i===null)return!1;let o=i.length;return o===4&&(i==="true"||i==="True"||i==="TRUE")||o===5&&(i==="false"||i==="False"||i==="FALSE")}function t(i){return i==="true"||i==="True"||i==="TRUE"}function C(i){return Object.prototype.toString.call(i)==="[object Boolean]"}return Fo=new r("tag:yaml.org,2002:bool",{kind:"scalar",resolve:e,construct:t,predicate:C,represent:{lowercase:function(i){return i?"true":"false"},uppercase:function(i){return i?"TRUE":"FALSE"},camelcase:function(i){return i?"True":"False"}},defaultStyle:"lowercase"}),Fo}function Vd(){if(Nc)return zo;Nc=1;let r=L6(),e=I5();function t(L){return L>=48&&L<=57||L>=65&&L<=70||L>=97&&L<=102}function C(L){return L>=48&&L<=55}function i(L){return L>=48&&L<=57}function o(L){if(L===null)return!1;let M=L.length,u=0,f=!1;if(!M)return!1;let E=L[u];if((E==="-"||E==="+")&&(E=L[++u]),E==="0"){if(u+1===M)return!0;if(E=L[++u],E==="b"){for(u++;u<M;u++){if(E=L[u],E!=="0"&&E!=="1")return!1;f=!0}return f&&isFinite(H(L))}if(E==="x"){for(u++;u<M;u++){if(!t(L.charCodeAt(u)))return!1;f=!0}return f&&isFinite(H(L))}if(E==="o"){for(u++;u<M;u++){if(!C(L.charCodeAt(u)))return!1;f=!0}return f&&isFinite(H(L))}}for(;u<M;u++){if(!i(L.charCodeAt(u)))return!1;f=!0}return f?isFinite(H(L)):!1}function H(L){let M=L,u=1,f=M[0];if((f==="-"||f==="+")&&(f==="-"&&(u=-1),M=M.slice(1),f=M[0]),M==="0")return 0;if(f==="0"){if(M[1]==="b")return u*parseInt(M.slice(2),2);if(M[1]==="x")return u*parseInt(M.slice(2),16);if(M[1]==="o")return u*parseInt(M.slice(2),8)}return u*parseInt(M,10)}function V(L){return H(L)}function n(L){return Object.prototype.toString.call(L)==="[object Number]"&&L%1===0&&!r.isNegativeZero(L)}return zo=new e("tag:yaml.org,2002:int",{kind:"scalar",resolve:o,construct:V,predicate:n,represent:{binary:function(L){return L>=0?"0b"+L.toString(2):"-0b"+L.toString(2).slice(1)},octal:function(L){return L>=0?"0o"+L.toString(8):"-0o"+L.toString(8).slice(1)},decimal:function(L){return L.toString(10)},hexadecimal:function(L){return L>=0?"0x"+L.toString(16).toUpperCase():"-0x"+L.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),zo}function nd(){if(Fc)return Uo;Fc=1;let r=L6(),e=I5(),t=new RegExp("^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"),C=new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function i(L){return L===null||!t.test(L)?!1:isFinite(parseFloat(L,10))?!0:C.test(L)}function o(L){let M=L.toLowerCase(),u=M[0]==="-"?-1:1;return"+-".indexOf(M[0])>=0&&(M=M.slice(1)),M===".inf"?u===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:M===".nan"?NaN:u*parseFloat(M,10)}let H=/^[-+]?[0-9]+e/;function V(L,M){if(isNaN(L))switch(M){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===L)switch(M){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===L)switch(M){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(r.isNegativeZero(L))return"-0.0";let u=L.toString(10);return H.test(u)?u.replace("e",".e"):u}function n(L){return Object.prototype.toString.call(L)==="[object Number]"&&(L%1!==0||r.isNegativeZero(L))}return Uo=new e("tag:yaml.org,2002:float",{kind:"scalar",resolve:i,construct:o,predicate:n,represent:V,defaultStyle:"lowercase"}),Uo}function Ld(){return zc||(zc=1,Go=od().extend({implicit:[Hd(),ad(),Vd(),nd()]})),Go}function sd(){return Uc||(Uc=1,Wo=Ld()),Wo}function ld(){if(Gc)return jo;Gc=1;let r=I5(),e=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),t=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function C(H){return H===null?!1:e.exec(H)!==null||t.exec(H)!==null}function i(H){let V=0,n=null,L=e.exec(H);if(L===null&&(L=t.exec(H)),L===null)throw new Error("Date resolve error");let M=+L[1],u=+L[2]-1,f=+L[3];if(!L[4])return new Date(Date.UTC(M,u,f));let E=+L[4],S=+L[5],B=+L[6];if(L[7]){for(V=L[7].slice(0,3);V.length<3;)V+="0";V=+V}if(L[9]){let G=+L[10],I=+(L[11]||0);n=(G*60+I)*6e4,L[9]==="-"&&(n=-n)}let K=new Date(Date.UTC(M,u,f,E,S,B,V));return n&&K.setTime(K.getTime()-n),K}function o(H){return H.toISOString()}return jo=new r("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:C,construct:i,instanceOf:Date,represent:o}),jo}function Md(){if(Wc)return Ko;Wc=1;let r=I5();function e(t){return t==="<<"||t===null}return Ko=new r("tag:yaml.org,2002:merge",{kind:"scalar",resolve:e}),Ko}function cd(){if(jc)return Yo;jc=1;let r=I5(),e=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function t(H){if(H===null)return!1;let V=0,n=H.length,L=e;for(let M=0;M<n;M++){let u=L.indexOf(H.charAt(M));if(!(u>64)){if(u<0)return!1;V+=6}}return V%8===0}function C(H){let V=H.replace(/[\r\n=]/g,""),n=V.length,L=e,M=0,u=[];for(let E=0;E<n;E++)E%4===0&&E&&(u.push(M>>16&255),u.push(M>>8&255),u.push(M&255)),M=M<<6|L.indexOf(V.charAt(E));let f=n%4*6;return f===0?(u.push(M>>16&255),u.push(M>>8&255),u.push(M&255)):f===18?(u.push(M>>10&255),u.push(M>>2&255)):f===12&&u.push(M>>4&255),new Uint8Array(u)}function i(H){let V="",n=0,L=H.length,M=e;for(let f=0;f<L;f++)f%3===0&&f&&(V+=M[n>>18&63],V+=M[n>>12&63],V+=M[n>>6&63],V+=M[n&63]),n=(n<<8)+H[f];let u=L%3;return u===0?(V+=M[n>>18&63],V+=M[n>>12&63],V+=M[n>>6&63],V+=M[n&63]):u===2?(V+=M[n>>10&63],V+=M[n>>4&63],V+=M[n<<2&63],V+=M[64]):u===1&&(V+=M[n>>2&63],V+=M[n<<4&63],V+=M[64],V+=M[64]),V}function o(H){return Object.prototype.toString.call(H)==="[object Uint8Array]"}return Yo=new r("tag:yaml.org,2002:binary",{kind:"scalar",resolve:t,construct:C,predicate:o,represent:i}),Yo}function dd(){if(Kc)return qo;Kc=1;let r=I5(),e=Object.prototype.hasOwnProperty,t=Object.prototype.toString;function C(o){if(o===null)return!0;let H={},V=o;for(let n=0,L=V.length;n<L;n+=1){let M=V[n],u=!1;if(t.call(M)!=="[object Object]")return!1;let f;for(f in M)if(e.call(M,f))if(!u)u=!0;else return!1;if(!u||e.call(H,f))return!1;Object.defineProperty(H,f,{value:!0})}return!0}function i(o){return o!==null?o:[]}return qo=new r("tag:yaml.org,2002:omap",{kind:"sequence",resolve:C,construct:i}),qo}function pd(){if(Yc)return Xo;Yc=1;let r=I5(),e=Object.prototype.toString;function t(i){if(i===null)return!0;let o=i,H=new Array(o.length);for(let V=0,n=o.length;V<n;V+=1){let L=o[V];if(e.call(L)!=="[object Object]")return!1;let M=Object.keys(L);if(M.length!==1)return!1;H[V]=[M[0],L[M[0]]]}return!0}function C(i){if(i===null)return[];let o=i,H=new Array(o.length);for(let V=0,n=o.length;V<n;V+=1){let L=o[V],M=Object.keys(L);H[V]=[M[0],L[M[0]]]}return H}return Xo=new r("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:t,construct:C}),Xo}function md(){if(qc)return Qo;qc=1;let r=I5(),e=Object.prototype.hasOwnProperty;function t(i){if(i===null)return!0;let o=i;for(let H in o)if(e.call(o,H)&&o[H]!==null)return!1;return!0}function C(i){return i!==null?i:{}}return Qo=new r("tag:yaml.org,2002:set",{kind:"mapping",resolve:t,construct:C}),Qo}function tH(){return Xc||(Xc=1,Jo=sd().extend({implicit:[ld(),Md()],explicit:[cd(),dd(),pd(),md()]})),Jo}function Ib(){if(Qc)return Ie;Qc=1;let r=L6(),e=s6(),t=$b(),C=tH(),i=Object.prototype.hasOwnProperty,o=1,H=2,V=3,n=4,L=1,M=2,u=3,f=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,E=/[\x85\u2028\u2029]/,S=/[,\[\]{}]/,B=/^(?:!|!!|![0-9A-Za-z-]+!)$/,K=/^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;function G(a){return Object.prototype.toString.call(a)}function I(a){return a===10||a===13}function C1(a){return a===9||a===32}function y(a){return a===9||a===32||a===10||a===13}function N(a){return a===44||a===91||a===93||a===123||a===125}function v(a){if(a>=48&&a<=57)return a-48;let R=a|32;return R>=97&&R<=102?R-97+10:-1}function _(a){return a===120?2:a===117?4:a===85?8:0}function h(a){return a>=48&&a<=57?a-48:-1}function T(a){switch(a){case 48:return"\0";case 97:return"\x07";case 98:return"\b";case 116:return"	";case 9:return"	";case 110:return`
`;case 118:return"\v";case 102:return"\f";case 114:return"\r";case 101:return"\x1B";case 32:return" ";case 34:return'"';case 47:return"/";case 92:return"\\";case 78:return"\x85";case 95:return"\xA0";case 76:return"\u2028";case 80:return"\u2029";default:return""}}function D(a){return a<=65535?String.fromCharCode(a):String.fromCharCode((a-65536>>10)+55296,(a-65536&1023)+56320)}function f1(a,R,X){R==="__proto__"?Object.defineProperty(a,R,{configurable:!0,enumerable:!0,writable:!0,value:X}):a[R]=X}let S1=new Array(256),y1=new Array(256);for(let a=0;a<256;a++)S1[a]=T(a)?1:0,y1[a]=T(a);function l1(a,R){this.input=a,this.filename=R.filename||null,this.schema=R.schema||C,this.onWarning=R.onWarning||null,this.legacy=R.legacy||!1,this.json=R.json||!1,this.listener=R.listener||null,this.maxDepth=typeof R.maxDepth=="number"?R.maxDepth:100,this.maxTotalMergeKeys=typeof R.maxTotalMergeKeys=="number"?R.maxTotalMergeKeys:1e4,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=a.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.depth=0,this.totalMergeKeys=0,this.firstTabInLine=-1,this.documents=[],this.anchorMapTransactions=[]}function H2(a,R){let X={name:a.filename,buffer:a.input.slice(0,-1),position:a.position,line:a.line,column:a.position-a.lineStart};return X.snippet=t(X),new e(R,X)}function M1(a,R){throw H2(a,R)}function r2(a,R){a.onWarning&&a.onWarning.call(null,H2(a,R))}function U1(a,R,X){let J=a.anchorMapTransactions;if(J.length!==0){let W=J[J.length-1];i.call(W,R)||(W[R]={existed:i.call(a.anchorMap,R),value:a.anchorMap[R]})}a.anchorMap[R]=X}function C5(a){a.anchorMapTransactions.push(Object.create(null))}function P5(a){let R=a.anchorMapTransactions.pop(),X=a.anchorMapTransactions;if(X.length===0)return;let J=X[X.length-1],W=Object.keys(R);for(let l=0,$=W.length;l<$;l+=1){let U=W[l];i.call(J,U)||(J[U]=R[U])}}function i5(a){let R=a.anchorMapTransactions.pop(),X=Object.keys(R);for(let J=X.length-1;J>=0;J-=1){let W=R[X[J]];W.existed?a.anchorMap[X[J]]=W.value:delete a.anchorMap[X[J]]}}function k5(a){return{position:a.position,line:a.line,lineStart:a.lineStart,lineIndent:a.lineIndent,firstTabInLine:a.firstTabInLine,tag:a.tag,anchor:a.anchor,kind:a.kind,result:a.result}}function x5(a,R){a.position=R.position,a.line=R.line,a.lineStart=R.lineStart,a.lineIndent=R.lineIndent,a.firstTabInLine=R.firstTabInLine,a.tag=R.tag,a.anchor=R.anchor,a.kind=R.kind,a.result=R.result}let N5={YAML:function(R,X,J){R.version!==null&&M1(R,"duplication of %YAML directive"),J.length!==1&&M1(R,"YAML directive accepts exactly one argument");let W=/^([0-9]+)\.([0-9]+)$/.exec(J[0]);W===null&&M1(R,"ill-formed argument of the YAML directive");let l=parseInt(W[1],10),$=parseInt(W[2],10);l!==1&&M1(R,"unacceptable YAML version of the document"),R.version=J[0],R.checkLineBreaks=$<2,$!==1&&$!==2&&r2(R,"unsupported YAML version of the document")},TAG:function(R,X,J){let W;J.length!==2&&M1(R,"TAG directive accepts exactly two arguments");let l=J[0];W=J[1],B.test(l)||M1(R,"ill-formed tag handle (first argument) of the TAG directive"),i.call(R.tagMap,l)&&M1(R,'there is a previously declared suffix for "'+l+'" tag handle'),K.test(W)||M1(R,"ill-formed tag prefix (second argument) of the TAG directive");try{W=decodeURIComponent(W)}catch{M1(R,"tag prefix is malformed: "+W)}R.tagMap[l]=W}};function o5(a,R,X,J){if(R<X){let W=a.input.slice(R,X);if(J)for(let l=0,$=W.length;l<$;l+=1){let U=W.charCodeAt(l);U===9||U>=32&&U<=1114111||M1(a,"expected valid JSON character")}else f.test(W)&&M1(a,"the stream contains non-printable characters");a.result+=W}}function H1(a){a.totalMergeKeys++,a.maxTotalMergeKeys!==-1&&a.totalMergeKeys>a.maxTotalMergeKeys&&M1(a,"merge keys exceeded maxTotalMergeKeys ("+a.maxTotalMergeKeys+")")}function m(a,R,X,J){r.isObject(X)||M1(a,"cannot merge mappings; the provided source object is unacceptable"),H1(a);let W=Object.keys(X);for(let l=0,$=W.length;l<$;l+=1){let U=W[l];H1(a),i.call(R,U)||(f1(R,U,X[U]),J[U]=!0)}}function g(a,R,X,J,W,l,$,U,r1){if(Array.isArray(W)){W=Array.prototype.slice.call(W);for(let o1=0,n1=W.length;o1<n1;o1+=1)Array.isArray(W[o1])&&M1(a,"nested arrays are not supported inside keys"),typeof W=="object"&&G(W[o1])==="[object Object]"&&(W[o1]="[object Object]")}if(typeof W=="object"&&G(W)==="[object Object]"&&(W="[object Object]"),W=String(W),R===null&&(R={}),J==="tag:yaml.org,2002:merge")if(Array.isArray(l)){l.length>100&&M1(a,"abnormal merge sequence size");for(let o1=0,n1=l.length;o1<n1;o1+=1)m(a,R,l[o1],X)}else m(a,R,l,X);else!a.json&&!i.call(X,W)&&i.call(R,W)&&(a.line=$||a.line,a.lineStart=U||a.lineStart,a.position=r1||a.position,M1(a,"duplicated mapping key")),f1(R,W,l),delete X[W];return R}function Z(a){let R=a.input.charCodeAt(a.position);R===10?a.position++:R===13?(a.position++,a.input.charCodeAt(a.position)===10&&a.position++):M1(a,"a line break is expected"),a.line+=1,a.lineStart=a.position,a.firstTabInLine=-1}function q(a,R,X){let J=0,W=a.input.charCodeAt(a.position);for(;W!==0;){for(;C1(W);)W===9&&a.firstTabInLine===-1&&(a.firstTabInLine=a.position),W=a.input.charCodeAt(++a.position);if(R&&W===35)do W=a.input.charCodeAt(++a.position);while(W!==10&&W!==13&&W!==0);if(I(W))for(Z(a),W=a.input.charCodeAt(a.position),J++,a.lineIndent=0;W===32;)a.lineIndent++,W=a.input.charCodeAt(++a.position);else break}return X!==-1&&J!==0&&a.lineIndent<X&&r2(a,"deficient indentation"),J}function t1(a){let R=a.position,X=a.input.charCodeAt(R);return!!((X===45||X===46)&&X===a.input.charCodeAt(R+1)&&X===a.input.charCodeAt(R+2)&&(R+=3,X=a.input.charCodeAt(R),X===0||y(X)))}function u1(a,R){R===1?a.result+=" ":R>1&&(a.result+=r.repeat(`
`,R-1))}function j1(a,R,X){let J,W,l,$,U,r1,o1=a.kind,n1=a.result,Y=a.input.charCodeAt(a.position);if(y(Y)||N(Y)||Y===35||Y===38||Y===42||Y===33||Y===124||Y===62||Y===39||Y===34||Y===37||Y===64||Y===96)return!1;if(Y===63||Y===45){let d1=a.input.charCodeAt(a.position+1);if(y(d1)||X&&N(d1))return!1}for(a.kind="scalar",a.result="",J=W=a.position,l=!1;Y!==0;){if(Y===58){let d1=a.input.charCodeAt(a.position+1);if(y(d1)||X&&N(d1))break}else if(Y===35){let d1=a.input.charCodeAt(a.position-1);if(y(d1))break}else{if(a.position===a.lineStart&&t1(a)||X&&N(Y))break;if(I(Y))if($=a.line,U=a.lineStart,r1=a.lineIndent,q(a,!1,-1),a.lineIndent>=R){l=!0,Y=a.input.charCodeAt(a.position);continue}else{a.position=W,a.line=$,a.lineStart=U,a.lineIndent=r1;break}}l&&(o5(a,J,W,!1),u1(a,a.line-$),J=W=a.position,l=!1),C1(Y)||(W=a.position+1),Y=a.input.charCodeAt(++a.position)}return o5(a,J,W,!1),a.result?!0:(a.kind=o1,a.result=n1,!1)}function u2(a,R){let X,J,W=a.input.charCodeAt(a.position);if(W!==39)return!1;for(a.kind="scalar",a.result="",a.position++,X=J=a.position;(W=a.input.charCodeAt(a.position))!==0;)if(W===39)if(o5(a,X,a.position,!0),W=a.input.charCodeAt(++a.position),W===39)X=a.position,a.position++,J=a.position;else return!0;else I(W)?(o5(a,X,J,!0),u1(a,q(a,!1,R)),X=J=a.position):a.position===a.lineStart&&t1(a)?M1(a,"unexpected end of the document within a single quoted scalar"):(a.position++,C1(W)||(J=a.position));M1(a,"unexpected end of the stream within a single quoted scalar")}function A2(a,R){let X,J,W,l=a.input.charCodeAt(a.position);if(l!==34)return!1;for(a.kind="scalar",a.result="",a.position++,X=J=a.position;(l=a.input.charCodeAt(a.position))!==0;){if(l===34)return o5(a,X,a.position,!0),a.position++,!0;if(l===92){if(o5(a,X,a.position,!0),l=a.input.charCodeAt(++a.position),I(l))q(a,!1,R);else if(l<256&&S1[l])a.result+=y1[l],a.position++;else if((W=_(l))>0){let $=W,U=0;for(;$>0;$--)l=a.input.charCodeAt(++a.position),(W=v(l))>=0?U=(U<<4)+W:M1(a,"expected hexadecimal character");a.result+=D(U),a.position++}else M1(a,"unknown escape sequence");X=J=a.position}else I(l)?(o5(a,X,J,!0),u1(a,q(a,!1,R)),X=J=a.position):a.position===a.lineStart&&t1(a)?M1(a,"unexpected end of the document within a double quoted scalar"):(a.position++,C1(l)||(J=a.position))}M1(a,"unexpected end of the stream within a double quoted scalar")}function z2(a,R){let X=!0,J,W,l,$=a.tag,U,r1=a.anchor,o1,n1,Y,d1,b1=Object.create(null),B1,I1,K1,J1=a.input.charCodeAt(a.position);if(J1===91)o1=93,d1=!1,U=[];else if(J1===123)o1=125,d1=!0,U={};else return!1;for(a.anchor!==null&&U1(a,a.anchor,U),J1=a.input.charCodeAt(++a.position);J1!==0;){if(q(a,!0,R),J1=a.input.charCodeAt(a.position),J1===o1)return a.position++,a.tag=$,a.anchor=r1,a.kind=d1?"mapping":"sequence",a.result=U,!0;if(X?J1===44&&M1(a,"expected the node content, but found ','"):M1(a,"missed comma between flow collection entries"),I1=B1=K1=null,n1=Y=!1,J1===63){let Z0=a.input.charCodeAt(a.position+1);y(Z0)&&(n1=Y=!0,a.position++,q(a,!0,R))}J=a.line,W=a.lineStart,l=a.position,y0(a,R,o,!1,!0),I1=a.tag,B1=a.result,q(a,!0,R),J1=a.input.charCodeAt(a.position),(Y||a.line===J)&&J1===58&&(n1=!0,J1=a.input.charCodeAt(++a.position),q(a,!0,R),y0(a,R,o,!1,!0),K1=a.result),d1?g(a,U,b1,I1,B1,K1,J,W,l):n1?U.push(g(a,null,b1,I1,B1,K1,J,W,l)):U.push(B1),q(a,!0,R),J1=a.input.charCodeAt(a.position),J1===44?(X=!0,J1=a.input.charCodeAt(++a.position)):X=!1}M1(a,"unexpected end of the stream within a flow collection")}function P2(a,R){let X,J=L,W=!1,l=!1,$=R,U=0,r1=!1,o1,n1=a.input.charCodeAt(a.position);if(n1===124)X=!1;else if(n1===62)X=!0;else return!1;for(a.kind="scalar",a.result="";n1!==0;)if(n1=a.input.charCodeAt(++a.position),n1===43||n1===45)L===J?J=n1===43?u:M:M1(a,"repeat of a chomping mode identifier");else if((o1=h(n1))>=0)o1===0?M1(a,"bad explicit indentation width of a block scalar; it cannot be less than one"):l?M1(a,"repeat of an indentation width identifier"):($=R+o1-1,l=!0);else break;if(C1(n1)){do n1=a.input.charCodeAt(++a.position);while(C1(n1));if(n1===35)do n1=a.input.charCodeAt(++a.position);while(!I(n1)&&n1!==0)}for(;n1!==0;){for(Z(a),a.lineIndent=0,n1=a.input.charCodeAt(a.position);(!l||a.lineIndent<$)&&n1===32;)a.lineIndent++,n1=a.input.charCodeAt(++a.position);if(!l&&a.lineIndent>$&&($=a.lineIndent),I(n1)){U++;continue}if(!l&&$===0&&M1(a,"missing indentation for block scalar"),a.lineIndent<$){J===u?a.result+=r.repeat(`
`,W?1+U:U):J===L&&W&&(a.result+=`
`);break}X?C1(n1)?(r1=!0,a.result+=r.repeat(`
`,W?1+U:U)):r1?(r1=!1,a.result+=r.repeat(`
`,U+1)):U===0?W&&(a.result+=" "):a.result+=r.repeat(`
`,U):a.result+=r.repeat(`
`,W?1+U:U),W=!0,l=!0,U=0;let Y=a.position;for(;!I(n1)&&n1!==0;)n1=a.input.charCodeAt(++a.position);o5(a,Y,a.position,!1)}return!0}function X2(a,R){let X=a.tag,J=a.anchor,W=[],l=!1;if(a.firstTabInLine!==-1)return!1;a.anchor!==null&&U1(a,a.anchor,W);let $=a.input.charCodeAt(a.position);for(;$!==0&&(a.firstTabInLine!==-1&&(a.position=a.firstTabInLine,M1(a,"tab characters must not be used in indentation")),$===45);){let U=a.input.charCodeAt(a.position+1);if(!y(U))break;if(l=!0,a.position++,q(a,!0,-1)&&a.lineIndent<=R){W.push(null),$=a.input.charCodeAt(a.position);continue}let r1=a.line;if(y0(a,R,V,!1,!0),W.push(a.result),q(a,!0,-1),$=a.input.charCodeAt(a.position),(a.line===r1||a.lineIndent>R)&&$!==0)M1(a,"bad indentation of a sequence entry");else if(a.lineIndent<R)break}return l?(a.tag=X,a.anchor=J,a.kind="sequence",a.result=W,!0):!1}function k2(a,R,X){let J,W,l,$,U=a.tag,r1=a.anchor,o1={},n1=Object.create(null),Y=null,d1=null,b1=null,B1=!1,I1=!1;if(a.firstTabInLine!==-1)return!1;a.anchor!==null&&U1(a,a.anchor,o1);let K1=a.input.charCodeAt(a.position);for(;K1!==0;){!B1&&a.firstTabInLine!==-1&&(a.position=a.firstTabInLine,M1(a,"tab characters must not be used in indentation"));let J1=a.input.charCodeAt(a.position+1),Z0=a.line;if((K1===63||K1===58)&&y(J1))K1===63?(B1&&(g(a,o1,n1,Y,d1,null,W,l,$),Y=d1=b1=null),I1=!0,B1=!0,J=!0):B1?(B1=!1,J=!0):M1(a,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),a.position+=1,K1=J1;else{if(W=a.line,l=a.lineStart,$=a.position,!y0(a,X,H,!1,!0))break;if(a.line===Z0){for(K1=a.input.charCodeAt(a.position);C1(K1);)K1=a.input.charCodeAt(++a.position);if(K1===58)K1=a.input.charCodeAt(++a.position),y(K1)||M1(a,"a whitespace character is expected after the key-value separator within a block mapping"),B1&&(g(a,o1,n1,Y,d1,null,W,l,$),Y=d1=b1=null),I1=!0,B1=!1,J=!1,Y=a.tag,d1=a.result;else if(I1)M1(a,"can not read an implicit mapping pair; a colon is missed");else return a.tag=U,a.anchor=r1,!0}else if(I1)M1(a,"can not read a block mapping entry; a multiline key may not be an implicit key");else return a.tag=U,a.anchor=r1,!0}if((a.line===Z0||a.lineIndent>R)&&(B1&&(W=a.line,l=a.lineStart,$=a.position),y0(a,R,n,!0,J)&&(B1?d1=a.result:b1=a.result),B1||(g(a,o1,n1,Y,d1,b1,W,l,$),Y=d1=b1=null),q(a,!0,-1),K1=a.input.charCodeAt(a.position)),(a.line===Z0||a.lineIndent>R)&&K1!==0)M1(a,"bad indentation of a mapping entry");else if(a.lineIndent<R)break}return B1&&g(a,o1,n1,Y,d1,null,W,l,$),I1&&(a.tag=U,a.anchor=r1,a.kind="mapping",a.result=o1),I1}function L2(a){let R=!1,X=!1,J,W,l=a.input.charCodeAt(a.position);if(l!==33)return!1;a.tag!==null&&M1(a,"duplication of a tag property"),l=a.input.charCodeAt(++a.position),l===60?(R=!0,l=a.input.charCodeAt(++a.position)):l===33?(X=!0,J="!!",l=a.input.charCodeAt(++a.position)):J="!";let $=a.position;if(R){do l=a.input.charCodeAt(++a.position);while(l!==0&&l!==62);a.position<a.length?(W=a.input.slice($,a.position),l=a.input.charCodeAt(++a.position)):M1(a,"unexpected end of the stream within a verbatim tag")}else{for(;l!==0&&!y(l);)l===33&&(X?M1(a,"tag suffix cannot contain exclamation marks"):(J=a.input.slice($-1,a.position+1),B.test(J)||M1(a,"named tag handle cannot contain such characters"),X=!0,$=a.position+1)),l=a.input.charCodeAt(++a.position);W=a.input.slice($,a.position),S.test(W)&&M1(a,"tag suffix cannot contain flow indicator characters")}W&&!K.test(W)&&M1(a,"tag name cannot contain such characters: "+W);try{W=decodeURIComponent(W)}catch{M1(a,"tag name is malformed: "+W)}return R?a.tag=W:i.call(a.tagMap,J)?a.tag=a.tagMap[J]+W:J==="!"?a.tag="!"+W:J==="!!"?a.tag="tag:yaml.org,2002:"+W:M1(a,'undeclared tag handle "'+J+'"'),!0}function Q5(a){let R=a.input.charCodeAt(a.position);if(R!==38)return!1;a.anchor!==null&&M1(a,"duplication of an anchor property"),R=a.input.charCodeAt(++a.position);let X=a.position;for(;R!==0&&!y(R)&&!N(R);)R=a.input.charCodeAt(++a.position);return a.position===X&&M1(a,"name of an anchor node must contain at least one character"),a.anchor=a.input.slice(X,a.position),!0}function i3(a){let R=a.input.charCodeAt(a.position);if(R!==42)return!1;R=a.input.charCodeAt(++a.position);let X=a.position;for(;R!==0&&!y(R)&&!N(R);)R=a.input.charCodeAt(++a.position);a.position===X&&M1(a,"name of an alias node must contain at least one character");let J=a.input.slice(X,a.position);return i.call(a.anchorMap,J)||M1(a,'unidentified alias "'+J+'"'),a.result=a.anchorMap[J],q(a,!0,-1),!0}function O4(a,R,X,J){let W=k5(a);return C5(a),x5(a,R),a.tag=null,a.anchor=null,a.kind=null,a.result=null,k2(a,X,J)&&a.kind==="mapping"?(P5(a),!0):(i5(a),x5(a,W),!1)}function y0(a,R,X,J,W){let l,$,U=1,r1=!1,o1=!1,n1=null,Y,d1,b1;a.depth>=a.maxDepth&&M1(a,"nesting exceeded maxDepth ("+a.maxDepth+")"),a.depth+=1,a.listener!==null&&a.listener("open",a),a.tag=null,a.anchor=null,a.kind=null,a.result=null;let B1=l=$=n===X||V===X;if(J&&q(a,!0,-1)&&(r1=!0,a.lineIndent>R?U=1:a.lineIndent===R?U=0:a.lineIndent<R&&(U=-1)),U===1)for(;;){let I1=a.input.charCodeAt(a.position),K1=k5(a);if(r1&&(I1===33&&a.tag!==null||I1===38&&a.anchor!==null)||!L2(a)&&!Q5(a))break;n1===null&&(n1=K1),q(a,!0,-1)?(r1=!0,$=B1,a.lineIndent>R?U=1:a.lineIndent===R?U=0:a.lineIndent<R&&(U=-1)):$=!1}if($&&($=r1||W),U===1||n===X)if(o===X||H===X?d1=R:d1=R+1,b1=a.position-a.lineStart,U===1)if($&&(X2(a,b1)||k2(a,b1,d1))||z2(a,d1))o1=!0;else{let I1=a.input.charCodeAt(a.position);n1!==null&&B1&&!$&&I1!==124&&I1!==62&&O4(a,n1,n1.position-n1.lineStart,d1)||l&&P2(a,d1)||u2(a,d1)||A2(a,d1)?o1=!0:i3(a)?(o1=!0,(a.tag!==null||a.anchor!==null)&&M1(a,"alias node should not have any properties")):j1(a,d1,o===X)&&(o1=!0,a.tag===null&&(a.tag="?")),a.anchor!==null&&U1(a,a.anchor,a.result)}else U===0&&(o1=$&&X2(a,b1));if(a.tag===null)a.anchor!==null&&U1(a,a.anchor,a.result);else if(a.tag==="?"){a.result!==null&&a.kind!=="scalar"&&M1(a,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+a.kind+'"');for(let I1=0,K1=a.implicitTypes.length;I1<K1;I1+=1)if(Y=a.implicitTypes[I1],Y.resolve(a.result)){a.result=Y.construct(a.result),a.tag=Y.tag,a.anchor!==null&&U1(a,a.anchor,a.result);break}}else if(a.tag!=="!"){if(i.call(a.typeMap[a.kind||"fallback"],a.tag))Y=a.typeMap[a.kind||"fallback"][a.tag];else{Y=null;let I1=a.typeMap.multi[a.kind||"fallback"];for(let K1=0,J1=I1.length;K1<J1;K1+=1)if(a.tag.slice(0,I1[K1].tag.length)===I1[K1].tag){Y=I1[K1];break}}Y||M1(a,"unknown tag !<"+a.tag+">"),a.result!==null&&Y.kind!==a.kind&&M1(a,"unacceptable node kind for !<"+a.tag+'> tag; it should be "'+Y.kind+'", not "'+a.kind+'"'),Y.resolve(a.result,a.tag)?(a.result=Y.construct(a.result,a.tag),a.anchor!==null&&U1(a,a.anchor,a.result)):M1(a,"cannot resolve a node with !<"+a.tag+"> explicit tag")}return a.listener!==null&&a.listener("close",a),a.depth-=1,a.tag!==null||a.anchor!==null||o1}function C9(a){let R=a.position,X=!1,J;for(a.version=null,a.checkLineBreaks=a.legacy,a.tagMap=Object.create(null),a.anchorMap=Object.create(null);(J=a.input.charCodeAt(a.position))!==0&&(q(a,!0,-1),J=a.input.charCodeAt(a.position),!(a.lineIndent>0||J!==37));){X=!0,J=a.input.charCodeAt(++a.position);let W=a.position;for(;J!==0&&!y(J);)J=a.input.charCodeAt(++a.position);let l=a.input.slice(W,a.position),$=[];for(l.length<1&&M1(a,"directive name must not be less than one character in length");J!==0;){for(;C1(J);)J=a.input.charCodeAt(++a.position);if(J===35){do J=a.input.charCodeAt(++a.position);while(J!==0&&!I(J));break}if(I(J))break;for(W=a.position;J!==0&&!y(J);)J=a.input.charCodeAt(++a.position);$.push(a.input.slice(W,a.position))}J!==0&&Z(a),i.call(N5,l)?N5[l](a,l,$):r2(a,'unknown document directive "'+l+'"')}if(q(a,!0,-1),a.lineIndent===0&&a.input.charCodeAt(a.position)===45&&a.input.charCodeAt(a.position+1)===45&&a.input.charCodeAt(a.position+2)===45?(a.position+=3,q(a,!0,-1)):X&&M1(a,"directives end mark is expected"),y0(a,a.lineIndent-1,n,!1,!0),q(a,!0,-1),a.checkLineBreaks&&E.test(a.input.slice(R,a.position))&&r2(a,"non-ASCII line breaks are interpreted as content"),a.documents.push(a.result),a.position===a.lineStart&&t1(a)){a.input.charCodeAt(a.position)===46&&(a.position+=3,q(a,!0,-1));return}a.position<a.length-1&&M1(a,"end of the stream or a document separator is expected")}function o3(a,R){a=String(a),R=R||{},a.length!==0&&(a.charCodeAt(a.length-1)!==10&&a.charCodeAt(a.length-1)!==13&&(a+=`
`),a.charCodeAt(0)===65279&&(a=a.slice(1)));let X=new l1(a,R),J=a.indexOf("\0");for(J!==-1&&(X.position=J,M1(X,"null byte is not allowed in input")),X.input+="\0";X.input.charCodeAt(X.position)===32;)X.lineIndent+=1,X.position+=1;for(;X.position<X.length-1;)C9(X);return X.documents}function E4(a,R,X){R!==null&&typeof R=="object"&&typeof X>"u"&&(X=R,R=null);let J=o3(a,X);if(typeof R!="function")return J;for(let W=0,l=J.length;W<l;W+=1)R(J[W])}function T4(a,R){let X=o3(a,R);if(X.length!==0){if(X.length===1)return X[0];throw new e("expected a single document in the stream, but found more")}}return Ie.loadAll=E4,Ie.load=T4,Ie}function Db(){if(Jc)return eH;Jc=1;let r=L6(),e=s6(),t=tH(),C=Object.prototype.toString,i=Object.prototype.hasOwnProperty,o=65279,H=9,V=10,n=13,L=32,M=33,u=34,f=35,E=37,S=38,B=39,K=42,G=44,I=45,C1=58,y=61,N=62,v=63,_=64,h=91,T=93,D=96,f1=123,S1=124,y1=125,l1={};l1[0]="\\0",l1[7]="\\a",l1[8]="\\b",l1[9]="\\t",l1[10]="\\n",l1[11]="\\v",l1[12]="\\f",l1[13]="\\r",l1[27]="\\e",l1[34]='\\"',l1[92]="\\\\",l1[133]="\\N",l1[160]="\\_",l1[8232]="\\L",l1[8233]="\\P";let H2=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],M1=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function r2(l,$){if($===null)return{};let U={},r1=Object.keys($);for(let o1=0,n1=r1.length;o1<n1;o1+=1){let Y=r1[o1],d1=String($[Y]);Y.slice(0,2)==="!!"&&(Y="tag:yaml.org,2002:"+Y.slice(2));let b1=l.compiledTypeMap.fallback[Y];b1&&i.call(b1.styleAliases,d1)&&(d1=b1.styleAliases[d1]),U[Y]=d1}return U}function U1(l){let $,U,r1=l.toString(16).toUpperCase();if(l<=255)$="x",U=2;else if(l<=65535)$="u",U=4;else if(l<=4294967295)$="U",U=8;else throw new e("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+$+r.repeat("0",U-r1.length)+r1}let C5=1,P5=2;function i5(l){this.schema=l.schema||t,this.indent=Math.max(1,l.indent||2),this.noArrayIndent=l.noArrayIndent||!1,this.skipInvalid=l.skipInvalid||!1,this.flowLevel=r.isNothing(l.flowLevel)?-1:l.flowLevel,this.styleMap=r2(this.schema,l.styles||null),this.sortKeys=l.sortKeys||!1,this.lineWidth=l.lineWidth||80,this.noRefs=l.noRefs||!1,this.noCompatMode=l.noCompatMode||!1,this.condenseFlow=l.condenseFlow||!1,this.quotingType=l.quotingType==='"'?P5:C5,this.forceQuotes=l.forceQuotes||!1,this.replacer=typeof l.replacer=="function"?l.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function k5(l,$){let U=r.repeat(" ",$),r1=0,o1="",n1=l.length;for(;r1<n1;){let Y,d1=l.indexOf(`
`,r1);d1===-1?(Y=l.slice(r1),r1=n1):(Y=l.slice(r1,d1+1),r1=d1+1),Y.length&&Y!==`
`&&(o1+=U),o1+=Y}return o1}function x5(l,$){return`
`+r.repeat(" ",l.indent*$)}function N5(l,$){for(let U=0,r1=l.implicitTypes.length;U<r1;U+=1)if(l.implicitTypes[U].resolve($))return!0;return!1}function o5(l){return l===L||l===H}function H1(l){return l>=32&&l<=126||l>=161&&l<=55295&&l!==8232&&l!==8233||l>=57344&&l<=65533&&l!==o||l>=65536&&l<=1114111}function m(l){return H1(l)&&l!==o&&l!==n&&l!==V}function g(l,$,U){let r1=m(l),o1=r1&&!o5(l);return(U?r1:r1&&l!==G&&l!==h&&l!==T&&l!==f1&&l!==y1)&&l!==f&&!($===C1&&!o1)||m($)&&!o5($)&&l===f||$===C1&&o1}function Z(l){return H1(l)&&l!==o&&!o5(l)&&l!==I&&l!==v&&l!==C1&&l!==G&&l!==h&&l!==T&&l!==f1&&l!==y1&&l!==f&&l!==S&&l!==K&&l!==M&&l!==S1&&l!==y&&l!==N&&l!==B&&l!==u&&l!==E&&l!==_&&l!==D}function q(l){return!o5(l)&&l!==C1}function t1(l,$){let U=l.charCodeAt($),r1;return U>=55296&&U<=56319&&$+1<l.length&&(r1=l.charCodeAt($+1),r1>=56320&&r1<=57343)?(U-55296)*1024+r1-56320+65536:U}function u1(l){return/^\n* /.test(l)}let j1=1,u2=2,A2=3,z2=4,P2=5;function X2(l,$,U,r1,o1,n1,Y,d1){let b1,B1=0,I1=null,K1=!1,J1=!1,Z0=r1!==-1,F3=-1,z3=Z(t1(l,0))&&q(t1(l,l.length-1));if($||Y)for(b1=0;b1<l.length;B1>=65536?b1+=2:b1++){if(B1=t1(l,b1),!H1(B1))return P2;z3=z3&&g(B1,I1,d1),I1=B1}else{for(b1=0;b1<l.length;B1>=65536?b1+=2:b1++){if(B1=t1(l,b1),B1===V)K1=!0,Z0&&(J1=J1||b1-F3-1>r1&&l[F3+1]!==" ",F3=b1);else if(!H1(B1))return P2;z3=z3&&g(B1,I1,d1),I1=B1}J1=J1||Z0&&b1-F3-1>r1&&l[F3+1]!==" "}return!K1&&!J1?z3&&!Y&&!o1(l)?j1:n1===P5?P2:u2:U>9&&u1(l)?P2:Y?n1===P5?P2:u2:J1?z2:A2}function k2(l,$,U,r1,o1){l.dump=(function(){if($.length===0)return l.quotingType===P5?'""':"''";if(!l.noCompatMode&&(H2.indexOf($)!==-1||M1.test($)))return l.quotingType===P5?'"'+$+'"':"'"+$+"'";let n1=l.indent*Math.max(1,U),Y=l.lineWidth===-1?-1:Math.max(Math.min(l.lineWidth,40),l.lineWidth-n1),d1=r1||l.flowLevel>-1&&U>=l.flowLevel;function b1(B1){return N5(l,B1)}switch(X2($,d1,l.indent,Y,b1,l.quotingType,l.forceQuotes&&!r1,o1)){case j1:return $;case u2:return"'"+$.replace(/'/g,"''")+"'";case A2:return"|"+L2($,l.indent)+Q5(k5($,n1));case z2:return">"+L2($,l.indent)+Q5(k5(i3($,Y),n1));case P2:return'"'+y0($)+'"';default:throw new e("impossible error: invalid scalar style")}})()}function L2(l,$){let U=u1(l)?String($):"",r1=l[l.length-1]===`
`,n1=r1&&(l[l.length-2]===`
`||l===`
`)?"+":r1?"":"-";return U+n1+`
`}function Q5(l){return l[l.length-1]===`
`?l.slice(0,-1):l}function i3(l,$){let U=/(\n+)([^\n]*)/g,r1=(function(){let d1=l.indexOf(`
`);return d1=d1!==-1?d1:l.length,U.lastIndex=d1,O4(l.slice(0,d1),$)})(),o1=l[0]===`
`||l[0]===" ",n1,Y;for(;Y=U.exec(l);){let d1=Y[1],b1=Y[2];n1=b1[0]===" ",r1+=d1+(!o1&&!n1&&b1!==""?`
`:"")+O4(b1,$),o1=n1}return r1}function O4(l,$){if(l===""||l[0]===" ")return l;let U=/ [^ ]/g,r1,o1=0,n1,Y=0,d1=0,b1="";for(;r1=U.exec(l);)d1=r1.index,d1-o1>$&&(n1=Y>o1?Y:d1,b1+=`
`+l.slice(o1,n1),o1=n1+1),Y=d1;return b1+=`
`,l.length-o1>$&&Y>o1?b1+=l.slice(o1,Y)+`
`+l.slice(Y+1):b1+=l.slice(o1),b1.slice(1)}function y0(l){let $="",U=0;for(let r1=0;r1<l.length;U>=65536?r1+=2:r1++){U=t1(l,r1);let o1=l1[U];!o1&&H1(U)?($+=l[r1],U>=65536&&($+=l[r1+1])):$+=o1||U1(U)}return $}function C9(l,$,U){let r1="",o1=l.tag;for(let n1=0,Y=U.length;n1<Y;n1+=1){let d1=U[n1];l.replacer&&(d1=l.replacer.call(U,String(n1),d1)),(R(l,$,d1,!1,!1)||typeof d1>"u"&&R(l,$,null,!1,!1))&&(r1!==""&&(r1+=","+(l.condenseFlow?"":" ")),r1+=l.dump)}l.tag=o1,l.dump="["+r1+"]"}function o3(l,$,U,r1){let o1="",n1=l.tag;for(let Y=0,d1=U.length;Y<d1;Y+=1){let b1=U[Y];l.replacer&&(b1=l.replacer.call(U,String(Y),b1)),(R(l,$+1,b1,!0,!0,!1,!0)||typeof b1>"u"&&R(l,$+1,null,!0,!0,!1,!0))&&((!r1||o1!=="")&&(o1+=x5(l,$)),l.dump&&V===l.dump.charCodeAt(0)?o1+="-":o1+="- ",o1+=l.dump)}l.tag=n1,l.dump=o1||"[]"}function E4(l,$,U){let r1="",o1=l.tag,n1=Object.keys(U);for(let Y=0,d1=n1.length;Y<d1;Y+=1){let b1="";r1!==""&&(b1+=", "),l.condenseFlow&&(b1+='"');let B1=n1[Y],I1=U[B1];l.replacer&&(I1=l.replacer.call(U,B1,I1)),R(l,$,B1,!1,!1)&&(l.dump.length>1024&&(b1+="? "),b1+=l.dump+(l.condenseFlow?'"':"")+":"+(l.condenseFlow?"":" "),R(l,$,I1,!1,!1)&&(b1+=l.dump,r1+=b1))}l.tag=o1,l.dump="{"+r1+"}"}function T4(l,$,U,r1){let o1="",n1=l.tag,Y=Object.keys(U);if(l.sortKeys===!0)Y.sort();else if(typeof l.sortKeys=="function")Y.sort(l.sortKeys);else if(l.sortKeys)throw new e("sortKeys must be a boolean or a function");for(let d1=0,b1=Y.length;d1<b1;d1+=1){let B1="";(!r1||o1!=="")&&(B1+=x5(l,$));let I1=Y[d1],K1=U[I1];if(l.replacer&&(K1=l.replacer.call(U,I1,K1)),!R(l,$+1,I1,!0,!0,!0))continue;let J1=l.tag!==null&&l.tag!=="?"||l.dump&&l.dump.length>1024;J1&&(l.dump&&V===l.dump.charCodeAt(0)?B1+="?":B1+="? "),B1+=l.dump,J1&&(B1+=x5(l,$)),R(l,$+1,K1,!0,J1)&&(l.dump&&V===l.dump.charCodeAt(0)?B1+=":":B1+=": ",B1+=l.dump,o1+=B1)}l.tag=n1,l.dump=o1||"{}"}function a(l,$,U){let r1=U?l.explicitTypes:l.implicitTypes;for(let o1=0,n1=r1.length;o1<n1;o1+=1){let Y=r1[o1];if((Y.instanceOf||Y.predicate)&&(!Y.instanceOf||typeof $=="object"&&$ instanceof Y.instanceOf)&&(!Y.predicate||Y.predicate($))){if(U?Y.multi&&Y.representName?l.tag=Y.representName($):l.tag=Y.tag:l.tag="?",Y.represent){let d1=l.styleMap[Y.tag]||Y.defaultStyle,b1;if(C.call(Y.represent)==="[object Function]")b1=Y.represent($,d1);else if(i.call(Y.represent,d1))b1=Y.represent[d1]($,d1);else throw new e("!<"+Y.tag+'> tag resolver accepts not "'+d1+'" style');l.dump=b1}return!0}}return!1}function R(l,$,U,r1,o1,n1,Y){l.tag=null,l.dump=U,a(l,U,!1)||a(l,U,!0);let d1=C.call(l.dump),b1=r1;r1&&(r1=l.flowLevel<0||l.flowLevel>$);let B1=d1==="[object Object]"||d1==="[object Array]",I1,K1;if(B1&&(I1=l.duplicates.indexOf(U),K1=I1!==-1),(l.tag!==null&&l.tag!=="?"||K1||l.indent!==2&&$>0)&&(o1=!1),K1&&l.usedDuplicates[I1])l.dump="*ref_"+I1;else{if(B1&&K1&&!l.usedDuplicates[I1]&&(l.usedDuplicates[I1]=!0),d1==="[object Object]")r1&&Object.keys(l.dump).length!==0?(T4(l,$,l.dump,o1),K1&&(l.dump="&ref_"+I1+l.dump)):(E4(l,$,l.dump),K1&&(l.dump="&ref_"+I1+" "+l.dump));else if(d1==="[object Array]")r1&&l.dump.length!==0?(l.noArrayIndent&&!Y&&$>0?o3(l,$-1,l.dump,o1):o3(l,$,l.dump,o1),K1&&(l.dump="&ref_"+I1+l.dump)):(C9(l,$,l.dump),K1&&(l.dump="&ref_"+I1+" "+l.dump));else if(d1==="[object String]")l.tag!=="?"&&k2(l,l.dump,$,n1,b1);else{if(d1==="[object Undefined]")return!1;if(l.skipInvalid)return!1;throw new e("unacceptable kind of an object to dump "+d1)}if(l.tag!==null&&l.tag!=="?"){let J1=encodeURI(l.tag[0]==="!"?l.tag.slice(1):l.tag).replace(/!/g,"%21");l.tag[0]==="!"?J1="!"+J1:J1.slice(0,18)==="tag:yaml.org,2002:"?J1="!!"+J1.slice(18):J1="!<"+J1+">",l.dump=J1+" "+l.dump}}return!0}function X(l,$){let U=[],r1=[];J(l,U,r1);let o1=r1.length;for(let n1=0;n1<o1;n1+=1)$.duplicates.push(U[r1[n1]]);$.usedDuplicates=new Array(o1)}function J(l,$,U){if(l!==null&&typeof l=="object"){let r1=$.indexOf(l);if(r1!==-1)U.indexOf(r1)===-1&&U.push(r1);else if($.push(l),Array.isArray(l))for(let o1=0,n1=l.length;o1<n1;o1+=1)J(l[o1],$,U);else{let o1=Object.keys(l);for(let n1=0,Y=o1.length;n1<Y;n1+=1)J(l[o1[n1]],$,U)}}}function W(l,$){$=$||{};let U=new i5($);U.noRefs||X(l,U);let r1=l;return U.replacer&&(r1=U.replacer.call({"":r1},"",r1)),R(U,0,r1,!0,!0)?U.dump+`
`:""}return eH.dump=W,eH}function Nb(){if(ed)return E5;ed=1;let r=Ib(),e=Db();function t(C,i){return function(){throw new Error("Function yaml."+C+" is removed in js-yaml 4. Use yaml."+i+" instead, which is now safe by default.")}}return E5.Type=I5(),E5.Schema=td(),E5.FAILSAFE_SCHEMA=od(),E5.JSON_SCHEMA=Ld(),E5.CORE_SCHEMA=sd(),E5.DEFAULT_SCHEMA=tH(),E5.load=r.load,E5.loadAll=r.loadAll,E5.dump=e.dump,E5.YAMLException=s6(),E5.types={binary:cd(),float:nd(),map:id(),null:Hd(),pairs:pd(),set:md(),timestamp:ld(),bool:ad(),int:Vd(),merge:Md(),omap:dd(),seq:Cd(),str:rd()},E5.safeLoad=t("safeLoad","load"),E5.safeLoadAll=t("safeLoadAll","loadAll"),E5.safeDump=t("safeDump","dump"),E5}var E5,Ie,Z3,wc,Eo,kc,To,Oc,Ro,Ec,Po,Tc,Bo,Rc,$o,Pc,Io,Bc,Do,$c,No,Ic,Fo,Dc,zo,Nc,Uo,Fc,Go,zc,Wo,Uc,jo,Gc,Ko,Wc,Yo,jc,qo,Kc,Xo,Yc,Qo,qc,Jo,Xc,Qc,eH,Jc,ed,Fb,zb,aY,VY,nY,LY,sY,lY,ud,MY,Ad,cY,dY,pY,mY,uY,hd=d(()=>{E5={},Ie={},Z3={};eH={};Fb=Nb(),zb=Bb(Fb),{Type:aY,Schema:VY,FAILSAFE_SCHEMA:nY,JSON_SCHEMA:LY,CORE_SCHEMA:sY,DEFAULT_SCHEMA:lY,load:ud,loadAll:MY,dump:Ad,YAMLException:cY,types:dY,safeLoad:pY,safeLoadAll:mY,safeDump:uY}=zb});var l6,fd=d(()=>{l6=class extends Error{constructor(e,t,C){super(e),this.name="GUISupportError",this.warnings=t,this.errors=C}}});var T5,vd=d(()=>{k1();hd();e1();L1();c1();fd();T5=class extends j{constructor(){super(...arguments);this._guiMode=!0;this._loading=!1}get yaml(){return this._yaml||(this._yaml=Ad(this._config)),this._yaml||""}set yaml(t){this._yaml=t;try{this._config=ud(this.yaml),this._errors=void 0}catch(C){this._errors=[C.message]}this._setConfig()}get value(){return this._config}set value(t){this._config&&J3(t,this._config)||(this._config=t,this._yaml=void 0,this._errors=void 0,this._setConfig())}_setConfig(){if(!this._errors)try{this._updateConfigElement()}catch(t){this._errors=[t.message]}m1(this,"config-changed",{config:this.value,error:this._errors?.join(", "),guiModeAvailable:!(this.hasWarning||this.hasError||this._guiSupported===!1)})}get hasWarning(){return this._warnings!==void 0&&this._warnings.length>0}get hasError(){return this._errors!==void 0&&this._errors.length>0}get GUImode(){return this._guiMode}set GUImode(t){this._guiMode=t,m1(this,"GUImode-changed",{guiMode:t,guiModeAvailable:!(this.hasWarning||this.hasError||this._guiSupported===!1)})}toggleMode(){this.GUImode=!this.GUImode}focusYamlEditor(){this._configElement?.focusYamlEditor&&this._configElement.focusYamlEditor(),this._yamlEditor?.codemirror&&this._yamlEditor.codemirror.focus()}async getConfigElement(){}get configElementType(){return this.value?this.value.type:void 0}render(){return c`
      <div class="wrapper">
        ${this.GUImode?c`
              <div class="gui-editor">
                ${this._loading?c`
                      <ha-circular-progress
                        active
                        alt="Loading"
                        class="center margin-bot"
                      ></ha-circular-progress>
                    `:this._configElement}
              </div>
            `:c`
              <div class="yaml-editor">
                <ha-code-editor
                  mode="yaml"
                  autofocus
                  .value=${this.yaml}
                  .error=${!!this._errors}
                  .rtl=${v1(this.hass)}
                  @value-changed=${this._handleYAMLChanged}
                  @keydown=${this._ignoreKeydown}
                ></ha-code-editor>
              </div>
            `}
        ${this._guiSupported===!1&&this.configElementType?c`
              <div class="info">
                ${this.hass.localize("ui.errors.config.editor_not_available","type",this.configElementType)}
              </div>
            `:""}
        ${this.hasError?c`
              <div class="error">
                ${this.hass.localize("ui.errors.config.error_detected")}:
                <br />
                <ul>
                  ${this._errors.map(t=>c`<li>${t}</li>`)}
                </ul>
              </div>
            `:""}
        ${this.hasWarning?c`
              <ha-alert
                alert-type="warning"
                .title="${this.hass.localize("ui.errors.config.editor_not_supported")}:"
              >
                ${this._warnings.length>0&&this._warnings[0]!==void 0?c`
                      <ul>
                        ${this._warnings.map(t=>c`<li>${t}</li>`)}
                      </ul>
                    `:void 0}
                ${this.hass.localize("ui.errors.config.edit_in_yaml_supported")}
              </ha-alert>
            `:""}
      </div>
    `}updated(t){super.updated(t),this._configElement&&t.has("hass")&&(this._configElement.hass=this.hass),this._configElement&&"lovelace"in this._configElement&&t.has("lovelace")&&(this._configElement.lovelace=this.lovelace)}_handleUIConfigChanged(t){t.stopPropagation();let C=t.detail.config;this.value=C}_handleYAMLChanged(t){t.stopPropagation();let C=t.detail.value;C!==this.yaml&&(this.yaml=C)}async _updateConfigElement(){if(!this.value)return;let t;try{if(this._errors=void 0,this._warnings=void 0,this._configElementType!==this.configElementType){if(this._guiSupported=void 0,this._configElement=void 0,!this.configElementType)throw new Error(this.hass.localize("ui.errors.config.no_type_provided"));this._configElementType=this.configElementType,this._loading=!0,t=await this.getConfigElement(),t&&(t.hass=this.hass,"lovelace"in t&&(t.lovelace=this.lovelace),t.addEventListener("config-changed",C=>this._handleUIConfigChanged(C)),this._configElement=t,this._guiSupported=!0)}if(this._configElement)try{this._configElement.setConfig(this.value)}catch(C){let i=RV(this.hass,C);throw new l6("Config is not supported",i.warnings,i.errors)}else this.GUImode=!1}catch(C){C instanceof l6?(this._warnings=C.warnings??[C.message],this._errors=C.errors||void 0):this._errors=[C.message],this.GUImode=!1}finally{this._loading=!1}}_ignoreKeydown(t){t.stopPropagation()}static get styles(){return[P`
      :host {
        display: flex;
      }
      .wrapper {
        width: 100%;
      }
      .gui-editor,
      .yaml-editor {
        padding: 8px 0px;
      }
      ha-code-editor {
        --code-mirror-max-height: calc(100vh - 245px);
      }
      .error,
      .warning,
      .info {
        word-break: break-word;
        margin-top: 8px;
      }
      .error {
        color: var(--error-color);
      }
      .warning {
        color: var(--warning-color);
      }
      .warning ul,
      .error ul {
        margin: 4px 0;
      }
      .warning li,
      .error li {
        white-space: pre-wrap;
      }
      ha-circular-progress {
        display: block;
        margin: auto;
      }
    `,Q("src/utils/lovelace/element-editor.ts")]}};s([k({attribute:!1})],T5.prototype,"hass",2),s([k({attribute:!1})],T5.prototype,"lovelace",2),s([z()],T5.prototype,"_yaml",2),s([z()],T5.prototype,"_config",2),s([z()],T5.prototype,"_configElement",2),s([z()],T5.prototype,"_configElementType",2),s([z()],T5.prototype,"_guiMode",2),s([z()],T5.prototype,"_errors",2),s([z()],T5.prototype,"_warnings",2),s([z()],T5.prototype,"_guiSupported",2),s([z()],T5.prototype,"_loading",2),s([E0("ha-code-editor")],T5.prototype,"_yamlEditor",2)});var De,M6,Ne=d(()=>{L1();j2();vd();De=class extends T5{get configElementType(){return this.value?.type}async getConfigElement(){let e=await M6(this.configElementType);if(e&&e.getConfigElement)return e.getConfigElement()}};De=s([w("island-chip-element-editor")],De);M6=r=>customElements.get(N2(r))});var gd={};Z1(gd,{ConditionalChipEditor:()=>d0});var d0,xd=d(()=>{k1();e1();L1();c1();v2();e5();Ne();j2();V6();d0=class extends j{constructor(){super(...arguments);this._GUImode=!0;this._guiModeAvailable=!0;this._cardTab=!1}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){this._config=t}focusYamlEditor(){this._cardEditorEl?.focusYamlEditor()}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass);return c`
      <ha-tab-group @wa-tab-show=${this._selectTab}>
        <ha-tab-group-tab
          slot="nav"
          panel="conditions"
          .active=${!this._cardTab}
        >
          ${this.hass.localize("ui.panel.lovelace.editor.card.conditional.conditions")}
        </ha-tab-group-tab>
        <ha-tab-group-tab slot="nav" panel="chip" .active=${this._cardTab}>
          ${t("editor.chip.conditional.chip")}
        </ha-tab-group-tab>
      </ha-tab-group>
      ${this._cardTab?c`
            <div class="card">
              ${this._config.chip?.type!==void 0?c`
                    <div class="card-options">
                      <ha-button
                        @click=${this._toggleMode}
                        .disabled=${!this._guiModeAvailable}
                        class="gui-mode-button"
                        appearance="plain"
                      >
                        ${this.hass.localize(!this._cardEditorEl||this._GUImode?"ui.panel.lovelace.editor.edit_card.show_code_editor":"ui.panel.lovelace.editor.edit_card.show_visual_editor")}
                      </ha-button>
                      <ha-button @click=${this._handleReplaceChip}
                        >${this.hass.localize("ui.panel.lovelace.editor.card.conditional.change_type")}</ha-button
                      >
                    </div>
                    <island-chip-element-editor
                      class="editor"
                      .hass=${this.hass}
                      .value=${this._config.chip}
                      @config-changed=${this._handleChipChanged}
                      @GUImode-changed=${this._handleGUIModeChanged}
                    ></island-chip-element-editor>
                  `:c`<ha-selector
                    .hass=${this.hass}
                    .label=${t("editor.chip.chip-picker.select")}
                    .value=${""}
                    .selector=${{select:{options:Re.map(C=>({value:C,label:t(`editor.chip.chip-picker.types.${C}`)})),mode:"dropdown"}}}
                    @value-changed=${this._handleChipPicked}
                  ></ha-selector>`}
            </div>
          `:c`
            <ha-card-conditions-editor
              .hass=${this.hass}
              .conditions=${this._config.conditions}
              @value-changed=${this._conditionChanged}
            ></ha-card-conditions-editor>
          `}
    `}_selectTab(t){this._cardTab=t.detail.name==="chip"}_toggleMode(){this._cardEditorEl?.toggleMode()}_setMode(t){this._GUImode=t,this._cardEditorEl&&(this._cardEditorEl.GUImode=t)}_handleGUIModeChanged(t){t.stopPropagation(),this._GUImode=t.detail.guiMode,this._guiModeAvailable=t.detail.guiModeAvailable}async _handleChipPicked(t){let C=t.detail.value??"";if(C==="")return;let i,o=M6(C);o&&o.getStubConfig?i=await o.getStubConfig(this.hass):i={type:C},t.target.value="",t.stopPropagation(),this._config&&(this._setMode(!0),this._guiModeAvailable=!0,this._config={...this._config,chip:i},m1(this,"config-changed",{config:this._config}))}_handleChipChanged(t){t.stopPropagation(),this._config&&(this._config={...this._config,chip:t.detail.config},this._guiModeAvailable=t.detail.guiModeAvailable,m1(this,"config-changed",{config:this._config}))}_handleReplaceChip(){this._config&&(this._config={...this._config,chip:void 0},m1(this,"config-changed",{config:this._config}))}_conditionChanged(t){if(t.stopPropagation(),!this._config)return;let C=t.detail.value;this._config={...this._config,conditions:C},m1(this,"config-changed",{config:this._config})}static get styles(){return[P`
      ha-tab-group-tab {
        flex: 1;
      }
      ha-tab-group-tab::part(base) {
        width: 100%;
        justify-content: center;
      }
      .card {
        margin-top: 8px;
        border: 1px solid var(--divider-color);
        padding: 12px;
      }
      .card ha-select {
        width: 100%;
        margin-top: 0px;
      }
      @media (max-width: 450px) {
        .card {
          margin: 8px -12px 0;
        }
      }
      .card .card-options {
        display: flex;
        justify-content: flex-end;
        width: 100%;
      }
      .gui-mode-button {
        margin-right: auto;
      }
    `,Q("src/cards/chips-card/chips/conditional-chip-editor.ts")]}};s([k({attribute:!1})],d0.prototype,"hass",2),s([k({attribute:!1})],d0.prototype,"lovelace",2),s([z()],d0.prototype,"_config",2),s([z()],d0.prototype,"_GUImode",2),s([z()],d0.prototype,"_guiModeAvailable",2),s([z()],d0.prototype,"_cardTab",2),s([E0("island-chip-element-editor")],d0.prototype,"_cardEditorEl",2),d0=s([w(i2("conditional"))],d0)});var rH,Fe,ze=d(()=>{e5();j2();rH=N2("conditional"),Fe=async()=>{if(customElements.get(rH))return;customElements.get("hui-conditional-base")||(await window.loadCardHelpers()).createCardElement({type:"conditional",card:{type:"button"},conditions:[]});let r=await ic("hui-conditional-base");class e extends r{static async getConfigElement(){return await Promise.resolve().then(()=>(xd(),gd)),document.createElement(i2("conditional"))}static async getStubConfig(){return{type:"conditional",conditions:[]}}setConfig(C){if(this.validateConfig(C),!C.chip)throw new Error("No chip configured");this._element=Ee(C.chip)}}customElements.get(rH)||customElements.define(rH,e)}});var p6,Ue,h7,Ge=d(()=>{l5();p6=`${n2}-light-card`,Ue=`${p6}-editor`,h7=["light"]});var Ed,Td=d(()=>{Y1();l2();d2();O5();d5();Ed=$1(p2,$1(R2,Z2,b2),x1({icon_color:O(i1()),show_brightness_control:O(G1()),show_color_temp_control:O(G1()),show_color_control:O(G1()),collapsible_controls:O(G1()),use_light_color:O(G1())}))});var Rd={};Z1(Rd,{LIGHT_LABELS:()=>We,LightCardEditor:()=>f7});var We,Gb,f7,HH=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();Ge();Td();We=["show_brightness_control","use_light_color","show_color_temp_control","show_color_control"],Gb=T1((r,e)=>[{name:"entity",selector:{entity:{domain:h7}}},f2(e),{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}}]},...T2(r),{type:"grid",name:"",schema:[{name:"use_light_color",selector:{boolean:{}}},{name:"show_brightness_control",selector:{boolean:{}}},{name:"show_color_temp_control",selector:{boolean:{}}},{name:"show_color_control",selector:{boolean:{}}},{name:"collapsible_controls",selector:{boolean:{}}}]},...e2()]),f7=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):We.includes(t.name)?C(`editor.card.light.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,Ed),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=Gb(t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],f7.prototype,"_config",2),f7=s([w(Ue)],f7)});var Pd={};Z1(Pd,{LightChipEditor:()=>p4});var Wb,p4,Bd=d(()=>{e1();L1();$2();c1();v2();l2();d2();W2();g5();j2();Ge();HH();Wb=T1((r,e)=>[{name:"entity",selector:{entity:{domain:h7}}},f2(e),{name:"content_info",selector:{select:{options:x3(r),mode:"dropdown"}}},{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"use_light_color",selector:{boolean:{}}}]},...e2()]),p4=class extends j{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):We.includes(t.name)?C(`editor.card.light.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}setConfig(t){this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=Wb(t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([k({attribute:!1})],p4.prototype,"hass",2),s([z()],p4.prototype,"_config",2),p4=s([w(i2("light"))],p4)});var $d={};Z1($d,{AlarmControlPanelChipEditor:()=>m4});var jb,Kb,m4,Id=d(()=>{e1();L1();$2();c1();v2();l2();d2();W2();g5();j2();L7();jb=["more-info","navigate","url","perform-action","assist","none"],Kb=T1((r,e)=>[{name:"entity",selector:{entity:{domain:g3}}},f2(e),{name:"content_info",selector:{select:{options:x3(r),mode:"dropdown"}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...e2(jb)]),m4=class extends j{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}setConfig(t){this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=Kb(t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([k({attribute:!1})],m4.prototype,"hass",2),s([z()],m4.prototype,"_config",2),m4=s([w(i2("alarm-control-panel"))],m4)});var m6,Ke,aH=d(()=>{l5();m6=`${n2}-chips-card`,Ke=`${m6}-editor`});var w3,Dd=d(()=>{k1();e1();L1();c1();v2();Ne();w3=class extends j{constructor(){super(...arguments);this._guiModeAvailable=!0;this._guiMode=!0}render(){let t=p1(this.hass);return c`
      <div class="header">
        <div class="back-title">
          <ha-icon-button
            .label=${this.hass.localize("ui.common.back")}
            @click=${this._goBack}
          >
            <ha-icon icon="mdi:arrow-left"></ha-icon>
          </ha-icon-button>
          <span slot="title"
            >${t("editor.chip.sub_element_editor.title")}</span
          >
        </div>
        <ha-button
          slot="secondaryAction"
          .disabled=${!this._guiModeAvailable}
          @click=${this._toggleMode}
          appearance="plain"
        >
          ${this.hass.localize(this._guiMode?"ui.panel.lovelace.editor.edit_card.show_code_editor":"ui.panel.lovelace.editor.edit_card.show_visual_editor")}
        </ha-button>
      </div>
      ${this.config.type==="chip"?c`
            <island-chip-element-editor
              class="editor"
              .hass=${this.hass}
              .value=${this.config.elementConfig}
              @config-changed=${this._handleConfigChanged}
              @GUImode-changed=${this._handleGUIModeChanged}
            ></island-chip-element-editor>
          `:""}
    `}_goBack(){m1(this,"go-back")}_toggleMode(){this._editorElement?.toggleMode()}_handleGUIModeChanged(t){t.stopPropagation(),this._guiMode=t.detail.guiMode,this._guiModeAvailable=t.detail.guiModeAvailable}_handleConfigChanged(t){this._guiModeAvailable=t.detail.guiModeAvailable}static get styles(){return[P`
      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .back-title {
        display: flex;
        align-items: center;
        font-size: 18px;
      }
      ha-icon {
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `,Q("src/utils/lovelace/sub-element-editor.ts")]}};s([k({attribute:!1})],w3.prototype,"config",2),s([z()],w3.prototype,"_guiModeAvailable",2),s([z()],w3.prototype,"_guiMode",2),s([E0(".editor")],w3.prototype,"_editorElement",2),w3=s([w("island-sub-element-editor")],w3)});var Yb,Nd,Fd=d(()=>{h0();n3();Yb={},Nd=U5(class extends z5{constructor(){super(...arguments),this.ot=Yb}render(r,e){return e()}update(r,[e,t]){if(Array.isArray(e)){if(Array.isArray(this.ot)&&this.ot.length===e.length&&e.every((C,i)=>C===this.ot[i]))return m5}else if(this.ot===e)return m5;return this.ot=Array.isArray(e)?Array.from(e):e,this.render(e,t)}})});var zd=d(()=>{Fd()});var DQ,qb,Ud,Gd=d(()=>{h0();({I:DQ}=Ga),qb={},Ud=(r,e=qb)=>r._$AH=e});var Wd,jd=d(()=>{h0();n3();Gd();Wd=U5(class extends z5{constructor(){super(...arguments),this.key=x}render(r,e){return this.key=r,e}update(r,[e,t]){return e!==this.key&&(Ud(r),this.key=e),t}})});var Kd=d(()=>{jd()});var Ap={};Z1(Ap,{AutoScroll:()=>S_,MultiDrag:()=>k_,OnSpill:()=>y_,Sortable:()=>W1,Swap:()=>Z_,default:()=>E_});function uH(r,e){(e==null||e>r.length)&&(e=r.length);for(var t=0,C=Array(e);t<e;t++)C[t]=r[t];return C}function Xb(r){if(Array.isArray(r))return uH(r)}function Qb(r,e,t){return(e=o_(e))in r?Object.defineProperty(r,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):r[e]=t,r}function m0(){return m0=Object.assign?Object.assign.bind():function(r){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var C in t)({}).hasOwnProperty.call(t,C)&&(r[C]=t[C])}return r},m0.apply(null,arguments)}function Jb(r){if(typeof Symbol<"u"&&r[Symbol.iterator]!=null||r["@@iterator"]!=null)return Array.from(r)}function e_(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Yd(r,e){var t=Object.keys(r);if(Object.getOwnPropertySymbols){var C=Object.getOwnPropertySymbols(r);e&&(C=C.filter(function(i){return Object.getOwnPropertyDescriptor(r,i).enumerable})),t.push.apply(t,C)}return t}function z0(r){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Yd(Object(t),!0).forEach(function(C){Qb(r,C,t[C])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(t)):Yd(Object(t)).forEach(function(C){Object.defineProperty(r,C,Object.getOwnPropertyDescriptor(t,C))})}return r}function t_(r,e){if(r==null)return{};var t,C,i=r_(r,e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(r);for(C=0;C<o.length;C++)t=o[C],e.indexOf(t)===-1&&{}.propertyIsEnumerable.call(r,t)&&(i[t]=r[t])}return i}function r_(r,e){if(r==null)return{};var t={};for(var C in r)if({}.hasOwnProperty.call(r,C)){if(e.indexOf(C)!==-1)continue;t[C]=r[C]}return t}function C_(r){return Xb(r)||Jb(r)||H_(r)||e_()}function i_(r,e){if(typeof r!="object"||!r)return r;var t=r[Symbol.toPrimitive];if(t!==void 0){var C=t.call(r,e||"default");if(typeof C!="object")return C;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(r)}function o_(r){var e=i_(r,"string");return typeof e=="symbol"?e:e+""}function AH(r){"@babel/helpers - typeof";return AH=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},AH(r)}function H_(r,e){if(r){if(typeof r=="string")return uH(r,e);var t={}.toString.call(r).slice(8,-1);return t==="Object"&&r.constructor&&(t=r.constructor.name),t==="Map"||t==="Set"?Array.from(r):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?uH(r,e):void 0}}function t3(r){if(typeof window<"u"&&window.navigator)return!!navigator.userAgent.match(r)}function o2(r,e,t){r.addEventListener(e,t,!r3&&ap)}function t2(r,e,t){r.removeEventListener(e,t,!r3&&ap)}function ot(r,e){if(e){if(e[0]===">"&&(e=e.substring(1)),r)try{if(r.matches)return r.matches(e);if(r.msMatchesSelector)return r.msMatchesSelector(e);if(r.webkitMatchesSelector)return r.webkitMatchesSelector(e)}catch{return!1}return!1}}function Vp(r){return r.host&&r!==document&&r.host.nodeType&&r.host!==r?r.host:r.parentNode}function q5(r,e,t,C){if(r){t=t||document;do{if(e!=null&&(e[0]===">"?r.parentNode===t&&ot(r,e):ot(r,e))||C&&r===t)return r;if(r===t)break}while(r=Vp(r))}return null}function q2(r,e,t){if(r&&e)if(r.classList)r.classList[t?"add":"remove"](e);else{var C=(" "+r.className+" ").replace(Xd," ").replace(" "+e+" "," ");r.className=(C+(t?" "+e:"")).replace(Xd," ")}}function w1(r,e,t){var C=r&&r.style;if(C){if(t===void 0)return document.defaultView&&document.defaultView.getComputedStyle?t=document.defaultView.getComputedStyle(r,""):r.currentStyle&&(t=r.currentStyle),e===void 0?t:t[e];!(e in C)&&e.indexOf("webkit")===-1&&(e="-webkit-"+e),C[e]=t+(typeof t=="string"?"":"px")}}function f4(r,e){var t="";if(typeof r=="string")t=r;else do{var C=w1(r,"transform");C&&C!=="none"&&(t=C+" "+t)}while(!e&&(r=r.parentNode));var i=window.DOMMatrix||window.WebKitCSSMatrix||window.CSSMatrix||window.MSCSSMatrix;return i&&new i(t)}function np(r,e,t){if(r){var C=r.getElementsByTagName(e),i=0,o=C.length;if(t)for(;i<o;i++)t(C[i],i);return C}return[]}function F0(){var r=document.scrollingElement;return r||document.documentElement}function F2(r,e,t,C,i){if(!(!r.getBoundingClientRect&&r!==window)){var o,H,V,n,L,M,u;if(r!==window&&r.parentNode&&r!==F0()?(o=r.getBoundingClientRect(),H=o.top,V=o.left,n=o.bottom,L=o.right,M=o.height,u=o.width):(H=0,V=0,n=window.innerHeight,L=window.innerWidth,M=window.innerHeight,u=window.innerWidth),(e||t)&&r!==window&&(i=i||r.parentNode,!r3))do if(i&&i.getBoundingClientRect&&(w1(i,"transform")!=="none"||t&&w1(i,"position")!=="static")){var f=i.getBoundingClientRect();H-=f.top+parseInt(w1(i,"border-top-width")),V-=f.left+parseInt(w1(i,"border-left-width")),n=H+o.height,L=V+o.width;break}while(i=i.parentNode);if(C&&r!==window){var E=f4(i||r),S=E&&E.a,B=E&&E.d;E&&(H/=B,V/=S,u/=S,M/=B,n=H+M,L=V+u)}return{top:H,left:V,bottom:n,right:L,width:u,height:M}}}function Qd(r,e,t){for(var C=E3(r,!0),i=F2(r)[e];C;){var o=F2(C)[t],H=void 0;if(t==="top"||t==="left"?H=i>=o:H=i<=o,!H)return C;if(C===F0())break;C=E3(C,!1)}return!1}function Z7(r,e,t,C){for(var i=0,o=0,H=r.children;o<H.length;){if(H[o].style.display!=="none"&&H[o]!==W1.ghost&&(C||H[o]!==W1.dragged)&&q5(H[o],t.draggable,r,!1)){if(i===e)return H[o];i++}o++}return null}function bH(r,e){for(var t=r.lastElementChild;t&&(t===W1.ghost||w1(t,"display")==="none"||e&&!ot(t,e));)t=t.previousElementSibling;return t||null}function r5(r,e){var t=0;if(!r||!r.parentNode)return-1;for(;r=r.previousElementSibling;)r.nodeName.toUpperCase()!=="TEMPLATE"&&r!==W1.clone&&(!e||ot(r,e))&&t++;return t}function Jd(r){var e=0,t=0,C=F0();if(r)do{var i=f4(r),o=i.a,H=i.d;e+=r.scrollLeft*o,t+=r.scrollTop*H}while(r!==C&&(r=r.parentNode));return[e,t]}function V_(r,e){for(var t in r)if(r.hasOwnProperty(t)){for(var C in e)if(e.hasOwnProperty(C)&&e[C]===r[t][C])return Number(t)}return-1}function E3(r,e){if(!r||!r.getBoundingClientRect)return F0();var t=r,C=!1;do if(t.clientWidth<t.scrollWidth||t.clientHeight<t.scrollHeight){var i=w1(t);if(t.clientWidth<t.scrollWidth&&(i.overflowX=="auto"||i.overflowX=="scroll")||t.clientHeight<t.scrollHeight&&(i.overflowY=="auto"||i.overflowY=="scroll")){if(!t.getBoundingClientRect||t===document.body)return F0();if(C||e)return t;C=!0}}while(t=t.parentNode);return F0()}function n_(r,e){if(r&&e)for(var t in e)e.hasOwnProperty(t)&&(r[t]=e[t]);return r}function VH(r,e){return Math.round(r.top)===Math.round(e.top)&&Math.round(r.left)===Math.round(e.left)&&Math.round(r.height)===Math.round(e.height)&&Math.round(r.width)===Math.round(e.width)}function Lp(r,e){return function(){if(!_6){var t=arguments,C=this;t.length===1?r.call(C,t[0]):r.apply(C,t),_6=setTimeout(function(){_6=void 0},e)}}}function L_(){clearTimeout(_6),_6=void 0}function sp(r,e,t){r.scrollLeft+=e,r.scrollTop+=t}function _H(r){var e=window.Polymer,t=window.jQuery||window.Zepto;return e&&e.dom?e.dom(r).cloneNode(!0):t?t(r).clone(!0)[0]:r.cloneNode(!0)}function ep(r,e){w1(r,"position","absolute"),w1(r,"top",e.top),w1(r,"left",e.left),w1(r,"width",e.width),w1(r,"height",e.height)}function nH(r){w1(r,"position",""),w1(r,"top",""),w1(r,"left",""),w1(r,"width",""),w1(r,"height","")}function lp(r,e,t){var C={};return Array.from(r.children).forEach(function(i){var o,H,V,n;if(!(!q5(i,e.draggable,r,!1)||i.animated||i===t)){var L=F2(i);C.left=Math.min((o=C.left)!==null&&o!==void 0?o:1/0,L.left),C.top=Math.min((H=C.top)!==null&&H!==void 0?H:1/0,L.top),C.right=Math.max((V=C.right)!==null&&V!==void 0?V:-1/0,L.right),C.bottom=Math.max((n=C.bottom)!==null&&n!==void 0?n:-1/0,L.bottom)}}),C.width=C.right-C.left,C.height=C.bottom-C.top,C.x=C.left,C.y=C.top,C}function s_(){var r=[],e;return{captureAnimationState:function(){if(r=[],!!this.options.animation){var C=[].slice.call(this.el.children);C.forEach(function(i){if(!(w1(i,"display")==="none"||i===W1.ghost)){r.push({target:i,rect:F2(i)});var o=z0({},r[r.length-1].rect);if(i.thisAnimationDuration){var H=f4(i,!0);H&&(o.top-=H.f,o.left-=H.e)}i.fromRect=o}})}},addAnimationState:function(C){r.push(C)},removeAnimationState:function(C){r.splice(V_(r,{target:C}),1)},animateAll:function(C){var i=this;if(!this.options.animation){clearTimeout(e),typeof C=="function"&&C();return}var o=!1,H=0;r.forEach(function(V){var n=0,L=V.target,M=L.fromRect,u=F2(L),f=L.prevFromRect,E=L.prevToRect,S=V.rect,B=f4(L,!0);B&&(u.top-=B.f,u.left-=B.e),L.toRect=u,L.thisAnimationDuration&&VH(f,u)&&!VH(M,u)&&(S.top-u.top)/(S.left-u.left)===(M.top-u.top)/(M.left-u.left)&&(n=M_(S,f,E,i.options)),VH(u,M)||(L.prevFromRect=M,L.prevToRect=u,n||(n=i.options.animation),i.animate(L,S,u,n)),n&&(o=!0,H=Math.max(H,n),clearTimeout(L.animationResetTimer),L.animationResetTimer=setTimeout(function(){L.animationTime=0,L.prevFromRect=null,L.fromRect=null,L.prevToRect=null,L.thisAnimationDuration=null},n),L.thisAnimationDuration=n)}),clearTimeout(e),o?e=setTimeout(function(){typeof C=="function"&&C()},H):typeof C=="function"&&C(),r=[]},animate:function(C,i,o,H){if(H){w1(C,"transition",""),w1(C,"transform","");var V=f4(this.el),n=V&&V.a,L=V&&V.d,M=(i.left-o.left)/(n||1),u=(i.top-o.top)/(L||1);C.animatingX=!!M,C.animatingY=!!u,w1(C,"transform","translate3d("+M+"px,"+u+"px,0)"),this.forRepaintDummy=l_(C),w1(C,"transition","transform "+H+"ms"+(this.options.easing?" "+this.options.easing:"")),w1(C,"transform","translate3d(0,0,0)"),typeof C.animated=="number"&&clearTimeout(C.animated),C.animated=setTimeout(function(){w1(C,"transition",""),w1(C,"transform",""),C.animated=!1,C.animatingX=!1,C.animatingY=!1},H)}}}}function l_(r){return r.offsetWidth}function M_(r,e,t,C){return Math.sqrt(Math.pow(e.top-r.top,2)+Math.pow(e.left-r.left,2))/Math.sqrt(Math.pow(e.top-t.top,2)+Math.pow(e.left-t.left,2))*C.animation}function f6(r){var e=r.sortable,t=r.rootEl,C=r.name,i=r.targetEl,o=r.cloneEl,H=r.toEl,V=r.fromEl,n=r.oldIndex,L=r.newIndex,M=r.oldDraggableIndex,u=r.newDraggableIndex,f=r.originalEvent,E=r.putSortable,S=r.extraEventProperties;if(e=e||t&&t[w5],!!e){var B,K=e.options,G="on"+C.charAt(0).toUpperCase()+C.substr(1);window.CustomEvent&&!r3&&!w6?B=new CustomEvent(C,{bubbles:!0,cancelable:!0}):(B=document.createEvent("Event"),B.initEvent(C,!0,!0)),B.to=H||t,B.from=V||t,B.item=i||t,B.clone=o,B.oldIndex=n,B.newIndex=L,B.oldDraggableIndex=M,B.newDraggableIndex=u,B.originalEvent=f,B.pullMode=E?E.lastPutMode:void 0;var I=z0(z0({},S),k6.getEventProperties(C,e));for(var C1 in I)B[C1]=I[C1];t&&t.dispatchEvent(B),K[G]&&K[G].call(e,B)}}function D5(r){f6(z0({putSortable:Z5,cloneEl:Y2,targetEl:A1,rootEl:K2,oldIndex:y7,oldDraggableIndex:S6,newIndex:i0,newDraggableIndex:k3},r))}function W1(r,e){if(!(r&&r.nodeType&&r.nodeType===1))throw"Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(r));this.el=r,this.options=e=m0({},e),r[w5]=this;var t={group:null,sort:!0,disabled:!1,store:null,handle:null,draggable:/^[uo]l$/i.test(r.nodeName)?">li":">*",swapThreshold:1,invertSwap:!1,invertedSwapThreshold:null,removeCloneOnHide:!0,direction:function(){return cp(r,this.options)},ghostClass:"sortable-ghost",chosenClass:"sortable-chosen",dragClass:"sortable-drag",ignore:"a, img",filter:null,preventOnFilter:!0,animation:0,easing:null,setData:function(H,V){H.setData("Text",V.textContent)},dropBubble:!1,dragoverBubble:!1,dataIdAttr:"data-id",delay:0,delayOnTouchOnly:!1,touchStartThreshold:(Number.parseInt?Number:window).parseInt(window.devicePixelRatio,10)||1,forceFallback:!1,fallbackClass:"sortable-fallback",fallbackOnBody:!1,fallbackTolerance:0,fallbackOffset:{x:0,y:0},supportPointer:W1.supportPointer!==!1&&"PointerEvent"in window&&(!b6||xH),emptyInsertThreshold:5};k6.initializePlugins(this,r,t);for(var C in t)!(C in e)&&(e[C]=t[C]);dp(e);for(var i in this)i.charAt(0)==="_"&&typeof this[i]=="function"&&(this[i]=this[i].bind(this));this.nativeDraggable=e.forceFallback?!1:d_,this.nativeDraggable&&(this.options.touchStartThreshold=1),e.supportPointer?o2(r,"pointerdown",this._onTapStart):(o2(r,"mousedown",this._onTapStart),o2(r,"touchstart",this._onTapStart)),this.nativeDraggable&&(o2(r,"dragover",this),o2(r,"dragenter",this)),at.push(this.el),e.store&&e.store.get&&this.sort(e.store.get(this)||[]),m0(this,s_())}function A_(r){r.dataTransfer&&(r.dataTransfer.dropEffect="move"),r.cancelable&&r.preventDefault()}function Qe(r,e,t,C,i,o,H,V){var n,L=r[w5],M=L.options.onMove,u;return window.CustomEvent&&!r3&&!w6?n=new CustomEvent("move",{bubbles:!0,cancelable:!0}):(n=document.createEvent("Event"),n.initEvent("move",!0,!0)),n.to=e,n.from=r,n.dragged=t,n.draggedRect=C,n.related=i||e,n.relatedRect=o||F2(e),n.willInsertAfter=V,n.originalEvent=H,r.dispatchEvent(n),M&&(u=M.call(L,n,H)),u}function cH(r){r.draggable=!1}function h_(){hH=!1}function f_(r,e,t){var C=F2(Z7(t.el,0,t.options,!0)),i=lp(t.el,t.options,Q1),o=10;return e?r.clientX<i.left-o||r.clientY<C.top&&r.clientX<C.right:r.clientY<i.top-o||r.clientY<C.bottom&&r.clientX<C.left}function v_(r,e,t){var C=F2(bH(t.el,t.options.draggable)),i=lp(t.el,t.options,Q1),o=10;return e?r.clientX>i.right+o||r.clientY>C.bottom&&r.clientX>C.left:r.clientY>i.bottom+o||r.clientX>C.right&&r.clientY>C.top}function g_(r,e,t,C,i,o,H,V){var n=C?r.clientY:r.clientX,L=C?t.height:t.width,M=C?t.top:t.left,u=C?t.bottom:t.right,f=!1;if(!H){if(V&&rt<L*i){if(!Z6&&(y6===1?n>M+L*o/2:n<u-L*o/2)&&(Z6=!0),Z6)f=!0;else if(y6===1?n<M+rt:n>u-rt)return-y6}else if(n>M+L*(1-i)/2&&n<u-L*(1-i)/2)return x_(e)}return f=f||H,f&&(n<M+L*o/2||n>u-L*o/2)?n>M+L/2?1:-1:0}function x_(r){return r5(A1)<r5(r)?1:-1}function b_(r){for(var e=r.tagName+r.className+r.src+r.href+r.textContent,t=e.length,C=0;t--;)C+=e.charCodeAt(t);return C.toString(36)}function __(r){Vt.length=0;for(var e=r.getElementsByTagName("input"),t=e.length;t--;){var C=e[t];C.checked&&Vt.push(C)}}function Ct(r){return setTimeout(r,0)}function fH(r){return clearTimeout(r)}function S_(){function r(){this.defaults={scroll:!0,forceAutoScrollFallback:!1,scrollSensitivity:30,scrollSpeed:10,bubbleScroll:!0};for(var e in this)e.charAt(0)==="_"&&typeof this[e]=="function"&&(this[e]=this[e].bind(this))}return r.prototype={dragStarted:function(t){var C=t.originalEvent;this.sortable.nativeDraggable?o2(document,"dragover",this._handleAutoScroll):this.options.supportPointer?o2(document,"pointermove",this._handleFallbackAutoScroll):C.touches?o2(document,"touchmove",this._handleFallbackAutoScroll):o2(document,"mousemove",this._handleFallbackAutoScroll)},dragOverCompleted:function(t){var C=t.originalEvent;!this.options.dragOverBubble&&!C.rootEl&&this._handleAutoScroll(C)},drop:function(){this.sortable.nativeDraggable?t2(document,"dragover",this._handleAutoScroll):(t2(document,"pointermove",this._handleFallbackAutoScroll),t2(document,"touchmove",this._handleFallbackAutoScroll),t2(document,"mousemove",this._handleFallbackAutoScroll)),ip(),it(),L_()},nulling:function(){nt=vH=g6=gH=x6=dH=pH=null,M5.length=0},_handleFallbackAutoScroll:function(t){this._handleAutoScroll(t,!0)},_handleAutoScroll:function(t,C){var i=this,o=(t.touches?t.touches[0]:t).clientX,H=(t.touches?t.touches[0]:t).clientY,V=document.elementFromPoint(o,H);if(nt=t,C||this.options.forceAutoScrollFallback||w6||r3||b6){mH(t,this.options,V,C);var n=E3(V,!0);gH&&(!x6||o!==dH||H!==pH)&&(x6&&ip(),x6=setInterval(function(){var L=E3(document.elementFromPoint(o,H),!0);L!==n&&(n=L,it()),mH(t,i.options,L,C)},10),dH=o,pH=H)}else{if(!this.options.bubbleScroll||E3(V,!0)===F0()){it();return}mH(t,this.options,E3(V,!1),!1)}}},m0(r,{pluginName:"scroll",initializeByDefault:!0})}function it(){M5.forEach(function(r){clearInterval(r.pid)}),M5=[]}function ip(){clearInterval(x6)}function SH(){}function yH(){}function Z_(){function r(){this.defaults={swapClass:"sortable-swap-highlight"}}return r.prototype={dragStart:function(t){var C=t.dragEl;p0=C},dragOverValid:function(t){var C=t.completed,i=t.target,o=t.onMove,H=t.activeSortable,V=t.changed,n=t.cancel;if(H.options.swap){var L=this.sortable.el,M=this.options;if(i&&i!==L){var u=p0;o(i)!==!1?(q2(i,M.swapClass,!0),p0=i):p0=null,u&&u!==p0&&q2(u,M.swapClass,!1)}V(),C(!0),n()}},drop:function(t){var C=t.activeSortable,i=t.putSortable,o=t.dragEl,H=i||this.sortable,V=this.options;p0&&q2(p0,V.swapClass,!1),p0&&(V.swap||i&&i.options.swap)&&o!==p0&&(H.captureAnimationState(),H!==C&&C.captureAnimationState(),w_(o,p0),H.animateAll(),H!==C&&C.animateAll())},nulling:function(){p0=null}},m0(r,{pluginName:"swap",eventProperties:function(){return{swapItem:p0}}})}function w_(r,e){var t=r.parentNode,C=e.parentNode,i,o;!t||!C||t.isEqualNode(e)||C.isEqualNode(r)||(i=r5(r),o=r5(e),t.isEqualNode(C)&&i<o&&o++,t.insertBefore(e,t.children[i]),C.insertBefore(r,C.children[o]))}function k_(){function r(e){for(var t in this)t.charAt(0)==="_"&&typeof this[t]=="function"&&(this[t]=this[t].bind(this));e.options.avoidImplicitDeselect||(e.options.supportPointer?o2(document,"pointerup",this._deselectMultiDrag):(o2(document,"mouseup",this._deselectMultiDrag),o2(document,"touchend",this._deselectMultiDrag))),o2(document,"keydown",this._checkKeyDown),o2(document,"keyup",this._checkKeyUp),this.defaults={selectedClass:"sortable-selected",multiDragKey:null,avoidImplicitDeselect:!1,setData:function(i,o){var H="";X1.length&&S0===e?X1.forEach(function(V,n){H+=(n?", ":"")+V.textContent}):H=o.textContent,i.setData("Text",H)}}}return r.prototype={multiDragKeyDown:!1,isMultiDrag:!1,delayStartGlobal:function(t){var C=t.dragEl;I2=C},delayEnded:function(){this.isMultiDrag=~X1.indexOf(I2)},setupClone:function(t){var C=t.sortable,i=t.cancel;if(this.isMultiDrag){for(var o=0;o<X1.length;o++)C0.push(_H(X1[o])),C0[o].sortableIndex=X1[o].sortableIndex,C0[o].draggable=!1,C0[o].style["will-change"]="",q2(C0[o],this.options.selectedClass,!1),X1[o]===I2&&q2(C0[o],this.options.chosenClass,!1);C._hideClone(),i()}},clone:function(t){var C=t.sortable,i=t.rootEl,o=t.dispatchSortableEvent,H=t.cancel;this.isMultiDrag&&(this.options.removeCloneOnHide||X1.length&&S0===C&&(op(!0,i),o("clone"),H()))},showClone:function(t){var C=t.cloneNowShown,i=t.rootEl,o=t.cancel;this.isMultiDrag&&(op(!1,i),C0.forEach(function(H){w1(H,"display","")}),C(),Je=!1,o())},hideClone:function(t){var C=this,i=t.sortable,o=t.cloneNowHidden,H=t.cancel;this.isMultiDrag&&(C0.forEach(function(V){w1(V,"display","none"),C.options.removeCloneOnHide&&V.parentNode&&V.parentNode.removeChild(V)}),o(),Je=!0,H())},dragStartGlobal:function(t){var C=t.sortable;!this.isMultiDrag&&S0&&S0.multiDrag._deselectMultiDrag(),X1.forEach(function(i){i.sortableIndex=r5(i)}),X1=X1.sort(function(i,o){return i.sortableIndex-o.sortableIndex}),_7=!0},dragStarted:function(t){var C=this,i=t.sortable;if(this.isMultiDrag){if(this.options.sort&&(i.captureAnimationState(),this.options.animation)){X1.forEach(function(H){H!==I2&&w1(H,"position","absolute")});var o=F2(I2,!1,!0,!0);X1.forEach(function(H){H!==I2&&ep(H,o)}),Y5=!0,A6=!0}i.animateAll(function(){Y5=!1,A6=!1,C.options.animation&&X1.forEach(function(H){nH(H)}),C.options.sort&&et()})}},dragOver:function(t){var C=t.target,i=t.completed,o=t.cancel;Y5&&~X1.indexOf(C)&&(i(!1),o())},revert:function(t){var C=t.fromSortable,i=t.rootEl,o=t.sortable,H=t.dragRect;X1.length>1&&(X1.forEach(function(V){o.addAnimationState({target:V,rect:Y5?F2(V):H}),nH(V),V.fromRect=H,C.removeAnimationState(V)}),Y5=!1,O_(!this.options.removeCloneOnHide,i))},dragOverCompleted:function(t){var C=t.sortable,i=t.isOwner,o=t.insertion,H=t.activeSortable,V=t.parentEl,n=t.putSortable,L=this.options;if(o){if(i&&H._hideClone(),A6=!1,L.animation&&X1.length>1&&(Y5||!i&&!H.options.sort&&!n)){var M=F2(I2,!1,!0,!0);X1.forEach(function(f){f!==I2&&(ep(f,M),V.appendChild(f))}),Y5=!0}if(!i)if(Y5||et(),X1.length>1){var u=Je;H._showClone(C),H.options.animation&&!Je&&u&&C0.forEach(function(f){H.addAnimationState({target:f,rect:h6}),f.fromRect=h6,f.thisAnimationDuration=null})}else H._showClone(C)}},dragOverAnimationCapture:function(t){var C=t.dragRect,i=t.isOwner,o=t.activeSortable;if(X1.forEach(function(V){V.thisAnimationDuration=null}),o.options.animation&&!i&&o.multiDrag.isMultiDrag){h6=m0({},C);var H=f4(I2,!0);h6.top-=H.f,h6.left-=H.e}},dragOverAnimationComplete:function(){Y5&&(Y5=!1,et())},drop:function(t){var C=t.originalEvent,i=t.rootEl,o=t.parentEl,H=t.sortable,V=t.dispatchSortableEvent,n=t.oldIndex,L=t.putSortable,M=L||this.sortable;if(C){var u=this.options,f=o.children;if(!_7)if(u.multiDragKey&&!this.multiDragKeyDown&&this._deselectMultiDrag(),q2(I2,u.selectedClass,!~X1.indexOf(I2)),~X1.indexOf(I2))X1.splice(X1.indexOf(I2),1),u6=null,f6({sortable:H,rootEl:i,name:"deselect",targetEl:I2,originalEvent:C});else{if(X1.push(I2),f6({sortable:H,rootEl:i,name:"select",targetEl:I2,originalEvent:C}),C.shiftKey&&u6&&H.el.contains(u6)){var E=r5(u6),S=r5(I2);~E&&~S&&E!==S&&(function(){var I,C1;S>E?(C1=E,I=S):(C1=S,I=E+1);for(var y=u.filter;C1<I;C1++)if(!~X1.indexOf(f[C1])&&q5(f[C1],u.draggable,o,!1)){var N=y&&(typeof y=="function"?y.call(H,C,f[C1],H):y.split(",").some(function(v){return q5(f[C1],v.trim(),o,!1)}));N||(q2(f[C1],u.selectedClass,!0),X1.push(f[C1]),f6({sortable:H,rootEl:i,name:"select",targetEl:f[C1],originalEvent:C}))}})()}else u6=I2;S0=M}if(_7&&this.isMultiDrag){if(Y5=!1,(o[w5].options.sort||o!==i)&&X1.length>1){var B=F2(I2),K=r5(I2,":not(."+this.options.selectedClass+")");if(!A6&&u.animation&&(I2.thisAnimationDuration=null),M.captureAnimationState(),!A6&&(u.animation&&(I2.fromRect=B,X1.forEach(function(I){if(I.thisAnimationDuration=null,I!==I2){var C1=Y5?F2(I):B;I.fromRect=C1,M.addAnimationState({target:I,rect:C1})}})),et(),X1.forEach(function(I){f[K]?o.insertBefore(I,f[K]):o.appendChild(I),K++}),n===r5(I2))){var G=!1;X1.forEach(function(I){if(I.sortableIndex!==r5(I)){G=!0;return}}),G&&(V("update"),V("sort"))}X1.forEach(function(I){nH(I)}),M.animateAll()}S0=M}(i===o||L&&L.lastPutMode!=="clone")&&C0.forEach(function(I){I.parentNode&&I.parentNode.removeChild(I)})}},nullingGlobal:function(){this.isMultiDrag=_7=!1,C0.length=0},destroyGlobal:function(){this._deselectMultiDrag(),t2(document,"pointerup",this._deselectMultiDrag),t2(document,"mouseup",this._deselectMultiDrag),t2(document,"touchend",this._deselectMultiDrag),t2(document,"keydown",this._checkKeyDown),t2(document,"keyup",this._checkKeyUp)},_deselectMultiDrag:function(t){if(!(typeof _7<"u"&&_7)&&S0===this.sortable&&!(t&&q5(t.target,this.options.draggable,this.sortable.el,!1))&&!(t&&t.button!==0))for(;X1.length;){var C=X1[0];q2(C,this.options.selectedClass,!1),X1.shift(),f6({sortable:this.sortable,rootEl:this.sortable.el,name:"deselect",targetEl:C,originalEvent:t})}},_checkKeyDown:function(t){t.key===this.options.multiDragKey&&(this.multiDragKeyDown=!0)},_checkKeyUp:function(t){t.key===this.options.multiDragKey&&(this.multiDragKeyDown=!1)}},m0(r,{pluginName:"multiDrag",utils:{select:function(t){var C=t.parentNode[w5];!C||!C.options.multiDrag||~X1.indexOf(t)||(S0&&S0!==C&&(S0.multiDrag._deselectMultiDrag(),S0=C),q2(t,C.options.selectedClass,!0),X1.push(t))},deselect:function(t){var C=t.parentNode[w5],i=X1.indexOf(t);!C||!C.options.multiDrag||!~i||(q2(t,C.options.selectedClass,!1),X1.splice(i,1))}},eventProperties:function(){var t=this,C=[],i=[];return X1.forEach(function(o){C.push({multiDragElement:o,index:o.sortableIndex});var H;Y5&&o!==I2?H=-1:Y5?H=r5(o,":not(."+t.options.selectedClass+")"):H=r5(o),i.push({multiDragElement:o,index:H})}),{items:C_(X1),clones:[].concat(C0),oldIndicies:C,newIndicies:i}},optionListeners:{multiDragKey:function(t){return t=t.toLowerCase(),t==="ctrl"?t="Control":t.length>1&&(t=t.charAt(0).toUpperCase()+t.substr(1)),t}}})}function O_(r,e){X1.forEach(function(t,C){var i=e.children[t.sortableIndex+(r?Number(C):0)];i?e.insertBefore(t,i):e.appendChild(t)})}function op(r,e){C0.forEach(function(t,C){var i=e.children[t.sortableIndex+(r?Number(C):0)];i?e.insertBefore(t,i):e.appendChild(t)})}function et(){X1.forEach(function(r){r!==I2&&r.parentNode&&r.parentNode.removeChild(r)})}var a_,r3,w6,qd,b6,xH,Hp,ap,Xd,_6,w5,x7,LH,k6,c_,K5,A1,t5,Q1,K2,h4,tt,Y2,O3,y7,i0,S6,k3,Ye,Z5,S7,Ht,at,u4,_0,sH,lH,tp,rp,v6,b7,y6,Z6,qe,rt,R5,MH,hH,Vt,Lt,Xe,Cp,d_,Mp,cp,p_,m_,dp,pp,mp,A4,u_,M5,g6,vH,gH,dH,pH,nt,x6,mH,up,y_,p0,X1,C0,u6,S0,A6,Y5,_7,I2,h6,Je,E_,hp=d(()=>{a_="1.15.7";r3=t3(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),w6=t3(/Edge/i),qd=t3(/firefox/i),b6=t3(/safari/i)&&!t3(/chrome/i)&&!t3(/android/i),xH=t3(/iP(ad|od|hone)/i),Hp=t3(/chrome/i)&&t3(/android/i),ap={capture:!1,passive:!1};Xd=/\s+/g;w5="Sortable"+new Date().getTime();x7=[],LH={initializeByDefault:!0},k6={mount:function(e){for(var t in LH)LH.hasOwnProperty(t)&&!(t in e)&&(e[t]=LH[t]);x7.forEach(function(C){if(C.pluginName===e.pluginName)throw"Sortable: Cannot mount plugin ".concat(e.pluginName," more than once")}),x7.push(e)},pluginEvent:function(e,t,C){var i=this;this.eventCanceled=!1,C.cancel=function(){i.eventCanceled=!0};var o=e+"Global";x7.forEach(function(H){t[H.pluginName]&&(t[H.pluginName][o]&&t[H.pluginName][o](z0({sortable:t},C)),t.options[H.pluginName]&&t[H.pluginName][e]&&t[H.pluginName][e](z0({sortable:t},C)))})},initializePlugins:function(e,t,C,i){x7.forEach(function(V){var n=V.pluginName;if(!(!e.options[n]&&!V.initializeByDefault)){var L=new V(e,t,e.options);L.sortable=e,L.options=e.options,e[n]=L,m0(C,L.defaults)}});for(var o in e.options)if(e.options.hasOwnProperty(o)){var H=this.modifyOption(e,o,e.options[o]);typeof H<"u"&&(e.options[o]=H)}},getEventProperties:function(e,t){var C={};return x7.forEach(function(i){typeof i.eventProperties=="function"&&m0(C,i.eventProperties.call(t[i.pluginName],e))}),C},modifyOption:function(e,t,C){var i;return x7.forEach(function(o){e[o.pluginName]&&o.optionListeners&&typeof o.optionListeners[t]=="function"&&(i=o.optionListeners[t].call(e[o.pluginName],C))}),i}};c_=["evt"],K5=function(e,t){var C=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},i=C.evt,o=t_(C,c_);k6.pluginEvent.bind(W1)(e,t,z0({dragEl:A1,parentEl:t5,ghostEl:Q1,rootEl:K2,nextEl:h4,lastDownEl:tt,cloneEl:Y2,cloneHidden:O3,dragStarted:v6,putSortable:Z5,activeSortable:W1.active,originalEvent:i,oldIndex:y7,oldDraggableIndex:S6,newIndex:i0,newDraggableIndex:k3,hideGhostForTarget:pp,unhideGhostForTarget:mp,cloneNowHidden:function(){O3=!0},cloneNowShown:function(){O3=!1},dispatchSortableEvent:function(V){D5({sortable:t,name:V,originalEvent:i})}},o))};S7=!1,Ht=!1,at=[],Z6=!1,qe=!1,MH=[],hH=!1,Vt=[],Lt=typeof document<"u",Xe=xH,Cp=w6||r3?"cssFloat":"float",d_=Lt&&!Hp&&!xH&&"draggable"in document.createElement("div"),Mp=(function(){if(Lt){if(r3)return!1;var r=document.createElement("x");return r.style.cssText="pointer-events:auto",r.style.pointerEvents==="auto"}})(),cp=function(e,t){var C=w1(e),i=parseInt(C.width)-parseInt(C.paddingLeft)-parseInt(C.paddingRight)-parseInt(C.borderLeftWidth)-parseInt(C.borderRightWidth),o=Z7(e,0,t),H=Z7(e,1,t),V=o&&w1(o),n=H&&w1(H),L=V&&parseInt(V.marginLeft)+parseInt(V.marginRight)+F2(o).width,M=n&&parseInt(n.marginLeft)+parseInt(n.marginRight)+F2(H).width;if(C.display==="flex")return C.flexDirection==="column"||C.flexDirection==="column-reverse"?"vertical":"horizontal";if(C.display==="grid")return C.gridTemplateColumns.split(" ").length<=1?"vertical":"horizontal";if(o&&V.float&&V.float!=="none"){var u=V.float==="left"?"left":"right";return H&&(n.clear==="both"||n.clear===u)?"vertical":"horizontal"}return o&&(V.display==="block"||V.display==="flex"||V.display==="table"||V.display==="grid"||L>=i&&C[Cp]==="none"||H&&C[Cp]==="none"&&L+M>i)?"vertical":"horizontal"},p_=function(e,t,C){var i=C?e.left:e.top,o=C?e.right:e.bottom,H=C?e.width:e.height,V=C?t.left:t.top,n=C?t.right:t.bottom,L=C?t.width:t.height;return i===V||o===n||i+H/2===V+L/2},m_=function(e,t){var C;return at.some(function(i){var o=i[w5].options.emptyInsertThreshold;if(!(!o||bH(i))){var H=F2(i),V=e>=H.left-o&&e<=H.right+o,n=t>=H.top-o&&t<=H.bottom+o;if(V&&n)return C=i}}),C},dp=function(e){function t(o,H){return function(V,n,L,M){var u=V.options.group.name&&n.options.group.name&&V.options.group.name===n.options.group.name;if(o==null&&(H||u))return!0;if(o==null||o===!1)return!1;if(H&&o==="clone")return o;if(typeof o=="function")return t(o(V,n,L,M),H)(V,n,L,M);var f=(H?V:n).options.group.name;return o===!0||typeof o=="string"&&o===f||o.join&&o.indexOf(f)>-1}}var C={},i=e.group;(!i||AH(i)!="object")&&(i={name:i}),C.name=i.name,C.checkPull=t(i.pull,!0),C.checkPut=t(i.put),C.revertClone=i.revertClone,e.group=C},pp=function(){!Mp&&Q1&&w1(Q1,"display","none")},mp=function(){!Mp&&Q1&&w1(Q1,"display","")};Lt&&!Hp&&document.addEventListener("click",function(r){if(Ht)return r.preventDefault(),r.stopPropagation&&r.stopPropagation(),r.stopImmediatePropagation&&r.stopImmediatePropagation(),Ht=!1,!1},!0);A4=function(e){if(A1){e=e.touches?e.touches[0]:e;var t=m_(e.clientX,e.clientY);if(t){var C={};for(var i in e)e.hasOwnProperty(i)&&(C[i]=e[i]);C.target=C.rootEl=t,C.preventDefault=void 0,C.stopPropagation=void 0,t[w5]._onDragOver(C)}}},u_=function(e){A1&&A1.parentNode[w5]._isOutsideThisEl(e.target)};W1.prototype={constructor:W1,_isOutsideThisEl:function(e){!this.el.contains(e)&&e!==this.el&&(b7=null)},_getDirection:function(e,t){return typeof this.options.direction=="function"?this.options.direction.call(this,e,t,A1):this.options.direction},_onTapStart:function(e){if(e.cancelable){var t=this,C=this.el,i=this.options,o=i.preventOnFilter,H=e.type,V=e.touches&&e.touches[0]||e.pointerType&&e.pointerType==="touch"&&e,n=(V||e).target,L=e.target.shadowRoot&&(e.path&&e.path[0]||e.composedPath&&e.composedPath()[0])||n,M=i.filter;if(__(C),!A1&&!(/mousedown|pointerdown/.test(H)&&e.button!==0||i.disabled)&&!L.isContentEditable&&!(!this.nativeDraggable&&b6&&n&&n.tagName.toUpperCase()==="SELECT")&&(n=q5(n,i.draggable,C,!1),!(n&&n.animated)&&tt!==n)){if(y7=r5(n),S6=r5(n,i.draggable),typeof M=="function"){if(M.call(this,e,n,this)){D5({sortable:t,rootEl:L,name:"filter",targetEl:n,toEl:C,fromEl:C}),K5("filter",t,{evt:e}),o&&e.preventDefault();return}}else if(M&&(M=M.split(",").some(function(u){if(u=q5(L,u.trim(),C,!1),u)return D5({sortable:t,rootEl:u,name:"filter",targetEl:n,fromEl:C,toEl:C}),K5("filter",t,{evt:e}),!0}),M)){o&&e.preventDefault();return}i.handle&&!q5(L,i.handle,C,!1)||this._prepareDragStart(e,V,n)}}},_prepareDragStart:function(e,t,C){var i=this,o=i.el,H=i.options,V=o.ownerDocument,n;if(C&&!A1&&C.parentNode===o){var L=F2(C);if(K2=o,A1=C,t5=A1.parentNode,h4=A1.nextSibling,tt=C,Ye=H.group,W1.dragged=A1,u4={target:A1,clientX:(t||e).clientX,clientY:(t||e).clientY},tp=u4.clientX-L.left,rp=u4.clientY-L.top,this._lastX=(t||e).clientX,this._lastY=(t||e).clientY,A1.style["will-change"]="all",n=function(){if(K5("delayEnded",i,{evt:e}),W1.eventCanceled){i._onDrop();return}i._disableDelayedDragEvents(),!qd&&i.nativeDraggable&&(A1.draggable=!0),i._triggerDragStart(e,t),D5({sortable:i,name:"choose",originalEvent:e}),q2(A1,H.chosenClass,!0)},H.ignore.split(",").forEach(function(M){np(A1,M.trim(),cH)}),o2(V,"dragover",A4),o2(V,"mousemove",A4),o2(V,"touchmove",A4),H.supportPointer?(o2(V,"pointerup",i._onDrop),!this.nativeDraggable&&o2(V,"pointercancel",i._onDrop)):(o2(V,"mouseup",i._onDrop),o2(V,"touchend",i._onDrop),o2(V,"touchcancel",i._onDrop)),qd&&this.nativeDraggable&&(this.options.touchStartThreshold=4,A1.draggable=!0),K5("delayStart",this,{evt:e}),H.delay&&(!H.delayOnTouchOnly||t)&&(!this.nativeDraggable||!(w6||r3))){if(W1.eventCanceled){this._onDrop();return}H.supportPointer?(o2(V,"pointerup",i._disableDelayedDrag),o2(V,"pointercancel",i._disableDelayedDrag)):(o2(V,"mouseup",i._disableDelayedDrag),o2(V,"touchend",i._disableDelayedDrag),o2(V,"touchcancel",i._disableDelayedDrag)),o2(V,"mousemove",i._delayedDragTouchMoveHandler),o2(V,"touchmove",i._delayedDragTouchMoveHandler),H.supportPointer&&o2(V,"pointermove",i._delayedDragTouchMoveHandler),i._dragStartTimer=setTimeout(n,H.delay)}else n()}},_delayedDragTouchMoveHandler:function(e){var t=e.touches?e.touches[0]:e;Math.max(Math.abs(t.clientX-this._lastX),Math.abs(t.clientY-this._lastY))>=Math.floor(this.options.touchStartThreshold/(this.nativeDraggable&&window.devicePixelRatio||1))&&this._disableDelayedDrag()},_disableDelayedDrag:function(){A1&&cH(A1),clearTimeout(this._dragStartTimer),this._disableDelayedDragEvents()},_disableDelayedDragEvents:function(){var e=this.el.ownerDocument;t2(e,"mouseup",this._disableDelayedDrag),t2(e,"touchend",this._disableDelayedDrag),t2(e,"touchcancel",this._disableDelayedDrag),t2(e,"pointerup",this._disableDelayedDrag),t2(e,"pointercancel",this._disableDelayedDrag),t2(e,"mousemove",this._delayedDragTouchMoveHandler),t2(e,"touchmove",this._delayedDragTouchMoveHandler),t2(e,"pointermove",this._delayedDragTouchMoveHandler)},_triggerDragStart:function(e,t){t=t||e.pointerType=="touch"&&e,!this.nativeDraggable||t?this.options.supportPointer?o2(document,"pointermove",this._onTouchMove):t?o2(document,"touchmove",this._onTouchMove):o2(document,"mousemove",this._onTouchMove):(o2(A1,"dragend",this),o2(K2,"dragstart",this._onDragStart));try{document.selection?Ct(function(){document.selection.empty()}):window.getSelection().removeAllRanges()}catch{}},_dragStarted:function(e,t){if(S7=!1,K2&&A1){K5("dragStarted",this,{evt:t}),this.nativeDraggable&&o2(document,"dragover",u_);var C=this.options;!e&&q2(A1,C.dragClass,!1),q2(A1,C.ghostClass,!0),W1.active=this,e&&this._appendGhost(),D5({sortable:this,name:"start",originalEvent:t})}else this._nulling()},_emulateDragOver:function(){if(_0){this._lastX=_0.clientX,this._lastY=_0.clientY,pp();for(var e=document.elementFromPoint(_0.clientX,_0.clientY),t=e;e&&e.shadowRoot&&(e=e.shadowRoot.elementFromPoint(_0.clientX,_0.clientY),e!==t);)t=e;if(A1.parentNode[w5]._isOutsideThisEl(e),t)do{if(t[w5]){var C=void 0;if(C=t[w5]._onDragOver({clientX:_0.clientX,clientY:_0.clientY,target:e,rootEl:t}),C&&!this.options.dragoverBubble)break}e=t}while(t=Vp(t));mp()}},_onTouchMove:function(e){if(u4){var t=this.options,C=t.fallbackTolerance,i=t.fallbackOffset,o=e.touches?e.touches[0]:e,H=Q1&&f4(Q1,!0),V=Q1&&H&&H.a,n=Q1&&H&&H.d,L=Xe&&R5&&Jd(R5),M=(o.clientX-u4.clientX+i.x)/(V||1)+(L?L[0]-MH[0]:0)/(V||1),u=(o.clientY-u4.clientY+i.y)/(n||1)+(L?L[1]-MH[1]:0)/(n||1);if(!W1.active&&!S7){if(C&&Math.max(Math.abs(o.clientX-this._lastX),Math.abs(o.clientY-this._lastY))<C)return;this._onDragStart(e,!0)}if(Q1){H?(H.e+=M-(sH||0),H.f+=u-(lH||0)):H={a:1,b:0,c:0,d:1,e:M,f:u};var f="matrix(".concat(H.a,",").concat(H.b,",").concat(H.c,",").concat(H.d,",").concat(H.e,",").concat(H.f,")");w1(Q1,"webkitTransform",f),w1(Q1,"mozTransform",f),w1(Q1,"msTransform",f),w1(Q1,"transform",f),sH=M,lH=u,_0=o}e.cancelable&&e.preventDefault()}},_appendGhost:function(){if(!Q1){var e=this.options.fallbackOnBody?document.body:K2,t=F2(A1,!0,Xe,!0,e),C=this.options;if(Xe){for(R5=e;w1(R5,"position")==="static"&&w1(R5,"transform")==="none"&&R5!==document;)R5=R5.parentNode;R5!==document.body&&R5!==document.documentElement?(R5===document&&(R5=F0()),t.top+=R5.scrollTop,t.left+=R5.scrollLeft):R5=F0(),MH=Jd(R5)}Q1=A1.cloneNode(!0),q2(Q1,C.ghostClass,!1),q2(Q1,C.fallbackClass,!0),q2(Q1,C.dragClass,!0),w1(Q1,"transition",""),w1(Q1,"transform",""),w1(Q1,"box-sizing","border-box"),w1(Q1,"margin",0),w1(Q1,"top",t.top),w1(Q1,"left",t.left),w1(Q1,"width",t.width),w1(Q1,"height",t.height),w1(Q1,"opacity","0.8"),w1(Q1,"position",Xe?"absolute":"fixed"),w1(Q1,"zIndex","100000"),w1(Q1,"pointerEvents","none"),W1.ghost=Q1,e.appendChild(Q1),w1(Q1,"transform-origin",tp/parseInt(Q1.style.width)*100+"% "+rp/parseInt(Q1.style.height)*100+"%")}},_onDragStart:function(e,t){var C=this,i=e.dataTransfer,o=C.options;if(K5("dragStart",this,{evt:e}),W1.eventCanceled){this._onDrop();return}K5("setupClone",this),W1.eventCanceled||(Y2=_H(A1),Y2.removeAttribute("id"),Y2.draggable=!1,Y2.style["will-change"]="",this._hideClone(),q2(Y2,this.options.chosenClass,!1),W1.clone=Y2),C.cloneId=Ct(function(){K5("clone",C),!W1.eventCanceled&&(C.options.removeCloneOnHide||K2.insertBefore(Y2,A1),C._hideClone(),D5({sortable:C,name:"clone"}))}),!t&&q2(A1,o.dragClass,!0),t?(Ht=!0,C._loopId=setInterval(C._emulateDragOver,50)):(t2(document,"mouseup",C._onDrop),t2(document,"touchend",C._onDrop),t2(document,"touchcancel",C._onDrop),i&&(i.effectAllowed="move",o.setData&&o.setData.call(C,i,A1)),o2(document,"drop",C),w1(A1,"transform","translateZ(0)")),S7=!0,C._dragStartId=Ct(C._dragStarted.bind(C,t,e)),o2(document,"selectstart",C),v6=!0,window.getSelection().removeAllRanges(),b6&&w1(document.body,"user-select","none")},_onDragOver:function(e){var t=this.el,C=e.target,i,o,H,V=this.options,n=V.group,L=W1.active,M=Ye===n,u=V.sort,f=Z5||L,E,S=this,B=!1;if(hH)return;function K(U1,C5){K5(U1,S,z0({evt:e,isOwner:M,axis:E?"vertical":"horizontal",revert:H,dragRect:i,targetRect:o,canSort:u,fromSortable:f,target:C,completed:I,onMove:function(i5,k5){return Qe(K2,t,A1,i,i5,F2(i5),e,k5)},changed:C1},C5))}function G(){K("dragOverAnimationCapture"),S.captureAnimationState(),S!==f&&f.captureAnimationState()}function I(U1){return K("dragOverCompleted",{insertion:U1}),U1&&(M?L._hideClone():L._showClone(S),S!==f&&(q2(A1,Z5?Z5.options.ghostClass:L.options.ghostClass,!1),q2(A1,V.ghostClass,!0)),Z5!==S&&S!==W1.active?Z5=S:S===W1.active&&Z5&&(Z5=null),f===S&&(S._ignoreWhileAnimating=C),S.animateAll(function(){K("dragOverAnimationComplete"),S._ignoreWhileAnimating=null}),S!==f&&(f.animateAll(),f._ignoreWhileAnimating=null)),(C===A1&&!A1.animated||C===t&&!C.animated)&&(b7=null),!V.dragoverBubble&&!e.rootEl&&C!==document&&(A1.parentNode[w5]._isOutsideThisEl(e.target),!U1&&A4(e)),!V.dragoverBubble&&e.stopPropagation&&e.stopPropagation(),B=!0}function C1(){i0=r5(A1),k3=r5(A1,V.draggable),D5({sortable:S,name:"change",toEl:t,newIndex:i0,newDraggableIndex:k3,originalEvent:e})}if(e.preventDefault!==void 0&&e.cancelable&&e.preventDefault(),C=q5(C,V.draggable,t,!0),K("dragOver"),W1.eventCanceled)return B;if(A1.contains(e.target)||C.animated&&C.animatingX&&C.animatingY||S._ignoreWhileAnimating===C)return I(!1);if(Ht=!1,L&&!V.disabled&&(M?u||(H=t5!==K2):Z5===this||(this.lastPutMode=Ye.checkPull(this,L,A1,e))&&n.checkPut(this,L,A1,e))){if(E=this._getDirection(e,C)==="vertical",i=F2(A1),K("dragOverValid"),W1.eventCanceled)return B;if(H)return t5=K2,G(),this._hideClone(),K("revert"),W1.eventCanceled||(h4?K2.insertBefore(A1,h4):K2.appendChild(A1)),I(!0);var y=bH(t,V.draggable);if(!y||v_(e,E,this)&&!y.animated){if(y===A1)return I(!1);if(y&&t===e.target&&(C=y),C&&(o=F2(C)),Qe(K2,t,A1,i,C,o,e,!!C)!==!1)return G(),y&&y.nextSibling?t.insertBefore(A1,y.nextSibling):t.appendChild(A1),t5=t,C1(),I(!0)}else if(y&&f_(e,E,this)){var N=Z7(t,0,V,!0);if(N===A1)return I(!1);if(C=N,o=F2(C),Qe(K2,t,A1,i,C,o,e,!1)!==!1)return G(),t.insertBefore(A1,N),t5=t,C1(),I(!0)}else if(C.parentNode===t){o=F2(C);var v=0,_,h=A1.parentNode!==t,T=!p_(A1.animated&&A1.toRect||i,C.animated&&C.toRect||o,E),D=E?"top":"left",f1=Qd(C,"top","top")||Qd(A1,"top","top"),S1=f1?f1.scrollTop:void 0;b7!==C&&(_=o[D],Z6=!1,qe=!T&&V.invertSwap||h),v=g_(e,C,o,E,T?1:V.swapThreshold,V.invertedSwapThreshold==null?V.swapThreshold:V.invertedSwapThreshold,qe,b7===C);var y1;if(v!==0){var l1=r5(A1);do l1-=v,y1=t5.children[l1];while(y1&&(w1(y1,"display")==="none"||y1===Q1))}if(v===0||y1===C)return I(!1);b7=C,y6=v;var H2=C.nextElementSibling,M1=!1;M1=v===1;var r2=Qe(K2,t,A1,i,C,o,e,M1);if(r2!==!1)return(r2===1||r2===-1)&&(M1=r2===1),hH=!0,setTimeout(h_,30),G(),M1&&!H2?t.appendChild(A1):C.parentNode.insertBefore(A1,M1?H2:C),f1&&sp(f1,0,S1-f1.scrollTop),t5=A1.parentNode,_!==void 0&&!qe&&(rt=Math.abs(_-F2(C)[D])),C1(),I(!0)}if(t.contains(A1))return I(!1)}return!1},_ignoreWhileAnimating:null,_offMoveEvents:function(){t2(document,"mousemove",this._onTouchMove),t2(document,"touchmove",this._onTouchMove),t2(document,"pointermove",this._onTouchMove),t2(document,"dragover",A4),t2(document,"mousemove",A4),t2(document,"touchmove",A4)},_offUpEvents:function(){var e=this.el.ownerDocument;t2(e,"mouseup",this._onDrop),t2(e,"touchend",this._onDrop),t2(e,"pointerup",this._onDrop),t2(e,"pointercancel",this._onDrop),t2(e,"touchcancel",this._onDrop),t2(document,"selectstart",this)},_onDrop:function(e){var t=this.el,C=this.options;if(i0=r5(A1),k3=r5(A1,C.draggable),K5("drop",this,{evt:e}),t5=A1&&A1.parentNode,i0=r5(A1),k3=r5(A1,C.draggable),W1.eventCanceled){this._nulling();return}S7=!1,qe=!1,Z6=!1,clearInterval(this._loopId),clearTimeout(this._dragStartTimer),fH(this.cloneId),fH(this._dragStartId),this.nativeDraggable&&(t2(document,"drop",this),t2(t,"dragstart",this._onDragStart)),this._offMoveEvents(),this._offUpEvents(),b6&&w1(document.body,"user-select",""),w1(A1,"transform",""),e&&(v6&&(e.cancelable&&e.preventDefault(),!C.dropBubble&&e.stopPropagation()),Q1&&Q1.parentNode&&Q1.parentNode.removeChild(Q1),(K2===t5||Z5&&Z5.lastPutMode!=="clone")&&Y2&&Y2.parentNode&&Y2.parentNode.removeChild(Y2),A1&&(this.nativeDraggable&&t2(A1,"dragend",this),cH(A1),A1.style["will-change"]="",v6&&!S7&&q2(A1,Z5?Z5.options.ghostClass:this.options.ghostClass,!1),q2(A1,this.options.chosenClass,!1),D5({sortable:this,name:"unchoose",toEl:t5,newIndex:null,newDraggableIndex:null,originalEvent:e}),K2!==t5?(i0>=0&&(D5({rootEl:t5,name:"add",toEl:t5,fromEl:K2,originalEvent:e}),D5({sortable:this,name:"remove",toEl:t5,originalEvent:e}),D5({rootEl:t5,name:"sort",toEl:t5,fromEl:K2,originalEvent:e}),D5({sortable:this,name:"sort",toEl:t5,originalEvent:e})),Z5&&Z5.save()):i0!==y7&&i0>=0&&(D5({sortable:this,name:"update",toEl:t5,originalEvent:e}),D5({sortable:this,name:"sort",toEl:t5,originalEvent:e})),W1.active&&((i0==null||i0===-1)&&(i0=y7,k3=S6),D5({sortable:this,name:"end",toEl:t5,originalEvent:e}),this.save()))),this._nulling()},_nulling:function(){K5("nulling",this),K2=A1=t5=Q1=h4=Y2=tt=O3=u4=_0=v6=i0=k3=y7=S6=b7=y6=Z5=Ye=W1.dragged=W1.ghost=W1.clone=W1.active=null;var e=this.el;Vt.forEach(function(t){e.contains(t)&&(t.checked=!0)}),Vt.length=sH=lH=0},handleEvent:function(e){switch(e.type){case"drop":case"dragend":this._onDrop(e);break;case"dragenter":case"dragover":A1&&(this._onDragOver(e),A_(e));break;case"selectstart":e.preventDefault();break}},toArray:function(){for(var e=[],t,C=this.el.children,i=0,o=C.length,H=this.options;i<o;i++)t=C[i],q5(t,H.draggable,this.el,!1)&&e.push(t.getAttribute(H.dataIdAttr)||b_(t));return e},sort:function(e,t){var C={},i=this.el;this.toArray().forEach(function(o,H){var V=i.children[H];q5(V,this.options.draggable,i,!1)&&(C[o]=V)},this),t&&this.captureAnimationState(),e.forEach(function(o){C[o]&&(i.removeChild(C[o]),i.appendChild(C[o]))}),t&&this.animateAll()},save:function(){var e=this.options.store;e&&e.set&&e.set(this)},closest:function(e,t){return q5(e,t||this.options.draggable,this.el,!1)},option:function(e,t){var C=this.options;if(t===void 0)return C[e];var i=k6.modifyOption(this,e,t);typeof i<"u"?C[e]=i:C[e]=t,e==="group"&&dp(C)},destroy:function(){K5("destroy",this);var e=this.el;e[w5]=null,t2(e,"mousedown",this._onTapStart),t2(e,"touchstart",this._onTapStart),t2(e,"pointerdown",this._onTapStart),this.nativeDraggable&&(t2(e,"dragover",this),t2(e,"dragenter",this)),Array.prototype.forEach.call(e.querySelectorAll("[draggable]"),function(t){t.removeAttribute("draggable")}),this._onDrop(),this._disableDelayedDragEvents(),at.splice(at.indexOf(this.el),1),this.el=e=null},_hideClone:function(){if(!O3){if(K5("hideClone",this),W1.eventCanceled)return;w1(Y2,"display","none"),this.options.removeCloneOnHide&&Y2.parentNode&&Y2.parentNode.removeChild(Y2),O3=!0}},_showClone:function(e){if(e.lastPutMode!=="clone"){this._hideClone();return}if(O3){if(K5("showClone",this),W1.eventCanceled)return;A1.parentNode==K2&&!this.options.group.revertClone?K2.insertBefore(Y2,A1):h4?K2.insertBefore(Y2,h4):K2.appendChild(Y2),this.options.group.revertClone&&this.animate(A1,Y2),w1(Y2,"display",""),O3=!1}}};Lt&&o2(document,"touchmove",function(r){(W1.active||S7)&&r.cancelable&&r.preventDefault()});W1.utils={on:o2,off:t2,css:w1,find:np,is:function(e,t){return!!q5(e,t,e,!1)},extend:n_,throttle:Lp,closest:q5,toggleClass:q2,clone:_H,index:r5,nextTick:Ct,cancelNextTick:fH,detectDirection:cp,getChild:Z7,expando:w5};W1.get=function(r){return r[w5]};W1.mount=function(){for(var r=arguments.length,e=new Array(r),t=0;t<r;t++)e[t]=arguments[t];e[0].constructor===Array&&(e=e[0]),e.forEach(function(C){if(!C.prototype||!C.prototype.constructor)throw"Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(C));C.utils&&(W1.utils=z0(z0({},W1.utils),C.utils)),k6.mount(C)})};W1.create=function(r,e){return new W1(r,e)};W1.version=a_;M5=[],gH=!1;mH=Lp(function(r,e,t,C){if(e.scroll){var i=(r.touches?r.touches[0]:r).clientX,o=(r.touches?r.touches[0]:r).clientY,H=e.scrollSensitivity,V=e.scrollSpeed,n=F0(),L=!1,M;vH!==t&&(vH=t,it(),g6=e.scroll,M=e.scrollFn,g6===!0&&(g6=E3(t,!0)));var u=0,f=g6;do{var E=f,S=F2(E),B=S.top,K=S.bottom,G=S.left,I=S.right,C1=S.width,y=S.height,N=void 0,v=void 0,_=E.scrollWidth,h=E.scrollHeight,T=w1(E),D=E.scrollLeft,f1=E.scrollTop;E===n?(N=C1<_&&(T.overflowX==="auto"||T.overflowX==="scroll"||T.overflowX==="visible"),v=y<h&&(T.overflowY==="auto"||T.overflowY==="scroll"||T.overflowY==="visible")):(N=C1<_&&(T.overflowX==="auto"||T.overflowX==="scroll"),v=y<h&&(T.overflowY==="auto"||T.overflowY==="scroll"));var S1=N&&(Math.abs(I-i)<=H&&D+C1<_)-(Math.abs(G-i)<=H&&!!D),y1=v&&(Math.abs(K-o)<=H&&f1+y<h)-(Math.abs(B-o)<=H&&!!f1);if(!M5[u])for(var l1=0;l1<=u;l1++)M5[l1]||(M5[l1]={});(M5[u].vx!=S1||M5[u].vy!=y1||M5[u].el!==E)&&(M5[u].el=E,M5[u].vx=S1,M5[u].vy=y1,clearInterval(M5[u].pid),(S1!=0||y1!=0)&&(L=!0,M5[u].pid=setInterval(function(){C&&this.layer===0&&W1.active._onTouchMove(nt);var H2=M5[this.layer].vy?M5[this.layer].vy*V:0,M1=M5[this.layer].vx?M5[this.layer].vx*V:0;typeof M=="function"&&M.call(W1.dragged.parentNode[w5],M1,H2,r,nt,M5[this.layer].el)!=="continue"||sp(M5[this.layer].el,M1,H2)}.bind({layer:u}),24))),u++}while(e.bubbleScroll&&f!==n&&(f=E3(f,!1)));gH=L}},30),up=function(e){var t=e.originalEvent,C=e.putSortable,i=e.dragEl,o=e.activeSortable,H=e.dispatchSortableEvent,V=e.hideGhostForTarget,n=e.unhideGhostForTarget;if(t){var L=C||o;V();var M=t.changedTouches&&t.changedTouches.length?t.changedTouches[0]:t,u=document.elementFromPoint(M.clientX,M.clientY);n(),L&&!L.el.contains(u)&&(H("spill"),this.onSpill({dragEl:i,putSortable:C}))}};SH.prototype={startIndex:null,dragStart:function(e){var t=e.oldDraggableIndex;this.startIndex=t},onSpill:function(e){var t=e.dragEl,C=e.putSortable;this.sortable.captureAnimationState(),C&&C.captureAnimationState();var i=Z7(this.sortable.el,this.startIndex,this.options);i?this.sortable.el.insertBefore(t,i):this.sortable.el.appendChild(t),this.sortable.animateAll(),C&&C.animateAll()},drop:up};m0(SH,{pluginName:"revertOnSpill"});yH.prototype={onSpill:function(e){var t=e.dragEl,C=e.putSortable,i=C||this.sortable;i.captureAnimationState(),t.parentNode&&t.parentNode.removeChild(t),i.animateAll()},drop:up};m0(yH,{pluginName:"removeOnSpill"});y_=[yH,SH];X1=[],C0=[],A6=!1,Y5=!1,_7=!1;E_=W1});var O6,T_,C3,fp=d(()=>{k1();e1();L1();zd();Kd();c1();v2();D2();Ne();V6();ze();T_=new Set(["spacer"]),C3=class extends D1{constructor(){super(...arguments);this._attached=!1;this._renderEmptySortable=!1;this._selectorKey=0}connectedCallback(){super.connectedCallback(),this._attached=!0}disconnectedCallback(){super.disconnectedCallback(),this._attached=!1}render(){if(!this.chips||!this.hass)return x;let t=p1(this.hass);return c`
      <h3>
        ${this.label||`${t("editor.chip.chip-picker.chips")} (${this.hass.localize("ui.panel.lovelace.editor.card.config.required")})`}
      </h3>
      <div class="chips">
        ${Nd([this.chips,this._renderEmptySortable],()=>this._renderEmptySortable?"":this.chips.map((C,i)=>c`
                  <div class="chip">
                    <div class="handle">
                      <ha-icon icon="mdi:drag"></ha-icon>
                    </div>
                    ${c`
                      <div class="special-row">
                        <div>
                          <span> ${this._renderChipLabel(C)}</span>
                          <span class="secondary">
                            ${this._renderChipSecondary(C)}
                          </span>
                        </div>
                      </div>
                    `}
                    ${T_.has(C.type)?x:c`
                          <ha-icon-button
                            .label=${t("editor.chip.chip-picker.edit")}
                            class="edit-icon"
                            .index=${i}
                            @click=${this._editChip}
                          >
                            <ha-icon icon="mdi:pencil"></ha-icon>
                          </ha-icon-button>
                        `}
                    <ha-icon-button
                      .label=${t("editor.chip.chip-picker.clear")}
                      class="remove-icon"
                      .index=${i}
                      @click=${this._removeChip}
                    >
                      <ha-icon icon="mdi:close"></ha-icon>
                    </ha-icon-button>
                  </div>
                `))}
      </div>
      ${Wd(this._selectorKey,c`<ha-selector
          .hass=${this.hass}
          .label=${t("editor.chip.chip-picker.add")}
          .value=${""}
          .selector=${{select:{options:Re.map(C=>({value:C,label:t(`editor.chip.chip-picker.types.${C}`)})),mode:"dropdown"}}}
          @value-changed=${this._addChips}
        ></ha-selector>`)}
    `}updated(t){super.updated(t);let C=t.has("_attached"),i=t.has("chips");if(!(!i&&!C)){if(C&&!this._attached){this._sortable?.destroy(),this._sortable=void 0;return}if(!this._sortable&&this.chips){this._createSortable();return}i&&this._handleChipsChanged()}}async _handleChipsChanged(){this._renderEmptySortable=!0,await this.updateComplete;let t=this.shadowRoot.querySelector(".chips");for(;t.lastElementChild;)t.removeChild(t.lastElementChild);this._renderEmptySortable=!1}async _createSortable(){if(!O6){let t=await Promise.resolve().then(()=>(hp(),Ap));O6=t.Sortable,O6.mount(t.OnSpill),O6.mount(t.AutoScroll())}this._sortable=new O6(this.shadowRoot.querySelector(".chips"),{animation:150,fallbackClass:"sortable-fallback",handle:".handle",onEnd:async t=>this._chipMoved(t)})}async _addChips(t){let C=t.detail.value??"";if(C==="")return;let i;C==="conditional"&&await Fe();let o=M6(C);o&&o.getStubConfig?i=await o.getStubConfig(this.hass):i={type:C};let H=this.chips.concat(i);this._selectorKey++,m1(this,"chips-changed",{chips:H})}_chipMoved(t){if(t.oldIndex===t.newIndex)return;let C=this.chips.concat();C.splice(t.newIndex,0,C.splice(t.oldIndex,1)[0]),m1(this,"chips-changed",{chips:C})}_removeChip(t){let C=t.currentTarget.index,i=this.chips.concat();i.splice(C,1),m1(this,"chips-changed",{chips:i})}_editChip(t){let C=t.currentTarget.index;m1(this,"edit-detail-element",{subElementConfig:{index:C,type:"chip",elementConfig:this.chips[C]}})}_renderChipLabel(t){return p1(this.hass)(`editor.chip.chip-picker.types.${t.type}`)}_renderChipSecondary(t){let C=p1(this.hass);if("entity"in t&&t.entity)return`${this.getEntityName(t.entity)??t.entity??""}`;if("chip"in t&&t.chip){let i=C(`editor.chip.chip-picker.types.${t.chip.type}`);return this._renderChipSecondary(t.chip)?`${this._renderChipSecondary(t.chip)} (via ${i})`:i}return""}getEntityName(t){if(!this.hass)return;let C=this.hass.states[t];if(C)return C.attributes.friendly_name}static get styles(){return[[super.styles,Yn,P`
        .chip {
          display: flex;
          align-items: center;
        }

        ha-icon {
          display: flex;
        }

        ha-select {
          width: 100%;
        }

        .chip .handle {
          padding-right: 8px;
          cursor: move;
        }

        .chip .handle > * {
          pointer-events: none;
        }

        .special-row {
          height: 60px;
          font-size: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-grow: 1;
        }

        .special-row div {
          display: flex;
          flex-direction: column;
        }

        .remove-icon,
        .edit-icon {
          --mdc-icon-button-size: 36px;
          color: var(--secondary-text-color);
        }

        .secondary {
          font-size: 12px;
          color: var(--secondary-text-color);
        }
      `],Q("src/cards/chips-card/chips-card-chips-editor.ts")]}};s([k({attribute:!1})],C3.prototype,"chips",2),s([k()],C3.prototype,"label",2),s([z()],C3.prototype,"_attached",2),s([z()],C3.prototype,"_renderEmptySortable",2),s([z()],C3.prototype,"_selectorKey",2),C3=s([w("island-chips-card-chips-editor")],C3)});var vp={};Z1(vp,{ChipsCardEditor:()=>v4});var R_,P_,B_,$_,I_,D_,N_,F_,z_,U_,G_,W_,v4,gp=d(()=>{e1();L1();Y1();c1();v2();O5();d5();d2();D2();e5();Dd();fp();aH();R_=x1({type:Q2("action"),icon:O(i1()),icon_color:O(i1()),tap_action:O(y2),hold_action:O(y2),double_tap_action:O(y2)}),P_=x1({type:Q2("back"),icon:O(i1()),icon_color:O(i1())}),B_=x1({type:Q2("entity"),entity:O(i1()),name:O(ke),content_info:O(i1()),icon:O(i1()),icon_color:O(i1()),use_entity_picture:O(G1()),tap_action:O(y2),hold_action:O(y2),double_tap_action:O(y2)}),$_=x1({type:Q2("menu"),icon:O(i1()),icon_color:O(i1())}),I_=x1({type:Q2("quickbar"),icon:O(i1()),mode:O(u5(["command","device","entity"]))}),D_=x1({type:Q2("weather"),entity:O(i1()),tap_action:O(y2),hold_action:O(y2),double_tap_action:O(y2),show_temperature:O(G1()),show_conditions:O(G1())}),N_=x1({type:Q2("conditional"),chip:O(n0()),conditions:O(w2(n0()))}),F_=x1({type:Q2("light"),entity:O(i1()),name:O(ke),content_info:O(i1()),icon:O(i1()),use_light_color:O(G1()),tap_action:O(y2),hold_action:O(y2),double_tap_action:O(y2)}),z_=x1({type:Q2("template"),entity:O(i1()),tap_action:O(y2),hold_action:O(y2),double_tap_action:O(y2),content:O(i1()),icon:O(i1()),icon_color:O(i1()),picture:O(i1()),entity_id:O(H5([i1(),w2(i1())]))}),U_=x1({type:Q2("spacer")}),G_=w8(r=>{if(r&&typeof r=="object"&&"type"in r)switch(r.type){case"action":return R_;case"back":return P_;case"entity":return B_;case"menu":return $_;case"quickbar":return I_;case"weather":return D_;case"conditional":return N_;case"light":return F_;case"template":return z_;case"spacer":return U_}return x1()}),W_=$1(p2,x1({chips:w2(G_),alignment:O(i1())})),v4=class extends D1{connectedCallback(){super.connectedCallback(),C2()}setConfig(e){a2(e,W_),this._config=e}get _title(){return this._config.title||""}get _theme(){return this._config.theme||""}render(){if(!this.hass||!this._config)return x;if(this._subElementEditorConfig)return c`
        <island-sub-element-editor
          .hass=${this.hass}
          .config=${this._subElementEditorConfig}
          @go-back=${this._goBack}
          @config-changed=${this._handleSubElementChanged}
        >
        </island-sub-element-editor>
      `;let e=p1(this.hass);return c`
      <div class="card-config">
        <ha-selector
          .hass=${this.hass}
          .label="${e("editor.card.chips.alignment")} (${this.hass.localize("ui.panel.lovelace.editor.card.config.optional")})"
          .value=${this._config.alignment??""}
          .selector=${{select:{options:Ze(e),mode:"dropdown"}}}
          @value-changed=${this._alignmentChanged}
        ></ha-selector>
      </div>
      <island-chips-card-chips-editor
        .hass=${this.hass}
        .chips=${this._config.chips}
        @chips-changed=${this._valueChanged}
        @edit-detail-element=${this._editDetailElement}
      ></island-chips-card-chips-editor>
    `}_alignmentChanged(e){if(e.stopPropagation(),!this._config)return;let t=e.detail.value,C={...this._config};t?C.alignment=t:delete C.alignment,m1(this,"config-changed",{config:C})}_valueChanged(e){if(!this._config||!this.hass)return;let t=e.target,C=t.configValue||this._subElementEditorConfig?.type,i=t.checked??e.detail.value??t.value;if(C==="chip"||e.detail&&e.detail.chips){let o=e.detail.chips||this._config.chips.concat();C==="chip"&&(i?o[this._subElementEditorConfig.index]=i:(o.splice(this._subElementEditorConfig.index,1),this._goBack()),this._subElementEditorConfig.elementConfig=i),this._config={...this._config,chips:o}}else C&&(i?this._config={...this._config,[C]:i}:(this._config={...this._config},delete this._config[C]));m1(this,"config-changed",{config:this._config})}_handleSubElementChanged(e){if(e.stopPropagation(),!this._config||!this.hass)return;let t=this._subElementEditorConfig?.type,C=e.detail.config;if(t==="chip"){let i=this._config.chips.concat();C?i[this._subElementEditorConfig.index]=C:(i.splice(this._subElementEditorConfig.index,1),this._goBack()),this._config={...this._config,chips:i}}else t&&(C===""?(this._config={...this._config},delete this._config[t]):this._config={...this._config,[t]:C});this._subElementEditorConfig={...this._subElementEditorConfig,elementConfig:C},m1(this,"config-changed",{config:this._config})}_editDetailElement(e){this._subElementEditorConfig=e.detail.subElementConfig}_goBack(){this._subElementEditorConfig=void 0}};s([z()],v4.prototype,"_config",2),s([z()],v4.prototype,"_subElementEditorConfig",2),v4=s([w(Ke)],v4)});var E6,st,lt,ZH=d(()=>{l5();E6=`${n2}-climate-card`,st=`${E6}-editor`,lt=["climate"]});var kp,Op,Ep=d(()=>{Y1();l2();d2();O5();d5();kp=["auto","heat_cool","heat","cool","dry","fan_only","off"],Op=$1(p2,$1(R2,Z2,b2),x1({show_temperature_control:O(G1()),hvac_modes:O(w2(i1())),collapsible_controls:O(G1())}))});var Tp={};Z1(Tp,{ClimateCardEditor:()=>w7});var J_,eS,w7,Rp=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();Ep();ZH();J_=["hvac_modes","show_temperature_control"],eS=T1((r,e,t)=>[{name:"entity",selector:{entity:{domain:lt}}},f2(t),{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...T2(e),{type:"grid",name:"",schema:[{name:"hvac_modes",selector:{select:{options:kp.map(C=>({value:C,label:r(`component.climate.entity_component._.state.${C}`)})),mode:"dropdown",multiple:!0}}},{name:"show_temperature_control",selector:{boolean:{}}},{name:"collapsible_controls",selector:{boolean:{}}}]},...e2()]),w7=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):J_.includes(t.name)?C(`editor.card.climate.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,Op),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=eS(this.hass.localize,t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],w7.prototype,"_config",2),w7=s([w(st)],w7)});var R6,ct,dt,wH=d(()=>{l5();R6=`${n2}-cover-card`,ct=`${R6}-editor`,dt=["cover"]});var $p=va((r51,pt)=>{(function(r,e,t,C){"use strict";var i=["","webkit","Moz","MS","ms","o"],o=e.createElement("div"),H="function",V=Math.round,n=Math.abs,L=Date.now;function M(p,A,b){return setTimeout(I(p,b),A)}function u(p,A,b){return Array.isArray(p)?(f(p,b[A],b),!0):!1}function f(p,A,b){var F;if(p)if(p.forEach)p.forEach(A,b);else if(p.length!==C)for(F=0;F<p.length;)A.call(b,p[F],F,p),F++;else for(F in p)p.hasOwnProperty(F)&&A.call(b,p[F],F,p)}function E(p,A,b){var F="DEPRECATED METHOD: "+A+`
`+b+` AT 
`;return function(){var a1=new Error("get-stack-trace"),g1=a1&&a1.stack?a1.stack.replace(/^[^\(]+?[\n$]/gm,"").replace(/^\s+at\s+/gm,"").replace(/^Object.<anonymous>\s*\(/gm,"{anonymous}()@"):"Unknown Stack Trace",M2=r.console&&(r.console.warn||r.console.log);return M2&&M2.call(r.console,F,g1),p.apply(this,arguments)}}var S;typeof Object.assign!="function"?S=function(A){if(A===C||A===null)throw new TypeError("Cannot convert undefined or null to object");for(var b=Object(A),F=1;F<arguments.length;F++){var a1=arguments[F];if(a1!==C&&a1!==null)for(var g1 in a1)a1.hasOwnProperty(g1)&&(b[g1]=a1[g1])}return b}:S=Object.assign;var B=E(function(A,b,F){for(var a1=Object.keys(b),g1=0;g1<a1.length;)(!F||F&&A[a1[g1]]===C)&&(A[a1[g1]]=b[a1[g1]]),g1++;return A},"extend","Use `assign`."),K=E(function(A,b){return B(A,b,!0)},"merge","Use `assign`.");function G(p,A,b){var F=A.prototype,a1;a1=p.prototype=Object.create(F),a1.constructor=p,a1._super=F,b&&S(a1,b)}function I(p,A){return function(){return p.apply(A,arguments)}}function C1(p,A){return typeof p==H?p.apply(A&&A[0]||C,A):p}function y(p,A){return p===C?A:p}function N(p,A,b){f(T(A),function(F){p.addEventListener(F,b,!1)})}function v(p,A,b){f(T(A),function(F){p.removeEventListener(F,b,!1)})}function _(p,A){for(;p;){if(p==A)return!0;p=p.parentNode}return!1}function h(p,A){return p.indexOf(A)>-1}function T(p){return p.trim().split(/\s+/g)}function D(p,A,b){if(p.indexOf&&!b)return p.indexOf(A);for(var F=0;F<p.length;){if(b&&p[F][b]==A||!b&&p[F]===A)return F;F++}return-1}function f1(p){return Array.prototype.slice.call(p,0)}function S1(p,A,b){for(var F=[],a1=[],g1=0;g1<p.length;){var M2=A?p[g1][A]:p[g1];D(a1,M2)<0&&F.push(p[g1]),a1[g1]=M2,g1++}return b&&(A?F=F.sort(function(b5,B5){return b5[A]>B5[A]}):F=F.sort()),F}function y1(p,A){for(var b,F,a1=A[0].toUpperCase()+A.slice(1),g1=0;g1<i.length;){if(b=i[g1],F=b?b+a1:A,F in p)return F;g1++}return C}var l1=1;function H2(){return l1++}function M1(p){var A=p.ownerDocument||p;return A.defaultView||A.parentWindow||r}var r2=/mobile|tablet|ip(ad|hone|od)|android/i,U1="ontouchstart"in r,C5=y1(r,"PointerEvent")!==C,P5=U1&&r2.test(navigator.userAgent),i5="touch",k5="pen",x5="mouse",N5="kinect",o5=25,H1=1,m=2,g=4,Z=8,q=1,t1=2,u1=4,j1=8,u2=16,A2=t1|u1,z2=j1|u2,P2=A2|z2,X2=["x","y"],k2=["clientX","clientY"];function L2(p,A){var b=this;this.manager=p,this.callback=A,this.element=p.element,this.target=p.options.inputTarget,this.domHandler=function(F){C1(p.options.enable,[p])&&b.handler(F)},this.init()}L2.prototype={handler:function(){},init:function(){this.evEl&&N(this.element,this.evEl,this.domHandler),this.evTarget&&N(this.target,this.evTarget,this.domHandler),this.evWin&&N(M1(this.element),this.evWin,this.domHandler)},destroy:function(){this.evEl&&v(this.element,this.evEl,this.domHandler),this.evTarget&&v(this.target,this.evTarget,this.domHandler),this.evWin&&v(M1(this.element),this.evWin,this.domHandler)}};function Q5(p){var A,b=p.options.inputClass;return b?A=b:C5?A=b1:P5?A=r8:U1?A=Jt:A=r1,new A(p,i3)}function i3(p,A,b){var F=b.pointers.length,a1=b.changedPointers.length,g1=A&H1&&F-a1===0,M2=A&(g|Z)&&F-a1===0;b.isFirst=!!g1,b.isFinal=!!M2,g1&&(p.session={}),b.eventType=A,O4(p,b),p.emit("hammer.input",b),p.recognize(b),p.session.prevInput=b}function O4(p,A){var b=p.session,F=A.pointers,a1=F.length;b.firstInput||(b.firstInput=o3(A)),a1>1&&!b.firstMultiple?b.firstMultiple=o3(A):a1===1&&(b.firstMultiple=!1);var g1=b.firstInput,M2=b.firstMultiple,p5=M2?M2.center:g1.center,b5=A.center=E4(F);A.timeStamp=L(),A.deltaTime=A.timeStamp-g1.timeStamp,A.angle=X(p5,b5),A.distance=R(p5,b5),y0(b,A),A.offsetDirection=a(A.deltaX,A.deltaY);var B5=T4(A.deltaTime,A.deltaX,A.deltaY);A.overallVelocityX=B5.x,A.overallVelocityY=B5.y,A.overallVelocity=n(B5.x)>n(B5.y)?B5.x:B5.y,A.scale=M2?W(M2.pointers,F):1,A.rotation=M2?J(M2.pointers,F):0,A.maxPointers=b.prevInput?A.pointers.length>b.prevInput.maxPointers?A.pointers.length:b.prevInput.maxPointers:A.pointers.length,C9(b,A);var k0=p.element;_(A.srcEvent.target,k0)&&(k0=A.srcEvent.target),A.target=k0}function y0(p,A){var b=A.center,F=p.offsetDelta||{},a1=p.prevDelta||{},g1=p.prevInput||{};(A.eventType===H1||g1.eventType===g)&&(a1=p.prevDelta={x:g1.deltaX||0,y:g1.deltaY||0},F=p.offsetDelta={x:b.x,y:b.y}),A.deltaX=a1.x+(b.x-F.x),A.deltaY=a1.y+(b.y-F.y)}function C9(p,A){var b=p.lastInterval||A,F=A.timeStamp-b.timeStamp,a1,g1,M2,p5;if(A.eventType!=Z&&(F>o5||b.velocity===C)){var b5=A.deltaX-b.deltaX,B5=A.deltaY-b.deltaY,k0=T4(F,b5,B5);g1=k0.x,M2=k0.y,a1=n(k0.x)>n(k0.y)?k0.x:k0.y,p5=a(b5,B5),p.lastInterval=A}else a1=b.velocity,g1=b.velocityX,M2=b.velocityY,p5=b.direction;A.velocity=a1,A.velocityX=g1,A.velocityY=M2,A.direction=p5}function o3(p){for(var A=[],b=0;b<p.pointers.length;)A[b]={clientX:V(p.pointers[b].clientX),clientY:V(p.pointers[b].clientY)},b++;return{timeStamp:L(),pointers:A,center:E4(A),deltaX:p.deltaX,deltaY:p.deltaY}}function E4(p){var A=p.length;if(A===1)return{x:V(p[0].clientX),y:V(p[0].clientY)};for(var b=0,F=0,a1=0;a1<A;)b+=p[a1].clientX,F+=p[a1].clientY,a1++;return{x:V(b/A),y:V(F/A)}}function T4(p,A,b){return{x:A/p||0,y:b/p||0}}function a(p,A){return p===A?q:n(p)>=n(A)?p<0?t1:u1:A<0?j1:u2}function R(p,A,b){b||(b=X2);var F=A[b[0]]-p[b[0]],a1=A[b[1]]-p[b[1]];return Math.sqrt(F*F+a1*a1)}function X(p,A,b){b||(b=X2);var F=A[b[0]]-p[b[0]],a1=A[b[1]]-p[b[1]];return Math.atan2(a1,F)*180/Math.PI}function J(p,A){return X(A[1],A[0],k2)+X(p[1],p[0],k2)}function W(p,A){return R(A[0],A[1],k2)/R(p[0],p[1],k2)}var l={mousedown:H1,mousemove:m,mouseup:g},$="mousedown",U="mousemove mouseup";function r1(){this.evEl=$,this.evWin=U,this.pressed=!1,L2.apply(this,arguments)}G(r1,L2,{handler:function(A){var b=l[A.type];b&H1&&A.button===0&&(this.pressed=!0),b&m&&A.which!==1&&(b=g),this.pressed&&(b&g&&(this.pressed=!1),this.callback(this.manager,b,{pointers:[A],changedPointers:[A],pointerType:x5,srcEvent:A}))}});var o1={pointerdown:H1,pointermove:m,pointerup:g,pointercancel:Z,pointerout:Z},n1={2:i5,3:k5,4:x5,5:N5},Y="pointerdown",d1="pointermove pointerup pointercancel";r.MSPointerEvent&&!r.PointerEvent&&(Y="MSPointerDown",d1="MSPointerMove MSPointerUp MSPointerCancel");function b1(){this.evEl=Y,this.evWin=d1,L2.apply(this,arguments),this.store=this.manager.session.pointerEvents=[]}G(b1,L2,{handler:function(A){var b=this.store,F=!1,a1=A.type.toLowerCase().replace("ms",""),g1=o1[a1],M2=n1[A.pointerType]||A.pointerType,p5=M2==i5,b5=D(b,A.pointerId,"pointerId");g1&H1&&(A.button===0||p5)?b5<0&&(b.push(A),b5=b.length-1):g1&(g|Z)&&(F=!0),!(b5<0)&&(b[b5]=A,this.callback(this.manager,g1,{pointers:b,changedPointers:[A],pointerType:M2,srcEvent:A}),F&&b.splice(b5,1))}});var B1={touchstart:H1,touchmove:m,touchend:g,touchcancel:Z},I1="touchstart",K1="touchstart touchmove touchend touchcancel";function J1(){this.evTarget=I1,this.evWin=K1,this.started=!1,L2.apply(this,arguments)}G(J1,L2,{handler:function(A){var b=B1[A.type];if(b===H1&&(this.started=!0),!!this.started){var F=Z0.call(this,A,b);b&(g|Z)&&F[0].length-F[1].length===0&&(this.started=!1),this.callback(this.manager,b,{pointers:F[0],changedPointers:F[1],pointerType:i5,srcEvent:A})}}});function Z0(p,A){var b=f1(p.touches),F=f1(p.changedTouches);return A&(g|Z)&&(b=S1(b.concat(F),"identifier",!0)),[b,F]}var F3={touchstart:H1,touchmove:m,touchend:g,touchcancel:Z},z3="touchstart touchmove touchend touchcancel";function r8(){this.evTarget=z3,this.targetIds={},L2.apply(this,arguments)}G(r8,L2,{handler:function(A){var b=F3[A.type],F=Ou.call(this,A,b);F&&this.callback(this.manager,b,{pointers:F[0],changedPointers:F[1],pointerType:i5,srcEvent:A})}});function Ou(p,A){var b=f1(p.touches),F=this.targetIds;if(A&(H1|m)&&b.length===1)return F[b[0].identifier]=!0,[b,b];var a1,g1,M2=f1(p.changedTouches),p5=[],b5=this.target;if(g1=b.filter(function(B5){return _(B5.target,b5)}),A===H1)for(a1=0;a1<g1.length;)F[g1[a1].identifier]=!0,a1++;for(a1=0;a1<M2.length;)F[M2[a1].identifier]&&p5.push(M2[a1]),A&(g|Z)&&delete F[M2[a1].identifier],a1++;if(p5.length)return[S1(g1.concat(p5),"identifier",!0),p5]}var Eu=2500,sa=25;function Jt(){L2.apply(this,arguments);var p=I(this.handler,this);this.touch=new r8(this.manager,p),this.mouse=new r1(this.manager,p),this.primaryTouch=null,this.lastTouches=[]}G(Jt,L2,{handler:function(A,b,F){var a1=F.pointerType==i5,g1=F.pointerType==x5;if(!(g1&&F.sourceCapabilities&&F.sourceCapabilities.firesTouchEvents)){if(a1)Tu.call(this,b,F);else if(g1&&Ru.call(this,F))return;this.callback(A,b,F)}},destroy:function(){this.touch.destroy(),this.mouse.destroy()}});function Tu(p,A){p&H1?(this.primaryTouch=A.changedPointers[0].identifier,la.call(this,A)):p&(g|Z)&&la.call(this,A)}function la(p){var A=p.changedPointers[0];if(A.identifier===this.primaryTouch){var b={x:A.clientX,y:A.clientY};this.lastTouches.push(b);var F=this.lastTouches,a1=function(){var g1=F.indexOf(b);g1>-1&&F.splice(g1,1)};setTimeout(a1,Eu)}}function Ru(p){for(var A=p.srcEvent.clientX,b=p.srcEvent.clientY,F=0;F<this.lastTouches.length;F++){var a1=this.lastTouches[F],g1=Math.abs(A-a1.x),M2=Math.abs(b-a1.y);if(g1<=sa&&M2<=sa)return!0}return!1}var Ma=y1(o.style,"touchAction"),ca=Ma!==C,da="compute",pa="auto",er="manipulation",U3="none",i9="pan-x",o9="pan-y",C8=Bu();function tr(p,A){this.manager=p,this.set(A)}tr.prototype={set:function(p){p==da&&(p=this.compute()),ca&&this.manager.element.style&&C8[p]&&(this.manager.element.style[Ma]=p),this.actions=p.toLowerCase().trim()},update:function(){this.set(this.manager.options.touchAction)},compute:function(){var p=[];return f(this.manager.recognizers,function(A){C1(A.options.enable,[A])&&(p=p.concat(A.getTouchAction()))}),Pu(p.join(" "))},preventDefaults:function(p){var A=p.srcEvent,b=p.offsetDirection;if(this.manager.session.prevented){A.preventDefault();return}var F=this.actions,a1=h(F,U3)&&!C8[U3],g1=h(F,o9)&&!C8[o9],M2=h(F,i9)&&!C8[i9];if(a1){var p5=p.pointers.length===1,b5=p.distance<2,B5=p.deltaTime<250;if(p5&&b5&&B5)return}if(!(M2&&g1)&&(a1||g1&&b&A2||M2&&b&z2))return this.preventSrc(A)},preventSrc:function(p){this.manager.session.prevented=!0,p.preventDefault()}};function Pu(p){if(h(p,U3))return U3;var A=h(p,i9),b=h(p,o9);return A&&b?U3:A||b?A?i9:o9:h(p,er)?er:pa}function Bu(){if(!ca)return!1;var p={},A=r.CSS&&r.CSS.supports;return["auto","manipulation","pan-y","pan-x","pan-x pan-y","none"].forEach(function(b){p[b]=A?r.CSS.supports("touch-action",b):!0}),p}var i8=1,a0=2,R4=4,H3=8,G0=H3,H9=16,w0=32;function W0(p){this.options=S({},this.defaults,p||{}),this.id=H2(),this.manager=null,this.options.enable=y(this.options.enable,!0),this.state=i8,this.simultaneous={},this.requireFail=[]}W0.prototype={defaults:{},set:function(p){return S(this.options,p),this.manager&&this.manager.touchAction.update(),this},recognizeWith:function(p){if(u(p,"recognizeWith",this))return this;var A=this.simultaneous;return p=o8(p,this),A[p.id]||(A[p.id]=p,p.recognizeWith(this)),this},dropRecognizeWith:function(p){return u(p,"dropRecognizeWith",this)?this:(p=o8(p,this),delete this.simultaneous[p.id],this)},requireFailure:function(p){if(u(p,"requireFailure",this))return this;var A=this.requireFail;return p=o8(p,this),D(A,p)===-1&&(A.push(p),p.requireFailure(this)),this},dropRequireFailure:function(p){if(u(p,"dropRequireFailure",this))return this;p=o8(p,this);var A=D(this.requireFail,p);return A>-1&&this.requireFail.splice(A,1),this},hasRequireFailures:function(){return this.requireFail.length>0},canRecognizeWith:function(p){return!!this.simultaneous[p.id]},emit:function(p){var A=this,b=this.state;function F(a1){A.manager.emit(a1,p)}b<H3&&F(A.options.event+ma(b)),F(A.options.event),p.additionalEvent&&F(p.additionalEvent),b>=H3&&F(A.options.event+ma(b))},tryEmit:function(p){if(this.canEmit())return this.emit(p);this.state=w0},canEmit:function(){for(var p=0;p<this.requireFail.length;){if(!(this.requireFail[p].state&(w0|i8)))return!1;p++}return!0},recognize:function(p){var A=S({},p);if(!C1(this.options.enable,[this,A])){this.reset(),this.state=w0;return}this.state&(G0|H9|w0)&&(this.state=i8),this.state=this.process(A),this.state&(a0|R4|H3|H9)&&this.tryEmit(A)},process:function(p){},getTouchAction:function(){},reset:function(){}};function ma(p){return p&H9?"cancel":p&H3?"end":p&R4?"move":p&a0?"start":""}function ua(p){return p==u2?"down":p==j1?"up":p==t1?"left":p==u1?"right":""}function o8(p,A){var b=A.manager;return b?b.get(p):p}function u0(){W0.apply(this,arguments)}G(u0,W0,{defaults:{pointers:1},attrTest:function(p){var A=this.options.pointers;return A===0||p.pointers.length===A},process:function(p){var A=this.state,b=p.eventType,F=A&(a0|R4),a1=this.attrTest(p);return F&&(b&Z||!a1)?A|H9:F||a1?b&g?A|H3:A&a0?A|R4:a0:w0}});function H8(){u0.apply(this,arguments),this.pX=null,this.pY=null}G(H8,u0,{defaults:{event:"pan",threshold:10,pointers:1,direction:P2},getTouchAction:function(){var p=this.options.direction,A=[];return p&A2&&A.push(o9),p&z2&&A.push(i9),A},directionTest:function(p){var A=this.options,b=!0,F=p.distance,a1=p.direction,g1=p.deltaX,M2=p.deltaY;return a1&A.direction||(A.direction&A2?(a1=g1===0?q:g1<0?t1:u1,b=g1!=this.pX,F=Math.abs(p.deltaX)):(a1=M2===0?q:M2<0?j1:u2,b=M2!=this.pY,F=Math.abs(p.deltaY))),p.direction=a1,b&&F>A.threshold&&a1&A.direction},attrTest:function(p){return u0.prototype.attrTest.call(this,p)&&(this.state&a0||!(this.state&a0)&&this.directionTest(p))},emit:function(p){this.pX=p.deltaX,this.pY=p.deltaY;var A=ua(p.direction);A&&(p.additionalEvent=this.options.event+A),this._super.emit.call(this,p)}});function rr(){u0.apply(this,arguments)}G(rr,u0,{defaults:{event:"pinch",threshold:0,pointers:2},getTouchAction:function(){return[U3]},attrTest:function(p){return this._super.attrTest.call(this,p)&&(Math.abs(p.scale-1)>this.options.threshold||this.state&a0)},emit:function(p){if(p.scale!==1){var A=p.scale<1?"in":"out";p.additionalEvent=this.options.event+A}this._super.emit.call(this,p)}});function Cr(){W0.apply(this,arguments),this._timer=null,this._input=null}G(Cr,W0,{defaults:{event:"press",pointers:1,time:251,threshold:9},getTouchAction:function(){return[pa]},process:function(p){var A=this.options,b=p.pointers.length===A.pointers,F=p.distance<A.threshold,a1=p.deltaTime>A.time;if(this._input=p,!F||!b||p.eventType&(g|Z)&&!a1)this.reset();else if(p.eventType&H1)this.reset(),this._timer=M(function(){this.state=G0,this.tryEmit()},A.time,this);else if(p.eventType&g)return G0;return w0},reset:function(){clearTimeout(this._timer)},emit:function(p){this.state===G0&&(p&&p.eventType&g?this.manager.emit(this.options.event+"up",p):(this._input.timeStamp=L(),this.manager.emit(this.options.event,this._input)))}});function ir(){u0.apply(this,arguments)}G(ir,u0,{defaults:{event:"rotate",threshold:0,pointers:2},getTouchAction:function(){return[U3]},attrTest:function(p){return this._super.attrTest.call(this,p)&&(Math.abs(p.rotation)>this.options.threshold||this.state&a0)}});function or(){u0.apply(this,arguments)}G(or,u0,{defaults:{event:"swipe",threshold:10,velocity:.3,direction:A2|z2,pointers:1},getTouchAction:function(){return H8.prototype.getTouchAction.call(this)},attrTest:function(p){var A=this.options.direction,b;return A&(A2|z2)?b=p.overallVelocity:A&A2?b=p.overallVelocityX:A&z2&&(b=p.overallVelocityY),this._super.attrTest.call(this,p)&&A&p.offsetDirection&&p.distance>this.options.threshold&&p.maxPointers==this.options.pointers&&n(b)>this.options.velocity&&p.eventType&g},emit:function(p){var A=ua(p.offsetDirection);A&&this.manager.emit(this.options.event+A,p),this.manager.emit(this.options.event,p)}});function a8(){W0.apply(this,arguments),this.pTime=!1,this.pCenter=!1,this._timer=null,this._input=null,this.count=0}G(a8,W0,{defaults:{event:"tap",pointers:1,taps:1,interval:300,time:250,threshold:9,posThreshold:10},getTouchAction:function(){return[er]},process:function(p){var A=this.options,b=p.pointers.length===A.pointers,F=p.distance<A.threshold,a1=p.deltaTime<A.time;if(this.reset(),p.eventType&H1&&this.count===0)return this.failTimeout();if(F&&a1&&b){if(p.eventType!=g)return this.failTimeout();var g1=this.pTime?p.timeStamp-this.pTime<A.interval:!0,M2=!this.pCenter||R(this.pCenter,p.center)<A.posThreshold;this.pTime=p.timeStamp,this.pCenter=p.center,!M2||!g1?this.count=1:this.count+=1,this._input=p;var p5=this.count%A.taps;if(p5===0)return this.hasRequireFailures()?(this._timer=M(function(){this.state=G0,this.tryEmit()},A.interval,this),a0):G0}return w0},failTimeout:function(){return this._timer=M(function(){this.state=w0},this.options.interval,this),w0},reset:function(){clearTimeout(this._timer)},emit:function(){this.state==G0&&(this._input.tapCount=this.count,this.manager.emit(this.options.event,this._input))}});function j0(p,A){return A=A||{},A.recognizers=y(A.recognizers,j0.defaults.preset),new Hr(p,A)}j0.VERSION="2.0.7",j0.defaults={domEvents:!1,touchAction:da,enable:!0,inputTarget:null,inputClass:null,preset:[[ir,{enable:!1}],[rr,{enable:!1},["rotate"]],[or,{direction:A2}],[H8,{direction:A2},["swipe"]],[a8],[a8,{event:"doubletap",taps:2},["tap"]],[Cr]],cssProps:{userSelect:"none",touchSelect:"none",touchCallout:"none",contentZooming:"none",userDrag:"none",tapHighlightColor:"rgba(0,0,0,0)"}};var $u=1,Aa=2;function Hr(p,A){this.options=S({},j0.defaults,A||{}),this.options.inputTarget=this.options.inputTarget||p,this.handlers={},this.session={},this.recognizers=[],this.oldCssProps={},this.element=p,this.input=Q5(this),this.touchAction=new tr(this,this.options.touchAction),ha(this,!0),f(this.options.recognizers,function(b){var F=this.add(new b[0](b[1]));b[2]&&F.recognizeWith(b[2]),b[3]&&F.requireFailure(b[3])},this)}Hr.prototype={set:function(p){return S(this.options,p),p.touchAction&&this.touchAction.update(),p.inputTarget&&(this.input.destroy(),this.input.target=p.inputTarget,this.input.init()),this},stop:function(p){this.session.stopped=p?Aa:$u},recognize:function(p){var A=this.session;if(!A.stopped){this.touchAction.preventDefaults(p);var b,F=this.recognizers,a1=A.curRecognizer;(!a1||a1&&a1.state&G0)&&(a1=A.curRecognizer=null);for(var g1=0;g1<F.length;)b=F[g1],A.stopped!==Aa&&(!a1||b==a1||b.canRecognizeWith(a1))?b.recognize(p):b.reset(),!a1&&b.state&(a0|R4|H3)&&(a1=A.curRecognizer=b),g1++}},get:function(p){if(p instanceof W0)return p;for(var A=this.recognizers,b=0;b<A.length;b++)if(A[b].options.event==p)return A[b];return null},add:function(p){if(u(p,"add",this))return this;var A=this.get(p.options.event);return A&&this.remove(A),this.recognizers.push(p),p.manager=this,this.touchAction.update(),p},remove:function(p){if(u(p,"remove",this))return this;if(p=this.get(p),p){var A=this.recognizers,b=D(A,p);b!==-1&&(A.splice(b,1),this.touchAction.update())}return this},on:function(p,A){if(p!==C&&A!==C){var b=this.handlers;return f(T(p),function(F){b[F]=b[F]||[],b[F].push(A)}),this}},off:function(p,A){if(p!==C){var b=this.handlers;return f(T(p),function(F){A?b[F]&&b[F].splice(D(b[F],A),1):delete b[F]}),this}},emit:function(p,A){this.options.domEvents&&Iu(p,A);var b=this.handlers[p]&&this.handlers[p].slice();if(!(!b||!b.length)){A.type=p,A.preventDefault=function(){A.srcEvent.preventDefault()};for(var F=0;F<b.length;)b[F](A),F++}},destroy:function(){this.element&&ha(this,!1),this.handlers={},this.session={},this.input.destroy(),this.element=null}};function ha(p,A){var b=p.element;if(b.style){var F;f(p.options.cssProps,function(a1,g1){F=y1(b.style,g1),A?(p.oldCssProps[F]=b.style[F],b.style[F]=a1):b.style[F]=p.oldCssProps[F]||""}),A||(p.oldCssProps={})}}function Iu(p,A){var b=e.createEvent("Event");b.initEvent(p,!0,!0),b.gesture=A,A.target.dispatchEvent(b)}S(j0,{INPUT_START:H1,INPUT_MOVE:m,INPUT_END:g,INPUT_CANCEL:Z,STATE_POSSIBLE:i8,STATE_BEGAN:a0,STATE_CHANGED:R4,STATE_ENDED:H3,STATE_RECOGNIZED:G0,STATE_CANCELLED:H9,STATE_FAILED:w0,DIRECTION_NONE:q,DIRECTION_LEFT:t1,DIRECTION_RIGHT:u1,DIRECTION_UP:j1,DIRECTION_DOWN:u2,DIRECTION_HORIZONTAL:A2,DIRECTION_VERTICAL:z2,DIRECTION_ALL:P2,Manager:Hr,Input:L2,TouchAction:tr,TouchInput:r8,MouseInput:r1,PointerEventInput:b1,TouchMouseInput:Jt,SingleTouchInput:J1,Recognizer:W0,AttrRecognizer:u0,Tap:a8,Pan:H8,Swipe:or,Pinch:rr,Rotate:ir,Press:Cr,on:N,off:v,each:f,merge:K,extend:B,assign:S,inherit:G,bindFn:I,prefixed:y1});var Du=typeof r<"u"?r:typeof self<"u"?self:{};Du.Hammer=j0,typeof define=="function"&&define.amd?define(function(){return j0}):typeof pt<"u"&&pt.exports?pt.exports=j0:r[t]=j0})(window,document,"Hammer")});var Fp,zp=d(()=>{Y1();l2();d2();O5();d5();Fp=$1(p2,$1(R2,Z2,b2),x1({show_buttons_control:O(G1()),show_position_control:O(G1()),show_tilt_position_control:O(G1()),end_margin:O(w9())}))});var Up={};Z1(Up,{CoverCardEditor:()=>T7});var aS,VS,T7,Gp=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();wH();zp();aS=["show_buttons_control","show_position_control","show_tilt_position_control","end_margin"],VS=T1((r,e)=>[{name:"entity",selector:{entity:{domain:dt}}},f2(e),{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...T2(r),{type:"grid",name:"",schema:[{name:"show_position_control",selector:{boolean:{}}},{name:"show_tilt_position_control",selector:{boolean:{}}},{name:"show_buttons_control",selector:{boolean:{}}}]},{name:"end_margin",default:5,selector:{number:{min:0,max:20,step:1,mode:"slider",unit_of_measurement:"%"}}},...e2()]),T7=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):aS.includes(t.name)?C(`editor.card.cover.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,Fp),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=VS(t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],T7.prototype,"_config",2),T7=s([w(ct)],T7)});var ut,At,OH=d(()=>{l5();ut=`${n2}-empty-card`,At=`${ut}-editor`});var Wp={};Z1(Wp,{EntityCardEditor:()=>P7});var P7,jp=d(()=>{e1();L1();v2();D2();OH();P7=class extends D1{setConfig(){}render(){let e=p1(this.hass);return c`
      <p>${e("editor.card.empty.no_config_options")}</p>
    `}};s([z()],P7.prototype,"_config",2),P7=s([w(At)],P7)});var $6,ht,EH=d(()=>{l5();$6=`${n2}-entity-card`,ht=`${$6}-editor`});var Kp,Yp=d(()=>{Y1();l2();d2();O5();d5();Kp=$1(p2,$1(R2,Z2,b2),x1({icon_color:O(i1())}))});var qp={};Z1(qp,{EntityCardEditor:()=>B7});var LS,B7,Xp=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();EH();Yp();LS=T1((r,e)=>[{name:"entity",selector:{entity:{}}},f2(e),{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}}]},...T2(r),...e2()]),B7=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,Kp),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=LS(t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],B7.prototype,"_config",2),B7=s([w(ht)],B7)});var I6,vt,gt,TH=d(()=>{l5();I6=`${n2}-fan-card`,vt=`${I6}-editor`,gt=["fan"]});var Jp,em=d(()=>{Y1();l2();d2();O5();d5();Jp=$1(p2,$1(R2,Z2,b2),x1({icon_animation:O(G1()),show_percentage_control:O(G1()),show_oscillate_control:O(G1()),show_direction_control:O(G1()),collapsible_controls:O(G1())}))});var tm={};Z1(tm,{FanCardEditor:()=>N7});var sS,lS,N7,rm=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();TH();em();sS=["icon_animation","show_percentage_control","show_oscillate_control","show_direction_control"],lS=T1((r,e)=>[{name:"entity",selector:{entity:{domain:gt}}},f2(e),{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_animation",selector:{boolean:{}}}]},...T2(r),{type:"grid",name:"",schema:[{name:"show_percentage_control",selector:{boolean:{}}},{name:"show_oscillate_control",selector:{boolean:{}}},{name:"show_direction_control",selector:{boolean:{}}},{name:"collapsible_controls",selector:{boolean:{}}}]},...e2()]),N7=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):sS.includes(t.name)?C(`editor.card.fan.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,Jp),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=lS(t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],N7.prototype,"_config",2),N7=s([w(vt)],N7)});var F6,xt,bt,PH=d(()=>{l5();F6=`${n2}-humidifier-card`,xt=`${F6}-editor`,bt=["humidifier"]});var Cm,im=d(()=>{Y1();l2();d2();O5();d5();Cm=$1(p2,$1(R2,Z2,b2),x1({show_target_humidity_control:O(G1()),collapsible_controls:O(G1())}))});var om={};Z1(om,{HumidifierCardEditor:()=>F7});var MS,cS,F7,Hm=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();PH();im();MS=["show_target_humidity_control"],cS=T1((r,e)=>[{name:"entity",selector:{entity:{domain:bt}}},f2(e),{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...T2(r),{type:"grid",name:"",schema:[{name:"show_target_humidity_control",selector:{boolean:{}}},{name:"collapsible_controls",selector:{boolean:{}}}]},...e2()]),F7=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):MS.includes(t.name)?C(`editor.card.humidifier.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,Cm),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=cS(t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],F7.prototype,"_config",2),F7=s([w(xt)],F7)});var z6,St,yt,IH=d(()=>{l5();z6=`${n2}-lock-card`,St=`${z6}-editor`,yt=["lock"]});var sm,lm=d(()=>{Y1();l2();d2();O5();d5();sm=$1(p2,$1(R2,Z2,b2))});var Mm={};Z1(Mm,{LockCardEditor:()=>j7});var vS,j7,cm=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();IH();lm();vS=T1((r,e)=>[{name:"entity",selector:{entity:{domain:yt}}},f2(e),{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...T2(r),...e2()]),j7=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,sm),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=vS(t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],j7.prototype,"_config",2),j7=s([w(St)],j7)});var W6,kt,Ot,DH=d(()=>{l5();W6=`${n2}-media-player-card`,kt=`${W6}-editor`,Ot=["media_player"]});var FH,zH,fm,vm=d(()=>{Y1();l2();d2();O5();d5();FH=["on_off","shuffle","previous","play_pause_stop","next","repeat"],zH=["volume_mute","volume_set","volume_buttons"],fm=$1(p2,$1(R2,Z2,b2),x1({use_media_info:O(G1()),show_volume_level:O(G1()),volume_controls:O(w2(u5(zH))),media_controls:O(w2(u5(FH))),collapsible_controls:O(G1())}))});var xm={};Z1(xm,{MEDIA_LABELS:()=>gm,MediaCardEditor:()=>K7});var gm,gS,K7,bm=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();DH();vm();gm=["use_media_info","use_media_artwork","show_volume_level","media_controls","volume_controls"],gS=T1((r,e)=>[{name:"entity",selector:{entity:{domain:Ot}}},f2(e),{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...T2(r),{type:"grid",name:"",schema:[{name:"use_media_info",selector:{boolean:{}}},{name:"show_volume_level",selector:{boolean:{}}}]},{type:"grid",name:"",schema:[{name:"volume_controls",selector:{select:{options:zH.map(t=>({value:t,label:r(`editor.card.media-player.volume_controls_list.${t}`)})),mode:"list",multiple:!0}}},{name:"media_controls",selector:{select:{options:FH.map(t=>({value:t,label:r(`editor.card.media-player.media_controls_list.${t}`)})),mode:"list",multiple:!0}}},{name:"collapsible_controls",selector:{boolean:{}}}]},...e2()]),K7=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):gm.includes(t.name)?C(`editor.card.media-player.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,fm),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=gS(t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],K7.prototype,"_config",2),K7=s([w(kt)],K7)});var j6,Tt,Rt,UH=d(()=>{l5();j6=`${n2}-number-card`,Tt=`${j6}-editor`,Rt=["number","input_number"]});var GH,_m,Sm=d(()=>{Y1();l2();d2();O5();d5();GH=["slider","buttons"],_m=$1(p2,$1(R2,Z2,b2),x1({icon_color:O(i1()),display_mode:O(u5(GH))}))});var Zm={};Z1(Zm,{NUMBER_LABELS:()=>ym,NumberCardEditor:()=>q7});var ym,bS,q7,wm=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();UH();Sm();ym=["display_mode"],bS=T1((r,e)=>[{name:"entity",selector:{entity:{domain:Rt}}},f2(e),{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}}]},...T2(r),{name:"display_mode",selector:{select:{options:["default",...GH].map(t=>({value:t,label:r(`editor.card.number.display_mode_list.${t}`)})),mode:"dropdown"}}},...e2()]),q7=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return ym.includes(t.name)?C(`editor.card.number.${t.name}`):q1.includes(t.name)?C(`editor.card.generic.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,_m),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=bS(t,this.hass.config.version),i={...this._config};return i.display_mode||(i.display_mode="default"),c`
      <ha-form
        .hass=${this.hass}
        .data=${i}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){let C={...t.detail.value};C.display_mode==="default"&&delete C.display_mode,m1(this,"config-changed",{config:C})}};s([z()],q7.prototype,"_config",2),q7=s([w(Tt)],q7)});var Y6,Pt,Bt,WH=d(()=>{l5();Y6=`${n2}-person-card`,Pt=`${Y6}-editor`,Bt=["person","device_tracker"]});var Em,Tm=d(()=>{Y1();l2();d2();O5();d5();Em=$1(p2,$1(R2,Z2,b2))});var Rm={};Z1(Rm,{SwitchCardEditor:()=>X7});var _S,SS,X7,Pm=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();WH();Tm();_S=["more-info","navigate","url","perform-action","assist","none"],SS=T1((r,e)=>[{name:"entity",selector:{entity:{domain:Bt}}},f2(e),{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...T2(r),...e2(_S)]),X7=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,Em),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=SS(t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],X7.prototype,"_config",2),X7=s([w(Pt)],X7)});var q6,It,Dt,jH=d(()=>{l5();q6=`${n2}-select-card`,It=`${q6}-editor`,Dt=["input_select","select"]});var $m,Im=d(()=>{Y1();l2();d2();O5();d5();$m=$1(p2,$1(R2,Z2,b2),x1({icon_color:O(i1())}))});var Dm={};Z1(Dm,{SelectCardEditor:()=>J7});var yS,ZS,J7,Nm=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();jH();Im();yS=["more-info","navigate","url","perform-action","assist","none"],ZS=T1((r,e)=>[{name:"entity",selector:{entity:{domain:Dt}}},f2(e),{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}}]},...T2(r),...e2(yS)]),J7=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,$m),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=ZS(t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],J7.prototype,"_config",2),J7=s([w(It)],J7)});var H0,Fm=d(()=>{h0();H0=r=>r??x});var Ft=d(()=>{Fm()});function OS(r){return/^\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*$/.test(r)}function X6(r){return wS.has(r)||kS.has(r)?`var(--${r}-color)`:OS(r)?`rgb(${r.split(",").map(t=>t.trim()).join(", ")})`:r}var wS,kS,YH=d(()=>{wS=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white"]),kS=new Set(["primary-text","secondary-text","disabled-text","disabled"])});var ES,qH,zm=d(()=>{ES=/{%|{{/,qH=r=>ES.test(r)});var Um,zt,Gm,XH=d(()=>{Y1();c1();d5();Um=$1(p2,x1({entity:O(i1()),area:O(i1()),primary:O(i1()),secondary:O(i1()),color:O(i1()),icon:O(i1()),picture:O(i1()),badge_icon:O(i1()),badge_text:O(i1()),badge_color:O(i1()),vertical:O(G1()),multiline_secondary:O(G1()),tap_action:O(y2),hold_action:O(y2),double_tap_action:O(y2),icon_tap_action:O(y2),icon_hold_action:O(y2),icon_double_tap_action:O(y2),features:O(w2(n0())),features_position:O(u5(["bottom","inline"])),entity_id:O(H5([i1(),w2(i1())])),icon_color:O(i1()),layout:O(i1()),fill_container:O(G1())})),zt=r=>{let e={...r};return e.icon_color&&(delete e.icon_color,e.color==null&&(e.color=r.icon_color)),e.layout&&(delete e.layout,e.vertical==null&&(e.vertical=r.layout==="vertical")),delete e.fill_container,e},Gm=r=>!!(r.icon_color||r.layout||r.fill_container)});var Ym={};Z1(Ym,{MushroomTemplateCardEditor:()=>I3,TEMPLATE_CARD_HELPERS:()=>Km,TEMPLATE_CARD_LABELS:()=>Wm,TILE_LABELS:()=>jm});var Wm,jm,Km,I3,qm=d(()=>{k1();e1();L1();$2();Y1();c1();v2();W2();e5();JH();XH();Wm=["area","badge_color","badge_icon","badge_text","primary","secondary","multiline_secondary"],jm=["content_layout","vertical","features_position","icon_tap_action","icon_hold_action","icon_double_tap_action"],Km=["area","entity","badge_text","multiline_secondary"],I3=class extends j{constructor(){super(...arguments);this._featureContext=T1(t=>({entity_id:t.entity,area_id:t.area}));this._schema=T1((t,C)=>[{name:"context",flatten:!0,type:"expandable",icon:"mdi:shape",schema:[{name:"entity",selector:{entity:{}}},{name:"area",selector:{area:{}}}]},{name:"content",flatten:!0,type:"expandable",icon:"mdi:text-short",schema:[{name:"primary",selector:{template:{}}},{name:"secondary",selector:{template:{}}},{name:"color",selector:{template:{}}},{name:"icon",selector:{template:{}}},{name:"picture",selector:{template:{}}}]},{name:"badge",type:"expandable",flatten:!0,icon:"mdi:square-rounded-badge-outline",schema:[{name:"badge_icon",selector:{template:{}}},{name:"badge_text",selector:{template:{}}},{name:"badge_color",selector:{template:{}}}]},{name:"layout",type:"expandable",flatten:!0,icon:"mdi:image-text",schema:[{name:"content_layout",required:!0,selector:{select:{mode:"box",options:["horizontal","vertical"].map(i=>({label:t(`ui.panel.lovelace.editor.card.tile.content_layout_options.${i}`),value:i,image:{src:`/static/images/form/tile_content_layout_${i}.svg`,src_dark:`/static/images/form/tile_content_layout_${i}_dark.svg`,flip_rtl:!0}}))}}},{name:"multiline_secondary",selector:{boolean:{}}}]},{name:"interactions",type:"expandable",flatten:!0,icon:"mdi:gesture-tap",schema:[{name:"tap_action",selector:{ui_action:{default_action:C?"more-info":"none"}}},{name:"icon_tap_action",selector:{ui_action:{default_action:C?QH(C):"none"}}},{name:"",type:"optional_actions",flatten:!0,schema:["hold_action","icon_hold_action","double_tap_action","icon_double_tap_action"].map(i=>({name:i,selector:{ui_action:{default_action:"none"}}}))}]}]);this._featuresSchema=T1((t,C)=>[{name:"features_position",required:!0,selector:{select:{mode:"box",options:["bottom","inline"].map(i=>({label:t(`ui.panel.lovelace.editor.card.tile.features_position_options.${i}`),description:t(`ui.panel.lovelace.editor.card.tile.features_position_options.${i}_description`),value:i,image:{src:`/static/images/form/tile_features_position_${i}.svg`,src_dark:`/static/images/form/tile_features_position_${i}_dark.svg`,flip_rtl:!0},disabled:C&&i==="inline"}))}}}]);this._computeLabel=t=>{let C=p1(this.hass);return t.type==="expandable"?C(`editor.section.${t.name}`):q1.includes(t.name)?C(`editor.card.generic.${t.name}`):Wm.includes(t.name)?C(`editor.card.template.${t.name}`):jm.includes(t.name)?this.hass.localize(`ui.panel.lovelace.editor.card.tile.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)};this._computeHelper=t=>{if(t.type==="expandable")return;let C=p1(this.hass);if(we.includes(t.name))return C(`editor.card.generic.${t.name}_helper`);if(Km.includes(t.name))return C(`editor.card.template.${t.name}_helper`)};this._done=()=>{this._legacyConfig=void 0};this._revertToLegacy=()=>{this._legacyConfig&&m1(this,"config-changed",{config:this._legacyConfig})}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,Um),Gm(t)?(this._legacyConfig={...t},this._legacyConfig.type="custom:island-legacy-template-card"):delete this._legacyConfig,this._config=zt(t)}render(){if(!this.hass||!this._config)return x;let t=this._schema(this.hass.localize,this._config.entity),C=p1(this.hass),i={...this._config,content_layout:this._config.vertical?"vertical":"horizontal"};(!i.features_position||i.vertical)&&(i.features_position="bottom");let o=this._featuresSchema(this.hass.localize,i.content_layout==="vertical"),H=this._featureContext(this._config);return c`
      ${this._legacyConfig?c`
            <ha-alert
              alert-type="info"
              .title=${C("migration.title")}
            >
              <div>
                ${C("migration.description",{link:c`
                    <a
                      href="https://github.com/piitaya/lovelace-mushroom/issues/1771"
                      target="_blank"
                      rel="noreferrer noopener"
                      >${C("migration.post")}</a
                    >
                  `})}
              </div>
              <div class="actions">
                <ha-button
                  appearance="plain"
                  size="small"
                  @click=${this._revertToLegacy}
                >
                  ${C("migration.revert")}
                </ha-button>
                <ha-button size="small" @click=${this._done}>
                  ${C("migration.ok")}
                </ha-button>
              </div>
            </ha-alert>
          `:x}
      <ha-form
        .hass=${this.hass}
        .data=${i}
        .schema=${t}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
      <ha-expansion-panel outlined>
        <ha-icon slot="leading-icon" icon="mdi:list-box"></ha-icon>
        <h3 slot="header">
          ${this.hass.localize("ui.panel.lovelace.editor.card.generic.features")}
        </h3>
        <div class="content">
          <ha-form
            class="features-form"
            .hass=${this.hass}
            .data=${i}
            .schema=${o}
            .computeLabel=${this._computeLabel}
            .computeHelper=${this._computeHelper}
            @value-changed=${this._valueChanged}
          ></ha-form>
          <hui-card-features-editor
            .hass=${this.hass}
            .context=${H}
            .features=${this._config.features??[]}
            @features-changed=${this._featuresChanged}
            @edit-detail-element=${this._editDetailElement}
          ></hui-card-features-editor>
        </div>
      </ha-expansion-panel>
    `}_featuresChanged(t){if(t.stopPropagation(),!this._config||!this.hass)return;let C=t.detail.features,i={...this._config,features:C};C.length===0&&delete i.features,m1(this,"config-changed",{config:i})}_editDetailElement(t){let C=t.detail.subElementConfig.index,i=this._config.features[C],o=this._featureContext(this._config);m1(this,"edit-sub-element",{config:i,saveConfig:H=>this._updateFeature(C,H),context:o,type:"feature"})}_updateFeature(t,C){let i=this._config.features.concat();i[t]=C;let o={...this._config,features:i};m1(this,"config-changed",{config:o})}_valueChanged(t){if(t.stopPropagation(),!this._config||!this.hass)return;let C=t.detail.value,i={features:this._config.features,...C};i.content_layout&&(i.vertical=i.content_layout==="vertical",delete i.content_layout),i.vertical||delete i.vertical,m1(this,"config-changed",{config:i})}static get styles(){return[[P`
        ha-form {
          display: block;
          margin-bottom: 24px;
        }
        .features-form {
          margin-bottom: 8px;
        }
        ha-expansion-panel {
          display: block;
          --expansion-panel-content-padding: 0;
          border-radius: 6px;
          --ha-card-border-radius: 6px;
        }
        ha-expansion-panel .content {
          padding: 12px;
        }
        ha-expansion-panel > *[slot="header"] {
          margin: 0;
          font-size: inherit;
          font-weight: inherit;
        }
        ha-expansion-panel ha-icon {
          color: var(--secondary-text-color);
        }
        ha-alert {
          margin-bottom: 16px;
          display: block;
        }
        ha-alert a {
          color: var(--primary-color);
        }
        ha-alert .actions {
          display: flex;
          width: 100%;
          flex: 1;
          align-items: flex-end;
          flex-direction: row;
          justify-content: flex-end;
          gap: 8px;
          margin-top: 8px;
          border-radius: 8px;
        }
      `],Q("src/cards/template-card/template-card-editor.ts")]}};s([k({attribute:!1})],I3.prototype,"hass",2),s([z()],I3.prototype,"_config",2),s([z()],I3.prototype,"_legacyConfig",2),I3=s([w("island-template-card-editor")],I3)});var Qm,QH,ea,Xm,U0,JH=d(()=>{k1();e1();L1();_2();Ft();B2();$2();Qm=P4(m7(),1);c1();YH();zm();u7();c5();XH();n6();n4();QH=r=>{let e=L3(r);return yV.has(e)||["button","input_button","scene"].includes(e)?"toggle":"none"};c2({type:"island-template-card",name:"Animal Island Template",description:"Build your own Animal Island card using templates"});ea=new c0(1e3),Xm=["icon","color","primary","secondary","picture","badge_icon","badge_color","badge_text"],U0=class extends j{constructor(){super(...arguments);this._unsubRenderTemplates=new Map;this._featureContext=T1(t=>({entity_id:t.entity,area_id:t.area}));this._featurePosition=T1(t=>t.vertical?"bottom":t.features_position||"bottom");this._featureLayout=T1((t,C)=>{let i=t.features||[];if(this._featurePosition(t)!=="inline")return{inline:[],below:i,columns:1};let H=i.slice(0,1),V=C?i.slice(1):[];return{inline:H,below:V,columns:Math.min(V.length,2)}})}static async getConfigElement(){return await Promise.resolve().then(()=>(qm(),Ym)),document.createElement("island-template-card-editor")}static getStubConfig(){return{type:"custom:island-template-card",primary:"Hello, {{user}}",secondary:"How are you?",icon:"mdi:mushroom"}}connectedCallback(){super.connectedCallback(),this._tryConnect()}disconnectedCallback(){if(super.disconnectedCallback(),this._tryDisconnect(),this._config&&this._templateResults){let t=this._computeCacheKey();ea.set(t,this._templateResults)}}_computeCacheKey(){return(0,Qm.default)(this._config)}willUpdate(t){if(this.hass?.themes?.darkMode?this.setAttribute("data-island-theme","dark"):this.setAttribute("data-island-theme","light"),super.willUpdate(t),!!this._config&&!this._templateResults){let C=this._computeCacheKey();ea.has(C)?this._templateResults=ea.get(C):this._templateResults={}}}updated(t){super.updated(t),!(!this._config||!this.hass)&&this._tryConnect()}_getTemplateKeyValue(t){return this._config?this._config[t]??"":""}async _tryConnect(){Xm.forEach(t=>{this._tryConnectKey(t)})}async _tryConnectKey(t){if(this._unsubRenderTemplates.get(t)!==void 0||!this.hass||!this._config)return;let C=this._getTemplateKeyValue(t);if(qH(C))try{let i=T0(this.hass.connection,o=>{this._templateResults={...this._templateResults,[t]:o}},{template:C,entity_ids:this._config.entity_id,variables:{config:this._config,user:this.hass.user.name,entity:this._config.entity,area:this._config.area},strict:!0});this._unsubRenderTemplates.set(t,i),await i}catch{let o={result:this._config[t]??"",listeners:{all:!1,domains:[],entities:[],time:!1}};this._templateResults={...this._templateResults,[t]:o},this._unsubRenderTemplates.delete(t)}}async _tryDisconnect(){Xm.forEach(t=>{this._tryDisconnectKey(t)})}async _tryDisconnectKey(t){let C=this._unsubRenderTemplates.get(t);if(C){this._unsubRenderTemplates.delete(t);try{await(await C)()}catch(i){if(!(i.code==="not_found"||i.code==="template_error"))throw i}}}setConfig(t){this._config=zt(t),this._config.entity&&(this._config.tap_action||(this._config.tap_action={action:"more-info"}),this._config.icon_tap_action||(this._config.icon_tap_action={action:QH(this._config.entity)}))}getValue(t){let C=this._getTemplateKeyValue(t);return qH(C)?this._templateResults?.[t]?.result?.toString():C}getCardSize(){let t=this._config&&this._featurePosition(this._config),C=this._config?this._featureRows(this._config):0;return(!!(this._config?.icon||this._config?.picture||this._config?.primary||this._config?.secondary)||t==="inline"?1:0)+(this._config?.vertical?1:0)+C}getGridOptions(){let t=6,C=0;C=!!(this._config?.icon||this._config?.picture||this._config?.primary||this._config?.secondary)?1:0;let o=this._config&&this._featurePosition(this._config),H=this._config?.features?.length||0;return this._config&&H&&(o==="inline"?(t=12,C=1+this._featureRows(this._config)):C+=H),this._config?.vertical&&(this._config.primary||this._config.secondary&&!this._config.icon)&&C++,this._config?.multiline_secondary?{columns:t}:{columns:t,rows:C}}_handleAction(t){F1(this,this.hass,this._config,t.detail.action)}_handleIconAction(t){t.stopPropagation();let C={entity:this._config.entity,tap_action:this._config.icon_tap_action,hold_action:this._config.icon_hold_action,double_tap_action:this._config.icon_double_tap_action};F1(this,this.hass,C,t.detail.action)}get _hasCardAction(){return h1(this._config?.tap_action)||h1(this._config?.hold_action)||h1(this._config?.double_tap_action)}get _hasIconAction(){return h1(this._config?.icon_tap_action)||h1(this._config?.icon_hold_action)||h1(this._config?.icon_double_tap_action)}get _supportsInlineFeaturesBelow(){let t=this.hass?.connection?.haVersion;return!!(t&&e4(t,2026,9))}_featureRows(t){let{below:C,columns:i}=this._featureLayout(t,this._supportsInlineFeaturesBelow);return Math.ceil(C.length/Math.max(i,1))}render(){if(!this._config||!this.hass)return x;let t=this.getValue("icon"),C=this.getValue("color"),i=C?X6(C):void 0,o=this.getValue("primary"),H=this.getValue("secondary"),V=this.getValue("picture"),n=this.getValue("badge_icon"),L=this.getValue("badge_color"),M=this.getValue("badge_text"),u=L?X6(L):void 0,f=S3(t),E=this._config.entity?this.hass.states[this._config.entity]:void 0,S=C&&/^(disabled|grey|gray|inactive|none|off)$/i.test(String(C).trim())?!0:void 0,B={"--tile-color":i},K=this._featurePosition(this._config),G=this._featureLayout(this._config,this._supportsInlineFeaturesBelow),I=this._config.multiline_secondary,C1=this._featureContext(this._config),y=(G.inline.length>0||G.below.length>0)&&!t&&!V&&!o&&!H,{haVersion:N}=this.hass.connection,v=e4(N,2026,2),h=e4(N,2026,8)&&this.layout==="grid"&&this._config.grid_options?.rows!=="auto",T=_1({horizontal:K==="inline","has-features-below":K==="inline"&&G.below.length>0,"fixed-height":h,"feature-only":y}),D=_1({vertical:!!this._config.vertical,"fixed-info-height":h}),f1={disabled:!this._hasIconAction,hasHold:h1(this._config.icon_hold_action),hasDoubleClick:h1(this._config.icon_double_tap_action)};return c`
      <ha-card style=${O1(B)}>
        <div
          class="background"
          @action=${this._handleAction}
          .actionHandler=${R1({disabled:!this._hasCardAction,hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          role=${H0(this._hasCardAction?"button":void 0)}
          tabindex=${H0(this._hasCardAction?"0":void 0)}
          aria-labelledby="info"
        >
          <ha-ripple .disabled=${!this._hasCardAction}></ha-ripple>
        </div>
        <div class="container ${T}">
          ${t||V||o||H||G.inline.length>0?c`<div class="row">
                ${t||V||o||H?c`<div class="content ${D}">
                      ${t||V?c`
                            <ha-tile-icon
                              role=${H0(!v&&this._hasIconAction?"button":void 0)}
                              tabindex=${H0(!v&&this._hasIconAction?"0":void 0)}
                              @action=${this._handleIconAction}
                              .actionHandlerOptions=${v?f1:void 0}
                              .actionHandler=${v?void 0:R1(f1)}
                              .interactive=${this._hasIconAction}
                              .imageUrl=${V?this.hass.hassUrl(V):void 0}
                              class=${f?"weather":""}
                            >
                              ${V?x:f?c`<div slot="icon">${f}</div>`:c`<island-state-icon
                                      slot="icon"
                                      .icon=${t}
                                      .hass=${this.hass}
                                      .stateObj=${E}
                                      .inactive=${S}
                                    ></island-state-icon>`}
                              ${n||M?c`
                                    <ha-tile-badge
                                      style=${O1({"--badge-color":u})}
                                    >
                                      ${M?c`<span>${M}</span>`:c`<ha-icon .icon=${n}>
                                          </ha-icon>`}
                                    </ha-tile-badge>
                                  `:x}
                            </ha-tile-icon>
                          `:x}
                      ${o||H?c`
                            <ha-tile-info id="info">
                              <span slot="primary">${o}</span>
                              <span
                                slot="secondary"
                                class=${_1({multiline:!!I})}
                                >${H}</span
                              >
                            </ha-tile-info>
                          `:x}
                    </div> `:x}
                ${G.inline.length>0?c`
                      <hui-card-features
                        class="features-inline"
                        .hass=${this.hass}
                        .context=${C1}
                        .color=${i}
                        .features=${G.inline}
                        .position=${K}
                      ></hui-card-features>
                    `:x}
              </div>`:x}
          ${G.below.length>0?c`
                <hui-card-features
                  class="features-below"
                  .columns=${G.columns}
                  .hass=${this.hass}
                  .context=${C1}
                  .color=${i}
                  .features=${G.below}
                  .position=${"bottom"}
                ></hui-card-features>
              `:x}
        </div>
      </ha-card>
    `}};U0.styles=[[N0,P`
      :host {
        --tile-color: var(--state-inactive-color);
        -webkit-tap-highlight-color: transparent;
      }
      ha-card:has(.background:focus-visible) {
        --shadow-default: var(--ha-card-box-shadow, 0 0 0 0 transparent);
        --shadow-focus: 0 0 0 1px var(--tile-color);
        border-color: var(--tile-color);
        box-shadow: var(--shadow-default), var(--shadow-focus);
      }
      ha-card {
        --ha-ripple-color: var(--tile-color);
        --ha-ripple-hover-opacity: 0.04;
        --ha-ripple-pressed-opacity: 0.12;
        height: 100%;
        transition:
          box-shadow 180ms ease-in-out,
          border-color 180ms ease-in-out;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      [role="button"] {
        cursor: pointer;
        pointer-events: auto;
      }
      [role="button"]:focus {
        outline: none;
      }
      .background {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        border-radius: var(
          --ha-card-border-radius,
          var(--ha-border-radius-lg, 12px)
        );
        margin: calc(-1 * var(--ha-card-border-width, 1px));
        overflow: hidden;
      }
      .container {
        margin: calc(-1 * var(--ha-card-border-width, 1px));
        display: flex;
        flex-direction: column;
        flex: 1;
      }
      .row {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-width: 0;
      }
      .container.horizontal .row {
        flex-direction: row;
      }

      .content {
        position: relative;
        display: flex;
        flex-direction: row;
        align-items: center;
        padding: 0 10px;
        min-height: var(--row-height, 56px);
        flex: 1;
        min-width: 0;
        box-sizing: border-box;
        pointer-events: none;
        gap: 10px;
      }
      .content:has(.multiline) {
        padding-top: 10px;
        padding-bottom: 10px;
      }

      .vertical {
        flex-direction: column;
        text-align: center;
        justify-content: center;
        padding: 10px var(--ha-space-2, 8px);
      }
      .vertical.fixed-info-height {
        gap: 2px;
        --ha-tile-info-gap: 2px;
        --ha-tile-info-primary-line-height: var(--ha-space-4);
        --ha-tile-info-primary-min-height: var(--ha-space-8);
        --ha-tile-info-min-height: var(--ha-space-12);
      }
      .vertical ha-tile-info {
        width: 100%;
        flex: none;
      }

      .multiline {
        white-space: pre-wrap;
      }

      ha-tile-icon {
        --tile-icon-color: var(--tile-color);
        position: relative;
        padding: 6px;
        margin: -6px;
      }
      ha-tile-icon.weather svg {
        width: 36px;
        height: 36px;
        display: flex;
      }
      ha-tile-icon.weather {
        --tile-icon-opacity: 0;
        --tile-icon-hover-opacity: 0;
        --tile-icon-border-radius: 0;
      }
      ha-tile-badge {
        position: absolute;
        top: 3px;
        right: 3px;
        inset-inline-end: 3px;
        inset-inline-start: initial;
        --tile-badge-background-color: var(
          --badge-color,
          var(--secondary-text-color)
        );
      }
      ha-tile-badge span {
        font-size: 0.8rem;
        font-weight: bold;
        height: 16px;
        line-height: 16px;
      }
      ha-tile-info {
        position: relative;
        min-width: 0;
        transition: background-color 180ms ease-in-out;
        box-sizing: border-box;
      }
      hui-card-features {
        --feature-color: var(--tile-color);
        padding: 0 var(--ha-space-3, 12px) var(--ha-space-3, 12px)
          var(--ha-space-3, 12px);
        min-width: 0;
      }
      .container.horizontal .features-inline {
        width: calc(50% - var(--column-gap, 0px) / 2 - var(--ha-space-3, 12px));
        flex: none;
        padding: 0 var(--ha-space-3, 12px);
        padding-inline-start: 0;
      }
      .container.horizontal:not(.has-features-below) .features-inline,
      .container.horizontal:not(.fixed-height) .features-inline {
        --feature-height: var(--ha-space-9, 36px);
      }
      .container.has-features-below .features-below {
        --ha-card-feature-column-gap: calc(
          var(--column-gap, 0px) + var(--ha-space-3, 12px) * 2
        );
        --ha-card-feature-divider: 1px solid
          var(--ha-color-border-neutral-quiet);
        --ha-card-feature-divider-inset: calc(
          var(--ha-space-3, 12px) + var(--column-gap, 0px) / 2
        );
      }
      .container.feature-only {
        justify-content: flex-end;
      }
      .container.feature-only hui-card-features {
        flex: 1;
        width: 100%;
        padding: var(--ha-space-3, 12px);
      }
      .container.feature-only.horizontal .row hui-card-features {
        padding: 0 var(--ha-space-3, 12px);
      }
      .container.feature-only.horizontal .features-below {
        flex: none;
        padding: 0 var(--ha-space-3, 12px) var(--ha-space-3, 12px)
          var(--ha-space-3, 12px);
      }
      .container.horizontal .content:not(:has(ha-tile-info)) {
        flex: none;
      }
      .container.horizontal:not(:has(ha-tile-info)) .row hui-card-features {
        width: auto;
        flex: 1;
      }
      .container.horizontal:not(:has(ha-tile-info)) .content {
        flex: none;
      }
    `],Q("src/cards/template-card/template-card.ts")],s([k({attribute:!1})],U0.prototype,"hass",2),s([k({attribute:!1})],U0.prototype,"layout",2),s([z()],U0.prototype,"_config",2),s([z()],U0.prototype,"_templateResults",2),s([z()],U0.prototype,"_unsubRenderTemplates",2),U0=s([w("island-template-card")],U0)});var Q6,Ut,ta=d(()=>{l5();Q6=`${n2}-title-card`,Ut=`${Q6}-editor`});var Jm,eu,tu,ru,Cu,ra=d(()=>{Y1();c1();d5();Jm=["ribbon","layer","tab"],eu=["default","app-pink","purple","app-blue","app-yellow","app-orange","app-teal","app-green","app-red","lime-green","yellow-green","brown","warm-peach-pink"],tu="ribbon",ru="app-yellow",Cu=$1(p2,x1({title:O(i1()),subtitle:O(i1()),alignment:O(i1()),variant:O(i1()),color:O(i1()),title_tap_action:O(y2),subtitle_tap_action:O(y2)}))});var ou={};Z1(ou,{TitleCardEditor:()=>e9});var iu,TS,RS,e9,Hu=d(()=>{e1();L1();$2();Y1();c1();v2();d2();D2();e5();ta();ra();iu=["navigate","url","perform-action","none"],TS=["title","subtitle","alignment","variant","color","title_tap_action","subtitle_tap_action"],RS=T1(r=>[{name:"title",selector:{template:{}}},{name:"subtitle",selector:{template:{}}},{name:"alignment",selector:{select:{options:Ze(r),mode:"dropdown"}}},{type:"grid",name:"",schema:[{name:"variant",selector:{select:{options:Jm.map(e=>({value:e,label:r(`editor.form.title_variant_picker.values.${e}`)})),mode:"dropdown"}}},{name:"color",selector:{select:{options:eu.map(e=>({value:e,label:r(`editor.form.title_color_picker.values.${e}`)})),mode:"dropdown"}}}]},{name:"title_tap_action",selector:{ui_action:{actions:iu}}},{name:"subtitle_tap_action",selector:{ui_action:{actions:iu}}}]),e9=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return TS.includes(t.name)?C(`editor.card.title.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,Cu),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=RS(t);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],e9.prototype,"_config",2),e9=s([w(Ut)],e9)});var J6,Gt,Wt,Vu,oa,jt=d(()=>{l5();J6=`${n2}-update-card`,Gt=`${J6}-editor`,Wt=["update"],Vu="var(--rgb-grey)",oa={on:"var(--rgb-state-update-on)",off:"var(--rgb-state-update-off)",installing:"var(--rgb-state-update-installing)"}});var Lu,su=d(()=>{Y1();l2();d2();O5();d5();Lu=$1(p2,$1(R2,Z2,b2),x1({show_buttons_control:O(G1()),collapsible_controls:O(G1())}))});var lu={};Z1(lu,{UpdateCardEditor:()=>t9});var PS,BS,$S,t9,Mu=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();jt();su();PS=["show_buttons_control"],BS=["more-info","navigate","url","perform-action","assist","none"],$S=T1((r,e)=>[{name:"entity",selector:{entity:{domain:Wt}}},f2(e),{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...T2(r),{type:"grid",name:"",schema:[{name:"show_buttons_control",selector:{boolean:{}}},{name:"collapsible_controls",selector:{boolean:{}}}]},...e2(BS)]),t9=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):PS.includes(t.name)?C(`editor.card.update.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,Lu),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=$S(t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],t9.prototype,"_config",2),t9=s([w(Gt)],t9)});var e8,Yt,qt,Ha=d(()=>{l5();e8=`${n2}-vacuum-card`,Yt=`${e8}-editor`,qt=["vacuum"]});var Au,hu,fu=d(()=>{Y1();l2();d2();O5();d5();Au=["on_off","start_pause","stop","locate","clean_spot","return_home"],hu=$1(p2,$1(R2,Z2,b2),x1({icon_animation:O(G1()),commands:O(w2(i1()))}))});var vu={};Z1(vu,{VacuumCardEditor:()=>r9});var IS,DS,r9,gu=d(()=>{e1();L1();$2();Y1();c1();v2();l2();d2();D2();W2();g5();e5();Ha();fu();IS=["commands"],DS=T1((r,e,t)=>[{name:"entity",selector:{entity:{domain:qt}}},f2(t),{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_animation",selector:{boolean:{}}}]},...T2(e),{name:"commands",selector:{select:{mode:"list",multiple:!0,options:Au.map(C=>({value:C,label:C==="on_off"?e(`editor.card.vacuum.commands_list.${C}`):r(`ui.dialogs.more_info_control.vacuum.${C}`)}))}}},...e2()]),r9=class extends D1{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return q1.includes(t.name)?C(`editor.card.generic.${t.name}`):IS.includes(t.name)?C(`editor.card.vacuum.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,hu),this._config=t}render(){if(!this.hass||!this._config)return x;let t=p1(this.hass),C=DS(this.hass.localize,t,this.hass.config.version);return c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${C}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([z()],r9.prototype,"_config",2),r9=s([w(Yt)],r9)});var bu,_u=d(()=>{Y1();bu=x1({type:i1(),visibility:n0()})});var Su,yu=d(()=>{Y1();l2();_u();Su=$1(bu,b2,x1({entity:O(i1()),area:O(i1()),icon:O(i1()),color:O(i1()),label:O(i1()),content:O(i1()),picture:O(i1()),entity_id:O(H5([i1(),w2(i1())]))}))});var Zu={};Z1(Zu,{MushroomTemplateBadgeEditor:()=>k4,TEMPLATE_BADGE_HELPERS:()=>FS,TEMPLATE_BADGE_LABELS:()=>Va});var Va,FS,zS,k4,wu=d(()=>{e1();L1();Y1();c1();v2();W2();e5();yu();Va=["label","content"],FS=["area","entity"],zS=[{name:"context",flatten:!0,type:"expandable",icon:"mdi:shape",schema:[{name:"entity",selector:{entity:{}}},{name:"area",selector:{area:{}}}]},{name:"content",flatten:!0,type:"expandable",icon:"mdi:text-short",schema:[{name:"label",selector:{template:{}}},{name:"content",selector:{template:{}}},{name:"color",selector:{template:{}}},{name:"icon",selector:{template:{}}},{name:"picture",selector:{template:{}}}]},{name:"interactions",type:"expandable",flatten:!0,icon:"mdi:gesture-tap",schema:[{name:"tap_action",selector:{ui_action:{default_action:"none"}}},{name:"",type:"optional_actions",flatten:!0,schema:["hold_action","double_tap_action"].map(r=>({name:r,selector:{ui_action:{default_action:"none"}}}))}]}],k4=class extends j{constructor(){super(...arguments);this._computeLabel=t=>{let C=p1(this.hass);return t.type==="expandable"?C(`editor.section.${t.name}`):q1.includes(t.name)?C(`editor.card.generic.${t.name}`):Va.includes(t.name)?C(`editor.card.template.${t.name}`):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`)};this._computeHelper=t=>{if(t.type==="expandable")return;let C=p1(this.hass);if(we.includes(t.name))return C(`editor.card.generic.${t.name}_helper`);if(Va.includes(t.name))return C(`editor.card.template.${t.name}_helper`)}}connectedCallback(){super.connectedCallback(),C2()}setConfig(t){a2(t,Su),this._config=t}render(){return!this.hass||!this._config?x:c`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${zS}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){m1(this,"config-changed",{config:t.detail.value})}};s([k({attribute:!1})],k4.prototype,"hass",2),s([z()],k4.prototype,"_config",2),k4=s([w("island-template-badge-editor")],k4)});V9();e1();var Ya="island-awning",MA="Animal Island",cA=P`
  .header::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    height: 12px;
    pointer-events: none;
    background: radial-gradient(circle at 12px 0, var(--app-header-background-color) 11.5px, transparent 12px) 0 0 / 24px 12px repeat-x;
  }
  /* HA 自己的规则在 adoptedStyleSheets 里、排在后面，同优先级会盖过这里，所以选择器写具体一点 */
  .header .toolbar > .main-title {
    flex: 0 1 auto;
    margin: 0 8px;
    padding: 4px 16px 5px 12px;
    border-radius: 999px 999px 999px 8px;
    background: var(--card-background-color, #fffaf0);
    color: var(--primary-text-color, #5b4128);
    font-weight: 900;
    letter-spacing: 1px;
    box-shadow: 0 4px 0 rgba(0, 0, 0, 0.12);
  }
  /* 标题不再撑满后，把右侧按钮推回最右边 */
  .header .toolbar > .main-title ~ .action-items {
    margin-inline-start: auto;
  }
`.cssText;function qa(){return document.querySelector("home-assistant")}function dA(){let r=qa()?.shadowRoot?.querySelector("home-assistant-main"),e=[];return r?.shadowRoot?.querySelectorAll("ha-panel-lovelace").forEach(t=>{let C=t.shadowRoot?.querySelector("hui-root")?.shadowRoot;C&&e.push(C)}),e}function pA(){let r=getComputedStyle(document.documentElement).getPropertyValue("--island-awning").trim();if(r==="none"||r==="off")return!1;if(r==="on")return!0;let e=qa()?.hass;return(e?.selectedTheme?.theme||e?.themes?.theme)===MA}function A8(){let r=pA();for(let e of dA()){let t=e.getElementById(Ya);if(r&&!t){let C=document.createElement("style");C.id=Ya,C.textContent=cA,e.appendChild(C)}else!r&&t&&t.remove()}}function Xa(){if(typeof window>"u"||typeof document>"u")return;let r=window;r.__islandAwning||(r.__islandAwning=!0,window.addEventListener("location-changed",()=>setTimeout(A8,0)),window.addEventListener("settheme",()=>setTimeout(A8,0)),setInterval(A8,2e3),A8())}V3();var h8=()=>window;function O0(r){let e=h8();e.customCards=e.customCards||[],e.customCards.push(r)}e1();n3();h0();n3();var X3=class extends z5{constructor(e){if(super(e),this.it=x,e.type!==$4.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===x||e==null)return this._t=void 0,this.it=e;if(e===m5)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};X3.directiveName="unsafeHTML",X3.resultType=1;var py=U5(X3);var A9=class extends X3{};A9.directiveName="unsafeSVG",A9.resultType=2;var f8=U5(A9);V9();var mA=new Set(["on","playing","cleaning","returning","heat","cool","heat_cool","auto","dry","fan_only","triggered","opening","closing","unlocking","locking","arming","pending"]),h9=class extends j{willUpdate(){let e=this.stateObj,t=this.stateValue??e?.state,C=Vr(this.icon,e),i=this.inactive??(e?Sa(e,t??""):!1),o=!i&&(!e||mA.has(t??""));this.toggleAttribute("data-inactive",i),this.toggleAttribute("data-unavailable",t==="unavailable"||t==="unknown"),this.toggleAttribute("data-live",o),this.toggleAttribute("data-art",!!C),this.dataset.tone=Za(C,e),this.toggleAttribute("data-fill",this.fill!=null&&!i)}updated(e){let t=this.hasAttribute("data-inactive");if(this._wasInactive===!0&&!t){let C=this.renderRoot.querySelector(".tile");C?.classList.remove("pop"),C?.offsetWidth,C?.classList.add("pop")}this._wasInactive=t,super.updated(e)}_tileColor(){return`var(--icon-color, ${G3[this.dataset.tone]??G3.teal})`}render(){let e=Vr(this.icon,this.stateObj),t=e?A0[e]?.svg:void 0;return c`<div class="tile" style="--tile:${this._tileColor()}" @animationend=${C=>C.animationName==="island-pop"&&C.currentTarget.classList.remove("pop")}>
      ${this.fill!=null?c`<span class="water" style="height:${Math.max(0,Math.min(100,this.fill))}%"></span>`:null}
      ${t?c`<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">${f8(t)}</svg>`:c`<ha-state-icon .hass=${this.hass} .stateObj=${this.stateObj} .icon=${this.icon} .stateValue=${this.stateValue}></ha-state-icon>`}
    </div>`}};h9.properties={hass:{attribute:!1},stateObj:{attribute:!1},icon:{},stateValue:{attribute:!1},fill:{attribute:!1},inactive:{attribute:!1}},h9.styles=P`
    :host {
      --_size: var(--island-icon-size, var(--mdc-icon-size, 24px));
      display: inline-block;
      position: relative;
      flex: none;
      font-size: var(--_size);
      width: var(--island-icon-w, 1em);
      height: var(--island-icon-h, 1em);
      line-height: 0;
      vertical-align: middle;
    }
    .tile {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      /* 微微不规则的圆角方块，纯色，不加渐变和高光 */
      border-radius: 34% 38% 36% 40% / 38% 34% 40% 36%;
      overflow: hidden;
      background: var(--tile);
      transition: background-color .35s cubic-bezier(.4, 0, .2, 1);
    }
    svg { position: relative; width: var(--island-art-scale, 84%); height: var(--island-art-scale, 84%); overflow: visible; transition: filter .35s cubic-bezier(.4, 0, .2, 1); }
    ha-state-icon {
      position: relative;
      color: #fff;
      --mdc-icon-size: .6em;
    }
    /* 关着：保留一点自身的颜色，一眼还能认出是哪类设备；不可用才是彻底的灰 */
    :host([data-inactive]) .tile { background: color-mix(in srgb, var(--tile) 24%, var(--island-tile-off, #ebe3cd)); }
    /* 水位：方块底是关着的米灰，主题色从下往上涨到 fill%，顶上一道浅色水面 */
    .water { display: none; }
    :host([data-fill]) .tile { background: color-mix(in srgb, var(--tile) 24%, var(--island-tile-off, #ebe3cd)); }
    :host([data-fill]) .water {
      display: block; position: absolute; left: 0; right: 0; bottom: 0;
      background: var(--tile);
      box-shadow: 0 -2px 0 color-mix(in srgb, var(--tile) 55%, #fff);
      transition: height .4s cubic-bezier(.4, 0, .2, 1);
    }
    :host([data-unavailable]) .tile { background: var(--island-tile-off, #ebe3cd); }
    /* bare：只画插画，不要底色方块（用在底部导航栏这类有自己底色的地方） */
    :host([bare]) .tile { background: none; overflow: visible; }
    :host([bare]) svg { width: 100%; height: 100%; }
    :host([data-inactive]) svg { filter: grayscale(.4) opacity(.85); }
    /* 关着时不画光线、蒸汽，开着才发光 */
    :host([data-inactive]) .glow, :host([data-inactive]) .steam { opacity: 0; }
    :host([data-inactive]) ha-state-icon { color: color-mix(in srgb, var(--tile) 65%, var(--island-tile-off-ink, #b3a689)); filter: none; }
    :host([data-unavailable]) svg { filter: grayscale(.9) opacity(.6); }
    :host([data-unavailable]) ha-state-icon { color: var(--island-tile-off-ink, #b3a689); }

    .pop { animation: island-pop .35s cubic-bezier(.4, 0, .2, 1); }
    @keyframes island-pop { 0% { transform: scale(.82); } 55% { transform: scale(1.12); } 100% { transform: scale(1); } }

    @media (prefers-reduced-motion: no-preference) {
      :host([data-live]) .spin { animation: island-spin 1.1s linear infinite; transform-box: view-box; transform-origin: 24px 20px; }
      :host([data-live]) .glow { animation: island-glow 1.8s ease-in-out infinite; }
      :host([data-live]) .spin-c { animation: island-spin 1.1s linear infinite; transform-box: view-box; transform-origin: 24px 24px; }
      :host([data-live]) .spin-drum { animation: island-spin 2.4s linear infinite; transform-box: view-box; transform-origin: 24px 28.4px; }
      :host([data-live]) .rise path { animation: island-rise 1.8s ease-in-out infinite; }
      :host([data-live]) .rise path:nth-child(2) { animation-delay: .3s; }
      :host([data-live]) .rise path:nth-child(3) { animation-delay: .6s; }
      :host([data-live]) .wind path { animation: island-wind 1.4s ease-in-out infinite; }
      :host([data-live]) .wind path:nth-child(2) { animation-delay: .2s; }
      :host([data-live]) .wind path:nth-child(3) { animation-delay: .4s; }
      :host([data-live]) .notes .n1 { animation: island-note 1.8s ease-in-out infinite; }
      :host([data-live]) .notes .n2 { animation: island-note 1.8s ease-in-out .9s infinite; }
      :host(:not([data-live])) .notes { opacity: 0; }
      :host([data-live]) .wiggle { animation: island-wiggle 1.6s ease-in-out infinite; transform-box: view-box; transform-origin: 24px 26px; }
      :host([data-live]) .puff { animation: island-puff 2.2s ease-in-out infinite; transform-box: view-box; transform-origin: 25px 12px; }
      :host([data-live]) .steam { animation: island-glow 1.6s ease-in-out infinite; }
      :host([data-live]) .ring { animation: island-ring .9s ease-in-out infinite; transform-box: view-box; transform-origin: 24px 9px; }
      :host([data-live]) .rays { animation: island-spin 14s linear infinite; transform-box: view-box; transform-origin: 24px 24px; }
      :host([data-live]) .bob { animation: island-bob 2.4s ease-in-out infinite; }
      :host([data-live]) .drops path { animation: island-drop 1.2s ease-in infinite; }
      :host([data-live]) .drops path:nth-child(2) { animation-delay: .4s; }
      :host([data-live]) .drops path:nth-child(3) { animation-delay: .8s; }
    }
    @keyframes island-spin { to { transform: rotate(360deg); } }
    @keyframes island-rise { 0% { transform: translateY(3px); opacity: .2; } 50% { opacity: 1; } 100% { transform: translateY(-3px); opacity: .2; } }
    :host([data-inactive]) .rise { opacity: 0; }
    @keyframes island-glow { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
    @keyframes island-wind { 0%, 100% { transform: translateY(0); opacity: .5; } 50% { transform: translateY(2px); opacity: 1; } }
    @keyframes island-note { 0% { transform: translateY(3px); opacity: 0; } 30% { opacity: 1; } 100% { transform: translateY(-6px); opacity: 0; } }
    @keyframes island-wiggle { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }
    @keyframes island-puff { 0%, 100% { transform: scale(.85); opacity: .6; } 50% { transform: scale(1.08) translateY(-1.5px); opacity: 1; } }
    @keyframes island-ring { 0%, 100% { transform: rotate(-12deg); } 50% { transform: rotate(12deg); } }
    @keyframes island-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
    @keyframes island-drop { 0% { transform: translateY(-3px); opacity: 0; } 30% { opacity: 1; } 100% { transform: translateY(4px); opacity: 0; } }
  `;customElements.get("island-state-icon")||customElements.define("island-state-icon",h9);e1();V3();var uA="(max-width: 600px)";function AA(r){history.pushState(null,"",r),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}var f9=class extends j{constructor(){super();this._mq=typeof window<"u"?window.matchMedia(uA):void 0;this._onLocation=()=>{this._path=location.pathname+location.search+location.hash};this._onMq=()=>{this._narrow=!!this._mq?.matches};this._place=()=>{if(typeof this.style?.setProperty!="function")return;let t=this._panel?.getBoundingClientRect();this.style.setProperty("--island-nav-left",t?`${Math.max(0,t.left)}px`:"0px"),this.style.setProperty("--island-nav-right",t?`${Math.max(0,window.innerWidth-t.right)}px`:"0px")};this._config={},this._path=typeof location<"u"?location.pathname+location.search+location.hash:"",this._narrow=!!this._mq?.matches,this.forceMobile=!1}set hass(t){this.toggleAttribute("data-dark",!!t?.themes?.darkMode)}_findPanel(){let t=this.parentNode??null;for(;t;){if(t instanceof Element&&["hui-view","hui-root","ha-panel-lovelace"].includes(t.localName))return t;t=t.parentNode??(t instanceof ShadowRoot?t.host:null)}}setConfig(t){if(!Array.isArray(t?.items)||t.items.length===0)throw new Error("island-navbar-card \u9700\u8981 items \u5217\u8868");this._config=t}getCardSize(){return 1}getGridOptions(){return{columns:12,rows:"auto",min_rows:0}}connectedCallback(){super.connectedCallback(),window.addEventListener("location-changed",this._onLocation),window.addEventListener("popstate",this._onLocation),this._mq?.addEventListener("change",this._onMq),window.addEventListener("resize",this._place),this._onLocation(),(typeof requestAnimationFrame=="function"?requestAnimationFrame:typeof setTimeout=="function"?C=>setTimeout(C,0):void 0)?.(()=>{this.isConnected&&(this._panel=this._findPanel(),this._panel&&typeof ResizeObserver<"u"&&(this._ro=new ResizeObserver(this._place),this._ro.observe(this._panel)),this._place())})}disconnectedCallback(){window.removeEventListener("location-changed",this._onLocation),window.removeEventListener("popstate",this._onLocation),this._mq?.removeEventListener("change",this._onMq),window.removeEventListener("resize",this._place),this._ro?.disconnect(),this._ro=void 0,this._panel=void 0,super.disconnectedCallback()}_visible(){return this._config.show==="always"||this.forceMobile||this._narrow}_target(t){let C=new URL(t,location.href);return C.pathname+C.search+C.hash}_activeIndex(){let t=(this._config.items??[]).map(i=>this._target(i.path)),C=t.indexOf(this._path);return C!==-1?C:t.reduce((i,o,H)=>this._path.startsWith(o.endsWith("/")?o:o+"/")&&(i===-1||o.length>t[i].length)?H:i,-1)}render(){if(this.toggleAttribute("data-visible",this._visible()),!this._visible())return x;let t=this._config.items??[],C=this._activeIndex();return c`
      <div class="spacer"></div>
      <nav class="bar" aria-label="页面">
        ${t.map((i,o)=>{let H=o===C;return c`
            <a class="item ${H?"active":""}" href=${i.path} aria-current=${H?"page":"false"}
               @click=${V=>{V.preventDefault(),this._path!==this._target(i.path)&&AA(i.path)}}>
              <span class="bump"></span>
              <island-state-icon bare .icon=${i.icon??"island:house"}></island-state-icon>
              <span class="label">${i.name}</span>
            </a>`})}
      </nav>`}};f9.properties={_config:{state:!0},_path:{state:!0},_narrow:{state:!0},forceMobile:{type:Boolean,attribute:"force-mobile"}},f9.styles=P`
    :host { display: none; }
    :host([data-visible]) { display: block; }
    .spacer { height: 64px; }
    :host([data-dark]) { --island-nav-color: #2a7f78; --island-nav-active: #1f6660; }
    .bar {
      position: fixed;
      z-index: 6;
      left: var(--island-nav-left, 0px);
      right: var(--island-nav-right, 0px);
      bottom: 0;
      display: flex;
      align-items: flex-end;
      gap: 2px;
      height: 64px;
      padding: 0 6px env(safe-area-inset-bottom);
      background: var(--island-nav-color, #3ec2ae);
      font-family: ${U2(V0)};
      box-shadow: 0 -4px 0 rgba(0, 0, 0, .06);
    }
    .item {
      position: relative;
      flex: 1;
      min-width: 0;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      gap: 2px;
      padding-bottom: 8px;
      color: #fff;
      text-decoration: none;
      -webkit-tap-highlight-color: transparent;
      cursor: pointer;
    }
    .bump {
      position: absolute;
      left: 4px;
      right: 4px;
      top: -12px;
      bottom: 0;
      border-radius: 26px 26px 0 0;
      background: var(--island-nav-active, #2a9c8b);
      transform: translateY(100%);
      transition: transform .3s cubic-bezier(.4, 0, .2, 1);
    }
    .active .bump { transform: none; }
    island-state-icon {
      position: relative;
      --island-icon-size: 30px;
      transition: transform .3s cubic-bezier(.4, 0, .2, 1);
    }
    .active island-state-icon { transform: translateY(-6px) scale(1.4) rotate(-6deg); }
    .label {
      position: relative;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 13px;
      font-weight: 900;
      letter-spacing: .5px;
    }
    .item:not(.active):active island-state-icon { transform: scale(.88); }
    .item:focus-visible { outline: 3px solid #ffcc3d; outline-offset: -3px; border-radius: 16px; }
    @media (prefers-reduced-motion: reduce) { .bump, island-state-icon { transition: none; } }
  `;customElements.get("island-navbar-card")||customElements.define("island-navbar-card",f9);O0({type:"island-navbar-card",name:"Animal Island \u5E95\u90E8\u5BFC\u822A",description:"\u624B\u673A\u4E0A\u56FA\u5B9A\u5728\u5C4F\u5E55\u5E95\u90E8\u7684\u9875\u9762\u5207\u6362\u680F\u3002"});e1();V3();var v9=class extends j{constructor(){super(),this._config={entity:""},this._value="",this._status=""}set hass(e){this._hass=e,this.toggleAttribute("data-dark",!!e?.themes?.darkMode)}setConfig(e){if(!e?.entity||!e.entity.startsWith("input_text."))throw new Error("island-input-card \u9700\u8981\u4E00\u4E2A input_text \u5B9E\u4F53");if(e.action&&typeof e.action.perform_action!="string")throw new Error('action.perform_action \u5FC5\u987B\u662F "\u57DF.\u670D\u52A1"');this._config=e}getCardSize(){return this._config.presets?.length?3:2}getGridOptions(){return{columns:12,rows:"auto",min_rows:2}}async _send(e){let t=e.trim(),C=this._hass;if(!(!t||!C||this._status==="sending")){this._status="sending";try{await C.callService("input_text","set_value",{value:t},{entity_id:this._config.entity});let i=this._config.action;if(i){let[o,H]=i.perform_action.split(".");await C.callService(o,H,i.data??{},i.target)}this._value="",this._status="sent"}catch(i){console.error("island-input-card",i),this._status="error"}clearTimeout(this._timer),this._timer=setTimeout(()=>{this._status=""},1800)}}render(){let e=this._config,t=this._status==="sent"?"\u5DF2\u53D1\u9001":this._status==="error"?"\u6CA1\u53D1\u51FA\u53BB":this._status==="sending"?"\u53D1\u9001\u4E2D":e.button??"\u53D1\u9001";return c`
      <ha-card>
        ${e.name?c`<div class="name">${e.name}</div>`:x}
        <form class="row" @submit=${C=>{C.preventDefault(),this._send(this._value)}}>
          <input
            .value=${this._value}
            placeholder=${e.placeholder??"\u60F3\u8BF4\u70B9\u4EC0\u4E48\uFF1F"}
            aria-label=${e.name??e.placeholder??"\u8F93\u5165"}
            enterkeyhint="send"
            @input=${C=>{this._value=C.target.value}}
          />
          <button type="submit" class="send ${this._status}" ?disabled=${!this._value.trim()||this._status==="sending"}>${t}</button>
        </form>
        ${e.presets?.length?c`<div class="presets">${e.presets.map(C=>c`<button type="button" class="preset" @click=${()=>this._send(C)}>${C}</button>`)}</div>`:x}
      </ha-card>`}};v9.properties={_config:{state:!0},_value:{state:!0},_status:{state:!0}},v9.styles=P`
    :host { display: block; --ink: #5b4128; --paper: #fffaf0; --well: #f3ead4; --edge: #e5d7b5; --accent: #3ec2ae; --accent-edge: #2a9c8b; }
    :host([data-dark]) { --ink: #f5eedb; --paper: #2d3a5e; --well: #222d4b; --edge: #18203a; }
    ha-card {
      padding: 12px 14px 14px;
      border-radius: var(--ha-card-border-radius, 24px);
      background: var(--paper);
      color: var(--ink);
      font-family: ${U2(V0)};
      box-shadow: 0 5px 0 var(--edge), 0 14px 22px -10px rgba(91, 65, 40, .32);
      border: none;
    }
    .name { font-size: 15px; font-weight: 900; margin: 0 4px 8px; }
    .row { display: flex; gap: 10px; align-items: stretch; }
    input {
      flex: 1;
      min-width: 0;
      height: 44px;
      box-sizing: border-box;
      padding: 0 16px;
      border: 2px solid transparent;
      border-radius: 999px;
      background: var(--well);
      color: var(--ink);
      font: 700 15px/1 inherit;
      font-family: inherit;
      outline: none;
      transition: border-color .2s;
    }
    input::placeholder { color: color-mix(in srgb, var(--ink) 45%, transparent); font-weight: 600; }
    input:focus { border-color: var(--accent); }
    button { font-family: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
    .send {
      flex: none;
      min-width: 76px;
      height: 44px;
      padding: 0 18px;
      border: none;
      border-radius: 999px;
      background: var(--accent);
      color: #fff;
      font-size: 15px;
      font-weight: 900;
      letter-spacing: 1px;
      box-shadow: 0 4px 0 var(--accent-edge);
      transition: transform .12s, box-shadow .12s, background-color .2s;
    }
    .send:active:not([disabled]) { transform: translateY(3px); box-shadow: 0 1px 0 var(--accent-edge); }
    .send[disabled] { opacity: .55; cursor: default; }
    .send.sent { background: #6cc96a; box-shadow: 0 4px 0 #4f9e4d; opacity: 1; }
    .send.error { background: #f4695a; box-shadow: 0 4px 0 #c94a3d; opacity: 1; }
    .presets { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
    .preset {
      padding: 6px 14px;
      border: 2px dashed color-mix(in srgb, var(--accent) 60%, transparent);
      border-radius: 999px;
      background: color-mix(in srgb, var(--accent) 12%, var(--paper));
      color: var(--ink);
      font-size: 13px;
      font-weight: 800;
    }
    .preset:active { transform: scale(.95); }
    :focus-visible { outline: 3px solid #ffcc3d; outline-offset: 2px; }
  `;customElements.get("island-input-card")||customElements.define("island-input-card",v9);O0({type:"island-input-card",name:"Animal Island \u8F93\u5165\u6846",description:"\u5E26\u53D1\u9001\u6309\u94AE\u7684\u6587\u5B57\u8F93\u5165\u6846\uFF0C\u53EF\u914D\u5E38\u7528\u8BED\uFF0C\u4F8B\u5982\u8BA9\u97F3\u7BB1\u64AD\u62A5\u4E00\u53E5\u8BDD\u3002"});e1();V3();function eV(r){if(r.action)return r.action;if(r.script)return{perform_action:"script.turn_on",target:{entity_id:r.script}}}function Ja(r,e){if(!r||!r.label&&!r.icon)throw new Error(`${e}\uFF1A\u6309\u952E\u9700\u8981 label \u6216 icon`);let t=eV(r);if(!t)throw new Error(`${e}\uFF1A\u6309\u952E\u9700\u8981 script \u6216 action`);if(typeof t.perform_action!="string"||!t.perform_action.includes("."))throw new Error(`${e}\uFF1Aperform_action \u5FC5\u987B\u662F "\u57DF.\u670D\u52A1"`)}var hA=new Set(["playing","paused","buffering"]),fA={"com.google.android.tvlauncher":"\u4E3B\u5C4F\u5E55","com.google.android.apps.tv.launcherx":"\u4E3B\u5C4F\u5E55","com.nvidia.shield.nvcustomize":"\u4E3B\u5C4F\u5E55","com.xiaodianshi.tv.yst":"\u54D4\u54E9\u54D4\u54E9","com.ktcp.video":"\u4E91\u89C6\u542C\u6781\u5149","com.gitvdemo.video":"\u94F6\u6CB3\u5947\u5F02\u679C","com.cibn.tv":"CIBN \u9177\u55B5","com.netflix.ninja":"Netflix","com.google.android.youtube.tv":"YouTube","com.disney.disneyplus":"Disney+","com.plexapp.android":"Plex","org.jellyfin.androidtv":"Jellyfin","org.xbmc.kodi":"Kodi","com.nvidia.geforcenow":"GeForce NOW","com.android.tv.settings":"\u8BBE\u7F6E"};function vA(r,e){if(!r)return;let t=e?.[r]??fA[r];return t||(/^[a-z0-9_]+(\.[a-z0-9_]+)+$/i.test(r)?void 0:r)}var g9=class extends j{constructor(){super(),this._config={},this._flash=""}set hass(e){this._hass=e,this.toggleAttribute("data-dark",!!e?.themes?.darkMode);let t=this._config.media?.entity,C=t?e?.states?.[t]:void 0;C!==this._media&&(this._media=C)}setConfig(e){if(!e)throw new Error("island-remote-card \u9700\u8981\u914D\u7F6E");if(e.power?.forEach((t,C)=>Ja(t,`power[${C}]`)),e.groups?.forEach((t,C)=>{if(t?.dpad){if(!t.dpad.remote?.startsWith("remote."))throw new Error(`groups[${C}].dpad.remote \u5FC5\u987B\u662F remote \u5B9E\u4F53`);return}if(!Array.isArray(t?.buttons)||!t.buttons.length)throw new Error(`groups[${C}] \u9700\u8981 buttons \u6216 dpad`);t.buttons.forEach((i,o)=>Ja(i,`groups[${C}].buttons[${o}]`))}),e.media&&!e.media.entity?.startsWith("media_player."))throw new Error("media.entity \u5FC5\u987B\u662F media_player \u5B9E\u4F53");this._config=e}getCardSize(){return 2+(this._config.groups?.length??0)*2+(this._config.media?2:0)}getGridOptions(){return{columns:12,rows:"auto",min_rows:3}}async _run(e,t){let C=this._hass;if(!C)return;let[i,o]=t.perform_action.split("."),H=!0;try{await C.callService(i,o,t.data??{},t.target)}catch(V){console.error("island-remote-card",V),H=!1}this._flash=`${H?"ok":"err"}:${e}`,clearTimeout(this._timer),this._timer=setTimeout(()=>{this._flash=""},900)}_button(e,t,C="",i=!0){let o=eV(e),H=this._flash.endsWith(`:${t}`)?this._flash.split(":")[0]:"";return c`<button
      type="button"
      class="btn ${C} ${e.accent?"accent":""} ${H}"
      aria-label=${e.label??e.icon??""}
      @click=${()=>this._run(t,o)}
    >${e.icon?c`<ha-icon .icon=${e.icon}></ha-icon>`:x}${e.label&&i?c`<span>${e.label}</span>`:x}</button>`}_renderDpad(e,t){let C=o=>({perform_action:"remote.send_command",target:{entity_id:e.remote},data:{command:o}}),i=(o,H,V,n)=>this._button({icon:H,label:V,action:C(n)},`g${t}-${o}`,`pad ${o}`,!1);return c`<div class="dpad">
      ${i("up","mdi:chevron-up","\u4E0A",e.up??"DPAD_UP")}
      ${i("left","mdi:chevron-left","\u5DE6",e.left??"DPAD_LEFT")}
      ${this._button({label:"OK",action:C(e.ok??"DPAD_CENTER")},`g${t}-ok`,"pad center")}
      ${i("right","mdi:chevron-right","\u53F3",e.right??"DPAD_RIGHT")}
      ${i("down","mdi:chevron-down","\u4E0B",e.down??"DPAD_DOWN")}
    </div>`}_renderGroup(e,t){let C=e.columns??Math.min(e.buttons?.length??1,4);return c`
      <div class="group">
        ${e.title?c`<div class="title">${e.title}</div>`:x}
        ${e.dpad?this._renderDpad(e.dpad,t):c`<div class="grid ${C>=4?"compact":""}" style="--cols:${C}">
              ${(e.buttons??[]).map((i,o)=>this._button(i,`g${t}-${o}`))}
            </div>`}
      </div>`}_renderMedia(){let e=this._config.media;if(!e)return x;let t=this._media,C=!!(t&&t.state!=="off"&&t.state!=="unavailable"&&t.state!=="unknown"),i=vA(t?.attributes?.app_name??t?.attributes?.app_id,e.apps),o=t?.attributes?.media_title,H=i&&i!=="\u4E3B\u5C4F\u5E55"&&o?`${i} \xB7 ${o}`:i,V=!t||t.state==="unavailable"?"\u79BB\u7EBF":C&&H?i==="\u4E3B\u5C4F\u5E55"?H:`\u6B63\u5728\u64AD\uFF1A${H}`:"",n={entity_id:e.entity},L=t?.state==="playing",M=(u,f,E,S,B="")=>c`<span class="tip" title=${E}>${this._button({icon:f,label:E,action:S},`media-${u}`,`round ${B}`,!1)}</span>`;return c`
      <div class="group">
        <div class="title">${e.name??t?.attributes?.friendly_name??"\u64AD\u653E\u5668"}${V?c`<span class="status"> · ${V}</span>`:x}</div>
        <div class="media">
          ${M("power","mdi:power","\u5F00\u5173",{perform_action:C?"media_player.turn_off":"media_player.turn_on",target:n},C?"on":"")}
          ${C?c`
                ${M("prev","mdi:skip-previous","\u4E0A\u4E00\u4E2A",{perform_action:"media_player.media_previous_track",target:n})}
                ${M("play",L?"mdi:pause":"mdi:play",hA.has(t?.state??"")?"\u6682\u505C/\u64AD\u653E":"\u64AD\u653E",{perform_action:"media_player.media_play_pause",target:n})}
                ${M("next","mdi:skip-next","\u4E0B\u4E00\u4E2A",{perform_action:"media_player.media_next_track",target:n})}
                ${e.remote?M("home","mdi:home","\u4E3B\u9875",{perform_action:"remote.send_command",target:{entity_id:e.remote},data:{command:"HOME"}}):x}`:x}
        </div>
      </div>`}render(){let e=this._config,t=e.media?.position==="top",C=!!(e.icon||e.name||e.power?.length);return c`
      <ha-card class=${C?"":"headless"}>
        ${C?c`<div class="head">
              ${e.icon?c`<island-state-icon class="logo" .icon=${e.icon}></island-state-icon>`:x}
              <div class="name">${e.name??""}</div>
              ${e.power?.length?c`<div class="power">${e.power.map((i,o)=>this._button(i,`p${o}`,"pill"))}</div>`:x}
            </div>`:x}
        ${t?this._renderMedia():x}
        ${(e.groups??[]).map((i,o)=>this._renderGroup(i,o))}
        ${t?x:this._renderMedia()}
      </ha-card>`}};g9.properties={_config:{state:!0},_media:{state:!0},_flash:{state:!0}},g9.styles=P`
    :host { display: block; --ink: #5b4128; --ink-soft: #9a8466; --paper: #fffaf0; --well: #f3ead4; --edge: #e5d7b5; --accent: #3ec2ae; --accent-edge: #2a9c8b; }
    :host([data-dark]) { --ink: #f5eedb; --ink-soft: #c9bc9c; --paper: #2d3a5e; --well: #222d4b; --edge: #18203a; }
    ha-card {
      padding: 14px 14px 16px;
      border-radius: var(--ha-card-border-radius, 24px);
      background: var(--paper);
      color: var(--ink);
      font-family: ${U2(V0)};
      box-shadow: 0 5px 0 var(--edge), 0 14px 22px -10px rgba(91, 65, 40, .32);
      border: none;
    }
    .head { display: flex; align-items: center; gap: 12px; }
    .logo { --island-icon-size: 52px; flex: none; }
    .name { flex: 1; min-width: 0; font-size: 17px; font-weight: 900; }
    .power { display: flex; gap: 8px; flex: none; }
    .group { margin-top: 14px; }
    .title { margin: 0 4px 8px; font-size: 12.5px; font-weight: 800; color: var(--ink-soft); }
    .status { font-weight: 700; }
    .grid { display: grid; grid-template-columns: repeat(var(--cols, 2), minmax(0, 1fr)); gap: 8px; }
    /* 一排四个以上时图标在上、文字在下，窄屏也放得下 */
    .grid.compact .btn { flex-direction: column; gap: 2px; min-height: 56px; padding: 6px 4px; font-size: 12px; border-radius: 16px; }
    .media { display: flex; gap: 8px; }
    ha-card.headless > .group:first-child { margin-top: 0; }
    /* 十字键：圆盘上四个方向 + 中间确认 */
    .dpad {
      position: relative;
      width: min(240px, 78%);
      aspect-ratio: 1;
      margin: 4px auto 2px;
      border-radius: 50%;
      background: var(--well);
      box-shadow: 0 5px 0 var(--edge), inset 0 0 0 6px color-mix(in srgb, var(--paper) 55%, transparent);
      display: grid;
      grid-template: repeat(3, 1fr) / repeat(3, 1fr);
    }
    .btn.pad { min-height: 0; padding: 0; border-radius: 50%; background: transparent; box-shadow: none; color: var(--ink); }
    .btn.pad ha-icon { --mdc-icon-size: 34px; }
    .btn.pad:active { transform: scale(.9); background: color-mix(in srgb, var(--accent) 22%, transparent); }
    .pad.up { grid-area: 1 / 2; }
    .pad.left { grid-area: 2 / 1; }
    .pad.center { grid-area: 2 / 2; }
    .pad.right { grid-area: 2 / 3; }
    .pad.down { grid-area: 3 / 2; }
    .btn.pad.center {
      margin: 6%;
      background: var(--accent);
      color: #fff;
      font-size: 18px;
      letter-spacing: 1px;
      box-shadow: 0 4px 0 var(--accent-edge);
    }
    .btn.pad.center:active { transform: translateY(3px); box-shadow: 0 1px 0 var(--accent-edge); background: var(--accent); }
    .btn.pad.center.ok { background: #6cc96a; box-shadow: 0 4px 0 #4f9e4d; }
    .btn.pad.center.err { background: #f4695a; box-shadow: 0 4px 0 #c94a3d; }
    .tip { flex: 1; display: flex; }
    .tip .btn { flex: 1; }
    button { font-family: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-height: 44px;
      padding: 0 12px;
      border: none;
      border-radius: 18px;
      background: var(--well);
      color: var(--ink);
      font-size: 14px;
      font-weight: 800;
      box-shadow: 0 3px 0 var(--edge);
      transition: transform .12s, box-shadow .12s, background-color .2s, color .2s;
    }
    .btn ha-icon { --mdc-icon-size: 20px; flex: none; }
    .btn span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .btn.pill, .btn.round { border-radius: 999px; }
    .btn.pill { min-height: 38px; padding: 0 14px; font-size: 13px; }
    .btn.accent, .btn.on { background: var(--accent); color: #fff; box-shadow: 0 3px 0 var(--accent-edge); }
    .btn:active { transform: translateY(2px); box-shadow: 0 1px 0 var(--edge); }
    .btn.accent:active, .btn.on:active { box-shadow: 0 1px 0 var(--accent-edge); }
    .btn.ok { background: #6cc96a; color: #fff; box-shadow: 0 3px 0 #4f9e4d; }
    .btn.err { background: #f4695a; color: #fff; box-shadow: 0 3px 0 #c94a3d; }
    :focus-visible { outline: 3px solid #ffcc3d; outline-offset: 2px; }
  `;customElements.get("island-remote-card")||customElements.define("island-remote-card",g9);O0({type:"island-remote-card",name:"Animal Island \u9065\u63A7\u5668",description:"\u628A\u7EA2\u5916\u9065\u63A7\u7B49\u53EA\u80FD\u53D1\u6307\u4EE4\u7684\u6309\u952E\u6536\u8FDB\u4E00\u5F20\u6574\u5361\uFF0C\u53EF\u9644\u5E26\u4E00\u53F0\u64AD\u653E\u5668\u7684\u64AD\u653E\u63A7\u5236\u3002"});e1();var tV="M20 13.5C20 17.09 17.09 20 13.5 20H6V18H13.5C16 18 18 16 18 13.5S16 9 13.5 9H7.83L10.91 12.09L9.5 13.5L4 8L9.5 2.5L10.92 3.91L7.83 7H13.5C17.09 7 20 9.91 20 13.5Z";var rV="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var CV="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var iV="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var oV="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z";var HV="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z";var aV="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var VV="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var nV="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var mr="M3,9H7L12,4V20L7,15H3V9M14,11H22V13H14V11Z";var ur="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z",Ar="M3,9H7L12,4V20L7,15H3V9M14,11H17V8H19V11H22V13H19V16H17V13H14V11Z";V9();V3();var G5=(r,e)=>c`<svg class="mdi" style="--s:${e}px" viewBox="0 0 24 24" aria-hidden="true">${F5`<path d=${r}></path>`}</svg>`;function I4(r,e,t,C=!1){let i=r?A0[r]:void 0,o=C?"var(--app-tile)":G3[t??i?.tone??"grey"];return i?c`<span class="art ${C?"plain":""}" style="--s:${e}px;--tile:${o}"><svg viewBox="0 0 48 48" aria-hidden="true">${f8(i.svg)}</svg></span>`:c`<span class="art ${C?"plain":""}" style="--s:${e}px;--tile:${o}"></span>`}var gA="M2 3h20v2.4H2zM4.5 6.2h15v9.3h-15zM12 22.5l-4.2-4.3h2.9v-2h2.6v2h2.9z",xA="M2 3h20v2.4H2zM4.5 6.2h15v3.3h-15zM12 11.2l4.2 4.3h-2.9v6h-2.6v-6H7.8z",bA=r=>typeof r=="string"&&r.startsWith("script."),x9=class extends j{constructor(){super(),this._page="tv",this._flash=""}set hass(e){this._hass=e,this.toggleAttribute("data-dark",!!e?.themes?.darkMode);let t=this._config?.tv,C=t?.media_player?e?.states?.[t.media_player]:void 0;C!==this._media&&(this._media=C);let o=(t?.remote?e?.states?.[t.remote]:void 0)?.attributes?.current_activity??C?.attributes?.app_id;o!==this._activity&&(this._activity=o)}setConfig(e){if(!e?.soundbar?.volume_up||!e.soundbar.volume_down)throw new Error("island-av-card \u9700\u8981 soundbar.volume_up / volume_down");if(!e.tv?.remote?.startsWith("remote."))throw new Error("island-av-card \u9700\u8981 tv.remote\uFF08remote \u5B9E\u4F53\uFF09");for(let t of[e.projector?.on,e.projector?.off,e.soundbar.power,e.soundbar.mute,e.soundbar.volume_up,e.soundbar.volume_down,e.tv.input,e.console?.input])if(t!==void 0&&!bA(t))throw new Error(`island-av-card\uFF1A${t} \u5E94\u8BE5\u662F script \u5B9E\u4F53`);this._config=e}getCardSize(){return 12}getGridOptions(){return{columns:12,rows:"auto",min_rows:8}}async _call(e,t,C,i,o){let H=this._hass;if(!H)return;let V=!0;try{await H.callService(t,C,i,o)}catch(n){console.error("island-av-card",n),V=!1}this._flash=`${V?"fx-ok":"fx-err"}:${e}`,clearTimeout(this._timer),this._timer=setTimeout(()=>{this._flash=""},700)}_script(e,t){t&&this._call(e,"script","turn_on",{},{entity_id:t})}_key(e,t){this._call(e,"remote","send_command",{command:t},{entity_id:this._config.tv.remote})}_launch(e,t){let C=this._config.tv;C.launcher?this._call(e,"remote","send_command",{command:`APP:${t}`},{entity_id:C.launcher}):this._call(e,"remote","turn_on",{activity:t},{entity_id:C.remote})}_play(){let e=this._config.tv.media_player;e&&this._media&&!this._tvOn?this._call("ok","media_player","turn_on",{},{entity_id:e}):this._key("ok","DPAD_CENTER")}get _tvOn(){let e=this._media?.state;return!!(e&&e!=="off"&&e!=="unavailable"&&e!=="unknown"&&e!=="standby")}_pick(e){this._page=e,this._script(`src-${e}`,e==="tv"?this._config.tv.input:this._config.console?.input)}_fx(e){return this._flash.endsWith(`:${e}`)?this._flash.split(":")[0]:""}_strip(){let e=this._config;return c`<div class="strip">
      ${e.projector?c`<span class="group" aria-label="投影仪">${I4("projector",32)}
            <button class="gbtn ${this._fx("pon")}" aria-label="打开投影（降下幕布）" @click=${()=>this._script("pon",e.projector.on)}>${G5(gA,22)}</button>
            <button class="gbtn ${this._fx("poff")}" aria-label="关闭投影（收起幕布）" @click=${()=>this._script("poff",e.projector.off)}>${G5(xA,22)}</button>
          </span>`:x}
      ${e.soundbar.power?c`<span class="group" aria-label="回音壁">${I4("speaker",32)}
            <button class="gbtn ${this._fx("sbp")}" aria-label="回音壁电源" @click=${()=>this._script("sbp",e.soundbar.power)}>${G5(nV,22)}</button>
          </span>`:x}
      ${e.console?c`<span class="group" role="tablist" aria-label="回音壁线路">
            <button role="tab" class="gbtn ${this._page==="tv"?"on":""}" aria-selected=${this._page==="tv"} aria-label="电视盒子" @click=${()=>this._pick("tv")}>${I4("tv",32)}</button>
            <button role="tab" class="gbtn ${this._page==="console"?"on":""}" aria-selected=${this._page==="console"} aria-label="游戏机" @click=${()=>this._pick("console")}>${I4("gamepad",32)}</button>
          </span>`:x}
    </div>`}_tv(){let e=this._config.tv,t=this._config.soundbar,C=e.apps??[],i=(o,H,V,n)=>c`<button class="dir ${this._fx(o)}" aria-label=${V} @click=${()=>this._key(o,n)}>${G5(H,44)}</button>`;return c`
      <div class="deck">
        <div class="ring">
          <div class="pad">
            <span></span>${i("up",oV,"\u4E0A","DPAD_UP")}<span></span>
            ${i("left",CV,"\u5DE6","DPAD_LEFT")}
            <button class="ok ${this._fx("ok")} ${this._media&&!this._tvOn?"asleep":""}" aria-label=${this._media&&!this._tvOn?"\u5524\u9192\u7535\u89C6\u76D2\u5B50":"\u64AD\u653E / \u786E\u8BA4"} @click=${()=>this._play()}>${G5(VV,50)}</button>
            ${i("right",iV,"\u53F3","DPAD_RIGHT")}
            <span></span>${i("down",rV,"\u4E0B","DPAD_DOWN")}<span></span>
          </div>
          ${e.menu?c`<button class="key corner tr ${this._fx("menu")}" aria-label="设置" @click=${()=>this._launch("menu",e.menu)}>${G5(HV,26)}</button>`:x}
          <button class="key corner bl ${this._fx("back")}" aria-label="返回" @click=${()=>this._key("back","BACK")}>${G5(tV,28)}</button>
          <button class="key corner br ${this._fx("home")}" aria-label="主页" @click=${()=>this._key("home","HOME")}>${G5(aV,28)}</button>
        </div>
      </div>
      <div class="vol" aria-label="音量">
        <button class="key ${this._fx("vd")}" aria-label="音量减" @click=${()=>this._script("vd",t.volume_down)}>${G5(mr,32)}</button>
        ${t.mute?c`<button class="key bare ${this._fx("mute")}" aria-label="静音" @click=${()=>this._script("mute",t.mute)}>${G5(ur,28)}</button>`:c`<span></span>`}
        <button class="key ${this._fx("vu")}" aria-label="音量加" @click=${()=>this._script("vu",t.volume_up)}>${G5(Ar,32)}</button>
      </div>
      ${C.length?c`<div class="apps" style="--n:${Math.min(C.length,5)}">
            ${C.map((o,H)=>c`<button class="app ${this._activity===o.package?"on":""} ${this._fx(`app${H}`)}" aria-label=${o.name} title=${o.name} @click=${()=>this._launch(`app${H}`,o.package)}>
              ${I4(o.art,60,o.tone,!0)}</button>`)}
          </div>`:x}`}_console(){let e=this._config.soundbar;return c`<div class="ns">
      ${I4("gamepad",168)}
      <div class="hint">${this._config.console?.hint??"\u624B\u67C4\u5728\u624B\uFF0C\u5F00\u73A9"}</div>
      <div class="ns-vol" aria-label="音量">
        <div class="pair">
          <button class="key ${this._fx("nvd")}" aria-label="音量减" @click=${()=>this._script("nvd",e.volume_down)}>${G5(mr,38)}</button>
          <button class="key ${this._fx("nvu")}" aria-label="音量加" @click=${()=>this._script("nvu",e.volume_up)}>${G5(Ar,38)}</button>
        </div>
        ${e.mute?c`<button class="key bare ${this._fx("nmute")}" aria-label="静音" @click=${()=>this._script("nmute",e.mute)}>${G5(ur,26)}</button>`:x}
      </div>
    </div>`}render(){return this._config?.tv?c`<div class="wrap">${this._strip()}${this._page==="tv"?this._tv():this._console()}</div>`:x}};x9.properties={_config:{state:!0},_page:{state:!0},_flash:{state:!0},_media:{state:!0},_activity:{state:!0}},x9.styles=P`
    :host {
      display: block;
      --ink: #794f27; --ink-soft: #9f927d; --line: #dcd8d1; --line-soft: #e8e2d6;
      --paper: #f8f8f0; --parch: #f7f3df; --press: #bdaea0; --mint: #19c8b9; --mint-deep: #0cc0b5;
      --ease: cubic-bezier(.4, 0, .2, 1);
      color: var(--ink);
      font-family: ${U2(V0)};
      font-weight: 500;
    }
    :host([data-dark]) { --ink: #f5eedb; --ink-soft: #c9bc9c; --line: #3a4a72; --line-soft: #34436a; --paper: #2d3a5e; --parch: #26325a; --press: #18203a; }
    /* 撑满 HA 顶栏和底部导航之间的一屏；桌面上限制宽度居中 */
    .wrap {
      box-sizing: border-box;
      display: flex; flex-direction: column; gap: 12px;
      width: 100%; max-width: 460px; margin: 0 auto;
      height: var(--island-av-height, calc(100dvh - var(--header-height, 56px) - 64px - env(safe-area-inset-bottom, 0px)));
      min-height: 560px;
      padding: 20px 16px 22px;
    }
    button { font-family: inherit; color: inherit; cursor: pointer; border: none; background: none; padding: 0; margin: 0; -webkit-tap-highlight-color: transparent; }
    button:focus-visible { outline: 3px solid #ffcc3d; outline-offset: 2px; }
    .mdi { width: var(--s); height: var(--s); fill: currentColor; flex: none; display: block; }
    .art { display: inline-grid; place-items: center; width: var(--s); height: var(--s); border-radius: 30%; background: var(--tile); flex: none; }
    .art svg { width: 80%; height: 80%; }

    /* 顶部三组开关：同一种胶囊（米白底 + 细描边），左侧插画标明是哪台设备 */
    .strip { display: flex; align-items: center; justify-content: space-between; gap: 6px; flex: none; }
    .group { display: inline-flex; align-items: center; gap: 2px; padding: 3px; border-radius: 999px; background: var(--paper); border: 2px solid var(--line-soft); }
    /* 胶囊里的色块统一成同样大小的圆：设备插画、线路切换都是圆 */
    .group .art { border-radius: 50%; }
    .group > .art { margin-right: 2px; }
    .gbtn { width: 40px; height: 32px; border-radius: 999px; display: grid; place-items: center; transition: background .25s var(--ease), color .25s var(--ease); }
    .gbtn:active { background: color-mix(in srgb, var(--mint) 18%, transparent); }
    .gbtn[role="tab"] { width: 36px; height: 32px; }
    .gbtn[role="tab"] .art { filter: grayscale(1) opacity(.45); transition: filter .25s var(--ease); }
    .gbtn[role="tab"].on .art { filter: none; }
    .gbtn.fx-ok { background: color-mix(in srgb, #6cc96a 30%, transparent); }
    .gbtn.fx-err { background: color-mix(in srgb, #f4695a 30%, transparent); }

    .apps { display: grid; grid-template-columns: repeat(var(--n), 1fr); flex: none; --app-tile: #f3e9cf; }
    .art.plain { border: 2px solid var(--line-soft); box-sizing: border-box; }
    .app { display: flex; flex-direction: column; align-items: center; gap: 5px; font-weight: 800; font-size: 12px; color: var(--ink-soft); }
    .app .art { transition: box-shadow .25s var(--ease), transform .15s var(--ease); }
    .app:active .art { transform: scale(.94); }
    .app.on { color: var(--ink); }
    .app.on .art { box-shadow: 0 0 0 3px var(--paper), 0 0 0 6px var(--mint); }

    .deck { flex: 1; min-height: 0; display: grid; place-items: center; container-type: size; }
    /* 圆盘外接的正方形：圆盘四角空出来的地方放功能键，紧贴圆盘 */
    .ring { position: relative; width: min(100cqw, 100cqh, 340px); aspect-ratio: 1; display: grid; place-items: center; }
    .pad {
      position: relative; width: 82%; aspect-ratio: 1; border-radius: 50%; background: var(--parch);
      display: grid; grid-template: 1fr 1.25fr 1fr / 1fr 1.25fr 1fr; place-items: center;
    }
    .pad::before { content: ""; position: absolute; inset: 14px; border-radius: 50%; border: 2px dashed color-mix(in srgb, var(--ink) 15%, transparent); pointer-events: none; }
    .dir { width: 72px; height: 72px; border-radius: 50%; display: grid; place-items: center; transition: background .15s var(--ease); }
    .dir:active, .dir.fx-ok { background: color-mix(in srgb, var(--mint) 18%, transparent); }
    .ok { width: clamp(80px, 29cqmin, 100px); aspect-ratio: 1; border-radius: 50%; display: grid; place-items: center; background: var(--paper); border: 2px solid var(--paper); box-shadow: 0 6px 0 var(--press); transition: transform .15s var(--ease), box-shadow .15s var(--ease); }
    .ok:active { transform: translateY(5px); box-shadow: 0 1px 0 var(--press); }
    .ok.asleep { color: var(--ink-soft); }

    .key { display: grid; place-items: center; border-radius: 999px; background: var(--paper); border: 2px solid var(--line-soft); transition: border-color .2s var(--ease), transform .15s var(--ease), background .2s var(--ease); }
    .key:active { border-color: var(--mint); transform: translateY(1px); }
    .key.bare { background: transparent; border-color: transparent; }
    .key.lit { border-color: var(--mint); color: var(--mint-deep); }
    .key.fx-ok { border-color: #6cc96a; }
    .key.fx-err, .dir.fx-err, .ok.fx-err, .app.fx-err .art { box-shadow: 0 0 0 3px #f4695a; }
    .corner { position: absolute; width: 56px; height: 56px; }
    .tr { top: 0; right: 0; } .bl { bottom: 0; left: 0; } .br { bottom: 0; right: 0; }

    .vol { display: grid; grid-template-columns: 1fr 70px 1fr; gap: 6px; padding: 6px; border-radius: 999px; background: var(--parch); flex: none; }
    .vol .key { height: 66px; }

    .ns { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; }
    .ns .art { border-radius: 30%; }
    .hint { padding: 6px 14px; border-radius: 999px; background: color-mix(in srgb, var(--paper) 85%, transparent); font-weight: 700; font-size: 13px; color: var(--ink-soft); }
    .ns-vol { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 8px; border-radius: 40px; background: var(--parch); }
    .ns-vol .pair { display: flex; gap: 10px; }
    .ns-vol .pair .key { width: 104px; height: 80px; border-radius: 30px; }
    .ns-vol .bare { width: 64px; height: 44px; }

    @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
  `;customElements.get("island-av-card")||customElements.define("island-av-card",x9);O0({type:"island-av-card",name:"Animal Island \u5F71\u97F3\u9065\u63A7\u5668",description:"\u4E00\u6574\u5C4F\u7684\u624B\u673A\u9065\u63A7\u5668\uFF1A\u6295\u5F71\u4EEA\u3001\u56DE\u97F3\u58C1\u7EBF\u8DEF\u4E0E\u97F3\u91CF\u3001\u7535\u89C6\u76D2\u5B50\u5341\u5B57\u952E\u548C\u5E94\u7528\u3002"});V3();var LV="island-splash-shown",sV=["#3ec2ae","#ff9a3c","#5aa7f0","#ff8fab","#6cc96a","#b48cf2","#ffb800"];function _A(){let r=new Date().getHours();return r>=5&&r<11?"\u65E9\u4E0A\u597D\uFF01\u4ECA\u5929\u4E5F\u8981\u5143\u6C14\u6EE1\u6EE1":r>=11&&r<14?"\u4E2D\u5348\u597D\uFF01\u8BB0\u5F97\u5403\u996D\u54E6":r>=14&&r<18?"\u4E0B\u5348\u597D\uFF01\u6765\u676F\u5496\u5561\u5427":r>=18&&r<23?"\u665A\u4E0A\u597D\uFF01\u8F9B\u82E6\u5566":"\u591C\u6DF1\u4E86\uFF0C\u65E9\u70B9\u4F11\u606F\u5427"}var SA=`<svg viewBox="0 0 120 120" class="leaf" aria-hidden="true">
  <g transform="rotate(28 60 60)">
    <path d="M60 6C24 30 18 78 60 104 102 78 96 30 60 6z" fill="#7fcf4f"/>
    <path d="M60 6c36 24 42 72 0 98z" fill="#5fb83a"/>
    <path d="M58.5 18h3v94h-3z" fill="#a9e27a"/>
    <path d="M60 42l-16-10 2-3 16 10zM60 62l-20-12 2-3 20 12zM60 82l-16-10 2-3 16 10z" fill="#a9e27a"/>
    <path d="M60 42l16-10-2-3-16 10zM60 62l20-12-2-3-20 12zM60 82l16-10-2-3-16 10z" fill="#8fd062"/>
    <rect x="57" y="100" width="6" height="16" rx="3" fill="#5fb83a"/>
  </g>
</svg>`,lV=`
  <path d="M0 0C26-30 78-34 116 2l-12-1-3 12-10-8-5 14-10-10-6 14-9-11-8 13-8-12-8 10-6-12-8 7z" fill="#2fb35a"/>
  <path d="M74-22c18 2 32 10 42 24l-12-1-3 12-10-8-5 14-10-10z" fill="#6cc24a"/>`,yA=[{r:-40,s:.86,d:0},{r:-2,s:1,d:.4},{r:34,s:.8,d:.8}].flatMap(({r,s:e,d:t})=>[`<g class="frond" style="animation-delay:-${t}s"><g transform="rotate(${r}) scale(${e})">${lV}</g></g>`,`<g class="frond" style="animation-delay:-${t+.5}s"><g transform="scale(-1 1) rotate(${r}) scale(${e})">${lV}</g></g>`]).join(""),ZA=`<svg viewBox="0 0 300 340" class="island" aria-hidden="true">
  <!-- \u6811\u5E72\uFF1A\u4E0A\u7EC6\u4E0B\u7C97\uFF0C\u9EC4\u6A59\u4E24\u8272\u4EA4\u66FF\u7684\u8282 -->
  <g class="palm">
    <path d="M128 232h40l-6-40h-28z" fill="#e9a548"/>
    <path d="M134 192h28l-5-36h-22z" fill="#f4c45c"/>
    <path d="M135 156h22l-4-32h-17z" fill="#e9a548"/>
    <path d="M136 124h17l-3-28h-13z" fill="#f4c45c"/>
    <path d="M152 232h16l-6-40h-6zM155 156h2l-4-32h-1z" fill="#d98d36"/>
    <g transform="translate(143 98)">
      ${yA}
      <g class="frond" style="animation-delay:-1.2s">
        <path d="M0 0C-14-24-10-50 8-68 18-46 16-20 0 0z" fill="#2fb35a"/>
        <path d="M8-68c10 22 8 44-8 68 4-24 6-46 8-68z" fill="#6cc24a"/>
      </g>
    </g>
    <circle cx="136" cy="104" r="7" fill="#a5713f"/><circle cx="150" cy="106" r="7" fill="#8f5f32"/>
  </g>
  <!-- \u5C0F\u5C71\uFF1A\u5706\u9876 + \u8349\u4E1B + \u6DF1\u6D45\u4E09\u89D2\u8272\u5757 -->
  <path d="M50 300c0-72 44-108 100-108s100 36 100 108z" fill="#34b25a"/>
  <path d="M150 192c56 0 100 36 100 108h-40c0-60-22-96-60-108z" fill="#2fa654"/>
  <path d="M112 204l10-30 10 22 10-28 10 26 12-22 6 30z" fill="#34b25a"/>
  <path d="M142 168l10 26-14 2zM164 174l6 26-12-2z" fill="#2fa654"/>
  <path d="M86 236l26 4-18 18z" fill="#79c24a"/>
  <path d="M176 222l22 30-30-4z" fill="#79c24a"/>
  <path d="M120 262l20 14-24 4z" fill="#5fae45"/>
  <path d="M206 262l16 18-24-2z" fill="#5fae45"/>
  <circle cx="96" cy="270" r="6" fill="#ff8fab"/><circle cx="96" cy="270" r="2.4" fill="#ffd95a"/>
  <circle cx="218" cy="236" r="5" fill="#ff8fab"/><circle cx="218" cy="236" r="2" fill="#ffd95a"/>
  <!-- \u6C99\u6EE9\u5D16\uFF1A\u4E0A\u6CBF\u952F\u9F7F\u54AC\u8FDB\u8349\u5730\uFF0C\u4E0B\u6CBF\u5706\u949D -->
  <path d="M46 292l14-14 14 16 16-18 14 18 16-16 14 18 16-18 16 18 14-16 16 18 14-18 16 16 14-14 6 34c-30 22-180 22-206 0z" fill="#f2b77a"/>
  <path d="M150 294l16-18 16 18 14-16 16 18 14-18 16 16 14-14 6 34c-14 10-60 16-112 16z" fill="#e8a265"/>
  <path d="M72 300l22 6-14 14zM188 304l24-2-10 18zM128 312l18 10-22 2z" fill="#f8cf9c"/>
</svg>`,MV=r=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 40"><path d="M0 20Q55 0 110 20T220 20V40H0z" fill="${r}"/></svg>`)}")`,wA=`
  :host { all: initial; position: fixed; inset: 0; z-index: 2147483000; display: block; font-family: ${V0}; }
  .stage {
    position: absolute; inset: 0; overflow: hidden; cursor: pointer;
    background: #f8f2e2;
    -webkit-mask-image: radial-gradient(circle at 50% 50%, transparent var(--island-hole), #000 calc(var(--island-hole) + 1px));
    mask-image: radial-gradient(circle at 50% 50%, transparent var(--island-hole), #000 calc(var(--island-hole) + 1px));
    transition: --island-hole .8s cubic-bezier(.6, 0, .3, 1);
  }
  .stage.out { --island-hole: 150vmax; }
  .stage.fade { transition: opacity .5s ease; }
  .stage.fade.out { opacity: 0; }
  .dots-bg { position: absolute; inset: 0; background-image: radial-gradient(#efe4c8 3px, transparent 3.6px); background-size: 36px 36px; animation: drift 40s linear infinite; }
  .sun { position: absolute; top: 9vh; right: 12vw; width: 13vmin; height: 13vmin; border-radius: 50%; background: #ffe39a; box-shadow: 0 0 0 2.4vmin #fff0c4; animation: sun 4s ease-in-out infinite; }
  .cloud { position: absolute; width: 130px; height: 38px; border-radius: 38px; background: #fff; }
  .cloud::before, .cloud::after { content: ""; position: absolute; background: #fff; border-radius: 50%; }
  .cloud::before { width: 58px; height: 58px; left: 18px; top: -30px; }
  .cloud::after { width: 44px; height: 44px; left: 64px; top: -20px; }
  .c1 { top: 14%; left: -160px; animation: cloud 18s linear infinite; }
  .c2 { top: 28%; left: -160px; scale: .7; animation: cloud 24s linear -10s infinite; }
  .center { position: absolute; left: 0; right: 0; top: 0; height: 58%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; text-align: center; }
  .leaf { width: min(24vw, 112px); height: auto; opacity: 0; transform: scale(.2) rotate(-40deg); animation: leaf .8s cubic-bezier(.3, 1.6, .5, 1) .25s forwards, sway 2.4s ease-in-out 1.1s infinite; transform-origin: 50% 92%; }
  h1 { margin: 0; font-size: clamp(34px, 9vw, 64px); font-weight: 900; line-height: 1.1; letter-spacing: .04em; white-space: nowrap; }
  h1 span { display: inline-block; opacity: 0; transform: translateY(24px) scale(.6); animation: letter .5s cubic-bezier(.3, 1.8, .5, 1) forwards;
    color: var(--c); -webkit-text-stroke: .12em #fff; paint-order: stroke fill; text-shadow: 0 .08em 0 #eadfc2; }
  .sub { margin: 0; padding: 8px 20px; border-radius: 999px 999px 999px 12px; background: #fff; color: #5b4128; font-size: clamp(15px, 3.6vw, 20px); font-weight: 700;
    box-shadow: 0 5px 0 #eadfc2; opacity: 0; transform: translateY(10px); animation: rise .45s ease-out 1.25s forwards; }
  .sub i { display: inline-block; width: .32em; height: .32em; margin-left: .18em; border-radius: 50%; background: #3ec2ae; animation: dot 1s ease-in-out infinite; vertical-align: middle; }
  .sub i:nth-child(2) { animation-delay: .15s; background: #ff9a3c; } .sub i:nth-child(3) { animation-delay: .3s; background: #ff8fab; }

  /* \u6D77\u548C\u5C0F\u5C9B\uFF1A\u540E\u6D6A \u2192 \u5C0F\u5C9B \u2192 \u524D\u6D6A\uFF0C\u524D\u6D6A\u76D6\u4F4F\u5C0F\u5C9B\u5E95\u90E8\uFF0C\u50CF\u6D6E\u5728\u6C34\u91CC */
  .sea { position: absolute; left: 0; right: 0; bottom: 0; }
  .sea::before { content: ""; position: absolute; left: 0; right: 0; top: -39px; height: 40px; background: var(--crest) repeat-x 0 0 / 220px 40px; animation: wave var(--t) linear infinite; }
  .sea.back { height: 24vh; background: #a9dde2; --crest: ${MV("#a9dde2")}; --t: 7s; }
  .sea.front { height: 6vh; background: #86ccd3; --crest: ${MV("#86ccd3")}; --t: 4.5s; }
  .sea.front::before { animation-direction: reverse; }
  .isle { position: absolute; left: 50%; bottom: calc(7vh + 4px); width: min(58vw, 320px); translate: -50% 0; opacity: 0; transform: translateY(60px); animation: island 1s cubic-bezier(.3, 1.4, .5, 1) .1s forwards; }
  @media (min-aspect-ratio: 4/3) { .isle { left: 70%; } }
  .island { display: block; width: 100%; height: auto; overflow: visible; animation: bob 3.2s ease-in-out 1.2s infinite; }
  .palm { transform-box: view-box; transform-origin: 148px 232px; animation: palm 3.4s ease-in-out infinite; }
  .frond { animation: frond 2.6s ease-in-out infinite; }
  .skip { position: absolute; right: 16px; bottom: 14px; color: #fff; font-size: 13px; font-weight: 800; opacity: .9; }

  @keyframes leaf { to { opacity: 1; transform: scale(1) rotate(0); } }
  @keyframes sway { 0%, 100% { rotate: -5deg; } 50% { rotate: 5deg; } }
  @keyframes letter { to { opacity: 1; transform: none; } }
  @keyframes rise { to { opacity: 1; transform: none; } }
  @keyframes dot { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
  @keyframes island { to { opacity: 1; transform: none; } }
  @keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(5px); } }
  @keyframes palm { 0%, 100% { transform: rotate(-2.5deg); } 50% { transform: rotate(3deg); } }
  @keyframes frond { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(5deg); } }
  @keyframes wave { to { background-position: 220px 0; } }
  @keyframes cloud { to { left: 110%; } }
  @keyframes drift { to { background-position: 360px 0; } }
  @keyframes sun { 0%, 100% { box-shadow: 0 0 0 2.4vmin #fff0c4; } 50% { box-shadow: 0 0 0 3.6vmin #fff0c4; } }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: .01s !important; animation-delay: 0s !important; animation-iteration-count: 1 !important; }
  }
`,cV=!1;function kA(){if(!cV){cV=!0;try{window.CSS.registerProperty({name:"--island-hole",syntax:"<length>",inherits:!1,initialValue:"0px"})}catch{}}}function fr(r={}){if(typeof document>"u"||document.querySelector("island-splash-overlay"))return;kA();let e=document.createElement("island-splash-overlay"),t=e.attachShadow({mode:"open"}),C=r.title||"\u6B22\u8FCE\u6765\u5230\u5C0F\u5C9B",i=[...C].map((f,E)=>`<span style="--c:${sV[E%sV.length]};animation-delay:${.55+E*.07}s">${f===" "?"&nbsp;":f.replace(/[<>&"]/g,"")}</span>`).join(""),o=(r.subtitle||_A()).replace(/[<>&"]/g,""),H=typeof window.CSS?.registerProperty=="function";t.innerHTML=`<style>${wA}</style>
    <div class="stage${H?"":" fade"}" role="presentation">
      <div class="dots-bg"></div>
      <div class="sun"></div>
      <div class="cloud c1"></div><div class="cloud c2"></div>
      <div class="center">${SA}<h1 aria-label="${C.replace(/"/g,"")}">${i}</h1><p class="sub">${o}<i></i><i></i><i></i></p></div>
      <div class="sea back"></div>
      <div class="isle">${ZA}</div>
      <div class="sea front"></div>
      <span class="skip">\u70B9\u4E00\u4E0B\u8DF3\u8FC7</span>
    </div>`;let V=t.querySelector(".stage"),n=!1,L=()=>{n||(n=!0,V.classList.add("out"),setTimeout(()=>e.remove(),900))};V.addEventListener("click",L);let M=()=>{L(),window.removeEventListener("keydown",M)};window.addEventListener("keydown",M);let u=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;setTimeout(L,u?900:3200),document.body.append(e)}var hr=class extends HTMLElement{constructor(){super(...arguments);this._config={}}setConfig(t){this._config=t??{}}getCardSize(){return 0}getGridOptions(){return{columns:12,rows:0,min_rows:0}}connectedCallback(){if(this.style.display="none",this.preview||this.closest?.("hui-card-preview, hui-dialog-edit-card"))return;let t=this._config.mode!=="always";try{if(t&&sessionStorage.getItem(LV))return;sessionStorage.setItem(LV,"1")}catch{}fr(this._config)}};customElements.get("island-splash-overlay")||customElements.define("island-splash-overlay",class extends HTMLElement{});customElements.get("island-splash-card")||customElements.define("island-splash-card",hr);O0({type:"island-splash-card",name:"Animal Island \u5F00\u5C4F\u52A8\u753B",description:"\u6253\u5F00\u4EEA\u8868\u76D8\u65F6\u64AD\u653E\u4E00\u6BB5\u5C0F\u5C9B\u98CE\u683C\u7684\u5F00\u5C4F\u52A8\u753B\u3002"});Qa();Xa();h8().islandSplash={play:fr};h8().islandIcons=Object.keys(A0);var dV="0.11.0";k1();e1();L1();_2();B2();c1();$2();Ir();Or();var Jn=(r,e)=>r.callWS({type:"config/entity_registry/get",entity_id:e});var AO=T1(r=>{let e={};for(let t of r)e[t.entity_id]=t;return e}),hO=T1(r=>{let e={};for(let t of r)e[t.id]=t;return e});var Ur={armed_home:{feature:1,service:"alarm_arm_home",icon:"mdi:home"},armed_away:{feature:2,service:"alarm_arm_away",icon:"mdi:lock"},armed_night:{feature:4,service:"alarm_arm_night",icon:"mdi:moon-waning-crescent"},armed_vacation:{feature:32,service:"alarm_arm_vacation",icon:"mdi:airplane"},armed_custom_bypass:{feature:16,service:"alarm_arm_custom_bypass",icon:"mdi:shield"},disarmed:{service:"alarm_disarm",icon:"mdi:shield-off"}},eL=async(r,e,t,C)=>{let{service:i}=Ur[C],o;if((C!=="disarmed"&&t.attributes.code_arm_required||C==="disarmed"&&t.attributes.code_format)&&!(await Jn(e,t.entity_id).catch(()=>{}))?.options?.alarm_control_panel?.default_code){let n=C==="disarmed",M=await(await window.loadCardHelpers()).showEnterCodeDialog(r,{codeFormat:t.attributes.code_format,title:e.localize(`ui.card.alarm_control_panel.${n?"disarm":"arm"}`),submitText:e.localize(`ui.card.alarm_control_panel.${n?"disarm":"arm"}`)});if(M==null)throw new Error("Code dialog closed");o=M}await e.callService("alarm_control_panel",i,{entity_id:t.entity_id,code:o})};_5();k1();var Gr=class{constructor(e,t){this.host=e;this.kind=t;this.press=[];this.release=[];this.visualTargets=[];this.ripples=new Map;this.onPreference=()=>{this.media?.matches&&this.reset()};this.onCancel=()=>{this.reset()};this.onFocusOut=e=>{if(!this.surface)return;let t=e.composedPath();(t.includes(this.surface)||this.kind==="chip"&&t[0]===this.host)&&this.reset()};this.onPointerDown=e=>{if(!e.isPrimary||e.button!==0||this.media?.matches||this.pointer!==void 0||this.key)return;let t=this.getSurface(e);if(!t||this.isDisabled(t)||!e.composedPath().includes(t))return;this.cancelRelease();let C=t.getBoundingClientRect();this.pointer=e.pointerId,this.start(t,Math.max(0,Math.min(C.width,e.clientX-C.left)),Math.max(0,Math.min(C.height,e.clientY-C.top))),this.gesture=new AbortController;let i={passive:!0,capture:!0,signal:this.gesture.signal};this.host.ownerDocument.addEventListener("pointerup",this.onPointerUp,i),this.host.ownerDocument.addEventListener("pointercancel",this.onPointerCancel,i)};this.onPointerUp=e=>{if(e.pointerId!==this.pointer)return;let t=this.surface?.getBoundingClientRect();t&&e.clientX>=t.left&&e.clientX<=t.right&&e.clientY>=t.top&&e.clientY<=t.bottom?this.finish(!0):this.reset()};this.onPointerCancel=e=>{e.pointerId===this.pointer&&this.reset()};this.onKeyDown=e=>{if(!["Enter"," "].includes(e.key)||e.repeat||this.media?.matches||this.key||this.pointer!==void 0)return;let t=this.getSurface(e);if(!t||this.isDisabled(t))return;this.key=e.key;let C=t.getBoundingClientRect();this.start(t,C.width/2,C.height/2)};this.onKeyUp=e=>{e.key===this.key&&this.finish(!0)};e.addController(this)}hostConnected(){this.lifetime?.abort(),this.lifetime=new AbortController;let e={passive:!0,signal:this.lifetime.signal};this.media=window.matchMedia("(prefers-reduced-motion: reduce)"),this.media.addEventListener("change",this.onPreference,e),this.host.addEventListener("pointerdown",this.onPointerDown,e),this.host.addEventListener("keydown",this.onKeyDown,e),this.host.addEventListener("keyup",this.onKeyUp,e),this.host.addEventListener("focusout",this.onFocusOut,e),window.addEventListener("blur",this.onCancel,e)}hostDisconnected(){this.lifetime?.abort(),this.lifetime=void 0,this.reset(),this.media=void 0}hostUpdated(){this.surface&&this.isDisabled(this.surface)&&this.reset()}isDisabled(e){if(e.disabled||e.hasAttribute("disabled")||this.host.disabled||this.host.hasAttribute("disabled"))return!0;let t=e;for(;t;){if(t.matches(":disabled")||t.getAttribute("aria-disabled")==="true"||t.hasAttribute("inert"))return!0;let C=t.getRootNode();t=t.parentElement||(C instanceof ShadowRoot?C.host:null)}return!1}getSurface(e){let t=this.kind==="chip"?"ha-card":"button.button",C=Array.from(this.host.renderRoot?.querySelectorAll(t)||[]);return C.find(i=>e.composedPath().includes(i))||(this.kind==="chip"?C[0]:void 0)}getVisualTargets(e){return this.kind==="input-number"?Array.from(e.querySelectorAll("ha-icon")):this.kind==="chip"?Array.from(e.querySelectorAll(".content, .avatar")):(e.querySelector("slot")?.assignedElements({flatten:!0})||[]).filter(C=>C instanceof HTMLElement)}cancelRelease(){for(let e of this.release)e.cancel();this.release=[]}start(e,t,C){this.surface=e,this.cancelRelease();for(let u of this.press)u.cancel();this.visualTargets=this.getVisualTargets(e),e.setAttribute("data-island-pressed",""),this.press=this.visualTargets.map(u=>u.animate([{scale:"1"},{scale:".96"}],{duration:150,easing:"cubic-bezier(.4, 0, .2, 1)",fill:"forwards"}));let i=e.getBoundingClientRect(),o=i.width,H=i.height,V=Math.hypot(Math.max(t,o-t),Math.max(C,H-C))*2,n=document.createElement("span");n.className="island-motion-ripple",n.setAttribute("aria-hidden","true"),n.style.cssText="position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;color:var(--animal-text-color,#725d42);";let L=document.createElement("span");L.style.cssText=`position:absolute;pointer-events:none;border-radius:50%;background:currentColor;width:${V}px;height:${V}px;left:${t-V/2}px;top:${C-V/2}px;`,n.append(L),e.append(n);let M=L.animate([{transform:"scale(0)",opacity:.17},{transform:"scale(1)",opacity:0}],{duration:350,easing:"cubic-bezier(.4, 0, .2, 1)"});if(this.ripples.set(n,M),this.ripples.size>3){let u=this.ripples.keys().next().value;this.ripples.get(u)?.cancel(),u.remove(),this.ripples.delete(u)}M.finished.then(()=>{n.remove(),this.ripples.delete(n)},()=>{n.remove(),this.ripples.delete(n)})}finish(e){this.gesture?.abort(),this.gesture=void 0,this.pointer=void 0,this.key=void 0;let t=this.surface;this.surface=void 0,t?.removeAttribute("data-island-pressed");let C=this.visualTargets,i=C.map(o=>getComputedStyle(o).scale);this.visualTargets=[];for(let o of this.press)o.cancel();this.press=[],e&&t&&!this.media?.matches&&!this.isDisabled(t)&&(this.cancelRelease(),this.release=C.filter(o=>o.isConnected).map(o=>{let H=i[C.indexOf(o)];return o.animate([{scale:H==="none"?"1":H,offset:0},{scale:"1.015",offset:.65},{scale:"1",offset:1}],{duration:250,easing:"cubic-bezier(.4, 0, .2, 1)"})}))}reset(){this.finish(!1),this.cancelRelease();for(let[e,t]of this.ripples)t.cancel(),e.remove();this.ripples.clear()}};function U4(r,e){new Gr(r,e)}e1();L1();var G4=class extends j{constructor(){super(...arguments);this._islandMotion=U4(this,"button");this.title="";this.disabled=!1}render(){return c`
      <button
        type="button"
        class="button"
        .title=${this.title}
        .disabled=${this.disabled}
      >
        <slot> </slot>
      </button>
    `}static get styles(){return[P`
      :host {
        --icon-color: var(--primary-text-color);
        --icon-color-disabled: rgb(var(--rgb-disabled));
        --bg-color: rgba(var(--rgb-primary-text-color), 0.05);
        --bg-color-disabled: rgba(var(--rgb-disabled), 0.2);
        height: var(--control-height);
        width: calc(var(--control-height) * var(--control-button-ratio));
        flex: none;
      }
      .button {
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        border-radius: var(--control-border-radius);
        border: none;
        background-color: var(--bg-color);
        transition: background-color 280ms ease-in-out;
        font-size: var(--control-height);
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        line-height: 0;
      }
      .button:disabled {
        cursor: not-allowed;
        background-color: var(--bg-color-disabled);
      }
      .button ::slotted(*) {
        --mdc-icon-size: var(--control-icon-size);
        color: var(--icon-color);
        pointer-events: none;
      }
      .button:disabled ::slotted(*) {
        color: var(--icon-color-disabled);
      }
    `,Q("src/shared/button.ts")]}};s([k()],G4.prototype,"title",2),s([k({type:Boolean})],G4.prototype,"disabled",2),G4=s([w("island-button")],G4);k1();e1();L1();_2();var W4=class extends j{constructor(){super(...arguments);this.fill=!1;this.rtl=!1}render(){return c`
      <div
        class=${_1({container:!0,fill:this.fill})}
      >
        <slot></slot>
      </div>
    `}static get styles(){return[P`
      :host {
        display: flex;
        flex-direction: row;
        width: 100%;
      }
      .container {
        width: 100%;
        display: flex;
        flex-direction: row;
        justify-content: flex-end;
      }
      .container ::slotted(*:not(:last-child)) {
        margin-right: var(--spacing);
      }
      :host([rtl]) .container ::slotted(*:not(:last-child)) {
        margin-right: initial;
        margin-left: var(--spacing);
      }
      .container > ::slotted(island-button) {
        width: 0;
        flex-grow: 0;
        flex-shrink: 1;
        flex-basis: calc(var(--control-height) * var(--control-button-ratio));
      }
      .container > ::slotted(island-input-number) {
        width: 0;
        flex-grow: 0;
        flex-shrink: 1;
        flex-basis: calc(
          var(--control-height) * var(--control-button-ratio) * 3
        );
      }
      .container.fill > ::slotted(island-button),
      .container.fill > ::slotted(island-input-number) {
        flex-grow: 1;
      }
    `,Q("src/shared/button-group.ts")]}};s([k()],W4.prototype,"fill",2),s([k()],W4.prototype,"rtl",2),W4=s([w("island-button-group")],W4);S5();a5();A5();h5();function V2(r){return{layout:r.layout??ch(r),fill_container:r.fill_container??!1,primary_info:r.primary_info||ph(r),secondary_info:r.secondary_info||mh(r),icon_type:r.icon_type||dh(r)}}function ch(r){return r.vertical?"vertical":"default"}function dh(r){return r.hide_icon?"none":r.use_entity_picture||r.use_media_artwork?"entity-picture":"icon"}function ph(r){return r.hide_name?"none":"name"}function mh(r){return r.hide_state?"none":"state"}e1();L1();_2();c1();v2();_5();S5();e0();a5();A5();h5();D2();s5();var g2=class extends D1{get _stateObj(){if(!this._config||!this.hass||!this._config.entity)return;let e=this._config.entity;return this.hass.states[e]}get hasControls(){return!1}setConfig(e){this._config={tap_action:{action:"more-info"},hold_action:{action:"more-info"},...e}}getCardSize(){let e=1;if(!this._config)return e;let t=V2(this._config);return t.layout==="vertical"&&(e+=1),t?.layout!=="horizontal"&&this.hasControls&&!("collapsible_controls"in this._config&&this._config?.collapsible_controls)&&(e+=1),e}getLayoutOptions(){if(!this._config)return{grid_columns:2,grid_rows:1};let e={grid_columns:2,grid_rows:0},t=V2(this._config),C="collapsible_controls"in this._config&&!!this._config.collapsible_controls,i=t.primary_info!=="none"||t.secondary_info!=="none",o=t.icon_type!=="none",H=this._stateObj&&P1(this._stateObj),V=this.hasControls&&(!C||H);return t.layout==="vertical"&&(o&&(e.grid_rows+=1),i&&(e.grid_rows+=1),V&&(e.grid_rows+=1)),t.layout==="horizontal"&&(e.grid_rows=1,e.grid_columns=4),t.layout==="default"&&((i||o)&&(e.grid_rows+=1),V&&(e.grid_rows+=1)),!V&&!i&&(e.grid_columns=1,e.grid_rows=1),e.grid_rows=Math.max(e.grid_rows,1),e}getGridOptions(){if(!this._config)return{columns:6,rows:1};let e={min_rows:1,min_columns:4,columns:6,rows:0},t=V2(this._config),C="collapsible_controls"in this._config&&!!this._config.collapsible_controls,i=t.primary_info!=="none"||t.secondary_info!=="none",o=t.icon_type!=="none",H=this._stateObj&&P1(this._stateObj),V=this.hasControls&&(!C||H);return t.layout==="vertical"&&(o&&(e.rows+=1),i&&(e.rows+=1),V&&(e.rows+=1),e.min_columns=2),t.layout==="horizontal"&&(e.rows=1,e.columns=12),t.layout==="default"&&((i||o)&&(e.rows+=1),V&&(e.rows+=1)),!V&&!i&&(e.columns=3,e.rows=1,e.min_columns=2),e.rows=Math.max(e.rows,1),e.min_rows=e.rows,e}renderPicture(e){return c`
      <island-shape-avatar
        slot="icon"
        .picture_url=${this.hass.hassUrl(e)}
      ></island-shape-avatar>
    `}renderNotFound(e){let t=V2(e),C=v1(this.hass),i=p1(this.hass);return c`
      <ha-card
        class=${_1({"fill-container":t.fill_container})}
      >
        <island-card .appearance=${t} ?rtl=${C}>
          <island-state-item ?rtl=${C} .appearance=${t} disabled>
            <island-shape-icon slot="icon" disabled>
              <ha-icon icon="mdi:help"></ha-icon>
            </island-shape-icon>
            <island-badge-icon
              slot="badge"
              class="not-found"
              icon="mdi:exclamation-thick"
            ></island-badge-icon>
            <island-state-info
              slot="info"
              .primary=${e.entity}
              .secondary=${i("card.not_found")}
            ></island-state-info>
          </island-state-item>
        </island-card>
      </ha-card>
    `}renderIcon(e,t){let C=P1(e);return c`
      <island-shape-icon slot="icon" .disabled=${!C}>
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${e}
          .icon=${t}
        ></island-state-icon
      ></island-shape-icon>
    `}renderBadge(e){return!E1(e)?c`
          <island-badge-icon
            class="unavailable"
            slot="badge"
            icon="mdi:help"
          ></island-badge-icon>
        `:x}renderInlineInfo(e,t){let C=c`${e}${t?c`<span
          style="margin-inline-start:5px;font-size:.84em;font-weight:700;color:color-mix(in srgb, var(--island-accent, #6cc96a) 45%, var(--island-ink, #5b4128))"
          >${t}</span
        >`:x}`;return c`<island-state-info slot="info" .primary=${C}></island-state-info>`}renderStateInfo(e,t,C,i,o){let H=this.hass.formatEntityState(e),V=i??H,n=e3(t.primary_info,C,V,e,this.hass),L=e3(t.secondary_info,C,V,e,this.hass),M=t.secondary_info==="state"&&o==null&&V===H&&(e.state==="on"||e.state==="off");return c`
      <island-state-info
        slot="info"
        .primary=${n}
        .secondary=${M?void 0:L}
        .level=${t.secondary_info==="state"?o:void 0}
      ></island-state-info>
    `}};s([z()],g2.prototype,"_config",2),s([k({reflect:!0,type:String})],g2.prototype,"layout",2);e1();var x2=P`
  ha-card {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: var(--layout-align);
    height: auto;
    display: flex;
    flex-direction: column;
  }
  ha-card.fill-container {
    height: 100%;
  }
  :host([layout="grid"]) ha-card {
    height: 100%;
  }
  .actions {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE 10+ */
    padding: var(--control-spacing);
    padding-top: 0;
    box-sizing: border-box;
    gap: var(--control-spacing);
  }
  .actions::-webkit-scrollbar {
    background: transparent; /* Chrome/Safari/Webkit */
    height: 0px;
  }
  .unavailable {
    --main-color: rgb(var(--rgb-warning));
  }
  .not-found {
    --main-color: rgb(var(--rgb-danger));
  }
  island-state-item[disabled] {
    cursor: initial;
  }
`;c1();function h2(r,e,t){return v8(r.config.version,2026,4)?r.formatEntityName(e,t):typeof t=="string"?t:e.attributes.friendly_name||""}c5();s5();L7();c1();L7();function Se(r){return qM[r.split("_")[0]]??XM}function ye(r){return["arming","triggered","pending",g0].indexOf(r)>=0}function QM(r){return g0!==r.state}function JM(r){return r.state==="disarmed"}c2({type:a6,name:"Animal Island Alarm Control Panel Card",description:"Card for alarm control panel"});var Oe=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(nc(),Vc)),document.createElement(_e)}static async getStubConfig(e){let C=Object.keys(e.states).filter(i=>g3.includes(i.split(".")[0]));return{type:`custom:${a6}`,entity:C[0],states:["armed_home","armed_away"]}}get hasControls(){return!!this._config?.states?.length}_onTap(e,t){e.stopPropagation(),eL(this,this.hass,this._stateObj,t)}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this.hass||!this._config||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=h2(this.hass,e,this._config.name),C=this._config.icon,i=V2(this._config),o=E2(e,i.icon_type),H=this._config.states&&this._config.states.length>0?JM(e)?this._config.states.map(L=>({mode:L})):[{mode:"disarmed"}]:[],V=QM(e),n=v1(this.hass);return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container})}
      >
        <island-card .appearance=${i} ?rtl=${n}>
          <island-state-item
            ?rtl=${n}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(e,C)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,t)};
          </island-state-item>
          ${H.length>0?c`
                <div class="actions">
                  <island-button-group
                    .fill="${i.layout!=="horizontal"}"
                    ?rtl=${n}
                  >
                    ${H.map(L=>c`
                        <island-button
                          @click=${M=>this._onTap(M,L.mode)}
                          .disabled=${!V}
                        >
                          <ha-icon .icon=${Ur[L.mode].icon}>
                          </ha-icon>
                        </island-button>
                      `)}
                  </island-button-group>
                </div>
              `:x}
        </island-card>
      </ha-card>
    `}renderIcon(e,t){let C=Se(e.state),i=ye(e.state),o={"--icon-color":`rgb(${C})`,"--shape-color":`rgba(${C}, 0.2)`};return c`
      <island-shape-icon
        slot="icon"
        style=${O1(o)}
        class=${_1({pulse:i})}
      >
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${e}
          .icon=${t}
        ></island-state-icon>
      </island-shape-icon>
    `}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
        island-shape-icon.pulse {
          --shape-animation: 1s ease 0s infinite normal none running pulse;
        }
      `],Q("src/cards/alarm-control-panel-card/alarm-control-panel-card.ts")]}};Oe=s([w(a6)],Oe);k1();e1();L1();c1();k1();e1();L1();P9();var b3=class extends j{constructor(){super(...arguments);this._islandMotion=U4(this,"chip");this.icon="";this.label="";this.avatar="";this.avatarOnly=!1}render(){return c`
      <ha-card>
        ${this.avatar?c` <img class="avatar" src=${this.avatar} /> `:x}
        ${this.avatarOnly?x:c`
              <div class="content">
                <slot></slot>
              </div>
            `}
      </ha-card>
    `}static get styles(){return[[j4,P`
        :host {
          --icon-color: var(--primary-text-color);
          --text-color: var(--primary-text-color);
        }
        ha-card {
          box-sizing: border-box;
          height: var(--chip-height);
          min-width: var(--chip-height);
          font-size: var(--chip-height);
          width: auto;
          border-radius: var(--chip-border-radius);
          display: flex;
          flex-direction: row;
          align-items: center;
          background: var(--chip-background);
          border-width: var(--chip-border-width);
          border-color: var(--chip-border-color);
          box-shadow: var(--chip-box-shadow);
          box-sizing: content-box;
        }
        .avatar {
          --avatar-size: calc(
            var(--chip-height) - 2 * var(--chip-avatar-padding)
          );
          border-radius: var(--chip-avatar-border-radius);
          height: var(--avatar-size);
          width: var(--avatar-size);
          margin-left: var(--chip-avatar-padding);
          box-sizing: border-box;
          object-fit: cover;
        }
        :host([rtl]) .avatar {
          margin-left: initial;
          margin-right: var(--chip-avatar-padding);
        }
        .content {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          height: 100%;
          padding: var(--chip-padding);
          line-height: 0;
        }
        ::slotted(ha-icon),
        ::slotted(island-state-icon) {
          display: flex;
          line-height: 0;
          --mdc-icon-size: var(--chip-icon-size);
          color: var(--icon-color);
        }
        ::slotted(svg) {
          width: var(--chip-icon-size);
          height: var(--chip-icon-size);
          display: flex;
        }
        ::slotted(span) {
          font-weight: var(--chip-font-weight);
          font-size: var(--chip-font-size);
          line-height: 1;
          color: var(--text-color);
        }
        ::slotted(*:not(:last-child)) {
          margin-right: 0.15em;
        }
        :host([rtl]) ::slotted(*:not(:last-child)) {
          margin-right: initial;
          margin-left: 0.15em;
        }
      `],Q("src/shared/chip.ts")]}};s([k()],b3.prototype,"icon",2),s([k()],b3.prototype,"label",2),s([k()],b3.prototype,"avatar",2),s([k()],b3.prototype,"avatarOnly",2),b3=s([w("island-chip")],b3);D2();c5();j2();k1();e1();L1();_2();B2();c1();b0();s5();j2();var _3=class extends j{static async getConfigElement(){return await Promise.resolve().then(()=>(sc(),Lc)),document.createElement(i2("entity"))}static async getStubConfig(e){return{type:"entity",entity:Object.keys(e.states)[0]}}setConfig(e){this._config=e}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this.hass||!this._config||!this._config.entity)return x;let e=this._config.entity,t=this.hass.states[e];if(!t)return x;let C=h2(this.hass,t,this._config.name),i=this._config.icon,o=this._config.icon_color,H=this._config.use_entity_picture?O8(t):void 0,V=this.hass.formatEntityState(t),n=P1(t),L=this._config.content_info??"state",M=L==="state"&&!n&&t.state!=="unavailable"&&t.state!=="unknown",u=e3(M?"name":L,C,V,t,this.hass),f=v1(this.hass);return c`
      <island-chip
        ?rtl=${f}
        @action=${this._handleAction}
        .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
        .avatar=${H?this.hass.hassUrl(H):void 0}
        .avatarOnly=${H&&!u}
      >
        ${H?x:this.renderIcon(t,i,o,n)}
        ${u?c`<span>${u}</span>`:x}
      </island-chip>
    `}renderIcon(e,t,C,i){let o={};if(C){let H=J2(C);o["--color"]=`rgb(${H})`}return c`
      <island-state-icon
        .hass=${this.hass}
        .stateObj=${e}
        .icon=${t}
        style=${O1(o)}
        class=${_1({active:i})}
      ></island-state-icon>
    `}static get styles(){return[P`
      island-chip {
        cursor: pointer;
      }
      island-state-icon.active {
        color: var(--color);
      }
    `,Q("src/cards/chips-card/chips/entity-chip.ts")]}};s([k({attribute:!1})],_3.prototype,"hass",2),s([z()],_3.prototype,"_config",2),_3=s([w(N2("entity"))],_3);k1();e1();L1();c1();j2();n4();var l7=class extends j{static async getConfigElement(){return await Promise.resolve().then(()=>(Mc(),lc)),document.createElement(i2("weather"))}static async getStubConfig(e){return{type:"weather",entity:Object.keys(e.states).filter(i=>i.split(".")[0]==="weather")[0]}}setConfig(e){this._config=e}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this.hass||!this._config||!this._config.entity)return x;let e=this._config.entity,t=this.hass.states[e];if(!t)return x;let C=Te(t.state,!0),i=[];if(this._config.show_conditions){let H=this.hass.formatEntityState(t);i.push(H)}if(this._config.show_temperature){let H=this.hass.formatEntityAttributeValue(t,"temperature");i.push(H)}let o=v1(this.hass);return c`
      <island-chip
        ?rtl=${o}
        @action=${this._handleAction}
        .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
      >
        ${C}
        ${i.length>0?c`<span>${i.join(" \xB7 ")}</span>`:x}
      </island-chip>
    `}static get styles(){return[[N0,P`
        island-chip {
          cursor: pointer;
        }
      `],Q("src/cards/chips-card/chips/weather-chip.ts")]}};s([k({attribute:!1})],l7.prototype,"hass",2),s([z()],l7.prototype,"_config",2),l7=s([w(N2("weather"))],l7);vo();xo();_o();yo();k1();e1();L1();B2();var Zc=P4(m7(),1);c1();u7();b0();n6();j2();n4();var ko=new c0(1e3),Oo=["content","icon","icon_color","picture"],y3=class extends j{constructor(){super(...arguments);this._unsubRenderTemplates=new Map}static async getConfigElement(){return await Promise.resolve().then(()=>(yc(),Sc)),document.createElement(i2("template"))}static async getStubConfig(t){return{type:"template"}}setConfig(t){Oo.forEach(C=>{(this._config?.[C]!==t[C]||this._config?.entity!=t.entity)&&this._tryDisconnectKey(C)}),this._config={tap_action:{action:"toggle"},hold_action:{action:"more-info"},...t}}connectedCallback(){super.connectedCallback(),this._tryConnect()}disconnectedCallback(){if(super.disconnectedCallback(),this._tryDisconnect(),this._config&&this._templateResults){let t=this._computeCacheKey();ko.set(t,this._templateResults)}}_computeCacheKey(){return(0,Zc.default)(this._config)}willUpdate(t){if(super.willUpdate(t),!!this._config&&!this._templateResults){let C=this._computeCacheKey();ko.has(C)?this._templateResults=ko.get(C):this._templateResults={}}}_handleAction(t){F1(this,this.hass,this._config,t.detail.action)}isTemplate(t){return this._config?.[t]?.includes("{")}getValue(t){return this.isTemplate(t)?this._templateResults?.[t]?.result?.toString():this._config?.[t]}render(){if(!this.hass||!this._config)return x;let t=this.getValue("icon"),C=this.getValue("icon_color"),i=this.getValue("content"),o=this.getValue("picture"),H=v1(this.hass),V=S3(t);return c`
      <island-chip
        ?rtl=${H}
        @action=${this._handleAction}
        .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
        .avatar=${o?this.hass.hassUrl(o):void 0}
        .avatarOnly=${o&&!i||!1}
      >
        ${o?x:V||(t?this.renderIcon(t,C):x)}
        ${i?this.renderContent(i):x}
      </island-chip>
    `}renderIcon(t,C){let i={};if(C){let o=J2(C);i["--color"]=`rgb(${o})`}return c`<island-state-icon
      .hass=${this.hass}
      .icon=${t}
      style=${O1(i)}
    ></island-state-icon>`}renderContent(t){return c`<span>${t}</span>`}updated(t){super.updated(t),!(!this._config||!this.hass)&&this._tryConnect()}async _tryConnect(){Oo.forEach(t=>{this._tryConnectKey(t)})}async _tryConnectKey(t){if(!(this._unsubRenderTemplates.get(t)!==void 0||!this.hass||!this._config||!this.isTemplate(t)))try{let C=T0(this.hass.connection,i=>{this._templateResults={...this._templateResults,[t]:i}},{template:this._config[t]??"",entity_ids:this._config.entity_id,variables:{config:this._config,user:this.hass.user.name,entity:this._config.entity},strict:!0});this._unsubRenderTemplates.set(t,C),await C}catch{let i={result:this._config[t]??"",listeners:{all:!1,domains:[],entities:[],time:!1}};this._templateResults={...this._templateResults,[t]:i},this._unsubRenderTemplates.delete(t)}}async _tryDisconnect(){Oo.forEach(t=>{this._tryDisconnectKey(t)})}async _tryDisconnectKey(t){let C=this._unsubRenderTemplates.get(t);if(C){this._unsubRenderTemplates.delete(t);try{await(await C)()}catch(i){if(!(i.code==="not_found"||i.code==="template_error"))throw i}}}static get styles(){return[P`
      island-chip {
        cursor: pointer;
      }
      island-state-icon {
        color: var(--color);
      }
      ${N0}
    `,Q("src/cards/chips-card/chips/template-chip.ts")]}};s([k({attribute:!1})],y3.prototype,"hass",2),s([z()],y3.prototype,"_config",2),s([z()],y3.prototype,"_templateResults",2),s([z()],y3.prototype,"_unsubRenderTemplates",2),y3=s([w(N2("template"))],y3);ze();k1();e1();L1();_2();B2();c1();s5();j2();var CH={aliceblue:[240,248,255],antiquewhite:[250,235,215],aqua:[0,255,255],aquamarine:[127,255,212],azure:[240,255,255],beige:[245,245,220],bisque:[255,228,196],black:[0,0,0],blanchedalmond:[255,235,205],blue:[0,0,255],blueviolet:[138,43,226],brown:[165,42,42],burlywood:[222,184,135],cadetblue:[95,158,160],chartreuse:[127,255,0],chocolate:[210,105,30],coral:[255,127,80],cornflowerblue:[100,149,237],cornsilk:[255,248,220],crimson:[220,20,60],cyan:[0,255,255],darkblue:[0,0,139],darkcyan:[0,139,139],darkgoldenrod:[184,134,11],darkgray:[169,169,169],darkgreen:[0,100,0],darkgrey:[169,169,169],darkkhaki:[189,183,107],darkmagenta:[139,0,139],darkolivegreen:[85,107,47],darkorange:[255,140,0],darkorchid:[153,50,204],darkred:[139,0,0],darksalmon:[233,150,122],darkseagreen:[143,188,143],darkslateblue:[72,61,139],darkslategray:[47,79,79],darkslategrey:[47,79,79],darkturquoise:[0,206,209],darkviolet:[148,0,211],deeppink:[255,20,147],deepskyblue:[0,191,255],dimgray:[105,105,105],dimgrey:[105,105,105],dodgerblue:[30,144,255],firebrick:[178,34,34],floralwhite:[255,250,240],forestgreen:[34,139,34],fuchsia:[255,0,255],gainsboro:[220,220,220],ghostwhite:[248,248,255],gold:[255,215,0],goldenrod:[218,165,32],gray:[128,128,128],green:[0,128,0],greenyellow:[173,255,47],grey:[128,128,128],honeydew:[240,255,240],hotpink:[255,105,180],indianred:[205,92,92],indigo:[75,0,130],ivory:[255,255,240],khaki:[240,230,140],lavender:[230,230,250],lavenderblush:[255,240,245],lawngreen:[124,252,0],lemonchiffon:[255,250,205],lightblue:[173,216,230],lightcoral:[240,128,128],lightcyan:[224,255,255],lightgoldenrodyellow:[250,250,210],lightgray:[211,211,211],lightgreen:[144,238,144],lightgrey:[211,211,211],lightpink:[255,182,193],lightsalmon:[255,160,122],lightseagreen:[32,178,170],lightskyblue:[135,206,250],lightslategray:[119,136,153],lightslategrey:[119,136,153],lightsteelblue:[176,196,222],lightyellow:[255,255,224],lime:[0,255,0],limegreen:[50,205,50],linen:[250,240,230],magenta:[255,0,255],maroon:[128,0,0],mediumaquamarine:[102,205,170],mediumblue:[0,0,205],mediumorchid:[186,85,211],mediumpurple:[147,112,219],mediumseagreen:[60,179,113],mediumslateblue:[123,104,238],mediumspringgreen:[0,250,154],mediumturquoise:[72,209,204],mediumvioletred:[199,21,133],midnightblue:[25,25,112],mintcream:[245,255,250],mistyrose:[255,228,225],moccasin:[255,228,181],navajowhite:[255,222,173],navy:[0,0,128],oldlace:[253,245,230],olive:[128,128,0],olivedrab:[107,142,35],orange:[255,165,0],orangered:[255,69,0],orchid:[218,112,214],palegoldenrod:[238,232,170],palegreen:[152,251,152],paleturquoise:[175,238,238],palevioletred:[219,112,147],papayawhip:[255,239,213],peachpuff:[255,218,185],peru:[205,133,63],pink:[255,192,203],plum:[221,160,221],powderblue:[176,224,230],purple:[128,0,128],rebeccapurple:[102,51,153],red:[255,0,0],rosybrown:[188,143,143],royalblue:[65,105,225],saddlebrown:[139,69,19],salmon:[250,128,114],sandybrown:[244,164,96],seagreen:[46,139,87],seashell:[255,245,238],sienna:[160,82,45],silver:[192,192,192],skyblue:[135,206,235],slateblue:[106,90,205],slategray:[112,128,144],slategrey:[112,128,144],snow:[255,250,250],springgreen:[0,255,127],steelblue:[70,130,180],tan:[210,180,140],teal:[0,128,128],thistle:[216,191,216],tomato:[255,99,71],turquoise:[64,224,208],violet:[238,130,238],wheat:[245,222,179],white:[255,255,255],whitesmoke:[245,245,245],yellow:[255,255,0],yellowgreen:[154,205,50]};for(let r in CH)Object.freeze(CH[r]);var Ub=Object.freeze(CH);xe();var iH=r=>{let e=Math.round(Math.min(Math.max(r,0),255)).toString(16);return e.length===1?`0${e}`:e};var bd=r=>`#${iH(r[0])}${iH(r[1])}${iH(r[2])}`;var _d=r=>{let[e,t,C]=r,i=Math.max(e,t,C),o=i-Math.min(e,t,C),H=o&&(i===e?(t-C)/o:i===t?2+(C-e)/o:4+(e-t)/o);return[60*(H<0?H+6:H),i&&o/i,i]},Sd=r=>{let[e,t,C]=r,i=o=>{let H=(o+e/60)%6;return C-C*t*Math.max(Math.min(H,4-H,1),0)};return[i(5),i(3),i(1)]};c1();function Zd(r){return r.attributes.brightness!=null?Math.max(Math.round(r.attributes.brightness*100/255),1):void 0}function c6(r){return r.attributes.rgb_color!=null?r.attributes.rgb_color:void 0}function d6(r){let e=_d([r[0],r[1],r[2]]);return e[1]<.4&&(e[1]<.1?e[2]=225:e[1]=.4),Sd(e)}function wd(r){return r.attributes.supported_color_modes?.some(e=>["color_temp"].includes(e))??!1}function kd(r){return rn(r)}function Od(r){return Cn(r)}var yd=(r,e,t)=>r.map((C,i)=>Math.round(C+(e[i]-C)*Math.min(Math.max(t,0),1)));function oH(r){let e=r.attributes,t=e.color_mode;if(t==="color_temp"||t==="white"){let n=e.color_temp_kelvin;if(n==null)return t==="white"?[255,214,110]:void 0;let L=e.min_color_temp_kelvin??2700,M=e.max_color_temp_kelvin??6500,u=M>L?(n-L)/(M-L):.5,f=[255,170,80],E=[255,214,110],S=[214,220,228];return u<=.4?yd(f,E,u/.4):yd(E,S,(u-.4)/.6)}let C=e.rgb_color;if(!C||!t||t==="brightness"||t==="onoff")return;let i=Math.max(...C),o=Math.min(...C),H=i?(i-o)/i:0,V=C.map(n=>n*255/(i||1));return H<.45&&(V=V.map(n=>255-(255-n)*(.45/(H||.45)))),V.map(Math.round)}var v7=class extends j{static async getConfigElement(){return await Promise.resolve().then(()=>(Bd(),Pd)),document.createElement(i2("light"))}static async getStubConfig(e){return{type:"light",entity:Object.keys(e.states).filter(i=>i.split(".")[0]==="light")[0]}}setConfig(e){this._config={tap_action:{action:"toggle"},hold_action:{action:"more-info"},...e}}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this.hass||!this._config||!this._config.entity)return x;let e=this._config.entity,t=this.hass.states[e];if(!t)return x;let C=h2(this.hass,t,this._config.name),i=this._config.icon,o=this.hass.formatEntityState(t),H=P1(t),V=c6(t),n={};if(V&&this._config?.use_light_color){let u=d6(V).join(",");n["--color"]=`rgb(${u})`}let L=e3(this._config.content_info??"state",C,o,t,this.hass),M=v1(this.hass);return c`
      <island-chip
        ?rtl=${M}
        @action=${this._handleAction}
        .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
      >
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${i}
          style=${O1(n)}
          class=${_1({active:H})}
        ></island-state-icon>
        ${L?c`<span>${L}</span>`:x}
      </island-chip>
    `}static get styles(){return[P`
      :host {
        --color: rgb(var(--rgb-state-light));
      }
      island-chip {
        cursor: pointer;
      }
      island-state-icon.active {
        color: var(--color);
      }
    `,Q("src/cards/chips-card/chips/light-chip.ts")]}};s([k({attribute:!1})],v7.prototype,"hass",2),s([z()],v7.prototype,"_config",2),v7=s([w(N2("light"))],v7);k1();e1();L1();_2();B2();c1();b0();P9();s5();j2();L7();var g7=class extends j{static async getConfigElement(){return await Promise.resolve().then(()=>(Id(),$d)),document.createElement(i2("alarm-control-panel"))}static async getStubConfig(e){return{type:"alarm-control-panel",entity:Object.keys(e.states).filter(i=>g3.includes(i.split(".")[0]))[0]}}setConfig(e){this._config=e}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this.hass||!this._config||!this._config.entity)return x;let e=this._config.entity,t=this.hass.states[e];if(!t)return x;let C=h2(this.hass,t,this._config.name),i=this._config.icon,o=Se(t.state),H=ye(t.state),V=this.hass.formatEntityState(t),n={};if(o){let u=J2(o);n["--color"]=`rgb(${u})`}let L=e3(this._config.content_info??"state",C,V,t,this.hass),M=v1(this.hass);return c`
      <island-chip
        ?rtl=${M}
        @action=${this._handleAction}
        .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
      >
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${i}
          style=${O1(n)}
          class=${_1({pulse:H})}
        ></island-state-icon>
        ${L?c`<span>${L}</span>`:x}
      </island-chip>
    `}static get styles(){return[P`
      island-chip {
        cursor: pointer;
      }
      island-state-icon {
        color: var(--color);
      }
      island-state-icon.pulse {
        animation: 1s ease 0s infinite normal none running pulse;
      }
      ${tL.pulse}
    `,Q("src/cards/chips-card/chips/alarm-control-panel-chip.ts")]}};s([k({attribute:!1})],g7.prototype,"hass",2),s([z()],g7.prototype,"_config",2),g7=s([w(N2("alarm-control-panel"))],g7);k1();e1();L1();j2();var je=class extends j{setConfig(){}static get styles(){return[P`
      :host {
        flex-grow: 1;
      }
    `,Q("src/cards/chips-card/chips/spacer-chip.ts")]}};je=s([w(N2("spacer"))],je);ze();aH();c2({type:m6,name:"Animal Island Chips Card",description:"Card with chips to display informations"});var g4=class extends j{static async getConfigElement(){return await Promise.resolve().then(()=>(gp(),vp)),document.createElement(Ke)}static async getStubConfig(e){let t=await Promise.all([_3.getStubConfig(e)]);return{type:`custom:${m6}`,chips:t}}set hass(e){let t=H6(this._hass),C=H6(e);t!==C&&this.toggleAttribute("dark-mode",C),this._hass=e,this.shadowRoot?.querySelectorAll("div > *").forEach(i=>{i.hass=e})}getCardSize(){return 1}setConfig(e){this._config=e}render(){if(!this._config||!this._hass)return x;let e="";this._config.alignment&&(e=`align-${this._config.alignment}`);let t=v1(this._hass);return c`
      <ha-card>
        <div class="chip-container ${e}" ?rtl=${t}>
          ${this._config.chips.map(C=>this.renderChip(C))}
        </div>
      </ha-card>
    `}renderChip(e){e.type==="conditional"&&Fe();let t=Ee(e);return t?(this._hass&&(t.hass=this._hass),t.editMode=this.editMode||this.preview,t.preview=this.preview||this.editMode,c`${t}`):x}static get styles(){return[[D1.styles,P`
        ha-card {
          background: none;
          box-shadow: none;
          border-radius: 0;
          border: none;
        }
        .chip-container {
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          justify-content: flex-start;
          flex-wrap: wrap;
          gap: var(--chip-spacing);
        }
        .chip-container.align-end {
          justify-content: flex-end;
        }
        .chip-container.align-center {
          justify-content: center;
        }
        .chip-container.align-justify {
          justify-content: space-between;
        }
      `],Q("src/cards/chips-card/chips-card.ts")]}};s([k()],g4.prototype,"preview",2),s([k()],g4.prototype,"editMode",2),s([z()],g4.prototype,"_config",2),g4=s([w(m6)],g4);k1();e1();L1();_2();B2();c1();_5();S5();e0();a5();A5();h5();c5();s5();ZH();e1();L1();B2();c1();var xp={auto:"var(--rgb-state-climate-auto)",cool:"var(--rgb-state-climate-cool)",dry:"var(--rgb-state-climate-dry)",fan_only:"var(--rgb-state-climate-fan-only)",heat:"var(--rgb-state-climate-heat)",heat_cool:"var(--rgb-state-climate-heat-cool)",off:"var(--rgb-state-climate-off)"},bp={cooling:"var(--rgb-state-climate-cool)",drying:"var(--rgb-state-climate-dry)",heating:"var(--rgb-state-climate-heat)",idle:"var(--rgb-state-climate-idle)",off:"var(--rgb-state-climate-off)"},j_={auto:"mdi:thermostat-auto",cool:"mdi:snowflake",dry:"mdi:water-percent",fan_only:"mdi:fan",heat:"mdi:fire",heat_cool:"mdi:sun-snowflake-variant",off:"mdi:power"},K_={cooling:"mdi:snowflake",drying:"mdi:water-percent",heating:"mdi:fire",idle:"mdi:clock-outline",off:"mdi:power"};function Mt(r){return xp[r]??xp.off}function _p(r){return bp[r]??bp.off}function Sp(r){return j_[r]??"mdi:thermostat"}function yp(r){return K_[r]??""}var Zp=(r,e)=>(r.attributes.hvac_modes||[]).some(t=>(e??[]).includes(t)),T3=class extends j{constructor(){super(...arguments);this.fill=!1}callService(t){t.stopPropagation();let C=t.target.mode;this.hass.callService("climate","set_hvac_mode",{entity_id:this.entity.entity_id,hvac_mode:C})}render(){let t=v1(this.hass),C=this.entity.attributes.hvac_modes.filter(i=>(this.modes??[]).includes(i)).sort(NV);return c`
      <island-button-group .fill=${this.fill} ?rtl=${t}>
        ${C.map(i=>this.renderModeButton(i))}
      </island-button-group>
    `}renderModeButton(t){let C={},i=t==="off"?"var(--rgb-grey)":Mt(t);return t===this.entity.state&&(C["--icon-color"]=`rgb(${i})`,C["--bg-color"]=`rgba(${i}, 0.2)`),c`
      <island-button
        style=${O1(C)}
        .mode=${t}
        .disabled=${!E1(this.entity)}
        @click=${this.callService}
      >
        <ha-icon .icon=${Sp(t)}></ha-icon>
      </island-button>
    `}};s([k({attribute:!1})],T3.prototype,"hass",2),s([k({attribute:!1})],T3.prototype,"entity",2),s([k({attribute:!1})],T3.prototype,"modes",2),s([k()],T3.prototype,"fill",2),T3=s([w("island-climate-hvac-modes-control")],T3);e1();L1();B2();c1();k1();e1();L1();_2();c1();var Y_=1,q_=2e3,X_=r=>{let e=window.getComputedStyle(r).getPropertyValue("--input-number-debounce"),t=parseFloat(e);return isNaN(t)?q_:t},o0=class extends j{constructor(){super(...arguments);this._islandMotion=U4(this,"input-number");this.disabled=!1;this.formatOptions={};this.pending=!1;this.dispatchValue=t=>{this.pending=!1,this.dispatchEvent(new CustomEvent("change",{detail:{value:t}}))};this.debounceDispatchValue=this.dispatchValue}get _precision(){return Math.ceil(Math.log10(1/this._step))}get _step(){return this.step??Y_}_incrementValue(t){if(t.stopPropagation(),this.value==null)return;let C=b9(this.value+this._step,this._precision);this._processNewValue(C)}_decrementValue(t){if(t.stopPropagation(),this.value==null)return;let C=b9(this.value-this._step,this._precision);this._processNewValue(C)}firstUpdated(t){super.firstUpdated(t);let C=X_(this.container);C&&(this.debounceDispatchValue=kr(this.dispatchValue,C))}_processNewValue(t){let C=wV(t,this.min,this.max);this.value!==C&&(this.value=C,this.pending=!0),this.debounceDispatchValue(C)}render(){let t=this.value!=null?kV(this.value,this.locale,this.formatOptions):"-";return c`
      <div class="container" id="container">
        <button
          class="button minus"
          @click=${this._decrementValue}
          .disabled=${this.disabled}
        >
          <ha-icon icon="mdi:minus"></ha-icon>
        </button>
        <span
          class=${_1({value:!0,pending:this.pending,disabled:this.disabled})}
        >
          ${t}
        </span>
        <button
          class="button plus"
          @click=${this._incrementValue}
          .disabled=${this.disabled}
        >
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
      </div>
    `}static get styles(){return[P`
      :host {
        --text-color: var(--primary-text-color);
        --text-color-disabled: rgb(var(--rgb-disabled));
        --icon-color: var(--primary-text-color);
        --icon-color-disabled: rgb(var(--rgb-disabled));
        --bg-color: rgba(var(--rgb-primary-text-color), 0.05);
        --bg-color-disabled: rgba(var(--rgb-disabled), 0.2);
        height: var(--control-height);
        width: calc(var(--control-height) * var(--control-button-ratio) * 3);
        flex: none;
      }
      .container {
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        padding: 6px;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        border-radius: var(--control-border-radius);
        border: none;
        background-color: var(--bg-color);
        transition: background-color 280ms ease-in-out;
        height: var(--control-height);
        overflow: hidden;
      }
      .button {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        padding: 4px;
        border: none;
        background: none;
        cursor: pointer;
        border-radius: var(--control-border-radius);
        line-height: 0;
        height: 100%;
      }
      .minus {
        padding-right: 0;
      }
      .plus {
        padding-left: 0;
      }
      .button:disabled {
        cursor: not-allowed;
      }
      .button ha-icon {
        font-size: var(--control-height);
        --mdc-icon-size: var(--control-icon-size);
        color: var(--icon-color);
        pointer-events: none;
      }
      .button:disabled ha-icon {
        color: var(--icon-color-disabled);
      }
      .value {
        text-align: center;
        flex-grow: 1;
        flex-shrink: 0;
        flex-basis: 20px;
        font-weight: bold;
        color: var(--text-color);
      }
      .value.disabled {
        color: var(--text-color-disabled);
      }
      .value.pending {
        opacity: 0.5;
      }
    `,Q("src/shared/input-number.ts")]}};s([k({attribute:!1})],o0.prototype,"locale",2),s([k({type:Boolean})],o0.prototype,"disabled",2),s([k({attribute:!1,type:Number,reflect:!0})],o0.prototype,"value",2),s([k({type:Number})],o0.prototype,"step",2),s([k({type:Number})],o0.prototype,"min",2),s([k({type:Number})],o0.prototype,"max",2),s([k({attribute:!1})],o0.prototype,"formatOptions",2),s([z()],o0.prototype,"pending",2),s([E0("#container")],o0.prototype,"container",2),o0=s([w("island-input-number")],o0);var wp=r=>r.attributes.temperature!=null||r.attributes.target_temp_low!=null&&r.attributes.target_temp_high!=null,x4=class extends j{constructor(){super(...arguments);this.fill=!1}get _stepSize(){return this.entity.attributes.target_temp_step?this.entity.attributes.target_temp_step:this.hass.config.unit_system.temperature==="\xB0F"?1:.5}_supportsTarget(){return b8(this.entity)==="climate"&&N1(this.entity,1)}_supportsTargetRange(){return b8(this.entity)==="climate"&&N1(this.entity,2)}onValueChange(t){let C=t.detail.value;this.hass.callService("climate","set_temperature",{entity_id:this.entity.entity_id,temperature:C})}onLowValueChange(t){let C=t.detail.value;this.hass.callService("climate","set_temperature",{entity_id:this.entity.entity_id,target_temp_low:C,target_temp_high:this.entity.attributes.target_temp_high})}onHighValueChange(t){let C=t.detail.value;this.hass.callService("climate","set_temperature",{entity_id:this.entity.entity_id,target_temp_low:this.entity.attributes.target_temp_low,target_temp_high:C})}render(){let t=v1(this.hass),C=E1(this.entity),i=this._stepSize===1?{maximumFractionDigits:0}:{minimumFractionDigits:1,maximumFractionDigits:1},o=f=>({"--bg-color":`rgba(var(--rgb-state-climate-${f}), 0.05)`,"--icon-color":`rgb(var(--rgb-state-climate-${f}))`,"--text-color":`rgb(var(--rgb-state-climate-${f}))`}),H=this._supportsTarget(),V=this._supportsTargetRange(),n=this.entity.attributes.temperature!=null,L=this.entity.attributes.target_temp_low!=null&&this.entity.attributes.target_temp_high!=null,M=H&&n,u=!M&&V&&L;return c`
      <island-button-group .fill=${this.fill} ?rtl=${t}>
        ${M?c`
              <island-input-number
                .locale=${this.hass.locale}
                .value=${this.entity.attributes.temperature}
                .step=${this._stepSize}
                .min=${this.entity.attributes.min_temp}
                .max=${this.entity.attributes.max_temp}
                .disabled=${!C}
                .formatOptions=${i}
                @change=${this.onValueChange}
              ></island-input-number>
            `:x}
        ${u?c`
              <island-input-number
                style=${O1(o("heat"))}
                .locale=${this.hass.locale}
                .value=${this.entity.attributes.target_temp_low}
                .step=${this._stepSize}
                .min=${this.entity.attributes.min_temp}
                .max=${this.entity.attributes.max_temp}
                .disabled=${!C}
                .formatOptions=${i}
                @change=${this.onLowValueChange}
              ></island-input-number
              ><island-input-number
                style=${O1(o("cool"))}
                .locale=${this.hass.locale}
                .value=${this.entity.attributes.target_temp_high}
                .step=${this._stepSize}
                .min=${this.entity.attributes.min_temp}
                .max=${this.entity.attributes.max_temp}
                .disabled=${!C}
                .formatOptions=${i}
                @change=${this.onHighValueChange}
              ></island-input-number>
            `:x}
      </island-button-group>
    `}};s([k({attribute:!1})],x4.prototype,"hass",2),s([k({attribute:!1})],x4.prototype,"entity",2),s([k()],x4.prototype,"fill",2),x4=s([w("island-climate-temperature-control")],x4);var tS={temperature_control:"mdi:thermometer",hvac_mode_control:"mdi:thermostat"};c2({type:E6,name:"Animal Island Climate Card",description:"Card for climate entity"});var T6=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(Rp(),Tp)),document.createElement(st)}static async getStubConfig(e){let C=Object.keys(e.states).filter(i=>lt.includes(i.split(".")[0]));return{type:`custom:${E6}`,entity:C[0]}}get _controls(){if(!this._config||!this._stateObj)return[];let e=this._stateObj,t=[];return wp(e)&&this._config.show_temperature_control&&t.push("temperature_control"),Zp(e,this._config.hvac_modes)&&t.push("hvac_mode_control"),t}get hasControls(){return this._controls.length>0}_onControlTap(e,t){t.stopPropagation(),this._activeControl=e}setConfig(e){super.setConfig({tap_action:{action:"toggle"},hold_action:{action:"more-info"},...e}),this.updateActiveControl()}updated(e){super.updated(e),this.hass&&e.has("hass")&&this.updateActiveControl()}updateActiveControl(){let e=this._activeControl?this._controls.includes(this._activeControl):!1;this._activeControl=e?this._activeControl:this._controls[0]}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this.hass||!this._config||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=h2(this.hass,e,this._config.name),C=this._config.icon,i=V2(this._config),o=E2(e,i.icon_type),H=this.hass.formatEntityState(e);if(e.attributes.current_temperature!==null){let L=this.hass.formatEntityAttributeValue(e,"current_temperature");H=e.state==="off"?L:`${H} \xB7 ${L}`}let V=v1(this.hass),n=(!this._config.collapsible_controls||P1(e))&&this._controls.length;return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container})}
      >
        <island-card .appearance=${i} ?rtl=${V}>
          <island-state-item
            ?rtl=${V}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(e,C)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,t,H)};
          </island-state-item>
          ${n?c`
                <div class="actions" ?rtl=${V}>
                  ${this.renderActiveControl(e)}
                  ${this.renderOtherControls()}
                </div>
              `:x}
        </island-card>
      </ha-card>
    `}renderIcon(e,t){let C=E1(e),i=Mt(e.state),o={};return o["--icon-color"]=`rgb(${i})`,o["--shape-color"]=`rgba(${i}, 0.2)`,c`
      <island-shape-icon
        slot="icon"
        .disabled=${!C}
        style=${O1(o)}
      >
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${e}
          .icon=${t}
        ></island-state-icon>
      </island-shape-icon>
    `}renderBadge(e){return E1(e)?this.renderActionBadge(e):super.renderBadge(e)}renderActionBadge(e){let t=e.attributes.hvac_action;if(!t||t=="off")return x;let C=_p(t),i=yp(t);return i?c`
      <island-badge-icon
        slot="badge"
        .icon=${i}
        style=${O1({"--main-color":`rgb(${C})`})}
      ></island-badge-icon>
    `:x}renderOtherControls(){let e=this._controls.filter(t=>t!=this._activeControl);return c`
      ${e.map(t=>c`
          <island-button @click=${C=>this._onControlTap(t,C)}>
            <ha-icon .icon=${tS[t]}></ha-icon>
          </island-button>
        `)}
    `}renderActiveControl(e){let t=this._config.hvac_modes??[],C=V2(this._config);switch(this._activeControl){case"temperature_control":return c`
          <island-climate-temperature-control
            .hass=${this.hass}
            .entity=${e}
            .fill=${C.layout!=="horizontal"}
          ></island-climate-temperature-control>
        `;case"hvac_mode_control":return c`
          <island-climate-hvac-modes-control
            .hass=${this.hass}
            .entity=${e}
            .modes=${t}
            .fill=${C.layout!=="horizontal"}
          ></island-climate-hvac-modes-control>
        `;default:return x}}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
        island-climate-temperature-control,
        island-climate-hvac-modes-control {
          flex: 1;
        }
      `],Q("src/cards/climate-card/climate-card.ts")]}};s([z()],T6.prototype,"_activeControl",2),T6=s([w(E6)],T6);k1();e1();L1();_2();B2();c1();_5();S5();e0();a5();A5();h5();c5();s5();wH();e1();L1();c1();var Pp=r=>{switch(r.attributes.device_class){case"awning":case"curtain":case"door":case"gate":return"mdi:arrow-expand-horizontal";default:return"mdi:arrow-up"}},Bp=r=>{switch(r.attributes.device_class){case"awning":case"curtain":case"door":case"gate":return"mdi:arrow-collapse-horizontal";default:return"mdi:arrow-down"}};var b4=class extends j{constructor(){super(...arguments);this.fill=!1}_onOpenTap(t){t.stopPropagation(),this.hass.callService("cover","open_cover",{entity_id:this.entity.entity_id})}_onCloseTap(t){t.stopPropagation(),this.hass.callService("cover","close_cover",{entity_id:this.entity.entity_id})}_onStopTap(t){t.stopPropagation(),this.hass.callService("cover","stop_cover",{entity_id:this.entity.entity_id})}get openDisabled(){let t=this.entity.attributes.assumed_state===!0;return(WV(this.entity)||KV(this.entity))&&!t}get closedDisabled(){let t=this.entity.attributes.assumed_state===!0;return(jV(this.entity)||YV(this.entity))&&!t}render(){let t=v1(this.hass);return c`
      <island-button-group .fill=${this.fill} ?rtl=${t}>
        ${N1(this.entity,zV)?c`
              <island-button
                .disabled=${!E1(this.entity)||this.openDisabled}
                @click=${this._onOpenTap}
              >
                <ha-icon .icon=${Pp(this.entity)}></ha-icon>
              </island-button>
            `:void 0}
        ${N1(this.entity,GV)?c`
              <island-button
                .disabled=${!E1(this.entity)}
                @click=${this._onStopTap}
              >
                <ha-icon icon="mdi:stop"></ha-icon>
              </island-button>
            `:void 0}
        ${N1(this.entity,UV)?c`
              <island-button
                .disabled=${!E1(this.entity)||this.closedDisabled}
                @click=${this._onCloseTap}
              >
                <ha-icon .icon=${Bp(this.entity)}></ha-icon>
              </island-button>
            `:void 0}
      </island-button-group>
    `}};s([k({attribute:!1})],b4.prototype,"hass",2),s([k({attribute:!1})],b4.prototype,"entity",2),s([k()],b4.prototype,"fill",2),b4=s([w("island-cover-buttons-control")],b4);k1();e1();L1();c1();k1();e1();L1();_2();B2();var s51=P4($p(),1);var kH=r=>{let e=r.center.x,t=r.target.getBoundingClientRect().left,C=r.target.clientWidth;return Math.max(Math.min(1,(e-t)/C),0)},rS=10,CS=r=>{let e=window.getComputedStyle(r).getPropertyValue("--slider-threshold"),t=parseFloat(e);return isNaN(t)?rS:t},X5=class extends j{constructor(){super(...arguments);this.disabled=!1;this.inactive=!1;this.step=1;this.min=0;this.max=100;this.controlled=!1}valueToPercentage(t){return(t-this.min)/(this.max-this.min)}percentageToValue(t){return(this.max-this.min)*t+this.min}firstUpdated(t){super.firstUpdated(t),this.setupListeners()}connectedCallback(){super.connectedCallback(),this.setupListeners()}disconnectedCallback(){super.disconnectedCallback(),this.destroyListeners()}setupListeners(){if(this.slider&&!this._mc){let t=CS(this.slider);this._mc=new Hammer.Manager(this.slider,{touchAction:"pan-y"}),this._mc.add(new Hammer.Pan({threshold:t,direction:Hammer.DIRECTION_ALL,enable:!0})),this._mc.add(new Hammer.Tap({event:"singletap"}));let C;this._mc.on("panstart",()=>{this.disabled||(this.controlled=!0,C=this.value)}),this._mc.on("pancancel",()=>{this.disabled||(this.controlled=!1,this.value=C)}),this._mc.on("panmove",i=>{if(this.disabled)return;let o=kH(i);this.value=this.percentageToValue(o),this.dispatchEvent(new CustomEvent("current-change",{detail:{value:Math.round(this.value/this.step)*this.step}}))}),this._mc.on("panend",i=>{if(this.disabled)return;this.controlled=!1;let o=kH(i);this.value=Math.round(this.percentageToValue(o)/this.step)*this.step,this.dispatchEvent(new CustomEvent("current-change",{detail:{value:void 0}})),this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value}}))}),this._mc.on("singletap",i=>{if(this.disabled)return;let o=kH(i);this.value=Math.round(this.percentageToValue(o)/this.step)*this.step,this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value}}))})}}destroyListeners(){this._mc&&(this._mc.destroy(),this._mc=void 0)}render(){return c`
      <div
        class=${_1({container:!0,inactive:this.inactive||this.disabled,controlled:this.controlled})}
      >
        <div
          id="slider"
          class="slider"
          style=${O1({"--value":`${this.valueToPercentage(this.value??0)}`})}
        >
          <div class="slider-track-background"></div>
          ${this.showActive?c`<div class="slider-track-active"></div>`:x}
          ${this.showIndicator?c`<div class="slider-track-indicator"></div>`:x}
        </div>
      </div>
    `}static get styles(){return[P`
      :host {
        --main-color: rgba(var(--rgb-secondary-text-color), 1);
        --bg-gradient: none;
        --bg-color: rgba(var(--rgb-secondary-text-color), 0.2);
        --main-color-inactive: rgb(var(--rgb-disabled));
        --bg-color-inactive: rgba(var(--rgb-disabled), 0.2);
      }
      .container {
        display: flex;
        flex-direction: row;
        height: var(--control-height);
      }
      .slider {
        position: relative;
        height: 100%;
        width: 100%;
        border-radius: var(--control-border-radius);
        transform: translateZ(0);
        overflow: hidden;
        cursor: pointer;
      }
      .slider * {
        pointer-events: none;
      }
      .slider .slider-track-background {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        background-color: var(--bg-color);
        background-image: var(--gradient);
      }
      .slider .slider-track-active {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        transform: scale3d(var(--value, 0), 1, 1);
        transform-origin: left;
        background-color: var(--main-color);
        transition: transform 180ms ease-in-out;
      }
      .slider .slider-track-indicator {
        position: absolute;
        top: 0;
        bottom: 0;
        left: calc(var(--value, 0) * (100% - 10px));
        width: 10px;
        border-radius: 3px;
        background-color: white;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
        transition: left 180ms ease-in-out;
      }
      .slider .slider-track-indicator:after {
        display: block;
        content: "";
        background-color: var(--main-color);
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        margin: auto;
        height: 20px;
        width: 2px;
        border-radius: 1px;
      }
      .inactive .slider .slider-track-background {
        background-color: var(--bg-color-inactive);
        background-image: none;
      }
      .inactive .slider .slider-track-indicator:after {
        background-color: var(--main-color-inactive);
      }
      .inactive .slider .slider-track-active {
        background-color: var(--main-color-inactive);
      }
      .controlled .slider .slider-track-active {
        transition: none;
      }
      .controlled .slider .slider-track-indicator {
        transition: none;
      }
    `,Q("src/shared/slider.ts")]}};s([k({type:Boolean})],X5.prototype,"disabled",2),s([k({type:Boolean})],X5.prototype,"inactive",2),s([k({type:Boolean,attribute:"show-active"})],X5.prototype,"showActive",2),s([k({type:Boolean,attribute:"show-indicator"})],X5.prototype,"showIndicator",2),s([k({attribute:!1,type:Number,reflect:!0})],X5.prototype,"value",2),s([k({type:Number})],X5.prototype,"step",2),s([k({type:Number})],X5.prototype,"min",2),s([k({type:Number})],X5.prototype,"max",2),s([z()],X5.prototype,"controlled",2),s([E0("#slider")],X5.prototype,"slider",2),X5=s([w("island-slider")],X5);function R3(r){return r.attributes.current_position!=null?Math.round(r.attributes.current_position):void 0}function Dp(r){return r.attributes.current_tilt_position!=null?Math.round(r.attributes.current_tilt_position):void 0}function mt(r){let e=r.state;return e==="open"||e==="opening"?"var(--rgb-state-cover-open)":e==="closed"||e==="closing"?"var(--rgb-state-cover-closed)":"var(--rgb-disabled)"}var Ip=5;function iS(r){let e=Number(r??Ip);return Number.isFinite(e)?Math.min(Math.max(e,0),49):Ip}function k7(r,e){let t=R3(r);if(t==null)return r.state==="closed"?"closed":r.state==="open"?"open":void 0;let C=iS(e);return t<=C?"closed":t>=100-C?"open":"partial"}function P6(r){return r.state==="opening"||r.state==="closing"}function Np(r,e){if(P6(r))return r;let t=k7(r,e);return t==="closed"?{...r,state:"closed",attributes:{...r.attributes,current_position:0}}:t==="open"?{...r,state:"open",attributes:{...r.attributes,current_position:100}}:t==="partial"?{...r,state:"open"}:r}var O7=class extends j{onChange(e){let t=e.detail.value;this.hass.callService("cover","set_cover_position",{entity_id:this.entity.entity_id,position:t})}onCurrentChange(e){let t=e.detail.value;this.dispatchEvent(new CustomEvent("current-change",{detail:{value:t}}))}render(){let e=R3(this.entity);return c`
      <island-slider
        .value=${e}
        .disabled=${!E1(this.entity)}
        .showActive=${!0}
        @change=${this.onChange}
        @current-change=${this.onCurrentChange}
      ></island-slider>
    `}static get styles(){return[P`
      island-slider {
        --main-color: var(--slider-color);
        --bg-color: var(--slider-bg-color);
      }
    `,Q("src/cards/cover-card/controls/cover-position-control.ts")]}};s([k({attribute:!1})],O7.prototype,"hass",2),s([k({attribute:!1})],O7.prototype,"entity",2),O7=s([w("island-cover-position-control")],O7);k1();e1();L1();c1();function oS(r=24,e=.2){let t=[];for(let C=0;C<r;C++){let i=C/r,o=i+C/r**2*(1-e)+e/r;C!==0&&t.push([i,"transparent"]),t.push([i,"var(--slider-bg-color)"]),t.push([o,"var(--slider-bg-color)"]),t.push([o,"transparent"])}return t}var HS=oS(),E7=class extends j{onChange(e){let t=e.detail.value;this.hass.callService("cover","set_cover_tilt_position",{entity_id:this.entity.entity_id,tilt_position:t})}onCurrentChange(e){let t=e.detail.value;this.dispatchEvent(new CustomEvent("current-change",{detail:{value:t}}))}render(){let e=Dp(this.entity);return c`
      <island-slider
        .value=${e}
        .disabled=${!E1(this.entity)}
        .showIndicator=${!0}
        @change=${this.onChange}
        @current-change=${this.onCurrentChange}
      ></island-slider>
    `}static get styles(){let e=HS.map(([t,C])=>`${C} ${t*100}%`).join(", ");return[P`
      island-slider {
        --main-color: var(--slider-color);
        --bg-color: var(--slider-bg-color);
        --gradient: -webkit-linear-gradient(right, ${U2(e)});
      }
    `,Q("src/cards/cover-card/controls/cover-tilt-position-control.ts")]}};s([k({attribute:!1})],E7.prototype,"hass",2),s([k({attribute:!1})],E7.prototype,"entity",2),E7=s([w("island-cover-tilt-position-control")],E7);var nS={buttons_control:"mdi:gesture-tap-button",position_control:"mdi:gesture-swipe-horizontal",tilt_position_control:"mdi:rotate-right"};c2({type:R6,name:"Animal Island Cover Card",description:"Card for cover entity"});var R7=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(Gp(),Up)),document.createElement(ct)}static async getStubConfig(e){let C=Object.keys(e.states).filter(i=>dt.includes(i.split(".")[0]));return{type:`custom:${R6}`,entity:C[0]}}get hasControls(){return this._controls.length>0}get _nextControl(){if(this._activeControl)return this._controls[this._controls.indexOf(this._activeControl)+1]??this._controls[0]}_onNextControlTap(e){e.stopPropagation(),this._activeControl=this._nextControl}getCardSize(){return 1}setConfig(e){super.setConfig({tap_action:{action:"toggle"},hold_action:{action:"more-info"},...e}),this.updateActiveControl(),this.updatePosition()}get _controls(){if(!this._config||!this._stateObj)return[];let e=[];return this._config.show_buttons_control&&e.push("buttons_control"),this._config.show_position_control&&e.push("position_control"),this._config.show_tilt_position_control&&e.push("tilt_position_control"),e}updateActiveControl(){let e=this._activeControl?this._controls.includes(this._activeControl):!1;this._activeControl=e?this._activeControl:this._controls[0]}updated(e){super.updated(e),this.hass&&e.has("hass")&&(this.updatePosition(),this.updateActiveControl())}updatePosition(){this.position=void 0;let e=this._stateObj;e&&(this.position=R3(e))}onCurrentPositionChange(e){e.detail.value!=null&&(this.position=e.detail.value)}_handleAction(e){let t=e.detail.action,C=this._stateObj;if(t==="tap"&&this._config?.tap_action?.action==="toggle"&&C&&E1(C)){let i=k7(C,this._config.end_margin),o=((C.attributes.supported_features??0)&8)!==0,H=P6(C)&&o?"stop_cover":C.state==="opening"?"close_cover":C.state==="closing"||i==="closed"?"open_cover":"close_cover";this.hass.callService("cover",H,{entity_id:C.entity_id});return}F1(this,this.hass,this._config,t)}_stateText(e){let t=(this.hass.locale?.language??this.hass.language??"").startsWith("zh"),C=R3(e);if(!E1(e))return this.hass.formatEntityState(e);if(P6(e)){let o=this.hass.formatEntityState(e);return C!=null?`${o} \xB7 ${C}%`:o}let i=k7(e,this._config?.end_margin);return i==="closed"?t?"\u5173\u7740":"Closed":i==="open"?t?"\u5F00\u7740":"Open":i==="partial"&&C!=null?t?`\u5F00\u4E86 ${C}%`:`${C}% open`:this.hass.formatEntityState(e)}_inlineNumber(e){let t=R3(e);return t==null?"":e.state==="opening"?`\u25B2${t}%`:e.state==="closing"?`\u25BC${t}%`:k7(e,this._config?.end_margin)==="partial"?`${t}%`:""}render(){if(!this.hass||!this._config||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=h2(this.hass,e,this._config.name),C=this._config.icon,i=V2(this._config),o=E2(e,i.icon_type),H=this._stateText(e),V=Np(e,this._config.end_margin),L=P6(e)||k7(e,this._config.end_margin)==="partial",M=L?R3(e):void 0,u=E1(e)&&i.primary_info==="name"&&i.secondary_info==="state",f=v1(this.hass);return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container,partial:L})}
      >
        <island-card .appearance=${i} ?rtl=${f}>
          <island-state-item
            ?rtl=${f}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(V,C,M)}
            ${this.renderBadge(e)}
            ${u?this.renderInlineInfo(t,this._inlineNumber(e)):this.renderStateInfo(e,i,t,H)}
          </island-state-item>
          ${this._controls.length>0?c`
                <div class="actions" ?rtl=${f}>
                  ${this.renderActiveControl(e,i.layout)}
                  ${this.renderNextControlButton()}
                </div>
              `:x}
        </island-card>
      </ha-card>
    `}renderIcon(e,t,C){let i={},o=E1(e),H=mt(e);return i["--icon-color"]=`rgb(${H})`,i["--shape-color"]=`rgba(${H}, 0.2)`,c`
      <island-shape-icon
        slot="icon"
        .disabled=${!o}
        style=${O1(i)}
      >
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${e}
          .icon=${t}
          .fill=${C}
        ></island-state-icon
      ></island-shape-icon>
    `}renderNextControlButton(){return!this._nextControl||this._nextControl==this._activeControl?x:c`
      <island-button @click=${this._onNextControlTap}>
        <ha-icon .icon=${nS[this._nextControl]}></ha-icon>
      </island-button>
    `}renderActiveControl(e,t){switch(this._activeControl){case"buttons_control":return c`
          <island-cover-buttons-control
            .hass=${this.hass}
            .entity=${e}
            .fill=${t!=="horizontal"}
          ></island-cover-buttons-control>
        `;case"position_control":{let C=mt(e),i={};return i["--slider-color"]=`rgb(${C})`,i["--slider-bg-color"]=`rgba(${C}, 0.2)`,c`
          <island-cover-position-control
            .hass=${this.hass}
            .entity=${e}
            @current-change=${this.onCurrentPositionChange}
            style=${O1(i)}
          ></island-cover-position-control>
        `}case"tilt_position_control":{let C=mt(e),i={};return i["--slider-color"]=`rgb(${C})`,i["--slider-bg-color"]=`rgba(${C}, 0.2)`,c`
          <island-cover-tilt-position-control
            .hass=${this.hass}
            .entity=${e}
            style=${O1(i)}
          ></island-cover-tilt-position-control>
        `}default:return x}}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
        /* 开了一部分：卡片底色比全开淡一档 */
        ha-card.partial {
          --island-tint: 11%;
          --island-edge-mix: 28%;
        }
        island-shape-icon {
          --icon-color: rgb(var(--rgb-state-cover));
          --shape-color: rgba(var(--rgb-state-cover), 0.2);
        }
        island-cover-buttons-control,
        island-cover-position-control {
          flex: 1;
        }
        island-cover-tilt-position-control {
          flex: 1;
        }
      `],Q("src/cards/cover-card/cover-card.ts")]}};s([z()],R7.prototype,"_activeControl",2),s([z()],R7.prototype,"position",2),R7=s([w(R6)],R7);k1();e1();L1();D2();c5();OH();c2({type:ut,name:"Animal Island Empty Card",description:"The empty card allows you to add a placeholder between your cards."});var B6=class extends D1{constructor(){super(...arguments);this.preview=!1}static async getConfigElement(){return await Promise.resolve().then(()=>(jp(),Wp)),document.createElement(At)}getCardSize(){return 1}getGridOptions(){return{rows:1,columns:6}}setConfig(){}render(){return this.preview?c`
      <ha-card>
        <ha-icon icon="mdi:dots-horizontal"></ha-icon>
      </ha-card>
    `:x}static get styles(){return[[super.styles,P`
        :host {
          display: block;
          height: 100%;
        }

        ha-card {
          background: none;
          height: 100%;
          min-height: 56px;
          display: flex;
          justify-content: center;
          align-items: center;
          --mdc-icon-size: 40px;
          --icon-primary-color: var(--divider-color, rgba(0, 0, 0, 0.12));
        }
      `],Q("src/cards/empty-card/empty-card.ts")]}};s([k({type:Boolean})],B6.prototype,"preview",2),B6=s([w(ut)],B6);k1();e1();L1();_2();B2();c1();_5();S5();e0();a5();A5();h5();b0();c5();s5();EH();c2({type:$6,name:"Animal Island Entity Card",description:"Card for all entities"});var ft=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(Xp(),qp)),document.createElement(ht)}static async getStubConfig(e){let t=Object.keys(e.states);return{type:`custom:${$6}`,entity:t[0]}}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=h2(this.hass,e,this._config.name),C=this._config.icon,i=V2(this._config),o=E2(e,i.icon_type),H=v1(this.hass);return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container})}
      >
        <island-card .appearance=${i} ?rtl=${H}>
          <island-state-item
            ?rtl=${H}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(e,C)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,t)};
          </island-state-item>
        </island-card>
      </ha-card>
    `}renderIcon(e,t){let C=P1(e),i={},o=this._config?.icon_color;if(o){let H=J2(o);i["--icon-color"]=`rgb(${H})`,i["--shape-color"]=`rgba(${H}, 0.2)`}return c`
      <island-shape-icon
        slot="icon"
        .disabled=${!C}
        style=${O1(i)}
      >
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${e}
          .icon=${t}
        ></island-state-icon>
      </island-shape-icon>
    `}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
        island-shape-icon {
          --icon-color: rgb(var(--rgb-state-entity));
          --shape-color: rgba(var(--rgb-state-entity), 0.2);
        }
      `],Q("src/cards/entity-card/entity-card.ts")]}};ft=s([w($6)],ft);k1();e1();L1();_2();B2();c1();_5();S5();e0();a5();A5();h5();c5();s5();TH();k1();e1();L1();_2();c1();function D6(r){return r.attributes.percentage!=null?Math.round(r.attributes.percentage):void 0}function RH(r){return r.attributes.oscillating!=null?!!r.attributes.oscillating:!1}function Qp(r){return r.attributes.percentage_step?r.attributes.percentage_step:1}var $7=class extends j{_onTap(e){e.stopPropagation();let t=RH(this.entity);this.hass.callService("fan","oscillate",{entity_id:this.entity.entity_id,oscillating:!t})}render(){let e=RH(this.entity),t=P1(this.entity);return c`
      <island-button
        class=${_1({active:e})}
        @click=${this._onTap}
        .disabled=${!t}
      >
        <ha-icon
          .icon=${e?"mdi:arrow-oscillating":"mdi:arrow-oscillating-off"}
        ></ha-icon>
      </island-button>
    `}static get styles(){return[P`
      :host {
        display: flex;
      }
      island-button.active {
        --icon-color: rgb(var(--rgb-state-fan));
        --bg-color: rgba(var(--rgb-state-fan), 0.2);
      }
    `,Q("src/cards/fan-card/controls/fan-oscillate-control.ts")]}};s([k({attribute:!1})],$7.prototype,"hass",2),s([k({attribute:!1})],$7.prototype,"entity",2),$7=s([w("island-fan-oscillate-control")],$7);k1();e1();L1();c1();var I7=class extends j{_onTap(e){e.stopPropagation();let C=this.entity.attributes.direction==="forward"?"reverse":"forward";this.hass.callService("fan","set_direction",{entity_id:this.entity.entity_id,direction:C})}render(){let e=this.entity.attributes.direction,t=P1(this.entity);return c`
      <island-button @click=${this._onTap} .disabled=${!t}>
        <ha-icon
          .icon=${e==="reverse"?"mdi:rotate-left":"mdi:rotate-right"}
        ></ha-icon>
      </island-button>
    `}static get styles(){return[P`
      :host {
        display: flex;
      }
    `,Q("src/cards/fan-card/controls/fan-direction-control.ts")]}};s([k({attribute:!1})],I7.prototype,"hass",2),s([k({attribute:!1})],I7.prototype,"entity",2),I7=s([w("island-fan-direction-control")],I7);k1();e1();L1();c1();var D7=class extends j{onChange(e){let t=e.detail.value;this.hass.callService("fan","set_percentage",{entity_id:this.entity.entity_id,percentage:t})}onCurrentChange(e){let t=e.detail.value;this.dispatchEvent(new CustomEvent("current-change",{detail:{value:t}}))}render(){let e=D6(this.entity);return c`
      <island-slider
        .value=${e}
        .disabled=${!E1(this.entity)}
        .inactive=${!P1(this.entity)}
        .showActive=${!0}
        @change=${this.onChange}
        @current-change=${this.onCurrentChange}
        step=${Qp(this.entity)}
      ></island-slider>
    `}static get styles(){return[P`
      island-slider {
        --main-color: rgb(var(--rgb-state-fan));
        --bg-color: rgba(var(--rgb-state-fan), 0.2);
      }
    `,Q("src/cards/fan-card/controls/fan-percentage-control.ts")]}};s([k({attribute:!1})],D7.prototype,"hass",2),s([k({attribute:!1})],D7.prototype,"entity",2),D7=s([w("island-fan-percentage-control")],D7);c2({type:I6,name:"Animal Island Fan Card",description:"Card for fan entity"});var N6=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(rm(),tm)),document.createElement(vt)}static async getStubConfig(e){let C=Object.keys(e.states).filter(i=>gt.includes(i.split(".")[0]));return{type:`custom:${I6}`,entity:C[0]}}get hasControls(){return!!this._config?.show_percentage_control||!!this._config?.show_oscillate_control||!!this._config?.show_direction_control}setConfig(e){super.setConfig({tap_action:{action:"toggle"},hold_action:{action:"more-info"},...e}),this.updatePercentage()}updated(e){super.updated(e),this.hass&&e.has("hass")&&this.updatePercentage()}updatePercentage(){this.percentage=void 0;let e=this._stateObj;!this._config||!this.hass||!e||(this.percentage=D6(e))}onCurrentPercentageChange(e){e.detail.value!=null&&(this.percentage=Math.round(e.detail.value))}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=h2(this.hass,e,this._config.name),C=this._config.icon,i=V2(this._config),o=E2(e,i.icon_type),H=this.hass.formatEntityState(e);this.percentage!=null&&e.state==="on"&&(H=this.hass.formatEntityAttributeValue(e,"percentage",this.percentage));let V=v1(this.hass),n=(!this._config.collapsible_controls||P1(e))&&(this._config.show_percentage_control||this._config.show_oscillate_control||this._config.show_direction_control);return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container})}
      >
        <island-card .appearance=${i} ?rtl=${V}>
          <island-state-item
            ?rtl=${V}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(e,C)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,t,H,this.percentage!=null&&e.state==="on"?this.percentage:void 0)};
          </island-state-item>
          ${n?c`
                <div class="actions" ?rtl=${V}>
                  ${this._config.show_percentage_control?c`
                        <island-fan-percentage-control
                          .hass=${this.hass}
                          .entity=${e}
                          @current-change=${this.onCurrentPercentageChange}
                        ></island-fan-percentage-control>
                      `:x}
                  ${this._config.show_oscillate_control?c`
                        <island-fan-oscillate-control
                          .hass=${this.hass}
                          .entity=${e}
                        ></island-fan-oscillate-control>
                      `:x}
                  ${this._config.show_direction_control?c`
                        <island-fan-direction-control
                          .hass=${this.hass}
                          .entity=${e}
                        ></island-fan-direction-control>
                      `:x}
                </div>
              `:x}
        </island-card>
      </ha-card>
    `}renderIcon(e,t){let C={},i=D6(e),o=P1(e);if(o)if(i){let H=1.5*(i/100)**.5;C["--animation-duration"]=`${1/H}s`}else C["--animation-duration"]="1s";return c`
      <island-shape-icon
        slot="icon"
        class=${_1({spin:o&&!!this._config?.icon_animation})}
        style=${O1(C)}
        .disabled=${!o}
      >
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${e}
          .icon=${t}
        ></island-state-icon>
      </island-shape-icon>
    `}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
        island-shape-icon {
          --icon-color: rgb(var(--rgb-state-fan));
          --shape-color: rgba(var(--rgb-state-fan), 0.2);
        }
        island-state-icon {
          animation: none;
          transform: translateZ(0);
        }
        .spin island-state-icon {
          animation: var(--animation-duration) infinite linear spin;
        }
        island-fan-percentage-control {
          flex: 1;
        }
      `],Q("src/cards/fan-card/fan-card.ts")]}};s([z()],N6.prototype,"percentage",2),N6=s([w(I6)],N6);k1();e1();L1();_2();B2();c1();_5();S5();e0();a5();A5();h5();c5();s5();PH();k1();e1();L1();c1();var _4=class extends j{onChange(e){let t=e.detail.value;this.hass.callService("humidifier","set_humidity",{entity_id:this.entity.entity_id,humidity:t})}onCurrentChange(e){let t=e.detail.value;this.dispatchEvent(new CustomEvent("current-change",{detail:{value:t}}))}render(){let e=this.entity.attributes.max_humidity||100,t=this.entity.attributes.min_humidity||0;return c`<island-slider
      .value=${this.entity.attributes.humidity}
      .disabled=${!E1(this.entity)}
      .inactive=${!P1(this.entity)}
      .showActive=${!0}
      .min=${t}
      .max=${e}
      @change=${this.onChange}
      @current-change=${this.onCurrentChange}
    />`}static get styles(){return[P`
      island-slider {
        --main-color: rgb(var(--rgb-state-humidifier));
        --bg-color: rgba(var(--rgb-state-humidifier), 0.2);
      }
    `,Q("src/cards/humidifier-card/controls/humidifier-humidity-control.ts")]}};s([k({attribute:!1})],_4.prototype,"hass",2),s([k({attribute:!1})],_4.prototype,"entity",2),s([k({attribute:!1})],_4.prototype,"color",2),_4=s([w("island-humidifier-humidity-control")],_4);c2({type:F6,name:"Animal Island Humidifier Card",description:"Card for humidifier entity"});var _t=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(Hm(),om)),document.createElement(xt)}static async getStubConfig(e){let C=Object.keys(e.states).filter(i=>bt.includes(i.split(".")[0]));return{type:`custom:${F6}`,entity:C[0]}}get hasControls(){return!!this._config?.show_target_humidity_control}setConfig(e){super.setConfig({tap_action:{action:"toggle"},hold_action:{action:"more-info"},...e})}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=h2(this.hass,e,this._config.name),C=this._config.icon,i=V2(this._config),o=E2(e,i.icon_type),H=this.hass.formatEntityState(e);if(e.attributes.current_humidity!==null){let L=this.hass.formatEntityAttributeValue(e,"current_humidity");H+=` \xB7 ${L}`}let V=v1(this.hass),n=(!this._config.collapsible_controls||P1(e))&&this._config.show_target_humidity_control;return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container})}
      >
        <island-card .appearance=${i} ?rtl=${V}>
          <island-state-item
            ?rtl=${V}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(e,C)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,t,H)};
          </island-state-item>
          ${n?c`
                <div class="actions" ?rtl=${V}>
                  <island-humidifier-humidity-control
                    .hass=${this.hass}
                    .entity=${e}
                  ></island-humidifier-humidity-control>
                </div>
              `:x}
        </island-card>
      </ha-card>
    `}renderBadge(e){return E1(e)?this.renderActionBadge(e):super.renderBadge(e)}renderActionBadge(e){let t=e.attributes.action;return!t||t=="off"?x:c`
      <island-badge-icon
        slot="badge"
        .icon=${t==="idle"?"mdi:clock-outline":"mdi:water-percent"}
        style=${O1({"--main-color":`rgb(${t==="idle"?"var(--rgb-disabled)":"var(--rgb-state-humidifier)"})`})}
      ></island-badge-icon>
    `}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
        island-shape-icon {
          --icon-color: rgb(var(--rgb-state-humidifier));
          --shape-color: rgba(var(--rgb-state-humidifier), 0.2);
        }
        island-humidifier-humidity-control {
          flex: 1;
        }
      `],Q("src/cards/humidifier-card/humidifier-card.ts")]}};_t=s([w(F6)],_t);k1();e1();L1();_2();B2();var am=P4(m7(),1);c1();a5();A5();h5();D2();u7();b0();n6();n4();Zo();var BH=new c0(1e3),$H=["icon","icon_color","badge_color","badge_icon","primary","secondary","picture"],P3=class extends D1{constructor(){super(...arguments);this._unsubRenderTemplates=new Map}static async getConfigElement(){return await Promise.resolve().then(()=>(wo(),_c)),document.createElement(Be)}static async getStubConfig(t){return{type:`custom:${Pe}`,primary:"Hello, {{user}}",secondary:"How are you?",icon:"mdi:home"}}getCardSize(){let t=1;return this._config&&V2(this._config).layout==="vertical"&&(t+=1),t}getLayoutOptions(){let t={grid_columns:2,grid_rows:1};if(!this._config)return t;let C=V2(this._config);return C.layout==="vertical"&&(t.grid_rows+=1),C.layout==="horizontal"&&(t.grid_columns=4),this._config?.multiline_secondary&&(t.grid_rows=void 0),t}getGridOptions(){let t={columns:6,rows:1};if(!this._config)return t;let C=V2(this._config);return C.layout==="vertical"&&(t.rows+=1),C.layout==="horizontal"&&(t.columns=12),this._config?.multiline_secondary&&(t.rows=void 0),t}setConfig(t){$H.forEach(C=>{(this._config?.[C]!==t[C]||this._config?.entity!=t.entity)&&this._tryDisconnectKey(C)}),this._config={tap_action:{action:"toggle"},hold_action:{action:"more-info"},...t}}connectedCallback(){super.connectedCallback(),this._tryConnect()}disconnectedCallback(){if(super.disconnectedCallback(),this._tryDisconnect(),this._config&&this._templateResults){let t=this._computeCacheKey();BH.set(t,this._templateResults)}}_computeCacheKey(){return(0,am.default)(this._config)}willUpdate(t){if(super.willUpdate(t),!!this._config&&!this._templateResults){let C=this._computeCacheKey();BH.has(C)?this._templateResults=BH.get(C):this._templateResults={}}}_handleAction(t){F1(this,this.hass,this._config,t.detail.action)}isTemplate(t){return this._config?.[t]?.includes("{")}getValue(t){return this.isTemplate(t)?this._templateResults?.[t]?.result?.toString():this._config?.[t]}render(){if(!this._config||!this.hass)return x;let t=this.getValue("icon"),C=this.getValue("icon_color"),i=this.getValue("badge_icon"),o=this.getValue("badge_color"),H=this.getValue("primary"),V=this.getValue("secondary"),n=this.getValue("picture"),L=this._config.multiline_secondary,M=v1(this.hass),u=V2({fill_container:this._config.fill_container,layout:this._config.layout,icon_type:n?"entity-picture":t?"icon":"none",primary_info:H?"name":"none",secondary_info:V?"state":"none"}),f=S3(t);return c`
      <ha-card
        class=${_1({"fill-container":u.fill_container})}
      >
        <island-card .appearance=${u} ?rtl=${M}>
          <island-state-item
            ?rtl=${M}
            .appearance=${u}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${n?this.renderPicture(n):f?c`<div slot="icon">${f}</div>`:t?this.renderIcon(t,C):x}
            ${(t||n)&&i?this.renderBadgeIcon(i,o):void 0}
            <island-state-info
              slot="info"
              .primary=${H}
              .secondary=${V}
              .multiline_secondary=${L}
            ></island-state-info>
          </island-state-item>
        </island-card>
      </ha-card>
    `}renderPicture(t){return c`
      <island-shape-avatar
        slot="icon"
        .picture_url=${this.hass.hassUrl(t)}
      ></island-shape-avatar>
    `}renderIcon(t,C){let i={};if(C){let o=J2(C);i["--icon-color"]=`rgb(${o})`,i["--shape-color"]=`rgba(${o}, 0.2)`}return c`
      <island-shape-icon style=${O1(i)} slot="icon">
        <island-state-icon .hass=${this.hass} .icon=${t}></island-state-icon>
      </island-shape-icon>
    `}renderBadgeIcon(t,C){let i={};if(C){let o=J2(C);i["--main-color"]=`rgba(${o})`}return c`
      <island-badge-icon
        slot="badge"
        .icon=${t}
        style=${O1(i)}
      ></island-badge-icon>
    `}updated(t){super.updated(t),!(!this._config||!this.hass)&&this._tryConnect()}async _tryConnect(){$H.forEach(t=>{this._tryConnectKey(t)})}async _tryConnectKey(t){if(!(this._unsubRenderTemplates.get(t)!==void 0||!this.hass||!this._config||!this.isTemplate(t)))try{let C=T0(this.hass.connection,i=>{this._templateResults={...this._templateResults,[t]:i}},{template:this._config[t]??"",entity_ids:this._config.entity_id,variables:{config:this._config,user:this.hass.user.name,entity:this._config.entity},strict:!0});this._unsubRenderTemplates.set(t,C),await C}catch{let i={result:this._config[t]??"",listeners:{all:!1,domains:[],entities:[],time:!1}};this._templateResults={...this._templateResults,[t]:i},this._unsubRenderTemplates.delete(t)}}async _tryDisconnect(){$H.forEach(t=>{this._tryDisconnectKey(t)})}async _tryDisconnectKey(t){let C=this._unsubRenderTemplates.get(t);if(C){this._unsubRenderTemplates.delete(t);try{await(await C)()}catch(i){if(!(i.code==="not_found"||i.code==="template_error"))throw i}}}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
        island-shape-icon {
          --icon-color: rgb(var(--rgb-disabled));
          --shape-color: rgba(var(--rgb-disabled), 0.2);
        }
        svg {
          width: var(--icon-size);
          height: var(--icon-size);
          display: flex;
        }
        ${N0}
      `],Q("src/cards/legacy-template-card/legacy-template-card.ts")]}};s([z()],P3.prototype,"_config",2),s([z()],P3.prototype,"_templateResults",2),s([z()],P3.prototype,"_unsubRenderTemplates",2),s([k({reflect:!0,type:String})],P3.prototype,"layout",2),P3=s([w(Pe)],P3);k1();e1();L1();_2();B2();c1();_5();S5();e0();a5();A5();h5();b0();c5();s5();Ge();k1();e1();L1();c1();var z7=class extends j{onChange(e){let t=e.detail.value;this.hass.callService("light","turn_on",{entity_id:this.entity.entity_id,brightness_pct:t})}onCurrentChange(e){let t=e.detail.value;this.dispatchEvent(new CustomEvent("current-change",{detail:{value:t}}))}render(){let e=Zd(this.entity);return c`
      <island-slider
        .value=${e}
        .disabled=${!E1(this.entity)}
        .inactive=${!P1(this.entity)}
        .showActive=${!0}
        min=${1}
        @change=${this.onChange}
        @current-change=${this.onCurrentChange}
      ></island-slider>
    `}static get styles(){return[P`
      :host {
        --slider-color: rgb(var(--rgb-state-light));
        --slider-outline-color: transparent;
        --slider-bg-color: rgba(var(--rgb-state-light), 0.2);
      }
      island-slider {
        --main-color: var(--slider-color);
        --bg-color: var(--slider-bg-color);
        --main-outline-color: var(--slider-outline-color);
      }
    `,Q("src/cards/light-card/controls/light-brightness-control.ts")]}};s([k({attribute:!1})],z7.prototype,"hass",2),s([k({attribute:!1})],z7.prototype,"entity",2),z7=s([w("island-light-brightness-control")],z7);k1();xe();e1();L1();c1();var dS=[[0,"#f00"],[.17,"#ff0"],[.33,"#0f0"],[.5,"#0ff"],[.66,"#00f"],[.83,"#f0f"],[1,"#f00"]],U7=class extends j{constructor(){super(...arguments);this._percent=0}_percentToRGB(t){let C=ge({mode:"hsv",h:360*t,s:1,v:1});return C?[Math.round(C.r*255),Math.round(C.g*255),Math.round(C.b*255)]:[0,0,0]}_rgbToPercent(t){return(UM({mode:"rgb",r:t[0]/255,g:t[1]/255,b:t[2]/255})?.h||0)/360}onChange(t){let C=t.detail.value;this._percent=C;let i=this._percentToRGB(C/100);i.length===3&&this.hass.callService("light","turn_on",{entity_id:this.entity.entity_id,rgb_color:i})}render(){let t=this._percent||this._rgbToPercent(this.entity.attributes.rgb_color)*100;return c`
      <island-slider
        .value=${t}
        .disabled=${!E1(this.entity)}
        .inactive=${!P1(this.entity)}
        .min=${0}
        .max=${100}
        .showIndicator=${!0}
        @change=${this.onChange}
      ></island-slider>
    `}static get styles(){let t=dS.map(([C,i])=>`${i} ${C*100}%`).join(", ");return[P`
      island-slider {
        --gradient: -webkit-linear-gradient(left, ${U2(t)});
      }
    `,Q("src/cards/light-card/controls/light-color-control.ts")]}};s([k({attribute:!1})],U7.prototype,"hass",2),s([k({attribute:!1})],U7.prototype,"entity",2),U7=s([w("island-light-color-control")],U7);k1();e1();L1();B2();$2();c1();Sr();var Vm=2700,nm=6500,Lm=r=>{let e=r/100;return[Math.round(pS(e)),Math.round(mS(e)),Math.round(uS(e))]},pS=r=>{if(r<=66)return 255;let e=329.698727446*(r-60)**-.1332047592;return S8(e,0,255)},mS=r=>{let e;return r<=66?e=99.4708025861*Math.log(r)-161.1195681661:e=288.1221695283*(r-60)**-.0755148492,S8(e,0,255)},uS=r=>{if(r>=66)return 255;if(r<=19)return 0;let e=138.5177312231*Math.log(r-10)-305.0447927307;return S8(e,0,255)};var AS=(r,e)=>{let C=[],i=(e-r)/10,o=1/10;for(let H=0;H<11;H++){let V=r+i*H,n=bd(Lm(V));C.push([o*H,n])}return C.map(([H,V])=>`${V} ${H*100}%`).join(", ")},G7=class extends j{constructor(){super(...arguments);this._generateTemperatureGradient=T1((t,C)=>AS(t,C))}onChange(t){t.stopPropagation();let C=t.detail.value;this.hass.callService("light","turn_on",{entity_id:this.entity.entity_id,color_temp_kelvin:C})}render(){let t=this.entity.attributes.color_temp_kelvin!=null?this.entity.attributes.color_temp_kelvin:void 0,C=this.entity.attributes.min_color_temp_kelvin??Vm,i=this.entity.attributes.max_color_temp_kelvin??nm,o=this._generateTemperatureGradient(C,i);return c`
      <island-slider
        .value=${t}
        .disabled=${!E1(this.entity)}
        .inactive=${!P1(this.entity)}
        .min=${C}
        .max=${i}
        .showIndicator=${!0}
        @change=${this.onChange}
        style=${O1({"--temp-gradient":o})}
      ></island-slider>
    `}static get styles(){return[P`
      island-slider {
        --gradient: -webkit-linear-gradient(left, var(--temp-gradient));
      }
    `,Q("src/cards/light-card/controls/light-color-temp-control.ts")]}};s([k({attribute:!1})],G7.prototype,"hass",2),s([k({attribute:!1})],G7.prototype,"entity",2),G7=s([w("island-light-color-temp-control")],G7);var hS={brightness_control:"mdi:brightness-4",color_temp_control:"mdi:thermometer",color_control:"mdi:palette"};c2({type:p6,name:"Animal Island Light Card",description:"Card for light entity"});var W7=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(HH(),Rd)),document.createElement(Ue)}static async getStubConfig(e){let C=Object.keys(e.states).filter(i=>h7.includes(i.split(".")[0]));return{type:`custom:${p6}`,entity:C[0]}}get _controls(){if(!this._config||!this._stateObj)return[];let e=this._stateObj,t=[];return this._config.show_brightness_control&&Od(e)&&t.push("brightness_control"),this._config.show_color_temp_control&&wd(e)&&t.push("color_temp_control"),this._config.show_color_control&&kd(e)&&t.push("color_control"),t}get hasControls(){return this._controls.length>0}setConfig(e){super.setConfig({tap_action:{action:"toggle"},hold_action:{action:"more-info"},...e}),this.updateActiveControl(),this.updateBrightness()}_onControlTap(e,t){t.stopPropagation(),this._activeControl=e}updated(e){super.updated(e),this.hass&&e.has("hass")&&(this.updateActiveControl(),this.updateBrightness())}updateBrightness(){this.brightness=void 0;let e=this._stateObj;e&&(this.brightness=e.attributes.brightness)}onCurrentBrightnessChange(e){e.detail.value!=null&&(this.brightness=e.detail.value*255/100)}updateActiveControl(){let e=this._activeControl?this._controls.includes(this._activeControl):!1;this._activeControl=e?this._activeControl:this._controls[0]}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=h2(this.hass,e,this._config.name),C=this._config.icon,i=V2(this._config),o=E2(e,i.icon_type),H=this.hass.formatEntityState(e);this.brightness!=null&&(H=this.hass.formatEntityAttributeValue(e,"brightness",this.brightness));let V=v1(this.hass),n=P1(e),L=this.brightness!=null?Math.max(1,Math.round(this.brightness*100/255)):void 0,M=E1(e)&&i.primary_info==="name"&&i.secondary_info==="state",u=n?oH(e):void 0,f=u?{"--island-accent":`rgb(${u.join(",")})`,"--island-tint":"20%","--island-edge-mix":"40%"}:{},E=(!this._config.collapsible_controls||P1(e))&&this._controls.length;return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container})}
        style=${O1(f)}
      >
        <island-card .appearance=${i} ?rtl=${V}>
          <island-state-item
            ?rtl=${V}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(e,C,n?L:void 0)}
            ${this.renderBadge(e)}
            ${M?this.renderInlineInfo(t,n&&L!=null?`${L}%`:void 0):this.renderStateInfo(e,i,t,H,L)}
          </island-state-item>
          ${E?c`
                <div class="actions" ?rtl=${V}>
                  ${this.renderActiveControl(e)}
                  ${this.renderOtherControls()}
                </div>
              `:x}
        </island-card>
      </ha-card>
    `}renderIcon(e,t,C){let i=c6(e),o=oH(e),H=P1(e),V={},n=this._config?.icon_color;if(n){let L=J2(n);V["--icon-color"]=`rgb(${L})`,V["--shape-color"]=`rgba(${L}, 0.2)`}else if(H&&o)V["--icon-color"]=`color-mix(in srgb, rgb(${o.join(",")}) 82%, #fff)`;else if(i&&this._config?.use_light_color){let L=d6(i).join(",");V["--icon-color"]=`rgb(${L})`,V["--shape-color"]=`rgba(${L}, 0.25)`}return c`
      <island-shape-icon
        slot="icon"
        .disabled=${!H}
        style=${O1(V)}
      >
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${e}
          .icon=${t}
          .fill=${C}
        ></island-state-icon>
      </island-shape-icon>
    `}renderOtherControls(){let e=this._controls.filter(t=>t!=this._activeControl);return c`
      ${e.map(t=>c`
          <island-button @click=${C=>this._onControlTap(t,C)}>
            <ha-icon .icon=${hS[t]}></ha-icon>
          </island-button>
        `)}
    `}renderActiveControl(e){switch(this._activeControl){case"brightness_control":let t=c6(e),C={},i=this._config?.icon_color;if(t&&this._config?.use_light_color){let o=d6(t).join(",");C["--slider-color"]=`rgb(${o})`,C["--slider-bg-color"]=`rgba(${o}, 0.2)`}else if(i){let o=J2(i);C["--slider-color"]=`rgb(${o})`,C["--slider-bg-color"]=`rgba(${o}, 0.2)`}return c`
          <island-light-brightness-control
            .hass=${this.hass}
            .entity=${e}
            style=${O1(C)}
            @current-change=${this.onCurrentBrightnessChange}
          ></island-light-brightness-control>
        `;case"color_temp_control":return c`
          <island-light-color-temp-control
            .hass=${this.hass}
            .entity=${e}
          ></island-light-color-temp-control>
        `;case"color_control":return c`
          <island-light-color-control
            .hass=${this.hass}
            .entity=${e}
          ></island-light-color-control>
        `;default:return x}}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
        island-shape-icon {
          --icon-color: rgb(var(--rgb-state-light));
          --shape-color: rgba(var(--rgb-state-light), 0.2);
        }
        island-light-brightness-control,
        island-light-color-temp-control,
        island-light-color-control {
          flex: 1;
        }
      `],Q("src/cards/light-card/light-card.ts")]}};s([z()],W7.prototype,"_activeControl",2),s([z()],W7.prototype,"brightness",2),W7=s([w(p6)],W7);k1();e1();L1();_2();B2();c1();_5();S5();a5();A5();h5();c5();s5();IH();e1();L1();c1();v2();c1();function U6(r){return r.state===Vn}function Zt(r){return r.state===Hn}function G6(r){switch(r.state){case an:case nn:return!0;default:return!1}}var fS=[{icon:"mdi:lock",title:"lock",serviceName:"lock",isVisible:r=>U6(r),isDisabled:()=>!1},{icon:"mdi:lock-open",title:"unlock",serviceName:"unlock",isVisible:r=>Zt(r),isDisabled:()=>!1},{icon:"mdi:lock-clock",isVisible:r=>G6(r),isDisabled:()=>!0},{icon:"mdi:door-open",title:"open",serviceName:"open",isVisible:r=>N1(r,Ln)&&U6(r),isDisabled:r=>G6(r)}],S4=class extends j{constructor(){super(...arguments);this.fill=!1}callService(t){t.stopPropagation();let C=t.target.entry;this.hass.callService("lock",C.serviceName,{entity_id:this.entity.entity_id})}render(){let t=v1(this.hass),C=p1(this.hass);return c`
      <island-button-group .fill=${this.fill} ?rtl=${t}
        >${fS.filter(i=>i.isVisible(this.entity)).map(i=>c`
            <island-button
              .entry=${i}
              .title=${i.title?C(`editor.card.lock.${i.title}`):""}
              .disabled=${!E1(this.entity)||i.isDisabled(this.entity)}
              @click=${this.callService}
            >
              <ha-icon .icon=${i.icon}></ha-icon>
            </island-button>
          `)}</island-button-group
      >
    `}};s([k({attribute:!1})],S4.prototype,"hass",2),s([k({attribute:!1})],S4.prototype,"entity",2),s([k({type:Boolean})],S4.prototype,"fill",2),S4=s([w("island-lock-buttons-control")],S4);c2({type:z6,name:"Animal Island Lock Card",description:"Card for all lock entities"});var wt=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(cm(),Mm)),document.createElement(St)}static async getStubConfig(e){let C=Object.keys(e.states).filter(i=>yt.includes(i.split(".")[0]));return{type:`custom:${z6}`,entity:C[0]}}get hasControls(){return!0}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=h2(this.hass,e,this._config.name),C=this._config.icon,i=V2(this._config),o=E2(e,i.icon_type),H=v1(this.hass);return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container})}
      >
        <island-card .appearance=${i} ?rtl=${H}>
          <island-state-item
            ?rtl=${H}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(e,C)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,t)};
          </island-state-item>
          <div class="actions" ?rtl=${H}>
            <island-lock-buttons-control
              .hass=${this.hass}
              .entity=${e}
              .fill=${i.layout!=="horizontal"}
            >
            </island-lock-buttons-control>
          </div>
        </island-card>
      </ha-card>
    `}renderIcon(e,t){let C=E1(e),i={"--icon-color":"rgb(var(--rgb-state-lock))","--shape-color":"rgba(var(--rgb-state-lock), 0.2)"};return Zt(e)?(i["--icon-color"]="rgb(var(--rgb-state-lock-locked))",i["--shape-color"]="rgba(var(--rgb-state-lock-locked), 0.2)"):U6(e)?(i["--icon-color"]="rgb(var(--rgb-state-lock-unlocked))",i["--shape-color"]="rgba(var(--rgb-state-lock-unlocked), 0.2)"):G6(e)&&(i["--icon-color"]="rgb(var(--rgb-state-lock-pending))",i["--shape-color"]="rgba(var(--rgb-state-lock-pending), 0.2)"),c`
      <island-shape-icon
        slot="icon"
        .disabled=${!C}
        style=${O1(i)}
      >
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${e}
          .icon=${t}
        ></island-state-icon>
      </island-shape-icon>
    `}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
        island-lock-buttons-control {
          flex: 1;
        }
      `],Q("src/cards/lock-card/lock-card.ts")]}};wt=s([w(z6)],wt);k1();e1();L1();_2();c1();_5();S5();e0();a5();c5();s5();DH();e1();L1();c1();c1();function dm(r,e,t){let C=h2(t,e,r.name);return![g0,X0,F4].includes(e.state)&&r.use_media_info&&e.attributes.media_title&&(C=e.attributes.media_title),C}function pm(r,e,t){let C=t.formatEntityState(e);return![g0,X0,F4].includes(e.state)&&r.use_media_info&&An(e)||C}function mm(r){return r.attributes.volume_level!=null?r.attributes.volume_level*100:void 0}function um(r,e){var t=r.icon;if(![g0,X0,F4].includes(e.state)&&r.use_media_info){var C=e.attributes.app_name?.toLowerCase();switch(C){case"spotify":return"mdi:spotify";case"google podcasts":return"mdi:google-podcast";case"plex":return"mdi:plex";case"soundcloud":return"mdi:soundcloud";case"youtube":return"mdi:youtube";case"oto music":return"mdi:music-circle";case"netflix":return"mdi:netflix";default:return}}return t}var NH=(r,e)=>{if(!r)return[];let t=r.state;if(t==="off")return N1(r,dn)&&e.includes("on_off")?[{icon:"mdi:power",action:"turn_on"}]:[];let C=[];N1(r,pn)&&e.includes("on_off")&&C.push({icon:"mdi:power",action:"turn_off"});let i=r.attributes.assumed_state===!0,o=r.attributes;return(t==="playing"||t==="paused"||i)&&N1(r,un)&&e.includes("shuffle")&&C.push({icon:o.shuffle===!0?"mdi:shuffle":"mdi:shuffle-disabled",action:"shuffle_set"}),(t==="playing"||t==="paused"||i)&&N1(r,Mn)&&e.includes("previous")&&C.push({icon:"mdi:skip-previous",action:"media_previous_track"}),!i&&(t==="playing"&&(N1(r,z4)||N1(r,$r))||(t==="paused"||t==="idle")&&N1(r,E8)||t==="on"&&(N1(r,E8)||N1(r,z4)))&&e.includes("play_pause_stop")&&C.push({icon:t==="on"?"mdi:play-pause":t!=="playing"?"mdi:play":N1(r,z4)?"mdi:pause":"mdi:stop",action:t!=="playing"?"media_play":N1(r,z4)?"media_pause":"media_stop"}),i&&N1(r,E8)&&e.includes("play_pause_stop")&&C.push({icon:"mdi:play",action:"media_play"}),i&&N1(r,z4)&&e.includes("play_pause_stop")&&C.push({icon:"mdi:pause",action:"media_pause"}),i&&N1(r,$r)&&e.includes("play_pause_stop")&&C.push({icon:"mdi:stop",action:"media_stop"}),(t==="playing"||t==="paused"||i)&&N1(r,cn)&&e.includes("next")&&C.push({icon:"mdi:skip-next",action:"media_next_track"}),(t==="playing"||t==="paused"||i)&&N1(r,mn)&&e.includes("repeat")&&C.push({icon:o.repeat==="all"?"mdi:repeat":o.repeat==="one"?"mdi:repeat-once":"mdi:repeat-off",action:"repeat_set"}),C.length>0?C:[]};var Et=(r,e,t)=>{let C={};t==="shuffle_set"?C={shuffle:!e.attributes.shuffle}:t==="repeat_set"?C={repeat:e.attributes.repeat==="all"?"one":e.attributes.repeat==="off"?"all":"off"}:t==="volume_mute"&&(C={is_volume_muted:!e.attributes.is_volume_muted}),r.callService("media_player",t,{entity_id:e.entity_id,...C})};var Am=(r,e)=>NH(r,e??[]).length>0,B3=class extends j{constructor(){super(...arguments);this.fill=!1}_handleClick(t){t.stopPropagation();let C=t.target.action;Et(this.hass,this.entity,C)}render(){let t=v1(this.hass),C=NH(this.entity,this.controls);return c`
      <island-button-group .fill=${this.fill} ?rtl=${t}>
        ${C.map(i=>c`
            <island-button
              .action=${i.action}
              @click=${this._handleClick}
            >
              <ha-icon .icon=${i.icon}></ha-icon>
            </island-button>
          `)}
      </island-button-group>
    `}};s([k({attribute:!1})],B3.prototype,"hass",2),s([k({attribute:!1})],B3.prototype,"entity",2),s([k({attribute:!1})],B3.prototype,"controls",2),s([k({type:Boolean})],B3.prototype,"fill",2),B3=s([w("island-media-player-media-control")],B3);k1();e1();L1();c1();var hm=(r,e)=>e?.includes("volume_buttons")&&N1(r,Br)||e?.includes("volume_mute")&&N1(r,Pr)||e?.includes("volume_set")&&N1(r,Rr),$3=class extends j{constructor(){super(...arguments);this.fill=!1}handleSliderChange(t){let C=t.detail.value;this.hass.callService("media_player","volume_set",{entity_id:this.entity.entity_id,volume_level:C/100})}handleSliderCurrentChange(t){let C=t.detail.value;this.dispatchEvent(new CustomEvent("current-change",{detail:{value:C}}))}handleClick(t){t.stopPropagation();let C=t.target.action;Et(this.hass,this.entity,C)}render(){if(!this.entity)return x;let t=mm(this.entity),C=v1(this.hass),i=this.controls?.includes("volume_set")&&N1(this.entity,Rr),o=this.controls?.includes("volume_mute")&&N1(this.entity,Pr),H=this.controls?.includes("volume_buttons")&&N1(this.entity,Br);return c`
      <island-button-group
        .fill=${this.fill&&!i}
        ?rtl=${C}
      >
        ${i?c` <island-slider
              .value=${t}
              .disabled=${!E1(this.entity)||k9(this.entity)}
              .inactive=${!P1(this.entity)}
              .showActive=${!0}
              .min=${0}
              .max=${100}
              @change=${this.handleSliderChange}
              @current-change=${this.handleSliderCurrentChange}
            />`:x}
        ${o?c`
              <island-button
                .action=${"volume_mute"}
                .disabled=${!E1(this.entity)||k9(this.entity)}
                @click=${this.handleClick}
              >
                <ha-icon
                  .icon=${this.entity.attributes.is_volume_muted?"mdi:volume-off":"mdi:volume-high"}
                ></ha-icon>
              </island-button>
            `:void 0}
        ${H?c`
              <island-button
                .action=${"volume_down"}
                .disabled=${!E1(this.entity)||k9(this.entity)}
                @click=${this.handleClick}
              >
                <ha-icon icon="mdi:volume-minus"></ha-icon
              ></island-button>
            `:void 0}
        ${H?c`
              <island-button
                .action=${"volume_up"}
                .disabled=${!E1(this.entity)||k9(this.entity)}
                @click=${this.handleClick}
              >
                <ha-icon icon="mdi:volume-plus"></ha-icon
              ></island-button>
            `:void 0}
      </island-button-group>
    `}static get styles(){return[P`
      island-slider {
        flex: 1;
        --main-color: rgb(var(--rgb-state-media-player));
        --bg-color: rgba(var(--rgb-state-media-player), 0.2);
      }
    `,Q("src/cards/media-player-card/controls/media-player-volume-control.ts")]}};s([k({attribute:!1})],$3.prototype,"hass",2),s([k({attribute:!1})],$3.prototype,"entity",2),s([k({type:Boolean})],$3.prototype,"fill",2),s([k({attribute:!1})],$3.prototype,"controls",2),$3=s([w("island-media-player-volume-control")],$3);var xS={media_control:"mdi:play-pause",volume_control:"mdi:volume-high"};c2({type:W6,name:"Animal Island Media Card",description:"Card for media player entity"});var Y7=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(bm(),xm)),document.createElement(kt)}static async getStubConfig(e){let C=Object.keys(e.states).filter(i=>Ot.includes(i.split(".")[0]));return{type:`custom:${W6}`,entity:C[0]}}get hasControls(){return!!this._config?.media_controls?.length||!!this._config?.volume_controls?.length}get _controls(){if(!this._config||!this._stateObj)return[];let e=this._stateObj,t=[];return Am(e,this._config.media_controls)&&t.push("media_control"),hm(e,this._config.volume_controls)&&t.push("volume_control"),t}_onControlTap(e,t){t.stopPropagation(),this._activeControl=e}setConfig(e){super.setConfig(e),this.updateActiveControl(),this.updateVolume()}updated(e){super.updated(e),this.hass&&e.has("hass")&&(this.updateActiveControl(),this.updateVolume())}updateVolume(){this.volume=void 0;let e=this._stateObj;e&&(this.volume=e.attributes.volume_level)}onCurrentVolumeChange(e){e.detail.value!=null&&(this.volume=e.detail.value/100)}updateActiveControl(){let e=this._activeControl?this._controls.includes(this._activeControl):!1;this._activeControl=e?this._activeControl:this._controls[0]}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=um(this._config,e),C=dm(this._config,e,this.hass),i=V2(this._config),o=E2(e,i.icon_type),H=pm(this._config,e,this.hass);if(this.volume!=null&&this._config.show_volume_level){let L=this.hass.formatEntityAttributeValue(e,"volume_level",this.volume);H+=` \xB7 ${L}`}let V=v1(this.hass),n=(!this._config.collapsible_controls||P1(e))&&this._controls.length;return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container})}
      >
        <island-card .appearance=${i} ?rtl=${V}>
          <island-state-item
            ?rtl=${V}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(e,t)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,C,H)};
          </island-state-item>
          ${n?c`
                <div class="actions" ?rtl=${V}>
                  ${this.renderActiveControl(e,i.layout)}
                  ${this.renderOtherControls()}
                </div>
              `:x}
        </island-card>
      </ha-card>
    `}renderOtherControls(){let e=this._controls.filter(t=>t!=this._activeControl);return c`
      ${e.map(t=>c`
          <island-button @click=${C=>this._onControlTap(t,C)}>
            <ha-icon .icon=${xS[t]}></ha-icon>
          </island-button>
        `)}
    `}renderActiveControl(e,t){let C=this._config?.media_controls??[],i=this._config?.volume_controls??[];switch(this._activeControl){case"media_control":return c`
          <island-media-player-media-control
            .hass=${this.hass}
            .entity=${e}
            .controls=${C}
            .fill=${t!=="horizontal"}
          >
          </island-media-player-media-control>
        `;case"volume_control":return c`
          <island-media-player-volume-control
            .hass=${this.hass}
            .entity=${e}
            .controls=${i}
            .fill=${t!=="horizontal"}
            @current-change=${this.onCurrentVolumeChange}
          ></island-media-player-volume-control>
        `;default:return x}}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
        island-shape-icon {
          --icon-color: rgb(var(--rgb-state-media-player));
          --shape-color: rgba(var(--rgb-state-media-player), 0.2);
        }
        island-media-player-media-control,
        island-media-player-volume-control {
          flex: 1;
        }
      `],Q("src/cards/media-player-card/media-player-card.ts")]}};s([z()],Y7.prototype,"_activeControl",2),s([z()],Y7.prototype,"volume",2),Y7=s([w(W6)],Y7);k1();e1();L1();_2();B2();c1();_5();S5();e0();a5();A5();h5();b0();c5();s5();UH();k1();e1();L1();c1();var y4=class extends j{onChange(e){let t=e.detail.value,C=this.entity.entity_id.split(".")[0];this.hass.callService(C,"set_value",{entity_id:this.entity.entity_id,value:t})}onCurrentChange(e){let t=e.detail.value;this.dispatchEvent(new CustomEvent("current-change",{detail:{value:t}}))}render(){let e=Number(this.entity.state),t=OV(this.entity,this.hass.entities[this.entity.entity_id])??y8(this.entity.state);return this.displayMode==="buttons"?c`
        <island-input-number
          .locale=${this.hass.locale}
          .value=${isNaN(e)?void 0:e}
          .min=${this.entity.attributes.min}
          .max=${this.entity.attributes.max}
          .step=${this.entity.attributes.step}
          .disabled=${!E1(this.entity)}
          .formatOptions=${t}
          @change=${this.onChange}
        ></island-input-number>
      `:c`
      <island-slider
        .value=${isNaN(e)?void 0:e}
        .disabled=${!E1(this.entity)}
        .inactive=${!P1(this.entity)}
        .showActive=${!0}
        .min=${this.entity.attributes.min}
        .max=${this.entity.attributes.max}
        .step=${this.entity.attributes.step}
        @change=${this.onChange}
        @current-change=${this.onCurrentChange}
      ></island-slider>
    `}static get styles(){return[P`
      :host {
        --slider-color: rgb(var(--rgb-state-number));
        --slider-outline-color: transparent;
        --slider-bg-color: rgba(var(--rgb-state-number), 0.2);
      }
      island-slider {
        --main-color: var(--slider-color);
        --bg-color: var(--slider-bg-color);
        --main-outline-color: var(--slider-outline-color);
      }
    `,Q("src/cards/number-card/controls/number-value-control.ts")]}};s([k({attribute:!1})],y4.prototype,"hass",2),s([k({attribute:!1})],y4.prototype,"entity",2),s([k({attribute:!1})],y4.prototype,"displayMode",2),y4=s([w("island-number-value-control")],y4);c2({type:j6,name:"Animal Island Number Card",description:"Card for number and input number entity"});var K6=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(wm(),Zm)),document.createElement(Tt)}static async getStubConfig(e){let C=Object.keys(e.states).filter(i=>Rt.includes(i.split(".")[0]));return{type:`custom:${j6}`,entity:C[0]}}get hasControls(){return!0}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}onCurrentValueChange(e){e.detail.value!=null&&(this.value=e.detail.value)}updated(e){super.updated(e),this.hass&&e.has("hass")&&this.updateValue()}updateValue(){this.value=void 0;let e=this._stateObj;!e||Number.isNaN(e.state)||(this.value=Number(e.state))}render(){if(!this._config||!this.hass||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=h2(this.hass,e,this._config.name),C=this._config.icon,i=V2(this._config),o=E2(e,i.icon_type),H=this.hass.formatEntityState(e);this.value!==void 0&&(H=this.hass.formatEntityState(e,this.value.toString()));let V=v1(this.hass),n={},L=this._config?.icon_color;if(L){let M=J2(L);n["--slider-color"]=`rgb(${M})`,n["--slider-bg-color"]=`rgba(${M}, 0.2)`}return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container})}
      >
        <island-card .appearance=${i} ?rtl=${V}>
          <island-state-item
            ?rtl=${V}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(e,C)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,t,H)};
          </island-state-item>
          <div class="actions" ?rtl=${V}>
            <island-number-value-control
              .hass=${this.hass}
              .entity=${e}
              .displayMode=${this._config.display_mode}
              style=${O1(n)}
              @current-change=${this.onCurrentValueChange}
            ></island-number-value-control>
          </div>
        </island-card>
      </ha-card>
    `}renderIcon(e,t){let C=P1(e),i={},o=this._config?.icon_color;if(o){let H=J2(o);i["--icon-color"]=`rgb(${H})`,i["--shape-color"]=`rgba(${H}, 0.2)`}return c`
      <island-shape-icon
        slot="icon"
        .disabled=${!C}
        style=${O1(i)}
      >
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${e}
          .icon=${t}
        ></island-state-icon>
      </island-shape-icon>
    `}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
        island-shape-icon {
          --icon-color: rgb(var(--rgb-state-number));
          --shape-color: rgba(var(--rgb-state-number), 0.2);
        }
        island-number-value-control {
          flex: 1;
        }
      `],Q("src/cards/number-card/number-card.ts")]}};s([z()],K6.prototype,"value",2),K6=s([w(j6)],K6);k1();e1();L1();_2();B2();c1();_5();S5();e0();a5();A5();h5();c5();s5();WH();c1();function km(r,e){let t=r.state;if(t===X0)return"mdi:help";if(t==="not_home")return"mdi:home-export-outline";if(t==="home")return"mdi:home";let C=e.find(i=>t===i.attributes.friendly_name);return C&&C.attributes.icon?C.attributes.icon:"mdi:home"}function Om(r,e){let t=r.state;return t===X0?"var(--rgb-state-person-unknown)":t==="not_home"?"var(--rgb-state-person-not-home)":t==="home"?"var(--rgb-state-person-home)":e.some(i=>t===i.attributes.friendly_name)?"var(--rgb-state-person-zone)":"var(--rgb-state-person-home)"}c2({type:Y6,name:"Animal Island Person Card",description:"Card for person entity"});var $t=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(Pm(),Rm)),document.createElement(Pt)}static async getStubConfig(e){let C=Object.keys(e.states).filter(i=>Bt.includes(i.split(".")[0]));return{type:`custom:${Y6}`,entity:C[0]}}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=h2(this.hass,e,this._config.name),C=this._config.icon,i=V2(this._config),o=E2(e,i.icon_type),H=v1(this.hass);return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container})}
      >
        <island-card .appearance=${i} ?rtl=${H}>
          <island-state-item
            ?rtl=${H}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(e,C)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,t)};
          </island-state-item>
        </island-card>
      </ha-card>
    `}renderStateBadge(e){let t=Object.values(this.hass.states).filter(o=>o.entity_id.startsWith("zone.")),C=km(e,t),i=Om(e,t);return c`
      <island-badge-icon
        slot="badge"
        .icon=${C}
        style=${O1({"--main-color":`rgb(${i})`})}
      ></island-badge-icon>
    `}renderBadge(e){return E1(e)?this.renderStateBadge(e):super.renderBadge(e)}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
      `],Q("src/cards/person-card/person-card.ts")]}};$t=s([w(Y6)],$t);k1();e1();L1();_2();B2();c1();_5();S5();e0();a5();A5();h5();b0();c5();s5();jH();k1();e1();L1();c1();function KH(r){return r.state!=null?r.state:void 0}function Bm(r){return r.attributes.options}var Q7=class extends j{_selectChanged(e){let t;e4(this.hass.connection.haVersion,2026,3)?t=e.detail.item.value:t=e.target.value;let C=KH(this.entity);t&&t!==C&&this._setValue(t)}_setValue(e){let C=this.entity.entity_id.split(".")[0];this.hass.callService(C,"select_option",{entity_id:this.entity.entity_id,option:e})}render(){let e=KH(this.entity),t=Bm(this.entity);return e4(this.hass.connection.haVersion,2026,3)?c`
        <ha-control-select-menu
          show-arrow
          hide-label
          .hass=${this.hass}
          .value=${e??""}
          .options=${t.map(C=>({value:C,label:this.hass.formatEntityState(this.entity,C)}))}
          @wa-select=${this._selectChanged}
        ></ha-control-select-menu>
      `:c`
      <ha-control-select-menu
        show-arrow
        hide-label
        .hass=${this.hass}
        .value=${e??""}
        fixedMenuPosition
        naturalMenuWidth
        @closed=${C=>C.stopPropagation()}
        @selected=${this._selectChanged}
      >
        ${t.map(C=>c`
            <ha-list-item .value=${C}>
              ${this.hass.formatEntityState(this.entity,C)}
            </ha-list-item>
          `)}
      </ha-control-select-menu>
    `}static get styles(){return[P`
      :host {
        display: flex;
        height: 100%;
        align-items: center;
      }
      ha-control-select-menu {
        width: 100%;
        --control-select-menu-height: var(--control-height);
        --control-select-menu-border-radius: var(--control-border-radius);
      }
    `,Q("src/cards/select-card/controls/select-option-control.ts")]}};s([k()],Q7.prototype,"hass",2),s([k({attribute:!1})],Q7.prototype,"entity",2),Q7=s([w("island-select-option-control")],Q7);c2({type:q6,name:"Animal Island Select Card",description:"Card for select and input_select entities"});var Nt=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(Nm(),Dm)),document.createElement(It)}static async getStubConfig(e){let C=Object.keys(e.states).filter(i=>Dt.includes(i.split(".")[0]));return{type:`custom:${q6}`,entity:C[0]}}get hasControls(){return!0}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=h2(this.hass,e,this._config.name),C=this._config.icon,i=V2(this._config),o=E2(e,i.icon_type),H=v1(this.hass),V=this._config?.icon_color,n={};if(V){let L=J2(V);n["--card-primary-color"]=`rgb(${L})`,n["--mdc-theme-primary"]=`rgb(${L})`}return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container})}
      >
        <island-card .appearance=${i} ?rtl=${H}>
          <island-state-item
            ?rtl=${H}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(e,C)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,t)};
          </island-state-item>
          <div class="actions" ?rtl=${H}>
            <island-select-option-control
              style=${O1(n)}
              .hass=${this.hass}
              .entity=${e}
            ></island-select-option-control>
          </div>
        </island-card>
      </ha-card>
    `}renderIcon(e,t){let C=P1(e),i={},o=this._config?.icon_color;if(o){let H=J2(o);i["--icon-color"]=`rgb(${H})`,i["--shape-color"]=`rgba(${H}, 0.2)`}return c`
      <island-shape-icon
        slot="icon"
        .disabled=${!C}
        style=${O1(i)}
      >
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${e}
          .icon=${t}
        ></island-state-icon>
      </island-shape-icon>
    `}static get styles(){return[[super.styles,x2,P`
        .actions {
          overflow: visible;
          display: block;
        }
        island-state-item {
          cursor: pointer;
        }
        island-shape-icon {
          --icon-color: rgb(var(--rgb-state-entity));
          --shape-color: rgba(var(--rgb-state-entity), 0.2);
        }
        island-select-option-control {
          flex: 1;
          --card-primary-color: rgb(var(--rgb-state-entity));
          --mdc-theme-primary: rgb(var(--rgb-state-entity));
        }
      `],Q("src/cards/select-card/select-card.ts")]}};Nt=s([w(q6)],Nt);JH();k1();e1();L1();_2();Ft();var au=P4(m7(),1);c1();a5();A5();h5();D2();u7();c5();ta();ra();var Ca=new c0(1e3);c2({type:Q6,name:"Animal Island Title Card",description:"Title and subtitle to separate sections"});var ia=["title","subtitle"],Z4=class extends D1{constructor(){super(...arguments);this._unsubRenderTemplates=new Map}static async getConfigElement(){return await Promise.resolve().then(()=>(Hu(),ou)),document.createElement(Ut)}static async getStubConfig(t){return{type:`custom:${Q6}`,title:"Hello, {{ user }} !"}}getCardSize(){return 1}setConfig(t){ia.forEach(C=>{this._config?.[C]!==t[C]&&this._tryDisconnectKey(C)}),this._config={title_tap_action:{action:"none"},subtitle_tap_action:{action:"none"},...t}}connectedCallback(){super.connectedCallback(),this._tryConnect()}disconnectedCallback(){if(super.disconnectedCallback(),this._tryDisconnect(),this._config&&this._templateResults){let t=this._computeCacheKey();Ca.set(t,this._templateResults)}}_computeCacheKey(){return(0,au.default)(this._config)}willUpdate(t){if(super.willUpdate(t),!!this._config&&!this._templateResults){let C=this._computeCacheKey();Ca.has(C)?this._templateResults=Ca.get(C):this._templateResults={}}}isTemplate(t){return this._config?.[t]?.includes("{")}getValue(t){return this.isTemplate(t)?this._templateResults?.[t]?.result?.toString():this._config?.[t]}_handleTitleAction(t){let C={tap_action:this._config.title_tap_action};F1(this,this.hass,C,t.detail.action)}_handleSubtitleAction(t){let C={tap_action:this._config.subtitle_tap_action};F1(this,this.hass,C,t.detail.action)}render(){if(!this._config||!this.hass)return x;let t=this.getValue("title"),C=this.getValue("subtitle"),i="";this._config.alignment&&(i=`align-${this._config.alignment}`);let o=!!(this._config.title_tap_action&&this._config.title_tap_action.action!=="none"),H=!!(this._config.subtitle_tap_action&&this._config.subtitle_tap_action.action!=="none"),V=v1(this.hass);return c`
      <ha-card
        class="header ${i}"
        ?rtl=${V}
        data-island-variant=${this._config.variant??tu}
        data-island-color=${this._config.color??ru}
      >
        ${t?c`
              <div
                role=${H0(o?"button":void 0)}
                tabindex=${H0(o?"0":void 0)}
                class=${_1({actionable:o})}
                @action=${this._handleTitleAction}
                .actionHandler=${R1()}
              >
                <h1 class="title">${t}${this.renderArrow()}</h1>
              </div>
            `:x}
        ${C?c`
              <div
                role=${H0(H?"button":void 0)}
                tabindex=${H0(H?"0":void 0)}
                class=${_1({actionable:H})}
                @action=${this._handleSubtitleAction}
                .actionHandler=${R1()}
              >
                <h2 class="subtitle">${C}${this.renderArrow()}</h2>
              </div>
            `:x}
      </ha-card>
    `}renderArrow(){let t=v1(this.hass);return c` <ha-icon
      .icon=${t?"mdi:chevron-left":"mdi:chevron-right"}
    ></ha-icon>`}updated(t){super.updated(t),!(!this._config||!this.hass)&&this._tryConnect()}async _tryConnect(){ia.forEach(t=>{this._tryConnectKey(t)})}async _tryConnectKey(t){if(!(this._unsubRenderTemplates.get(t)!==void 0||!this.hass||!this._config||!this.isTemplate(t)))try{let C=T0(this.hass.connection,i=>{this._templateResults={...this._templateResults,[t]:i}},{template:this._config[t]??"",entity_ids:this._config.entity_id,variables:{config:this._config,user:this.hass.user.name},strict:!0});this._unsubRenderTemplates.set(t,C),await C}catch{let i={result:this._config[t]??"",listeners:{all:!1,domains:[],entities:[],time:!1}};this._templateResults={...this._templateResults,[t]:i},this._unsubRenderTemplates.delete(t)}}async _tryDisconnect(){ia.forEach(t=>{this._tryDisconnectKey(t)})}async _tryDisconnectKey(t){let C=this._unsubRenderTemplates.get(t);if(C){this._unsubRenderTemplates.delete(t);try{await(await C)()}catch(i){if(!(i.code==="not_found"||i.code==="template_error"))throw i}}}static get styles(){return[[super.styles,x2,P`
        .header {
          display: block;
          padding: var(--title-padding);
          background: none;
          border: none;
          box-shadow: none;
          text-align: var(--card-text-align, inherit);
        }
        .header div * {
          margin: 0;
          white-space: pre-wrap;
        }
        .header div:not(:last-of-type) {
          margin-bottom: var(--title-spacing);
        }
        .actionable {
          cursor: pointer;
        }
        .header ha-icon {
          display: none;
        }
        .actionable ha-icon {
          display: inline-block;
          margin-left: 4px;
          transition: transform 180ms ease-in-out;
        }
        .actionable:hover ha-icon {
          transform: translateX(4px);
        }
        [rtl] .actionable ha-icon {
          margin-left: initial;
          margin-right: 4px;
        }
        [rtl] .actionable:hover ha-icon {
          transform: translateX(-4px);
        }
        .title {
          color: var(--title-color);
          font-size: var(--title-font-size);
          font-weight: var(--title-font-weight);
          line-height: var(--title-line-height);
          letter-spacing: var(--title-letter-spacing);
          --mdc-icon-size: var(--title-font-size);
        }
        .subtitle {
          color: var(--subtitle-color);
          font-size: var(--subtitle-font-size);
          font-weight: var(--subtitle-font-weight);
          line-height: var(--subtitle-line-height);
          letter-spacing: var(--subtitle-letter-spacing);
          --mdc-icon-size: var(--subtitle-font-size);
        }
        .align-start {
          text-align: start;
        }
        .align-end {
          text-align: end;
        }
        .align-center {
          text-align: center;
        }
        .align-justify {
          text-align: justify;
        }
      `],Q("src/cards/title-card/title-card.ts")]}};s([z()],Z4.prototype,"_config",2),s([z()],Z4.prototype,"_templateResults",2),s([z()],Z4.prototype,"_unsubRenderTemplates",2),Z4=s([w(Q6)],Z4);k1();e1();L1();_2();B2();c1();_5();S5();a5();A5();h5();c5();s5();jt();e1();L1();c1();var w4=class extends j{constructor(){super(...arguments);this.fill=!1}_handleInstall(){this.hass.callService("update","install",{entity_id:this.entity.entity_id})}_handleSkip(t){t.stopPropagation(),this.hass.callService("update","skip",{entity_id:this.entity.entity_id})}get installDisabled(){if(!E1(this.entity))return!0;let t=this.entity.attributes.latest_version&&this.entity.attributes.skipped_version===this.entity.attributes.latest_version;return!P1(this.entity)&&!t||O9(this.entity)}get skipDisabled(){return E1(this.entity)?this.entity.attributes.latest_version&&this.entity.attributes.skipped_version===this.entity.attributes.latest_version||!P1(this.entity)||O9(this.entity):!0}render(){let t=v1(this.hass);return c`
      <island-button-group .fill=${this.fill} ?rtl=${t}>
        <island-button
          .disabled=${this.skipDisabled}
          @click=${this._handleSkip}
        >
          <ha-icon icon="mdi:cancel"></ha-icon>
        </island-button>
        <island-button
          .disabled=${this.installDisabled}
          @click=${this._handleInstall}
        >
          <ha-icon icon="mdi:cellphone-arrow-down"></ha-icon>
        </island-button>
      </island-button-group>
    `}};s([k({attribute:!1})],w4.prototype,"hass",2),s([k({attribute:!1})],w4.prototype,"entity",2),s([k({type:Boolean})],w4.prototype,"fill",2),w4=s([w("island-update-buttons-control")],w4);jt();function nu(r,e){return e?oa.installing:oa[r]||Vu}c2({type:J6,name:"Animal Island Update Card",description:"Card for update entity"});var Kt=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(Mu(),lu)),document.createElement(Gt)}static async getStubConfig(e){let C=Object.keys(e.states).filter(i=>Wt.includes(i.split(".")[0]));return{type:`custom:${J6}`,entity:C[0]}}get hasControls(){return!this._stateObj||!this._config?!1:!!this._config.show_buttons_control&&N1(this._stateObj,Dr)}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=h2(this.hass,e,this._config.name),C=this._config.icon,i=V2(this._config),o=E2(e,i.icon_type),H=v1(this.hass),V=(!this._config.collapsible_controls||P1(e))&&this._config.show_buttons_control&&N1(e,Dr);return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container})}
      >
        <island-card .appearance=${i} ?rtl=${H}>
          <island-state-item
            ?rtl=${H}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(e,C)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,t)};
          </island-state-item>
          ${V?c`
                <div class="actions" ?rtl=${H}>
                  <island-update-buttons-control
                    .hass=${this.hass}
                    .entity=${e}
                    .fill=${i.layout!=="horizontal"}
                  ></island-update-buttons-control>
                </div>
              `:x}
        </island-card>
      </ha-card>
    `}renderIcon(e,t){let C=O9(e),i=nu(e.state,C),o={"--icon-color":`rgb(${i})`,"--shape-color":`rgba(${i}, 0.2)`};return c`
      <island-shape-icon
        slot="icon"
        .disabled=${!E1(e)}
        class=${_1({pulse:C})}
        style=${O1(o)}
      >
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${e}
          .icon=${t}
        ></island-state-icon>
      </island-shape-icon>
    `}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
        island-shape-icon {
          --icon-color: rgb(var(--rgb-state-entity));
          --shape-color: rgba(var(--rgb-state-entity), 0.2);
        }
        island-shape-icon.pulse {
          --shape-animation: 1s ease 0s infinite normal none running pulse;
        }
        island-update-buttons-control {
          flex: 1;
        }
      `],Q("src/cards/update-card/update-card.ts")]}};Kt=s([w(J6)],Kt);k1();e1();L1();_2();B2();c1();_5();S5();a5();A5();h5();c5();s5();Ha();e1();L1();c1();c1();function t8(r){switch(r.state){case bn:case gn:return!0;default:return!1}}function cu(r){switch(r.state){case _n:case xn:case Sn:case Nr:return!0;default:return!1}}function Xt(r){return r.state===Nr}var du=(r,e,t)=>pu(r,e,t)&&(!e.isVisible||e.isVisible(r)),pu=(r,e,t)=>e.isSupported(r)&&t.includes(e.command),mu=(r,e)=>aa.some(t=>du(r,t,e)),uu=(r,e)=>aa.some(t=>pu(r,t,e)),aa=[{icon:"mdi:power",serviceName:"turn_on",command:"on_off",isSupported:r=>N1(r,yn),isVisible:r=>!P1(r),isDisabled:()=>!1},{icon:"mdi:power",serviceName:"turn_off",command:"on_off",isSupported:r=>N1(r,Zn),isVisible:r=>P1(r),isDisabled:()=>!1},{icon:"mdi:play",serviceName:"start",command:"start_pause",isSupported:r=>N1(r,T8),isVisible:r=>!t8(r),isDisabled:()=>!1},{icon:"mdi:pause",serviceName:"pause",command:"start_pause",isSupported:r=>N1(r,T8)&&N1(r,Fr),isVisible:r=>t8(r),isDisabled:()=>!1},{icon:"mdi:play-pause",serviceName:"start_pause",command:"start_pause",isSupported:r=>!N1(r,T8)&&N1(r,Fr),isDisabled:()=>!1},{icon:"mdi:stop",serviceName:"stop",command:"stop",isSupported:r=>N1(r,wn),isDisabled:r=>cu(r)},{icon:"mdi:target-variant",serviceName:"clean_spot",command:"clean_spot",isSupported:r=>N1(r,En),isDisabled:()=>!1},{icon:"mdi:map-marker",serviceName:"locate",command:"locate",isSupported:r=>N1(r,On),isDisabled:r=>Xt(r)},{icon:"mdi:home-map-marker",serviceName:"return_to_base",command:"return_home",isSupported:r=>N1(r,kn),isDisabled:()=>!1}],D3=class extends j{constructor(){super(...arguments);this.fill=!1}callService(t){t.stopPropagation();let C=t.target.entry;this.hass.callService("vacuum",C.serviceName,{entity_id:this.entity.entity_id})}render(){let t=v1(this.hass);return c`
      <island-button-group .fill=${this.fill} ?rtl=${t}>
        ${aa.filter(C=>du(this.entity,C,this.commands)).map(C=>c`
            <island-button
              .entry=${C}
              .disabled=${!E1(this.entity)||C.isDisabled(this.entity)}
              @click=${this.callService}
            >
              <ha-icon .icon=${C.icon}></ha-icon>
            </island-button>
          `)}
      </island-button-group>
    `}};s([k({attribute:!1})],D3.prototype,"hass",2),s([k({attribute:!1})],D3.prototype,"entity",2),s([k({attribute:!1})],D3.prototype,"commands",2),s([k({type:Boolean})],D3.prototype,"fill",2),D3=s([w("island-vacuum-commands-control")],D3);c2({type:e8,name:"Animal Island Vacuum Card",description:"Card for vacuum entity"});var Qt=class extends g2{static async getConfigElement(){return await Promise.resolve().then(()=>(gu(),vu)),document.createElement(Yt)}static async getStubConfig(e){let C=Object.keys(e.states).filter(i=>qt.includes(i.split(".")[0]));return{type:`custom:${e8}`,entity:C[0]}}get hasControls(){return!this._stateObj||!this._config?!1:uu(this._stateObj,this._config.commands??[])}_handleAction(e){F1(this,this.hass,this._config,e.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return x;let e=this._stateObj;if(!e)return this.renderNotFound(this._config);let t=h2(this.hass,e,this._config.name),C=this._config.icon,i=V2(this._config),o=E2(e,i.icon_type),H=v1(this.hass),V=this._config?.commands??[];return c`
      <ha-card
        class=${_1({"fill-container":i.fill_container})}
      >
        <island-card .appearance=${i} ?rtl=${H}>
          <island-state-item
            ?rtl=${H}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
          >
            ${o?this.renderPicture(o):this.renderIcon(e,C)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,t)};
          </island-state-item>
          ${mu(e,V)?c`
                <div class="actions" ?rtl=${H}>
                  <island-vacuum-commands-control
                    .hass=${this.hass}
                    .entity=${e}
                    .commands=${V}
                    .fill=${i.layout!=="horizontal"}
                  >
                  </island-vacuum-commands-control>
                </div>
              `:x}
        </island-card>
      </ha-card>
    `}renderIcon(e,t){return c`
      <island-shape-icon
        slot="icon"
        class=${_1({returning:Xt(e)&&!!this._config?.icon_animation,cleaning:t8(e)&&!!this._config?.icon_animation})}
        style=${O1({})}
        .disabled=${!P1(e)}
      >
        <island-state-icon
          .hass=${this.hass}
          .stateObj=${e}
          .icon=${t}
        ></island-state-icon
      ></island-shape-icon>
    `}static get styles(){return[[super.styles,x2,P`
        island-state-item {
          cursor: pointer;
        }
        island-shape-icon {
          --icon-color: rgb(var(--rgb-state-vacuum));
          --shape-color: rgba(var(--rgb-state-vacuum), 0.2);
        }
        .cleaning island-state-icon {
          animation: 5s infinite linear cleaning;
        }
        .cleaning island-state-icon {
          animation: 2s infinite linear returning;
        }
        island-vacuum-commands-control {
          flex: 1;
        }
      `],Q("src/cards/vacuum-card/vacuum-card.ts")]}};Qt=s([w(e8)],Qt);k1();e1();L1();_2();Ft();B2();var ku=P4(m7(),1);c1();YH();var NS={url:"https://github.com/piitaya/lovelace-mushroom"};function xu(r){let e=window;e.customBadges=e.customBadges||[];let t=r.type.replace("-badge","").replace("island-","");e.customBadges.push({...r,preview:!0,documentationURL:`${NS.url}/blob/v5.2.3/docs/badges/${t}.md`})}n6();n4();u7();var na=new c0(1e3);xu({type:"island-template-badge",name:"Animal Island Template",description:"Build your own badge using templates"});var La=["icon","color","label","content","picture"],N3=class extends j{constructor(){super(...arguments);this._unsubRenderTemplates=new Map}static async getConfigElement(){return await Promise.resolve().then(()=>(wu(),Zu)),document.createElement("island-template-badge-editor")}static async getStubConfig(t){return{type:"custom:island-template-badge",content:"Hello",icon:"mdi:mushroom",color:"red"}}connectedCallback(){super.connectedCallback(),this._tryConnect()}disconnectedCallback(){if(super.disconnectedCallback(),this._tryDisconnect(),this._config&&this._templateResults){let t=this._computeCacheKey();na.set(t,this._templateResults)}}_computeCacheKey(){return(0,ku.default)(this._config)}willUpdate(t){if(this.hass?.themes?.darkMode?this.setAttribute("data-island-theme","dark"):this.setAttribute("data-island-theme","light"),super.willUpdate(t),!!this._config&&!this._templateResults){let C=this._computeCacheKey();na.has(C)?this._templateResults=na.get(C):this._templateResults={}}}updated(t){super.updated(t),!(!this._config||!this.hass)&&this._tryConnect()}async _tryConnect(){La.forEach(t=>{this._tryConnectKey(t)})}async _tryConnectKey(t){if(!(this._unsubRenderTemplates.get(t)!==void 0||!this.hass||!this._config||!this.isTemplate(t)))try{let C=T0(this.hass.connection,i=>{this._templateResults={...this._templateResults,[t]:i}},{template:this._config[t]??"",entity_ids:this._config.entity_id,variables:{config:this._config,user:this.hass.user.name,entity:this._config.entity},strict:!0});this._unsubRenderTemplates.set(t,C),await C}catch{let i={result:this._config[t]??"",listeners:{all:!1,domains:[],entities:[],time:!1}};this._templateResults={...this._templateResults,[t]:i},this._unsubRenderTemplates.delete(t)}}async _tryDisconnect(){La.forEach(t=>{this._tryDisconnectKey(t)})}async _tryDisconnectKey(t){let C=this._unsubRenderTemplates.get(t);if(C){this._unsubRenderTemplates.delete(t);try{await(await C)()}catch(i){if(!(i.code==="not_found"||i.code==="template_error"))throw i}}}setConfig(t){La.forEach(C=>{(this._config?.[C]!==t[C]||this._config?.entity!=t.entity)&&this._tryDisconnectKey(C)}),this._config={tap_action:{action:"none"},...t}}get hasAction(){return!this._config?.tap_action||h1(this._config?.tap_action)||h1(this._config?.hold_action)||h1(this._config?.double_tap_action)}render(){if(!this._config||!this.hass)return x;let t=this.getValue("icon"),C=this.getValue("color"),i=this.getValue("content"),o=this.getValue("label"),H=this.getValue("picture"),V=!!i,n=!!t||!!H,L={};C&&(L["--badge-color"]=X6(C));let M=S3(t);return c`
      <div
        style=${O1(L)}
        class="badge ${_1({"no-info":!V,"no-icon":!n})}"
        @action=${this._handleAction}
        .actionHandler=${R1({hasHold:h1(this._config.hold_action),hasDoubleClick:h1(this._config.double_tap_action)})}
        role=${H0(this.hasAction?"button":void 0)}
        tabindex=${H0(this.hasAction?"0":void 0)}
      >
        <ha-ripple .disabled=${!this.hasAction}></ha-ripple>
        ${H?c`<img src=${H} aria-hidden="true" />`:M||(t?c`
                  <island-state-icon
                    .hass=${this.hass}
                    .icon=${t}
                  ></island-state-icon>
                `:x)}
        ${i?c`
              <span class="info">
                ${o?c`<span class="label">${o}</span>`:x}
                <span class="content">${i}</span>
              </span>
            `:x}
      </div>
    `}_handleAction(t){F1(this,this.hass,this._config,t.detail.action)}isTemplate(t){return this._config?.[t]?.includes("{")}getValue(t){return this.isTemplate(t)?this._templateResults?.[t]?.result?.toString():this._config?.[t]}static get styles(){return[P`
      :host {
        -webkit-tap-highlight-color: transparent;
      }
      .badge {
        position: relative;
        --ha-ripple-color: var(--badge-color);
        --ha-ripple-hover-opacity: 0.04;
        --ha-ripple-pressed-opacity: 0.12;
        transition:
          box-shadow 180ms ease-in-out,
          border-color 180ms ease-in-out;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 8px;
        height: var(--ha-badge-size, 36px);
        min-width: var(--ha-badge-size, 36px);
        padding: 0px 8px;
        box-sizing: border-box;
        width: auto;
        border-radius: var(
          --ha-badge-border-radius,
          calc(var(--ha-badge-size, 36px) / 2)
        );
        background: var(
          --ha-card-background,
          var(--card-background-color, white)
        );
        -webkit-backdrop-filter: var(--ha-card-backdrop-filter, none);
        backdrop-filter: var(--ha-card-backdrop-filter, none);
        border-width: var(--ha-card-border-width, 1px);
        box-shadow: var(--ha-card-box-shadow, none);
        border-style: solid;
        border-color: var(
          --ha-card-border-color,
          var(--divider-color, #e0e0e0)
        );
        --mdc-icon-size: 18px;
        text-align: center;
      }
      .badge:focus-visible {
        --shadow-default: var(--ha-card-box-shadow, 0 0 0 0 transparent);
        --shadow-focus: 0 0 0 1px var(--badge-color);
        border-color: var(--badge-color);
        box-shadow: var(--shadow-default), var(--shadow-focus);
      }
      button,
      [role="button"] {
        cursor: pointer;
      }
      button:focus,
      [role="button"]:focus {
        outline: none;
      }
      .info {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        padding-right: 4px;
        padding-inline-end: 4px;
        padding-inline-start: initial;
      }
      .label {
        font-size: 10px;
        font-style: normal;
        font-weight: 500;
        line-height: 10px;
        letter-spacing: 0.1px;
        color: var(--secondary-text-color);
      }
      .content {
        font-size: 12px;
        font-style: normal;
        font-weight: 500;
        line-height: 16px;
        letter-spacing: 0.1px;
        color: var(--primary-text-color);
      }
      svg {
        width: var(--mdc-icon-size);
        height: var(--mdc-icon-size);
        display: flex;
      }
      island-state-icon {
        color: var(--badge-color);
        line-height: 0;
      }
      img {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        object-fit: cover;
        overflow: hidden;
      }
      .badge.no-info {
        padding: 0;
      }
      .badge:not(.no-icon):not(.no-info) img {
        margin-left: -6px;
        margin-inline-start: -6px;
        margin-inline-end: initial;
      }
      .badge.no-icon .info {
        padding-right: 4px;
        padding-left: 4px;
        padding-inline-end: 4px;
        padding-inline-start: 4px;
      }
      ${N0}
    `,Q("src/badges/template/template-badge.ts")]}};s([k({attribute:!1})],N3.prototype,"hass",2),s([z()],N3.prototype,"_config",2),s([z()],N3.prototype,"_templateResults",2),s([z()],N3.prototype,"_unsubRenderTemplates",2),N3=s([w("island-template-badge")],N3);console.info(`%cAnimal Island (Mushroom fork) - ${dV}`,"color: #ef5350; font-weight: 700;");
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
lit-html/directive.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directives/unsafe-html.js:
lit-html/directives/unsafe-svg.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
lit-html/directives/keyed.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
lit-html/directives/style-map.js:
lit-html/directives/guard.js:
lit-html/directives/if-defined.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

sortablejs/modular/sortable.core.esm.js:
  (**!
   * Sortable 1.15.7
   * @author	RubaXa   <trash@rubaxa.org>
   * @author	owenm    <owen23355@gmail.com>
   * @license MIT
   *)

hammerjs/hammer.js:
  (*! Hammer.JS - v2.0.7 - 2016-04-22
   * http://hammerjs.github.io/
   *
   * Copyright (c) 2016 Jorik Tangelder;
   * Licensed under the MIT license *)
*/

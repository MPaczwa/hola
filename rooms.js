'use strict';

// Coordinates link the objects in each elevation to their existing dictionary cards.
const HOUSE_TOPIC = 't-dom-i-wyposażenie';
const HOUSE_GROUPS = {
  rooms: {name:'Pomieszczenia', words:['la casa','la habitación','la cocina','el dormitorio','el estudio','la terraza','el cuarto de baño','el salón']},
  furniture: {name:'Meble', words:['el mueble','el sofá','el sillón','la silla','la mesa','la estantería','la cama','la mesilla de noche','el armario']},
  living: {
    name:'Salon', es:'el salón',
    objects:[['el sofá',156,110],['el sillón',271,117],['la mesa',198,144],['la estantería',50,57]],
    drawing:`<g class="wood"><rect x="22" y="33" width="57" height="106" rx="3"/><path d="M22 64h57M22 98h57M31 40v23m7-21v21m6-20 8 20m8 7v26m6-27v27"/></g>
      <rect class="paper" x="125" y="30" width="60" height="36" rx="2"/><path d="m134 58 13-16 9 10 8-7 12 13"/>
      <g class="fabric"><rect x="99" y="86" width="115" height="49" rx="11"/><rect x="90" y="101" width="14" height="38" rx="6"/><rect x="210" y="101" width="14" height="38" rx="6"/><rect x="103" y="116" width="108" height="23" rx="5"/><path d="M155 88v27M99 139v7m117-7v7"/></g>
      <g class="paper"><rect x="250" y="92" width="47" height="40" rx="10"/><path d="M245 110q5-6 10 0v12h34v-12q5-6 10 0v28h-54zM250 138v7m43-7v7"/></g>
      <g class="wood"><ellipse cx="198" cy="145" rx="36" ry="6"/><path d="m173 150-3 13m53-13 3 13"/></g>`
  },
  kitchen: {
    name:'Kuchnia', es:'la cocina',
    objects:[['el fregadero',72,80],['el horno',132,118],['el lavavajillas',194,106],['la nevera',267,67]],
    drawing:`<g class="paper"><rect x="30" y="26" width="109" height="37" rx="2"/><path d="M84 26v37m-9-9h4m10 0h4"/></g>
      <g class="wood"><rect x="30" y="86" width="195" height="59" rx="2"/><path d="M97 86v59m67-59v59M36 101h55"/></g>
      <path class="paper" d="M25 82h204v7H25z"/><path d="M47 81h38m-27-1V70q0-12 12-10v7"/>
      <g class="paper"><rect x="105" y="93" width="52" height="46" rx="2"/><rect class="glass" x="111" y="105" width="40" height="27" rx="3"/><path d="M114 99h6m22 0h6"/></g>
      <rect class="fabric" x="168" y="92" width="53" height="48" rx="2"/><path d="M176 99h36"/>
      <g class="paper"><rect x="236" y="26" width="61" height="119" rx="5"/><path d="M236 100h61m-51-36v21m0 22v13"/></g>`
  },
  bedroom: {
    name:'Sypialnia', es:'el dormitorio',
    objects:[['la cama',125,114],['la mesilla de noche',40,125],['el armario',262,73],['la lámpara',41,77]],
    drawing:`<g class="wood"><rect x="223" y="30" width="79" height="115" rx="3"/><path d="M263 31v113m-7-65v14m14-14v14"/></g>
      <rect class="paper" x="97" y="35" width="69" height="32"/><path d="M132 35v32m-35-16h69"/>
      <g class="wood"><rect x="69" y="81" width="132" height="55" rx="7"/><path d="M69 135v13m132-13v13"/></g>
      <g class="paper"><rect x="78" y="89" width="50" height="19" rx="7"/><rect x="139" y="89" width="50" height="19" rx="7"/></g>
      <rect class="fabric" x="65" y="105" width="141" height="32" rx="6"/><path d="M66 115h139"/>
      <g class="wood"><rect x="20" y="112" width="39" height="28" rx="2"/><path d="M24 140v6m31-6v6m-20-26h9"/></g>
      <path class="paper" d="M32 73h17l6 17H26z"/><path d="M41 90v20m-8 0h16"/>`
  },
  bath: {
    name:'Łazienka', es:'el cuarto de baño',
    objects:[['el espejo',63,44],['el lavabo',63,98],['la bañera',169,123],['la ducha',194,54],['el inodoro',269,119],['la lavadora',259,79]],
    drawing:`<rect class="glass" x="37" y="24" width="54" height="49" rx="14"/><path d="m47 52 13-15m-7 23 14-16"/>
      <path class="paper" d="M27 89h73q-6 24-37 24T27 89z"/><path d="M62 88v-8h8m-7 34v30"/>
      <path class="fabric" d="M112 108h109l-9 24q-2 8-12 8h-69q-9 0-12-9z"/><rect class="paper" x="108" y="102" width="116" height="8" rx="4"/><path d="m127 140-3 6m80-6 3 6"/>
      <path d="M211 100V50q0-12-13-12h-4"/><path class="paper" d="M184 49q9-17 19 0z"/><path stroke-dasharray="2 5" d="m186 55-4 22m13-22v23m6-22 4 21"/>
      <rect class="paper" x="235" y="56" width="43" height="45" rx="3"/><circle class="glass" cx="257" cy="82" r="13"/><path d="M240 63h15m13 0h4"/>
      <path class="paper" d="M290 93h15v29h-15zM252 117h49q0 12-15 17l5 11h-25l5-12q-14-3-19-16z"/>`
  }
};

function roomDiagram(group, labels) {
  const marks = labels ? group.objects.map(([word,x,y],i) =>
    `<g class="room-pin" transform="translate(${x} ${y})"><circle r="9"/><text y="3.8">${i+1}</text></g>`).join('') : '';
  return `<svg class="room-art" viewBox="0 0 328 171" aria-hidden="true" focusable="false">
    <path class="room-floor" d="M12 144h304l10 23H2z"/>
    <g class="room-lines"><path class="room-wall" d="M12 145V17q0-8 8-8h288q8 0 8 8v128z"/>${group.drawing}</g>${marks}</svg>`;
}

import {mapLocationIcon} from './components/aura/map-location-icon.js';

// The prototype's permission sheet uses a demo location in Amsterdam.
const layers=new WeakMap();
export function showLocation(L,map,point,button){
 layers.get(map)?.remove();
 const group=L.layerGroup([
  L.circleMarker(point,{radius:28,stroke:false,fillColor:'#ff6c53',fillOpacity:.18,interactive:false}),
  L.circleMarker(point,{radius:9,color:'#fff',weight:3,fillColor:'#ff6c53',fillOpacity:1,interactive:false})
 ]).addTo(map);layers.set(map,group);map.setView(point,16);
 button.innerHTML=mapLocationIcon(true);
}

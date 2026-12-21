import {centerNavigationTitle} from './top-bar.js'

// The photo toolbar becomes the standard page header after its title scrolls away.
export function bindRestaurantHeader(page){
 const scroll=page.querySelector(".restaurant-detail-scroll"),header=page.querySelector(".restaurant-scroll-header"),name=page.querySelector(".restaurant-detail-name");
 const toolbar=header.querySelector('.restaurant-detail-toolbar'),title=toolbar.querySelector('.restaurant-header-title')
 const sync=()=>{
  const docked=name.getBoundingClientRect().bottom<=header.getBoundingClientRect().bottom;
  page.classList.toggle("restaurant-header-docked",docked);
  title.hidden=!docked;
  if(docked)centerNavigationTitle(toolbar,title);
  header.querySelector(".status").dataset.tone=docked?"dark":"light";
 };
 scroll.addEventListener("scroll",sync,{passive:true});
 const observer=new ResizeObserver(()=>{if(page.isConnected)sync();else observer.disconnect()});
 observer.observe(page);requestAnimationFrame(sync);
}

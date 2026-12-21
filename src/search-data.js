import {amsterdamTimestamp,floorTables,tableOccupied} from './booking-model.js';
import {restaurantUnavailable} from './live-conditions.js';
// Demonstration restaurants, not live availability or actual venue locations.
export const searchDetails = [
  {lat:52.3675,lng:4.9005,type:'Restaurant',area:'Center',features:['Pet friendly','Terrace'],hours:[12,23],breaks:false,days:[0,1]},
  {lat:52.3677,lng:4.9008,type:'Restaurant',area:'Center',features:['Terrace'],hours:[10,24],breaks:false,days:[0,1]},
  {lat:52.3657,lng:4.9047,type:'Restaurant',area:'East',features:['Pet friendly','Accessible'],hours:[12,23],breaks:true,days:[0,1]},
  {lat:52.3698,lng:4.9096,type:'Restaurant',area:'East',features:['Terrace','Accessible'],hours:[10,22],breaks:false,days:[0]},
  {lat:52.372,lng:4.8956,type:'Restaurant',area:'Center',features:['Accessible'],hours:[17,24],breaks:false,days:[0,1]},
  {lat:52.3655,lng:4.905,type:'Cafe',area:'East',features:['Pet friendly','Terrace'],hours:[8,17],breaks:false,days:[0,1]},
  {lat:52.3638,lng:4.8966,type:'Bar',area:'South',features:['Terrace'],hours:[16,26],breaks:false,days:[1]},
  {lat:52.3639,lng:4.897,type:'Restaurant',area:'South',features:['Pet friendly','Accessible'],hours:[12,24],breaks:true,days:[0,1]}
];
export const filterSelection=value=>[...new Set((Array.isArray(value)?value:String(value||'').split('|')).map(v=>String(v).trim()).filter(Boolean))];
export const popularRestaurantIds=[6,0,4,2];
const ratingValue=restaurant=>Number(String(restaurant.rating).replace(',','.'));
export function sortRestaurantIds(ids,restaurants,sort){
  if(sort==='saved')return ids;
  if(sort==='price')return [...ids].sort((a,b)=>restaurants[a].price-restaurants[b].price);
  if(sort==='price-high')return [...ids].sort((a,b)=>restaurants[b].price-restaurants[a].price);
  if(sort==='rating')return [...ids].sort((a,b)=>ratingValue(restaurants[b])-ratingValue(restaurants[a]));
  if(sort==='rating-low')return [...ids].sort((a,b)=>ratingValue(restaurants[a])-ratingValue(restaurants[b]));
  const available=new Set(ids);
  return [...popularRestaurantIds.filter(id=>available.has(id)),...ids.filter(id=>!popularRestaurantIds.includes(id))];
}
export const defaultFilters=()=>({min:'',max:'',cuisine:[],feature:[],area:[],rating:0,open:false,continuous:false,late:false,only:false,tomorrow:false});
export function matchingIds(ids,restaurants,filters,query='',now=new Date()){
  const cuisines=filterSelection(filters.cuisine);
  const features=filterSelection(filters.feature);
  const areas=filterSelection(filters.area);
  const time=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',hour:'2-digit',hourCycle:'h23'}).format(now));
  return ids.filter(i=>{
    const r=restaurants[i],d=searchDetails[i];
    const open=time>=d.hours[0]&&time<d.hours[1] || d.hours[1]>24&&time<d.hours[1]-24;
    return (!query.trim()||r.name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
      &&(filters.min===''||r.price>=Number(filters.min))&&(filters.max===''||r.price<=Number(filters.max))
      &&(!cuisines.length||cuisines.some(cuisine=>r.cuisine.toLowerCase().includes(cuisine.toLowerCase())))
      &&(!features.length||features.some(feature=>d.features.includes(feature)))
      &&(!areas.length||areas.includes(d.area))
      &&ratingValue(r)>=filters.rating&&(!filters.open||open)
      &&(!filters.continuous||!d.breaks)&&(!filters.late||d.hours[1]>=24)
      &&(!filters.only||d.type==='Restaurant')&&(!filters.tomorrow||d.days.includes(1));
  });
}

export const cityCenters = {
  Alkmaar:[52.63,4.75],Almere:[52.35,5.26],Amersfoort:[52.16,5.39],Amstelveen:[52.30,4.86],Amsterdam:[52.3675,4.902],Apeldoorn:[52.21,5.97],Arnhem:[51.98,5.91],Assen:[52.99,6.56],Breda:[51.59,4.78],Delft:[52.01,4.36],'Den Bosch':[51.69,5.30],'Den Haag':[52.08,4.30],Deventer:[52.25,6.16],Dordrecht:[51.81,4.67],Ede:[52.04,5.66],Eindhoven:[51.44,5.48],Enschede:[52.22,6.90],Gouda:[52.01,4.71],Groningen:[53.22,6.57],Haarlem:[52.38,4.64],Heerlen:[50.89,5.98],Helmond:[51.48,5.66],Hengelo:[52.27,6.79],Hilversum:[52.23,5.18],Hoorn:[52.64,5.06],Huizen:[52.30,5.24],Leeuwarden:[53.20,5.80],Leiden:[52.16,4.49],Lelystad:[52.52,5.47],Maastricht:[50.85,5.69],Nijmegen:[51.84,5.86],Rotterdam:[51.92,4.48],Schiedam:[51.92,4.40],Tilburg:[51.56,5.09],Utrecht:[52.09,5.12],Venlo:[51.37,6.17],Zaandam:[52.44,4.82],Zeist:[52.09,5.23],Zoetermeer:[52.06,4.49],Zwolle:[52.51,6.09]
};

// Reuse the fictional venues around each selected city; these are demo locations.
export function searchLocation(id,city='Amsterdam'){
  const location=searchDetails[id],center=cityCenters[city]||cityCenters.Amsterdam;
  return {...location,lat:center[0]+location.lat-cityCenters.Amsterdam[0],lng:center[1]+location.lng-cityCenters.Amsterdam[1]};
}

export function bookableForVisit(venue,id,visit,bookings,now=new Date()){
  const location=searchDetails[id];
  // The prototype supplies demo availability for every city and future time.
  // Feed time chips and descriptive hours are not a live availability calendar.
  if (!location || !cityCenters[visit.city] || restaurantUnavailable(venue)) return false;
  const at=amsterdamTimestamp(visit.date,visit.time);
  if (!Number.isFinite(at) || at<=now.getTime()) return false;
  return floorTables.some(table=>table.seats>=visit.guests && !tableOccupied(bookings,id,table.id,at,now.getTime()));
}

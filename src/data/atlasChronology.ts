import { atlasObjects } from "./mathAtlas";

/** Dates are sort keys, not claims of exact discovery. Century labels retain their uncertainty. */
export function chronologyYear(date:string):number|null {
  const century=date.match(/^(Early )?(\d+)(?:st|nd|rd|th) century$/i);
  if(century)return (Number(century[2])-1)*100+1;
  const year=date.match(/^(?:c\. )?(\d{1,4})(?: (BCE|CE))?$/i);
  if(!year)return null;
  const n=Number(year[1]);return year[2]?.toUpperCase()==="BCE"?-n:n;
}
export const chronology = atlasObjects.flatMap(object=>object.history.flatMap((event,i)=>{
  const year=chronologyYear(event.date);
  return year===null?[]:[{id:object.id+":"+i,object,event,year}];
})).sort((a,b)=>a.year-b.year||a.id.localeCompare(b.id));
export const chronologyYears=[...new Set(chronology.map(e=>e.year))];
export const undatedObjects=atlasObjects.filter(o=>!chronology.some(e=>e.object.id===o.id));
export function milestonesThrough(year:number){return chronology.filter(e=>e.year<=year);}

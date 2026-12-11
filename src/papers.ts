import bondUrl from './assets/pcce-bond.jpg?url';
import type { WritingLine } from './model';

/** PCCE bond paper: a flattened scan (1240 × 1755 px) with 30 evenly spaced writing rows. Row 30 sits on the bottom border. */
export const BOND={
  id:'pcce-bond',name:'PCCE bond',url:bondUrl,pageWidth:595,pageHeight:842,left:113/1240,right:1107/1240,
  rows:[0.15644,0.18383,0.21121,0.23859,0.26598,0.29336,0.32074,0.34813,0.3755,0.40289,0.43027,0.45765,0.48504,0.51242,0.5398,0.56719,0.59457,0.62195,0.64933,0.67672,0.7041,0.73148,0.75887,0.78625,0.81363,0.84101,0.8684,0.89578,0.92316,0.94758],
};

export function bondLines(old:WritingLine[]):WritingLine[]{
  const x=BOND.left+.005;
  return BOND.rows.map((baselineY,i)=>({id:old[i]?.id??crypto.randomUUID(),text:old[i]?.text??'',x,width:BOND.right-x,baselineY}));
}

let measureCtx:CanvasRenderingContext2D|null=null;
/** If the text is wider than the row, returns the last word so it can move to the next row. */
export function overflowCarry(text:string,size:number,font:string,avail:number):string|null{
  measureCtx??=document.createElement('canvas').getContext('2d');if(!measureCtx)return null;
  measureCtx.font=`${size}px "${font}", cursive`;const t=text.trimEnd();
  if(measureCtx.measureText(t).width<=avail)return null;
  const cut=t.lastIndexOf(' ');return cut>0?t.slice(cut+1):null;
}

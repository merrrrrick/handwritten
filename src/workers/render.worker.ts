import { renderPage } from '../renderer';
import type { DocumentPage, InklineDocument } from '../model';
type Message={id:number;doc:InklineDocument;page:DocumentPage;width:number;height:number};
self.onmessage=async(event:MessageEvent<Message>)=>{const {id,doc,page,width,height}=event.data;try{const canvas=await renderPage(doc,page,{width,height,quality:'full'});const blob=await canvas.convertToBlob({type:'image/png'});self.postMessage({id,blob})}catch(error){self.postMessage({id,error:error instanceof Error?error.message:'Render failed'})}};

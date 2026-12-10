import { z } from 'zod';

export const WritingStyleSchema = z.object({
  fontId: z.string(), fontSize: z.number().min(8).max(80), color: z.string(),
  messiness: z.number().min(0).max(1), ink: z.enum(['ballpoint','gel','fountain','pencil','marker']),
  alignment: z.enum(['left','justify','right']),
});
export const WritingLineSchema = z.object({ id: z.string(), text: z.string(), x: z.number().min(0).max(1), baselineY: z.number().min(0).max(1), width: z.number().min(0).max(1), confidence: z.number().min(0).max(1).optional(), indent: z.number().min(0).max(1).optional() });
export const PageSchema = z.object({ id: z.string(), source: z.enum(['preset','scan']), presetId: z.string().optional(), paperId: z.string().optional(), paperName: z.string().optional(), scanAssetId: z.string().optional(), imageData: z.string().optional(), width: z.number().positive(), height: z.number().positive(), orientation: z.enum(['portrait','landscape']), lines: z.array(WritingLineSchema), style: WritingStyleSchema });
export const InklineDocumentSchema = z.object({ schemaVersion: z.literal(1), id: z.string(), title: z.string(), seed: z.number().int(), activePageId: z.string(), pages: z.array(PageSchema).min(1), assets: z.record(z.string()).default({}) });
export type WritingStyle = z.infer<typeof WritingStyleSchema>;
export type WritingLine = z.infer<typeof WritingLineSchema>;
export type DocumentPage = z.infer<typeof PageSchema>;
export type InklineDocument = z.infer<typeof InklineDocumentSchema>;
export const DEFAULT_STYLE: WritingStyle = { fontId:'Kalam', fontSize:21, color:'#273f68', messiness:.24, ink:'ballpoint', alignment:'left' };
export function createPage(paper='ruled'): DocumentPage {
  const width=612, height=792, top=.115, bottom=.09, left=paper==='notebook'?.17:.12, count=24;
  return { id: crypto.randomUUID(), source:'preset', presetId:paper, width, height, orientation:'portrait', style:{...DEFAULT_STYLE}, lines:Array.from({length:count},(_,i)=>({id:crypto.randomUUID(),text:'',x:left,baselineY:top+(height?((1-top-bottom)/(count-1))*i:0),width:1-left-.08})) };
}
export function createPageFromTemplate(template:DocumentPage):DocumentPage{return{...template,id:crypto.randomUUID(),source:'preset',presetId:template.paperId?'custom':template.presetId??'ruled',scanAssetId:undefined,imageData:undefined,paperId:template.paperId,paperName:template.paperName,width:template.width,height:template.height,orientation:template.orientation,style:{...template.style},lines:template.lines.map(line=>({...line,id:crypto.randomUUID(),text:'',confidence:undefined}))}}
export function createDocument(): InklineDocument { const page=createPage(); return {schemaVersion:1,id:crypto.randomUUID(),title:'Untitled page',seed:Math.floor(Math.random()*0x7fffffff),activePageId:page.id,pages:[page],assets:{}}; }

export function migrateDocument(value: unknown): InklineDocument {
  const record=value as Record<string, unknown>;
  if (record && record.schemaVersion === undefined && Array.isArray(record.pages)) return InklineDocumentSchema.parse({...record,schemaVersion:1,assets:record.assets??{}});
  return InklineDocumentSchema.parse(value);
}

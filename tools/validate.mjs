import parser from '@apidevtools/swagger-parser';
const contract=await parser.validate(new URL('../spec/openapi.yaml',import.meta.url).pathname);
const names=new Set();
for(const [path,item] of Object.entries(contract.paths))for(const [method,operation] of Object.entries(item)){
 if(!['get','post','patch','delete','put'].includes(method))continue;
 if(!operation.operationId||names.has(operation.operationId))throw Error('Missing/duplicate operation identity');
 names.add(operation.operationId);
 const anonymous=(path==='/health'&&method==='get')||(path==='/events'&&method==='post')||(['/directory','/directory/{slug}','/directory/{slug}/availability','/directory/{slug}/availability/{slotId}','/directory/{slug}/queue'].includes(path)&&method==='get');
 if(path==='/integrations/calendly/callback'&&method==='get'){if(JSON.stringify(operation.security)!==JSON.stringify([{CalendlyBrowserBinding:[]}]))throw Error('Callback browser binding required');}
 else if(anonymous){if(!Array.isArray(operation.security)||operation.security.length!==0)throw Error('Public operation must declare anonymous access');}
 else if(!(operation.security||contract.security)?.some(entry=>'FirebaseBearer' in entry))throw Error('Account operation missing authentication');
}
console.log(`Validated Bookwell ${contract.info.version}: ${names.size} operations`);

import SwaggerParser from '@apidevtools/swagger-parser';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

/** OpenAPI owns the package version; update only root metadata, never dependency versions. */
export async function syncVersion(root) {
 const spec=await SwaggerParser.parse(path.join(root,'spec/openapi.yaml'));
 const version=spec.info?.version;
 if(typeof version!=='string'||!/^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/.test(version))throw Error('OpenAPI info.version must be a package version');
 const names=['package.json','package-lock.json','openapitools.json'];
 const values=names.map(name=>JSON.parse(fs.readFileSync(path.join(root,name),'utf8')));
 const [pkg,lock,config]=values;
 if(!lock.packages?.['']||!config['generator-cli']?.generators?.typescript?.additionalProperties||!config['generator-cli']?.generators?.dart?.additionalProperties)throw Error('Unexpected SDK package/generator metadata');
 pkg.version=version;lock.version=version;lock.packages[''].version=version;
 config['generator-cli'].generators.typescript.additionalProperties.npmVersion=version;
 config['generator-cli'].generators.dart.additionalProperties.pubVersion=version;
 for(let i=0;i<names.length;i++)fs.writeFileSync(path.join(root,names[i]),JSON.stringify(values[i],null,2)+'\n');
 return version;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))console.log('Synchronized SDK metadata to OpenAPI '+await syncVersion(path.resolve(fileURLToPath(new URL('..',import.meta.url)))));

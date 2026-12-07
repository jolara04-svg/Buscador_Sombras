// Python/OpenGL y todos los getShadow viven en este unico proceso e hilo.
const fs=require('node:fs');
const path=require('node:path');
const {gunzipSync}=require('node:zlib');
const backend=path.resolve(__dirname,'..');
let addon,graphCache;
const graphPaths={local:'graph.json',campus:'campus-graph.json',madrid:'madrid-graph.json.gz'};
function loadGraph(name,decodeMadridGraph){
  if(graphCache?.name===name)return graphCache.value;
  const filename=path.join(backend,'experiments/shadow-routing/data',graphPaths[name]);
  let contents;
  try{
    contents=fs.readFileSync(filename);
  }catch(error){
    if(name==='madrid'&&error.code==='ENOENT'){
      throw Object.assign(new Error('El servidor no tiene instalada la red peatonal de Madrid.'),{status:503});
    }
    throw error;
  }
  const data=filename.endsWith('.gz')?gunzipSync(contents):contents;
  const parsed=JSON.parse(data.toString('utf8'));
  graphCache={name,value:name==='madrid'?decodeMadridGraph(parsed):parsed};
  return graphCache.value;
}
function hasCoverage(lon,lat){
  const n=65536,x=Math.floor((lon+180)/360*n),y=Math.floor((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*n);
  return coverage.get(x)?.has(y)||false;
}
const manifest=require('../madrid_chunks/manifest.json'),coverage=new Map();
for(const [x,ys] of Object.entries(manifest))coverage.set(Number(x),new Set(ys.filter(y=>fs.existsSync(path.join(backend,'madrid_chunks/16',x,`${y}.glb`))).map(Number)));
const service=Promise.all([
  import('./route-service.mjs'),
  import('../experiments/shadow-routing/madrid-graph-format.mjs'),
]).then(([{createRouteService},{decodeMadridGraph}])=>createRouteService({
  loadGraph:name=>loadGraph(name,decodeMadridGraph),hasCoverage,getAddon(){
  if(!addon){const loaded=require('../shaders/lib/binding.js');loaded.initialize();addon=loaded;}
  return addon;
}}));
process.on('message',async message=>{
  try{process.send({id:message.id,result:await (await service).plan(message.input)});}
  catch(error){process.send({id:message.id,error:error.message,status:error.status});}
});
process.on('disconnect',()=>process.exit(0));

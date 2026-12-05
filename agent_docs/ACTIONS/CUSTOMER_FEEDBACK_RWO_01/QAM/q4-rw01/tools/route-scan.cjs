const fs=require('node:fs');
const path=require('node:path');
const ts=require('./owedbook/node_modules/typescript');
const allowed=new Set(['GET','HEAD','OPTIONS','POST','PUT','DELETE','PATCH','config','generateStaticParams','revalidate','dynamic','dynamicParams','fetchCache','preferredRegion','runtime','maxDuration']);
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(d,x.name)):[path.join(d,x.name)]);
for(const app of ['owedbook','billing']){
 const root=path.join(__dirname,app,'src/app');
 const findings=[];
 const routes=walk(root).filter(p=>/^route\.[cm]?[jt]sx?$/.test(path.basename(p)));
 for(const p of routes){
  const source=ts.createSourceFile(p,fs.readFileSync(p,'utf8'),ts.ScriptTarget.Latest,true);
  for(const node of source.statements){
   const marks=ts.getCombinedModifierFlags(node);
   let names=[];
   if(ts.isExportDeclaration(node)&&!node.isTypeOnly){
    names=node.exportClause&&ts.isNamedExports(node.exportClause)?node.exportClause.elements.filter(x=>!x.isTypeOnly).map(x=>x.name.text):['star export'];
   }else if(ts.isExportAssignment(node)){
    names=['default'];
   }else if(marks&ts.ModifierFlags.Export){
    if(ts.isInterfaceDeclaration(node)||ts.isTypeAliasDeclaration(node))continue;
    if(marks&ts.ModifierFlags.Default)names=['default'];
    else if(ts.isVariableStatement(node))names=node.declarationList.declarations.map(x=>x.name.getText(source));
    else names=[node.name?.getText(source)??'unknown export'];
   }
   for(const name of names.filter(n=>!allowed.has(n)))findings.push({file:path.relative(root,p),name,line:source.getLineAndCharacterOfPosition(node.getStart()).line+1});
  }
 }
 console.log(JSON.stringify({app,routeFiles:routes.length,unexpected:findings}));
}

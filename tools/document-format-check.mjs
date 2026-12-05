// Narrow, read-only reference comparisons. Neither function establishes final document acceptance.
// Pass exact pinned reference bytes or actual native Google Docs readback, not planned requests.
export function checkHtmlReferenceStyles(candidate, reference) {
  const mismatches=[], unknown=[], review=[];
  // A narrow source comparison for the generic, single-style reference shape.
  // Not an HTML/CSS parser, sanitizer or computed-style/render check.
  const sheets=s=>typeof s==="string"?[...s.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)].map(m=>m[1]):[];
  const actual=sheets(candidate), expected=sheets(reference);
  if(expected.length!==1) unknown.push("reference stylesheet unavailable or ambiguous");
  if(typeof candidate!=="string"||!candidate.trim()) unknown.push("candidate unavailable");
  else {
    if(actual.length!==1) mismatches.push("expected exactly one embedded reference stylesheet");
    if(expected.length===1&&actual.length===1&&actual[0]!==expected[0]) mismatches.push("reference stylesheet differs");
    if(/<[^>]+\sstyle\s*=/i.test(candidate)) review.push("inline style attribute: inspect any override");
    if(/<link\b|<script\b|@import\b/i.test(candidate)) review.push("additional linked/script/import content: inspect style and offline implications");
  }
  return {mismatches,unknown,review};
}

export function checkGoogleDocsBaseline(document) {
  const mismatches=[],unknown=[],review=[];
  // Accept raw Docs API tabs or flattened connector tabs; no inference from a title or screenshot.
  const expected={NORMAL_TEXT:[11,"243142",false,0,6],TITLE:[28,"17334D",true,6,6],SUBTITLE:[12,"526375",false,0,10],HEADING_1:[18,"17334D",true,14,6],HEADING_2:[14,"17334D",true,10,6],HEADING_3:[12,"17334D",true,8,4]};
  const tabs=[];
  function visit(t){tabs.push(t.documentTab||t);for(const child of t.childTabs||[])visit(child)}
  if(Array.isArray(document?.tabs)&&document.tabs.length)document.tabs.forEach(visit);
  else if(document?.documentStyle&&document?.namedStyles)tabs.push(document);
  else unknown.push("native document/tab properties unavailable");
  const pt=v=>v?.unit==="PT"?(v.magnitude??0):undefined;
  const color=v=>v?.color?.rgbColor?["red","green","blue"].map(k=>Math.round((v.color.rgbColor[k]??0)*255).toString(16).padStart(2,"0")).join("").toUpperCase():undefined;
  for(const [i,tab] of tabs.entries()){
    const prefix="tab "+(i+1)+": ";
    const check=(name,actual,want,tolerance=0)=>{if(actual===undefined||actual===null)unknown.push(prefix+name);else if(typeof want==="number"?typeof actual!=="number"||!Number.isFinite(actual)||Math.abs(actual-want)>tolerance:actual!==want)mismatches.push(prefix+name)};
    const d=tab.documentStyle||{};
    check("mode",d.documentFormat?.documentMode,"PAGES");
    check("page width",pt(d.pageSize?.width),595.2756,.15);
    check("page height",pt(d.pageSize?.height),841.8898,.15);
    for(const k of ["marginTop","marginBottom","marginLeft","marginRight"])check(k,pt(d[k]),56.6929,.15);
    for(const [kind,[size,ink,bold,above,below]] of Object.entries(expected)){
      const s=tab.namedStyles?.styles?.find(x=>x.namedStyleType===kind);
      if(!s){unknown.push(prefix+kind+" missing");continue}
      const t=s.textStyle||{},p=s.paragraphStyle||{};
      check(kind+" font",t.weightedFontFamily?.fontFamily,"Arial");check(kind+" size",pt(t.fontSize),size,.05);check(kind+" color",color(t.foregroundColor),ink);check(kind+" bold",t.bold,bold);check(kind+" line spacing",p.lineSpacing,130,.05);check(kind+" space above",pt(p.spaceAbove),above,.05);check(kind+" space below",pt(p.spaceBelow),below,.05);check(kind+" alignment",p.alignment,"START");check(kind+" keep with next",p.keepWithNext,kind!=="NORMAL_TEXT");check(kind+" widow/orphan",p.avoidWidowAndOrphan,true);
    }
    if(!Array.isArray(tab.body?.content)){unknown.push(prefix+"body structure unavailable");continue}
    let lastHeading=0,titleCount=0;
    for(const item of tab.body.content){
      const section=item.sectionBreak?.sectionStyle;
      if(section)for(const k of ["marginTop","marginBottom","marginLeft","marginRight","pageSize","flipPageOrientation"]){if(section[k]!==undefined)review.push(prefix+"section page override at "+(item.startIndex??0)+": "+k)}
      const para=item.paragraph;
      if(!para)continue;
      const p=para.paragraphStyle||{},kind=p.namedStyleType;
      const loc=prefix+"paragraph "+(item.startIndex??"?");
      if(kind==="TITLE")titleCount++;
      if(/^HEADING_[1-6]$/.test(kind||"")){const level=Number(kind.slice(-1));if(level>lastHeading+1)review.push(loc+" skipped heading level");lastHeading=level}
      const spec=expected[kind];
      if(!spec)continue;
      const [size,ink,bold,above,below]=spec;
      for(const run of para.elements||[]){
        const t=run.textRun?.textStyle;
        if(!t||!run.textRun?.content?.trim())continue;
        const drift=(t.fontSize!==undefined&&pt(t.fontSize)!==size)||(t.weightedFontFamily?.fontFamily!==undefined&&t.weightedFontFamily.fontFamily!=="Arial")||(t.foregroundColor!==undefined&&color(t.foregroundColor)!==ink);
        if(drift){const label=loc+" direct text-style override";if(kind==="NORMAL_TEXT")review.push(label);else mismatches.push(label)}
        if(kind!=="NORMAL_TEXT"&&t.bold!==undefined&&t.bold!==bold)mismatches.push(loc+" direct weight override");
      }
      if(p.lineSpacing!==undefined&&p.lineSpacing!==130) (kind==="NORMAL_TEXT"?review:mismatches).push(loc+" direct line spacing override");
      if(kind!=="NORMAL_TEXT"&&p.keepWithNext===false)mismatches.push(loc+" heading keep-with-next disabled");
    }
    if(titleCount>1)review.push(prefix+"multiple native Title paragraphs");
  }
  return {mismatches:[...new Set(mismatches)],unknown:[...new Set(unknown)],review:[...new Set(review)]};
}

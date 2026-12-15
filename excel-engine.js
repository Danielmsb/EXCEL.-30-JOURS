'use strict';
(function(global){
  function colToIdx(col){
    let n=0;
    for(let i=0;i<col.length;i++) n=n*26+(col.charCodeAt(i)-64);
    return n-1;
  }
  function parseRef(ref){
    const m=String(ref).trim().toUpperCase().match(/^\$?([A-Z]+)\$?(\d+)$/);
    if(!m) return null;
    return {c:colToIdx(m[1]), r:parseInt(m[2],10)-1};
  }
  function toNum(v){
    if(typeof v==='number') return v;
    if(typeof v==='boolean') return v?1:0;
    if(v===null||v===undefined||v==='') return 0;
    const n=Number(String(v).replace(/\s/g,'').replace(',','.'));
    return isNaN(n)?NaN:n;
  }
  function isNumeric(v){
    if(typeof v==='number') return !isNaN(v);
    if(typeof v==='string'&&v.trim()!==''){
      return !isNaN(Number(v.trim().replace(',','.')));
    }
    return false;
  }
  function parseDateVal(v){
    if(v instanceof Date) return v;
    if(typeof v==='string'){
      const m=v.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if(m) return new Date(+m[1],+m[2]-1,+m[3]);
      const fr=v.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
      if(fr) return new Date(+fr[3],+fr[2]-1,+fr[1]);
    }
    return null;
  }
  function fmtDate(d){
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }
  function matchCrit(val, crit){
    const cs=String(crit);
    const m=cs.match(/^(<=|>=|<>|<|>|=)(.*)$/);
    if(m){
      const op=m[1], rhs=m[2].trim();
      const nv=toNum(val), nr=toNum(rhs);
      if(!isNaN(nv)&&!isNaN(nr)&&rhs!==''){
        if(op==='=') return nv===nr;
        if(op==='<>') return nv!==nr;
        if(op==='>') return nv>nr;
        if(op==='<') return nv<nr;
        if(op==='>=') return nv>=nr;
        if(op==='<=') return nv<=nr;
      }
      const sv=String(val??'').toLowerCase(), sr=rhs.toLowerCase();
      if(op==='=') return sv===sr;
      if(op==='<>') return sv!==sr;
      return false;
    }
    if(isNumeric(val)&&isNumeric(cs)) return toNum(val)===toNum(cs);
    return String(val??'').toLowerCase()===cs.toLowerCase();
  }

  // Tokenizer for Excel formulas
  function tokenize(expr){
    const tokens=[];
    let i=0;
    while(i<expr.length){
      const ch=expr[i];
      if(/\s/.test(ch)){i++;continue;}
      if(ch==='"'||ch==="'"){
        const q=ch; let s=''; i++;
        while(i<expr.length){
          if(expr[i]===q){if(expr[i+1]===q){s+=q;i+=2;continue;}i++;break;}
          s+=expr[i++];
        }
        tokens.push({t:'str',v:s});continue;
      }
      if(/\d/.test(ch)||(ch==='.'&&/\d/.test(expr[i+1]||''))){
        let s='';
        while(i<expr.length&&/[\d.]/.test(expr[i])) s+=expr[i++];
        tokens.push({t:'num',v:parseFloat(s)});continue;
      }
      if(expr.slice(i,i+2)==='<='||expr.slice(i,i+2)==='>='||expr.slice(i,i+2)==='<>'){
        tokens.push({t:'op',v:expr.slice(i,i+2)});i+=2;continue;
      }
      if('+-*/^&=<>'.includes(ch)){tokens.push({t:'op',v:ch});i++;continue;}
      if('();,:'.includes(ch)){tokens.push({t:'punc',v:ch});i++;continue;}
      if(/[A-Za-zÀ-ÿ_$]/.test(ch)){
        let s='';
        while(i<expr.length&&/[A-Za-zÀ-ÿ0-9_.$]/.test(expr[i])) s+=expr[i++];
        tokens.push({t:'id',v:s});continue;
      }
      throw new Error('#SYNTAXE!');
    }
    return tokens;
  }

  function evalFormula(formula, grid){
    const raw=String(formula||'').trim();
    if(!raw.startsWith('=')) return isNumeric(raw)?Number(raw.replace(',','.')):raw;
    const tokens=tokenize(raw.slice(1));
    let pos=0;
    const peek=()=>tokens[pos];
    const next=()=>tokens[pos++];

    function getCell(ref){
      const p=parseRef(ref);
      if(!p) throw new Error('#REF!');
      return (grid[p.r]&&grid[p.r][p.c]!==undefined)?grid[p.r][p.c]:'';
    }
    function getRange(r1,r2){
      const p1=parseRef(r1), p2=parseRef(r2);
      if(!p1||!p2) throw new Error('#REF!');
      const rMin=Math.min(p1.r,p2.r), rMax=Math.max(p1.r,p2.r);
      const cMin=Math.min(p1.c,p2.c), cMax=Math.max(p1.c,p2.c);
      const rows=[];
      for(let r=rMin;r<=rMax;r++){
        const row=[];
        for(let c=cMin;c<=cMax;c++){
          row.push((grid[r]&&grid[r][c]!==undefined)?grid[r][c]:'');
        }
        rows.push(row);
      }
      return {isRange:true, rows, flat:rows.flat()};
    }

    function parseExpr(){return parseCmp();}
    function parseCmp(){
      let left=parseConcat();
      while(peek()&&peek().t==='op'&&['=','<>','<','>','<=','>='].includes(peek().v)){
        const op=next().v, right=parseConcat();
        const a=left&&left.isRange?left.flat[0]:left;
        const b=right&&right.isRange?right.flat[0]:right;
        if(op==='=') left=(isNumeric(a)&&isNumeric(b))?toNum(a)===toNum(b):String(a??'').toLowerCase()===String(b??'').toLowerCase();
        else if(op==='<>') left=(isNumeric(a)&&isNumeric(b))?toNum(a)!==toNum(b):String(a??'').toLowerCase()!==String(b??'').toLowerCase();
        else if(op==='>') left=toNum(a)>toNum(b);
        else if(op==='<') left=toNum(a)<toNum(b);
        else if(op==='>=') left=toNum(a)>=toNum(b);
        else if(op==='<=') left=toNum(a)<=toNum(b);
      }
      return left;
    }
    function parseConcat(){
      let left=parseAdd();
      while(peek()&&peek().t==='op'&&peek().v==='&'){
        next();
        const right=parseAdd();
        left=String(left??'')+String(right??'');
      }
      return left;
    }
    function parseAdd(){
      let left=parseMul();
      while(peek()&&peek().t==='op'&&(peek().v==='+'||peek().v==='-')){
        const op=next().v, right=parseMul();
        const da=parseDateVal(left), db=parseDateVal(right);
        if(da&&isNumeric(right)){const d=new Date(da);d.setDate(d.getDate()+(op==='+'?toNum(right):-toNum(right)));left=fmtDate(d);continue;}
        if(da&&db&&op==='-'){left=Math.round((da-db)/86400000);continue;}
        const na=toNum(left), nb=toNum(right);
        if(isNaN(na)||isNaN(nb)) throw new Error('#VALEUR!');
        left=op==='+'?na+nb:na-nb;
      }
      return left;
    }
    function parseMul(){
      let left=parsePow();
      while(peek()&&peek().t==='op'&&(peek().v==='*'||peek().v==='/')){
        const op=next().v, right=parsePow();
        const na=toNum(left), nb=toNum(right);
        if(isNaN(na)||isNaN(nb)) throw new Error('#VALEUR!');
        if(op==='/'&&nb===0) throw new Error('#DIV/0!');
        left=op==='*'?na*nb:na/nb;
      }
      return left;
    }
    function parsePow(){
      let left=parseUnary();
      if(peek()&&peek().t==='op'&&peek().v==='^'){
        next();
        const right=parsePow();
        left=Math.pow(toNum(left),toNum(right));
      }
      return left;
    }
    function parseUnary(){
      if(peek()&&peek().t==='op'&&(peek().v==='-'||peek().v==='+')){
        const op=next().v, v=parseUnary();
        return op==='-'?-toNum(v):toNum(v);
      }
      return parsePrimary();
    }
    function parsePrimary(){
      const tk=peek();
      if(!tk) throw new Error('#SYNTAXE!');
      if(tk.t==='num'){next();return tk.v;}
      if(tk.t==='str'){next();return tk.v;}
      if(tk.t==='punc'&&tk.v==='('){
        next();const v=parseExpr();
        if(!peek()||peek().v!==')') throw new Error('#SYNTAXE!');
        next();return v;
      }
      if(tk.t==='id'){
        next();
        const name=tk.v.toUpperCase();
        if(name==='VRAI'||name==='TRUE') return true;
        if(name==='FAUX'||name==='FALSE') return false;
        if(peek()&&peek().t==='punc'&&peek().v==='('){
          next();
          const args=[];
          if(!(peek()&&peek().v===')')){
            while(true){
              args.push(parseExpr());
              if(peek()&&peek().t==='punc'&&(peek().v===';'||peek().v===',')){next();continue;}
              break;
            }
          }
          if(!peek()||peek().v!==')') throw new Error('#SYNTAXE!');
          next();
          return callFn(name, args);
        }
        if(peek()&&peek().t==='punc'&&peek().v===':'){
          next();
          const endTk=next();
          if(!endTk||endTk.t!=='id') throw new Error('#REF!');
          return getRange(tk.v, endTk.v);
        }
        return getCell(tk.v);
      }
      throw new Error('#SYNTAXE!');
    }

    function flatNums(args){
      const out=[];
      args.forEach(a=>{
        const arr=a&&a.isRange?a.flat:[a];
        arr.forEach(v=>{if(v!==''&&v!==null&&v!==undefined&&isNumeric(v))out.push(toNum(v));});
      });
      return out;
    }

    function callFn(name, args){
      const F={
        'SOMME':'SUM','MOYENNE':'AVERAGE','NB':'COUNT','NBVAL':'COUNTA','SI':'IF','ET':'AND','OU':'OR','NON':'NOT',
        'SIERREUR':'IFERROR','SOMME.SI':'SUMIF','NB.SI':'COUNTIF','MOYENNE.SI':'AVERAGEIF',
        'GAUCHE':'LEFT','DROITE':'RIGHT','STXT':'MID','NBCAR':'LEN','MAJUSCULE':'UPPER','MINUSCULE':'LOWER',
        'NOMPROPRE':'PROPER','SUPPRESPACE':'TRIM','CONCATENER':'CONCATENATE',
        'AUJOURDHUI':'TODAY','MAINTENANT':'NOW','JOUR':'DAY','MOIS':'MONTH','ANNEE':'YEAR',
        'MOIS.DECALER':'EDATE','FIN.MOIS':'EOMONTH',
        'RECHERCHEV':'VLOOKUP','RECHERCHEH':'HLOOKUP','RECHERCHEX':'XLOOKUP','EQUIV':'MATCH',
        'ARRONDI':'ROUND','ENT':'INT'
      };
      const fn=F[name]||name;
      if(fn==='SUM') return flatNums(args).reduce((a,b)=>a+b,0);
      if(fn==='AVERAGE'){const ns=flatNums(args);if(!ns.length)throw new Error('#DIV/0!');return ns.reduce((a,b)=>a+b,0)/ns.length;}
      if(fn==='MIN'){const ns=flatNums(args);return ns.length?Math.min(...ns):0;}
      if(fn==='MAX'){const ns=flatNums(args);return ns.length?Math.max(...ns):0;}
      if(fn==='COUNT') return flatNums(args).length;
      if(fn==='COUNTA'){let c=0;args.forEach(a=>(a&&a.isRange?a.flat:[a]).forEach(v=>{if(v!==''&&v!==null&&v!==undefined)c++;}));return c;}
      if(fn==='IF') return args[0]? (args[1]!==undefined?args[1]:true) : (args[2]!==undefined?args[2]:false);
      if(fn==='AND') return args.every(a=>Boolean(a));
      if(fn==='OR') return args.some(a=>Boolean(a));
      if(fn==='NOT') return !Boolean(args[0]);
      if(fn==='IFERROR'){try{return args[0];}catch(e){return args[1];}}
      if(fn==='SUMIF'||fn==='COUNTIF'||fn==='AVERAGEIF'){
        const r=args[0]&&args[0].isRange?args[0].flat:[args[0]];
        const crit=args[1];
        const sr=(args[2]&&args[2].isRange)?args[2].flat:r;
        let sum=0,cnt=0;
        for(let i=0;i<r.length;i++){
          if(matchCrit(r[i],crit)){
            cnt++;
            if(isNumeric(sr[i])) sum+=toNum(sr[i]);
          }
        }
        if(fn==='COUNTIF') return cnt;
        if(fn==='SUMIF') return sum;
        if(!cnt) throw new Error('#DIV/0!');
        return sum/cnt;
      }
      if(fn==='LEFT') return String(args[0]??'').slice(0, args[1]!==undefined?toNum(args[1]):1);
      if(fn==='RIGHT'){const s=String(args[0]??''),n=args[1]!==undefined?toNum(args[1]):1;return n<=0?'':s.slice(-n);}
      if(fn==='MID'){const s=String(args[0]??''),st=toNum(args[1])-1,ln=toNum(args[2]);return s.slice(Math.max(0,st),Math.max(0,st)+ln);}
      if(fn==='LEN') return String(args[0]??'').length;
      if(fn==='UPPER') return String(args[0]??'').toUpperCase();
      if(fn==='LOWER') return String(args[0]??'').toLowerCase();
      if(fn==='PROPER') return String(args[0]??'').toLowerCase().replace(/(^|[\s-])([a-zà-ÿ])/g,(m,a,b)=>a+b.toUpperCase());
      if(fn==='TRIM') return String(args[0]??'').trim().replace(/\s+/g,' ');
      if(fn==='CONCATENATE'||fn==='CONCAT'){
        let s='';
        args.forEach(a=>(a&&a.isRange?a.flat:[a]).forEach(v=>{s+=String(v??'');}));
        return s;
      }
      if(fn==='TODAY') return fmtDate(new Date());
      if(fn==='NOW'){const d=new Date();return fmtDate(d)+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}
      if(fn==='DATE') return fmtDate(new Date(toNum(args[0]),toNum(args[1])-1,toNum(args[2])));
      if(fn==='DAY'){const d=parseDateVal(args[0]);if(!d)throw new Error('#VALEUR!');return d.getDate();}
      if(fn==='MONTH'){const d=parseDateVal(args[0]);if(!d)throw new Error('#VALEUR!');return d.getMonth()+1;}
      if(fn==='YEAR'){const d=parseDateVal(args[0]);if(!d)throw new Error('#VALEUR!');return d.getFullYear();}
      if(fn==='EDATE'){const d=parseDateVal(args[0]);if(!d)throw new Error('#VALEUR!');const r=new Date(d);r.setMonth(r.getMonth()+toNum(args[1]));return fmtDate(r);}
      if(fn==='EOMONTH'){const d=parseDateVal(args[0]);if(!d)throw new Error('#VALEUR!');const r=new Date(d.getFullYear(),d.getMonth()+toNum(args[1])+1,0);return fmtDate(r);}
      if(fn==='DATEDIF'){
        const d1=parseDateVal(args[0]),d2=parseDateVal(args[1]),u=String(args[2]||'D').toUpperCase();
        if(!d1||!d2) throw new Error('#VALEUR!');
        if(u==='D') return Math.round((d2-d1)/86400000);
        if(u==='M') return (d2.getFullYear()-d1.getFullYear())*12+(d2.getMonth()-d1.getMonth())-(d2.getDate()<d1.getDate()?1:0);
        if(u==='Y') return d2.getFullYear()-d1.getFullYear()-((d2.getMonth()<d1.getMonth()||(d2.getMonth()===d1.getMonth()&&d2.getDate()<d1.getDate()))?1:0);
        throw new Error('#NOMBRE!');
      }
      if(fn==='VLOOKUP'){
        const key=args[0], tbl=args[1]?.rows||[], col=toNum(args[2])-1, approx=args[3]===undefined?true:Boolean(args[3]);
        if(col<0) throw new Error('#VALEUR!');
        if(!approx){
          for(const r of tbl){if(matchCrit(r[0],key)) return r[col]!==undefined?r[col]:'';}
          throw new Error('#N/A');
        }else{
          let best=null;
          for(const r of tbl){if(toNum(r[0])<=toNum(key)) best=r;}
          if(!best) throw new Error('#N/A');
          return best[col]!==undefined?best[col]:'';
        }
      }
      if(fn==='HLOOKUP'){
        const key=args[0], tbl=args[1]?.rows||[], rowIdx=toNum(args[2])-1;
        if(!tbl.length||rowIdx<0||rowIdx>=tbl.length) throw new Error('#REF!');
        for(let c=0;c<tbl[0].length;c++){if(matchCrit(tbl[0][c],key)) return tbl[rowIdx][c];}
        throw new Error('#N/A');
      }
      if(fn==='XLOOKUP'){
        const key=args[0], look=args[1]?.flat||[], ret=args[2]?.flat||[], notFound=args[3];
        const mode=args[4]!==undefined?toNum(args[4]):0;
        if(mode===0){
          for(let i=0;i<look.length;i++){if(matchCrit(look[i],key)) return ret[i];}
        }else if(mode===-1){
          let best=-1;
          for(let i=0;i<look.length;i++){if(toNum(look[i])<=toNum(key)&&(best===-1||toNum(look[i])>toNum(look[best]))) best=i;}
          if(best!==-1) return ret[best];
        }else if(mode===1){
          let best=-1;
          for(let i=0;i<look.length;i++){if(toNum(look[i])>=toNum(key)&&(best===-1||toNum(look[i])<toNum(look[best]))) best=i;}
          if(best!==-1) return ret[best];
        }
        if(notFound!==undefined) return notFound;
        throw new Error('#N/A');
      }
      if(fn==='MATCH'){
        const key=args[0], arr=args[1]?.flat||[], type=args[2]!==undefined?toNum(args[2]):1;
        if(type===0){for(let i=0;i<arr.length;i++) if(matchCrit(arr[i],key)) return i+1; throw new Error('#N/A');}
        let best=-1;
        for(let i=0;i<arr.length;i++){if(toNum(arr[i])<=toNum(key)) best=i;}
        if(best===-1) throw new Error('#N/A');
        return best+1;
      }
      if(fn==='INDEX'){
        const rows=args[0]?.rows||[args[0]];
        const r=toNum(args[1])-1, c=args[2]!==undefined?toNum(args[2])-1:0;
        if(!rows[r]||rows[r][c]===undefined) throw new Error('#REF!');
        return rows[r][c];
      }
      if(fn==='ROUND'){const p=Math.pow(10,toNum(args[1]||0));return Math.round(toNum(args[0])*p)/p;}
      if(fn==='ABS') return Math.abs(toNum(args[0]));
      if(fn==='INT') return Math.floor(toNum(args[0]));
      throw new Error('#NOM?');
    }

    // Special handling for IFERROR when inner expression throws
    if(/^=\s*(SIERREUR|IFERROR)\s*\(/i.test(raw)){
      const inner=raw.replace(/^=\s*(SIERREUR|IFERROR)\s*\(/i,'').slice(0,-1);
      // split top-level comma/semicolon
      let depth=0,inStr=false,q='',splitIdx=-1;
      for(let i=0;i<inner.length;i++){
        const ch=inner[i];
        if(inStr){if(ch===q)inStr=false;}
        else if(ch==='"'||ch==="'"){inStr=true;q=ch;}
        else if(ch==='(') depth++;
        else if(ch===')') depth--;
        else if(depth===0&&(ch===';'||ch===',')){splitIdx=i;break;}
      }
      if(splitIdx!==-1){
        const a=inner.slice(0,splitIdx), b=inner.slice(splitIdx+1);
        try{return evalFormula('='+a, grid);}
        catch(e){return evalFormula('='+b, grid);}
      }
    }

    const res=parseExpr();
    return res&&res.isRange?res.flat[0]:res;
  }

  global.ExcelEngine={evalFormula};
})(typeof window!=='undefined'?window:global);

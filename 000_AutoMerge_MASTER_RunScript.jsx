/******************************************************************************  
*  AUTO-MERGE – MASTER  v2.2  (clean HUD, no “RunScript” files)  
*  Executes every AutoMerge_###_*.js/.jsx in this folder  
*  (skips itself, any “…disabled…”, and any “…RunScript…”)  
*  Photoshop CC 2024 – ExtendScript ES-3  
******************************************************************************/

/**** USER SETTINGS ***********************************************************/
var REFRESH_EVERY = 1;           // HUD refresh cadence (scripts)
var HUD_W = 420,  HUD_H = 240,
    MARGIN_X = 10, MARGIN_Y = 10;
/******************************************************************************/

/* ---------- helpers ------------------------------------------------------- */
function pad(n){ return (n<10?'0':'')+n; }

/*  AutoMerge_025_RenameUnNumbered.jsx  →  “Rename UnNumbered”                */
function displayName(f){
    return f.name
        .replace(/\.(jsx?|js)$/i,'')          // drop extension
        .replace(/^.*?_\d+_/,'')              // drop prefix + number
        .replace(/_/g,' ');                   // underscores → spaces
}
/* -------------------------------------------------------------------------- */

/* 1 — gather runnable scripts ---------------------------------------------- */
var THIS = new File($.fileName), selfPath = THIS.fsName.toLowerCase();
var files = THIS.parent.getFiles(function(f){
    if(!(f instanceof File)) return false;
    var n = f.name.toLowerCase();
    var okExt = n.match(/\.(jsx?|js)$/);
    return okExt &&
           n.indexOf('disabled') === -1 &&
           n.indexOf('runscript') === -1 &&   // << ignore “RunScript” files
           f.fsName.toLowerCase() !== selfPath;
});
files.sort(function(a,b){ return a.name.toLowerCase() > b.name.toLowerCase() ? 1 : -1; });

if(!files.length){ alert('No AutoMerge scripts found.'); exit(); }

/* 2 — HUD ------------------------------------------------------------------ */
var hud = new Window('palette', 'AutoMerge Batch', undefined, {independent:true});
hud.preferredSize = [HUD_W,HUD_H];
try{
    var s=$.screens[0];
    for(var i=1;i<$.screens.length;i++) if($.screens[i].left>s.left) s=$.screens[i];
    hud.bounds=[s.left+MARGIN_X,s.bottom-HUD_H-MARGIN_Y,
                s.left+HUD_W+MARGIN_X,s.bottom-MARGIN_Y];

    /* --- CLAMP so it never drifts off the top -------------------------------- */            
    if (hud.bounds[1] < s.top + MARGIN_Y) {
        var offset = (s.top + MARGIN_Y) - hud.bounds[1];
        hud.bounds = [
            hud.bounds[0],
            hud.bounds[1] + offset,
            hud.bounds[2],
            hud.bounds[3] + offset
        ];
    }
     
}catch(e){}

var wrap = hud.add('panel',undefined,undefined,{scrolling:true});
wrap.preferredSize=[HUD_W-20,HUD_H-40];
wrap.orientation='column'; wrap.alignChildren='left'; wrap.margins=8;

var phaseTxt = wrap.add('statictext',undefined,'Phase: running…');
var bar      = wrap.add('progressbar',undefined,0,files.length); bar.preferredSize.width=HUD_W-40;
var stopBtn  = wrap.add('button',undefined,'Stop'); stopBtn.alignment='left';

var countTxt = wrap.add('statictext',undefined,'0 / '+files.length);
var okTxt    = wrap.add('statictext',undefined,'Finished scripts: 0');
var errTxt   = wrap.add('statictext',undefined,'Errors: 0');
var curTxt = wrap.add('statictext', undefined, 'Current: —', {multiline:true});
curTxt.preferredSize = [HUD_W-40, 40];   // full-width, tall enough for two lines
var tTxt     = wrap.add('statictext',undefined,'Elapsed: 0.0 s');

hud.layout.layout(true); hud.show();

/* 3 — flags & counters ----------------------------------------------------- */
var ABORT=false; stopBtn.onClick=function(){ABORT=true; phaseTxt.text='Stopping…';hud.update();};
var done=0, errs=0, t0=Date.now();

/* quick refresh */
function ui(i, file){
    if(i>=0){
        bar.value = i+1;                     // progress bar
        if(file){
            var nice = displayName(file);
            countTxt.text = pad(i+1)+' / '+files.length+'  –  '+nice;
            curTxt.text   = 'Current:\n'+nice;   // nb-space keeps indent
        }
    }
    okTxt.text ='Finished scripts: '+done;
    errTxt.text='Errors: '+errs;
    tTxt.text  ='Elapsed: '+((Date.now()-t0)/1000).toFixed(1)+' s';
    app.refresh();
}
ui(0,null);

/* 4 — run ------------------------------------------------------------------ */
for (var i = 0; i < files.length; i++) {

    $.sleep(1);       // micro-pause so ScriptUI handles clicks
    app.refresh();    // repaint HUD

    if (ABORT) break; // tap was processed—exit loop

    var f = files[i];
    ui(i, f);

    try { $.evalFile(f); }
    catch (e) { errs++; $.writeln('ERROR in ' + f.name + '\n' + e); }

    done++;
    if (done % REFRESH_EVERY === 0) ui(done, f);
}

/* 5 — wrap-up -------------------------------------------------------------- */
ui(files.length, files[files.length-1]);   // show last script name
stopBtn.enabled = false;
phaseTxt.text   = ABORT ? 'Aborted' : 'Done';

if(ABORT || errs){
    alert(
        (ABORT? 'Process aborted by user.\n':'')+
        done+' of '+files.length+' scripts finished\n'+
        (errs? 'Errors: '+errs+'\n':'')+
        'Elapsed '+((Date.now()-t0)/1000).toFixed(1)+' s'
    );
}

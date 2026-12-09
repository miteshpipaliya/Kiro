'use strict';
(()=>{
 const native=window.KIRO_NATIVE===true, cap=window.Capacitor;
 const plugin=name=>cap?.Plugins?.[name]||cap?.registerPlugin?.(name);
 const invoke=async(method,args,webValue)=>{if(!native)return webValue;const p=plugin('KiroNative');if(!p?.[method])throw new Error('Native reminder service is not available in this build');return p[method](args||{});};
 window.KiroNative=Object.freeze({
  ready:async()=>native,
  schedule:items=>invoke('schedule',{items},false),
  cancelAll:()=>invoke('cancelAll',{},false),
  getPendingActions:()=>invoke('getPendingActions',{}, {actions:[]}),
  permissionStatus:()=>invoke('permissionStatus',{}, {notifications:false,exactAlarm:false,battery:false}),
  requestPermissions:()=>invoke('requestPermissions',{},false),
  openSettings:kind=>invoke('openSettings',{kind},false),
  speak:text=>invoke('speak',{text},false),stopSpeaking:()=>invoke('stopSpeaking',{},false)
 });
 if(!native)return;
 const app=plugin('App'), status=plugin('SystemBars');
 const safe=fn=>Promise.resolve().then(fn).catch(e=>console.warn('Native bridge:',e.message));
 safe(()=>status?.setStyle({style:'DARK'}));
 window.KIRO_APP_VERSION='Android app';
 safe(async()=>{const info=await app?.getInfo();if(!info)return;window.KIRO_APP_VERSION=info.version+' (build '+info.build+')';const el=document.getElementById('kiro-app-version');if(el)el.textContent=window.KIRO_APP_VERSION;});
 const valid=new Set(['overview','today','focus','projects','news','curriculum','goals','blog','gym','budget','settings']);
 const route=()=>{const r=location.hash.slice(1);return valid.has(r)?r:'overview'};
 let current=route(),stack=[],back=false;
 window.addEventListener('hashchange',()=>{const next=route();if(next!==current&&!back)stack.push(current);current=next;back=false;});
 safe(()=>app?.addListener('backButton',()=>{
  const dialogs=[...document.querySelectorAll('dialog[open]')];
  const dlg=dialogs.at(-1);
  if(dlg){if(typeof dlg.requestClose==='function')dlg.requestClose();else if(dlg.dispatchEvent(new Event('cancel',{cancelable:true})))dlg.close();return;}
  if(route()!=='overview'){const next=stack.pop()||'overview';back=true;location.hash=next;return;}
  safe(()=>app?.minimizeApp());
 }));
})();

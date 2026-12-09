const allowed=new Set(['https://localhost','https://mitdev-weld.vercel.app']);
export function cors(req,res,methods=['GET']){
 const origin=req.headers?.origin;
 res.setHeader('Vary','Origin');
 if(allowed.has(origin))res.setHeader('Access-Control-Allow-Origin',origin);
 if(req.method!=='OPTIONS')return false;
 if(!allowed.has(origin)||!methods.includes(req.headers?.['access-control-request-method']||'GET')){res.status(403).end();return true;}
 res.setHeader('Access-Control-Allow-Methods',methods.join(', '));
 res.setHeader('Access-Control-Max-Age','600');
 res.status(204).end();return true;
}

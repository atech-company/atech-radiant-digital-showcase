import { useState } from 'react';
import { getApiBaseUrl } from '@/lib/auth';
import { Monitor, Tablet, Smartphone, RefreshCw, ExternalLink } from 'lucide-react';

const pages = ['/', '/about', '/services', '/projects', '/software', '/industries', '/blog', '/faqs', '/contact'];
const devices = [{name:'Desktop',width:'100%',Icon:Monitor},{name:'Tablet',width:'768px',Icon:Tablet},{name:'Mobile',width:'390px',Icon:Smartphone}];

export default function CmsGate() {
  const [page,setPage] = useState('/');
  const [device,setDevice] = useState(0);
  const [revision,setRevision] = useState(0);
  const admin = (getApiBaseUrl() || 'https://admin.atechleb.com') + '/admin';
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="flex flex-wrap items-center gap-4 border-b border-slate-800 p-4">
        <div className="mr-auto"><h1 className="text-xl font-bold">ATECH Studio</h1><p className="text-xs text-slate-400">Website management workspace</p></div>
        <a href="/" className="text-sm text-slate-300">Back to site</a>
        <a href={admin} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium">Open secure CMS</a>
      </header>
      <div className="flex flex-col md:flex-row flex-1">
        <aside className="w-full md:w-56 border-b md:border-r border-slate-800 p-4">
          <h2 className="mb-3 text-xs uppercase tracking-widest text-slate-400">Website pages</h2>
          <nav className="grid grid-cols-3 md:grid-cols-1 gap-1">
            {pages.map(path => <button key={path} onClick={()=>setPage(path)} aria-pressed={page===path} className={'rounded-lg px-3 py-2 text-left text-sm capitalize '+(page===path?'bg-blue-600':'hover:bg-slate-800')}>{path==='/'?'Home':path.slice(1)}</button>)}
          </nav>
          <div className="mt-6 border-t border-slate-800 pt-4 text-xs text-slate-400">Edit and publish content through the existing secure CMS, then refresh the preview. This workspace does not grant admin permissions.</div>
        </aside>
        <section className="min-w-0 flex-1 p-3 md:p-6">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {devices.map(({name,Icon},i)=><button key={name} title={name} aria-label={name} aria-pressed={device===i} onClick={()=>setDevice(i)} className={'rounded-lg p-2 '+(device===i?'bg-blue-600':'bg-slate-800')}><Icon size={18}/></button>)}
            <span className="flex-1 text-sm text-slate-400 truncate">{page}</span>
            <button title="Refresh preview" aria-label="Refresh preview" onClick={()=>setRevision(n=>n+1)} className="p-2 rounded-lg bg-slate-800"><RefreshCw size={18}/></button>
            <a href={page} target="_blank" rel="noopener noreferrer" aria-label="Open page in new tab" className="p-2 rounded-lg bg-slate-800"><ExternalLink size={18}/></a>
          </div>
          <div className="mx-auto overflow-hidden rounded-xl border border-slate-700 bg-white transition-all" style={{width:devices[device].width,maxWidth:'100%'}}>
            <iframe key={page+revision} src={page} title="Live website preview" className="block w-full border-0" style={{height:'75vh'}} sandbox="allow-scripts allow-same-origin allow-forms allow-popups"/>
          </div>
        </section>
      </div>
    </main>
  );
}

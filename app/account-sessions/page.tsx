'use client'
import {useEffect,useState} from 'react';
type Metrics={views:number;watch_seconds:number;live_sessions:number;average_watch_seconds:number};
export default function AccountSessions(){
 const [data,setData]=useState<Metrics|null>(null),[error,setError]=useState(''),[loading,setLoading]=useState(true);
 useEffect(()=>{let active=true;async function refresh(){try{
 const base=process.env.NEXT_PUBLIC_API_URL||'https://api.intuitv.app';const token=localStorage.getItem('auth_token');
 if(!token)throw Error('Sign in to view account sessions');
 const r=await fetch(base+'/api/analytics/account-sessions',{headers:{Authorization:'Bearer '+token},cache:'no-store'});
 if(!r.ok)throw Error('Measured analytics unavailable');const m=await r.json();
 if(!['views','watch_seconds','live_sessions','average_watch_seconds'].every(k=>typeof m[k]==='number'&&Number.isFinite(m[k])&&m[k]>=0))throw Error('Invalid analytics response');
 if(active){setData(m);setError('');}
 }catch(e){if(active){setData(null);setError(String(e));}}finally{if(active)setLoading(false);}}
 refresh();const timer=setInterval(refresh,15000);return()=>{active=false;clearInterval(timer)};},[]);
 return <main className="p-8 max-w-4xl mx-auto"><a href="/" className="underline">Dashboard</a><h1 className="text-3xl font-bold mt-4">My measured watch sessions</h1><p>Observed playback for the authenticated account only.</p>{loading&&<p>Loading…</p>}{error&&<p role="alert">{error}</p>}{data&&<dl className="grid gap-4 mt-6"><dt>Sessions</dt><dd>{data.views}</dd><dt>Observed watch hours</dt><dd>{(data.watch_seconds/3600).toFixed(2)}</dd><dt>Recently active sessions</dt><dd>{data.live_sessions}</dd><dt>Average watch seconds</dt><dd>{data.average_watch_seconds.toFixed(1)}</dd></dl>}</main>;
}
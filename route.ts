import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
const TOKEN='0xaae6FdF673a4488F0364accb2580f21706A849c8';
type Pair={chainId?:string;pairAddress?:string;dexId?:string;url?:string;priceUsd?:string;liquidity?:{usd?:number};volume?:{h24?:number};priceChange?:{h24?:number};fdv?:number;marketCap?:number;baseToken?:{address?:string};quoteToken?:{address?:string}};
export async function GET(){
 try{
  const response=await fetch(`https://api.dexscreener.com/token-pairs/v1/ethereum/${TOKEN}`,{cache:'no-store',signal:AbortSignal.timeout(9000)});
  if(!response.ok)throw new Error(`Provider HTTP ${response.status}`);
  const result:unknown=await response.json();
  const pairs=(Array.isArray(result)?result:[]) as Pair[];
  const matching=pairs.filter(p=>p.chainId==='ethereum'&&p.baseToken?.address?.toLowerCase()===TOKEN.toLowerCase()&&Number.isFinite(Number(p.priceUsd))&&Number(p.priceUsd)>0);
  matching.sort((a,b)=>(b.liquidity?.usd??0)-(a.liquidity?.usd??0));
  const pair=matching[0];
  if(!pair)return NextResponse.json({status:'unavailable',updatedAt:new Date().toISOString()},{headers:{'Cache-Control':'no-store'}});
  return NextResponse.json({status:'ok',priceUsd:Number(pair.priceUsd),change24h:pair.priceChange?.h24??null,volume24h:pair.volume?.h24??null,liquidityUsd:pair.liquidity?.usd??null,fdv:pair.fdv??null,marketCap:pair.marketCap??null,pairAddress:pair.pairAddress??null,dex:pair.dexId??null,pairUrl:pair.url??null,updatedAt:new Date().toISOString(),pairCount:matching.length},{headers:{'Cache-Control':'no-store'}});
 }catch{return NextResponse.json({status:'error',message:'Market data provider temporarily unavailable',updatedAt:new Date().toISOString()},{status:503,headers:{'Cache-Control':'no-store'}})}
}

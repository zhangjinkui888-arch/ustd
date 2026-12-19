'use client';
import {useEffect,useState} from 'react';
import {ArrowUpRight,Copy,Check,RefreshCw,Globe2,ShieldCheck,Activity,ExternalLink} from 'lucide-react';
const ADDRESS='0xaae6FdF673a4488F0364accb2580f21706A849c8';
const EXPLORER=`https://etherscan.io/token/${ADDRESS}`;
const SWAP_URL=`https://app.uniswap.org/swap?chain=ethereum&outputCurrency=${ADDRESS}`;
const TOKENPOCKET_URL=`tpdapp://open?params=${encodeURIComponent(JSON.stringify({url:SWAP_URL,chain:'ETH',source:'USTD'}))}`;
type Market={status:'ok'|'unavailable'|'error';priceUsd?:number;change24h?:number|null;volume24h?:number|null;liquidityUsd?:number|null;fdv?:number|null;marketCap?:number|null;pairUrl?:string|null;dex?:string|null;updatedAt?:string;pairCount?:number};
const money=(v?:number|null)=>v==null||!Number.isFinite(v)?'—':new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:v<0.01?8:2}).format(v);
export default function Home(){
 const [lang,setLang]=useState<'en'|'zh'>('en');const zh=lang==='zh';const [market,setMarket]=useState<Market|null>(null);const [loading,setLoading]=useState(true);const [copied,setCopied]=useState(false);
 useEffect(()=>{
  // Prefer a visitor's saved manual selection; otherwise use browser language.
  const saved=window.localStorage.getItem('ustd-language');
  const languages=navigator.languages?.length?navigator.languages:[navigator.language];
  const detected=languages[0]?.toLowerCase().startsWith('zh')?'zh':'en';
  setLang(saved==='zh'||saved==='en'?saved:detected);
 },[]);
 useEffect(()=>{document.documentElement.lang=lang==='zh'?'zh-CN':'en';},[lang]);
 const switchLanguage=()=>{
  const next=lang==='zh'?'en':'zh';
  window.localStorage.setItem('ustd-language',next);
  setLang(next);
 };
 const refresh=async()=>{try{const r=await fetch('/api/market',{cache:'no-store'});const data:Market=await r.json();setMarket(data)}catch{setMarket({status:'error'})}finally{setLoading(false)}};
 useEffect(()=>{
  let interval:ReturnType<typeof setInterval>|undefined;
  let active=true;
  let busy=false;
  const update=async()=>{
   if(!active||document.visibilityState!=='visible'||busy)return;
   busy=true;
   try{
    const r=await fetch('/api/market',{cache:'no-store'});
    if(!r.ok)throw new Error('Market API unavailable');
    const data:Market=await r.json();
    if(active&&document.visibilityState==='visible')setMarket(data);
   }catch{
    if(active&&document.visibilityState==='visible')setMarket({status:'error'});
   }finally{
    busy=false;
    if(active)setLoading(false);
   }
  };
  const onVisibilityChange=()=>{
   if(interval!==undefined){clearInterval(interval);interval=undefined;}
   if(document.visibilityState==='visible'){
    void update();
    interval=setInterval(()=>{void update()},15000);
   }
  };
  document.addEventListener('visibilitychange',onVisibilityChange);
  onVisibilityChange();
  return()=>{
   active=false;
   document.removeEventListener('visibilitychange',onVisibilityChange);
   if(interval!==undefined)clearInterval(interval);
  };
 },[]);
 const copy=async()=>{await navigator.clipboard.writeText(ADDRESS);setCopied(true);setTimeout(()=>setCopied(false),1800)};
 const available=market?.status==='ok';
 return <div className="site"><header className="nav wrap"><a className="brand" href="#home"><span className="brandMark">T</span><span>USTD<span className="brandDot">.</span></span></a><nav className="links"><a href="#market">{zh?'市场':'Market'}</a><a href="#about">{zh?'关于':'About'}</a><a href="#token">{zh?'代币信息':'Token info'}</a></nav><div className="navRight"><button className="lang" onClick={switchLanguage}><Globe2 size={15}/>{zh?'EN':'中文'}</button><a className="navButton" href={EXPLORER} target="_blank" rel="noopener noreferrer">Etherscan <ArrowUpRight size={15}/></a></div></header>
 <main id="home"><section className="hero wrap"><div className="heroText"><div className="eyebrow"><span className="liveDot"/>{zh?'以太坊 ERC-20 代币':'ETHEREUM ERC-20 TOKEN'}</div><h1>{zh?'探索':'Discover'}<br/><span className="gradient">USTD.</span></h1><p className="lead">{zh?'基于以太坊的数字代币。查看链上合约信息、去中心化交易市场数据与实时价格。':'A digital token on Ethereum. Explore its on-chain contract, decentralized market activity, and live token pricing.'}</p><div className="heroActions"><a className="primary" href={TOKENPOCKET_URL}>{zh?'在 TokenPocket 购买':'Buy on TokenPocket'} <ArrowUpRight size={18}/></a><a className="secondary" href="#market">{zh?'查看实时价格':'Explore live price'} <Activity size={16}/></a><a className="secondary" href={EXPLORER} target="_blank" rel="noopener noreferrer">{zh?'查看合约':'View contract'} <ExternalLink size={16}/></a></div><p className="buyHelp">{zh?'手机安装 TokenPocket 后，点击按钮进入 Ethereum 网络的 USTD 兑换页面。若无法跳转，请在钱包中搜索下方合约地址。实际交易取决于交易路由及流动性。':'Open the USTD swap page on Ethereum in TokenPocket on mobile. If the app does not open, search for the contract address below in the wallet. Swaps depend on available routes and liquidity.'}</p><div className="chainLabel"><span className="ethDiamond">◆</span> Ethereum Mainnet <span className="separator">/</span> ERC-20</div></div><div className="heroArt"><div className="artHalo"/><img src="/ustd-art.jpg" alt="USTD token visual supplied by the project" width={1162} height={1367}/></div></section>
 <section className="marketSection" id="market"><div className="wrap"><div className="sectionHead"><div><span className="kicker">01 / {zh?'市场概览':'MARKET OVERVIEW'}</span><h2>{zh?'实时市场数据':'Live market data'}</h2><p>{zh?'来自去中心化交易池的数据，每 15 秒刷新一次。':'Decentralized exchange pool data. Refreshed every 15 seconds.'}</p></div><button className="refresh" onClick={refresh}><RefreshCw size={15} className={loading?'spin':''}/>{zh?'刷新':'Refresh'}</button></div><div className="marketGrid"><div className="priceCard"><div className="metricLabel">{zh?'USTD 价格':'USTD PRICE'} <span className="dotStatus">{available?'LIVE':loading?'LOADING':'NO DATA'}</span></div><div className="bigPrice">{available?money(market?.priceUsd):'—'}</div><div className={'change '+((market?.change24h??0)<0?'negative':'positive')}>{available&&market?.change24h!=null?`${market.change24h>=0?'+':''}${market.change24h.toFixed(2)}%`:'—'} <span>{zh?'过去 24 小时':'past 24 hours'}</span></div><div className="priceFoot">{market?.status==='unavailable'?(zh?'没有可用的交易池价格':'No eligible trading pool price available'):market?.status==='error'?(zh?'数据提供方暂时不可用':'Market provider temporarily unavailable'):(zh?'数据源：DEX Screener':'Source: DEX Screener')}</div></div><div className="metrics"><div className="metric"><span>{zh?'24小时交易量':'24H VOLUME'}</span><strong>{available?money(market?.volume24h):'—'}</strong></div><div className="metric"><span>{zh?'流动性':'LIQUIDITY'}</span><strong>{available?money(market?.liquidityUsd):'—'}</strong></div><div className="metric"><span>{zh?'完全稀释估值':'FULLY DILUTED VALUATION'}</span><strong>{available?money(market?.fdv):'—'}</strong></div><div className="metric"><span>{zh?'市值（数据源估算）':'MARKET CAP (PROVIDER EST.)'}</span><strong>{available?money(market?.marketCap):'—'}</strong></div></div></div><div className="marketFooter"><span><Activity size={15}/>{zh?'以流动性最高的有效交易池为准':'Using the eligible pair with the highest USD liquidity'}</span>{available&&market?.pairUrl&&<a href={market.pairUrl} target="_blank" rel="noopener noreferrer">{zh?'查看交易池':'View trading pair'} <ArrowUpRight size={14}/></a>}</div><p className="disclaimer">{zh?'提示：价格来自第三方交易池，可能因低流动性、交易滑点或数据延迟而偏离实际可成交价格。价格不代表任何美元锚定或兑付保证。':'Prices are third-party DEX quotes and may differ from executable prices due to liquidity, slippage, or latency. No USD peg or redemption guarantee is implied.'}</p></div></section>
 <section className="about wrap" id="about"><div><span className="kicker">02 / {zh?'关于代币':'ABOUT THE TOKEN'}</span><h2>{zh?'链上可查。':'On-chain by design.'}<br/><span className="muted">{zh?'信息透明。':'Information you can verify.'}</span></h2></div><div className="aboutCopy"><p>{zh?'USTD 是部署在 Ethereum 主网上的 ERC-20 代币。通过公开的合约地址，任何人都可以独立查看代币转账、持有人和合约活动。':'USTD is an ERC-20 token deployed on Ethereum mainnet. Its public contract address allows anyone to independently inspect transfers, holders, and contract activity.'}</p><div className="features"><div><ShieldCheck size={21}/><strong>{zh?'公开合约':'Public contract'}</strong><span>{zh?'通过 Etherscan 查看链上记录':'Inspect records on Etherscan'}</span></div><div><Activity size={21}/><strong>{zh?'市场可见性':'Market visibility'}</strong><span>{zh?'查看第三方交易池数据':'View third-party DEX pool data'}</span></div></div></div></section>
 <section className="tokenSection" id="token"><div className="wrap"><span className="kicker">03 / {zh?'代币详情':'TOKEN DETAILS'}</span><h2>{zh?'代币信息':'Token information'}</h2><div className="tokenGrid"><div><span>{zh?'名称':'NAME'}</span><strong>USTD</strong></div><div><span>{zh?'符号':'SYMBOL'}</span><strong>USTD</strong></div><div><span>{zh?'网络':'NETWORK'}</span><strong>Ethereum Mainnet</strong></div><div><span>{zh?'标准':'STANDARD'}</span><strong>ERC-20</strong></div></div><div className="contractBox"><div><span>{zh?'智能合约地址':'SMART CONTRACT ADDRESS'}</span><code>{ADDRESS}</code></div><button onClick={copy} aria-label="Copy contract address">{copied?<Check size={18}/>:<Copy size={18}/>}<span>{copied?(zh?'已复制':'Copied'):(zh?'复制':'Copy')}</span></button></div><a className="explorerLink" href={EXPLORER} target="_blank" rel="noopener noreferrer">{zh?'在 Etherscan 上验证':'Verify on Etherscan'} <ArrowUpRight size={17}/></a></div></section></main>
 <footer className="footer wrap"><div className="brand"><span className="brandMark">T</span>USTD<span className="brandDot">.</span></div><a className="contactEmail" href="mailto:ustd.officals@atomicmail.io">{zh?'联系邮箱：':'Contact: '}ustd.officals@atomicmail.io</a><p>© {new Date().getFullYear()} USTD. {zh?'独立代币信息网站。':'Independent token information website.'}</p><p>{zh?'非投资建议。交易存在风险。':'Not investment advice. Digital assets involve risk.'}</p></footer></div>
}

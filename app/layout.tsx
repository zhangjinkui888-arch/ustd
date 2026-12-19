import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'USTD | Ethereum Token',description:'USTD Ethereum token information and live decentralized market data.',icons:{icon:'/ustd-art.jpg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}

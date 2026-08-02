import type { Metadata } from "next"; import "./globals.css"; import {ExpenseProvider} from "@/components/expense-provider";
export const metadata: Metadata={title:"SpendTrace — Your expense journal",description:"A calm, fast personal expense journal.",manifest:"/manifest.webmanifest"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><ExpenseProvider>{children}</ExpenseProvider><script dangerouslySetInnerHTML={{__html:`if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js')`}}/></body></html>}

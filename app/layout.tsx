import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Metricool from "./metricool";
const geistSans = Geist({variable:"--font-geist-sans",subsets:["latin"]});
const geistMono = Geist_Mono({variable:"--font-geist-mono",subsets:["latin"]});
export const metadata: Metadata = {metadataBase:new URL("https://humanitywins.world"),title:{default:"HUMANITY WINS — A Light for Everyone.",template:"%s · Humanity Wins"},description:"A light for everyone. Discover 35 Christmas country versions, the World Christmas Version and the original peace editions by UNITED HUMANITY.",alternates:{canonical:"/"},openGraph:{title:"HUMANITY WINS — A Light for Everyone.",description:"We wish every person on Earth a calm and peaceful festive season. Discover the World Christmas Version and all 35 country versions.",url:"https://humanitywins.world",siteName:"Humanity Wins",images:[{url:"/world-christmas-cover.jpg",width:1200,height:1200,alt:"Humanity Wins — A Light for Everyone · World Christmas Version"}],type:"website"},twitter:{card:"summary_large_image",title:"HUMANITY WINS",description:"A light for everyone. A calm and peaceful festive season for every person on Earth.",images:["/world-christmas-cover.jpg"]},icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="de"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}<Metricool /></body></html>}

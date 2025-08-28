import type { Metadata } from "next";
import "./globals.css";


import { Inter } from "next/font/google";

import { Toaster } from "react-hot-toast";

import NextTopLoader from "nextjs-toploader";


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PIXIE",
  description: "Created by Involead Services",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">

     
            <body className={inter.className} style={{ overflow: "hidden" }}>
              <NextTopLoader showSpinner={false} />
              {/* <Toaster position="top-right" reverseOrder={false} /> */}
     
              <div className="flex font-poppins">
            
                <main
                  style={{
                    // width: "100%",
                    marginLeft: "56px",
                    // marginTop: "40px",
                    // height: "100%",
                  }}
                  className="w-[calc(100%-3.5rem)] h-[calc(100vh-40px)]"
                >
                  {children}
                </main>
              </div>
            </body>
     
     
    </html>
  );
}

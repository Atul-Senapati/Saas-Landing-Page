import type { Metadata } from "next";
import "./globals.css";


import { Inter } from "next/font/google";



import NextTopLoader from "nextjs-toploader";


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Revio AI",
  description: "Revio AI is a platform for creating AI-powered sales and marketing tools.",
  // Favicon is set via app/icon.png (Next.js file convention) for reliable updates
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">

     
            <body className={inter.className}>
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
                  className="w-[calc(100%-3.5rem)] min-h-[calc(100vh-40px)]"
                >
                  {children}
                </main>
              </div>
            </body>
     
     
    </html>
  );
}

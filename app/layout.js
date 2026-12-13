import { Outfit, Ovo } from "next/font/google"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit-src",
})

const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-ovo-src",
})

export const metadata = {
  title: "Adiatma Dewa Laksana — IT Application Developer",
  description:
    "Portfolio of Adiatma Dewa Laksana, IT Application Developer in Bekasi, Indonesia: business applications, SAP ERP integration, REST APIs and IoT digitalization.",
}

// Runs before paint so the saved (or system) theme applies without a flash of light mode
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}`

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${outfit.variable} ${ovo.variable} font-outfit antialiased bg-white text-black dark:bg-darkTheme dark:text-white transition-colors duration-300 leading-8 overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  )
}

import { assets } from "@/assets/assets"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const navLinks = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About me" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work Experience" },
  { href: "#contact", label: "Contact me" },
]

const Navbar = () => {
  const sideMenuRef = useRef()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // The .dark class is set before paint by the script in layout.js; this only flips it and remembers the choice.
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark")
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light")
    } catch {}
  }

  const openMenu = () => {
    sideMenuRef.current.style.transform = "translateX(-16rem)"
  }
  const closeMenu = () => {
    sideMenuRef.current.style.transform = "translateX(16rem)"
  }

  return (
    <>
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden">
        <Image src={assets.header_bg_color} alt="" className="w-full" />
      </div>
      <nav
        className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 transition-colors duration-300 ${
          isScrolled
            ? "bg-white/70 backdrop-blur-lg shadow-sm dark:bg-darkTheme/70 dark:shadow-white/10"
            : ""
        }`}
      >
        <a href="#top" className="shrink-0">
          <Image
            src={assets.logo_adit}
            alt="Adiatma"
            className="w-28 cursor-pointer mr-6 lg:mr-14 mt-2 dark:invert"
          />
        </a>
        <ul
          className={`hidden md:flex items-center gap-5 lg:gap-8 rounded-full px-6 lg:px-12 py-3 whitespace-nowrap text-sm lg:text-base ${
            isScrolled
              ? ""
              : "bg-white/75 shadow-sm dark:bg-transparent dark:shadow-none dark:border dark:border-white/50"
          }`}
        >
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className="font-ovo">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="cursor-pointer"
          >
            <Image src={assets.moon_icon} alt="" className="w-6 dark:hidden" />
            <Image src={assets.sun_icon} alt="" className="w-6 hidden dark:block" />
          </button>
          <a
            href="#contact"
            className="font-ovo hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 dark:border-white/50"
          >
            Contact
            <Image src={assets.arrow_icon} alt="" className="w-3 dark:hidden" />
            <Image src={assets.arrow_icon_dark} alt="" className="w-3 hidden dark:block" />
          </a>
          <button
            type="button"
            className="block md:hidden ml-3 cursor-pointer"
            onClick={openMenu}
            aria-label="Open menu"
          >
            <Image src={assets.menu_black} alt="" className="w-6 dark:hidden" />
            <Image src={assets.menu_white} alt="" className="w-6 hidden dark:block" />
          </button>
        </div>
        <ul
          ref={sideMenuRef}
          className="flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 transition duration-500 dark:bg-darkHover dark:text-white"
        >
          <button
            type="button"
            className="absolute right-6 top-6 cursor-pointer"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <Image src={assets.close_black} alt="" className="w-5 dark:hidden" />
            <Image src={assets.close_white} alt="" className="w-5 hidden dark:block" />
          </button>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href} onClick={closeMenu} className="font-ovo">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

export default Navbar

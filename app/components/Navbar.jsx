import { assets } from "@/assets/assets"
import Image from "next/image"
import { useRef } from "react"
const Navbar = () => {
  const sideMenuRef = useRef()
  const openMenu = () => {
    sideMenuRef.current.style.transform = 'translateX(-16rem)'
  }
  const closeMenu = () => {
    sideMenuRef.current.style.transform = 'translateX(16rem)'
  }
  return (
    <>
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%]">
        <Image src={assets.header_bg_color} alt="" className="w-full" />
      </div>
      <nav className="w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50">
        <a href="#top">
          <Image
            src={assets.logo_adit}
            alt="."
            className="w-28 cursor-pointer mr-14 mt-2"
          ></Image>
        </a>
        <ul className="hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 bg-white/75 shadow-sm">
          <li>
            <a href="#top" className="font-ovo">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="font-ovo">About me</a>
          </li>
          <li>
            <a href="#services" className="font-ovo">Services</a>
          </li>
          <li>
            <a href="#work" className="font-ovo">Work Experience</a>
          </li>
          <li>
            <a href="#contact" className="font-ovo">Contact me</a>
          </li>
        </ul>
        <div className="flex items-center gap-4">
          <button>
            <Image src={assets.moon_icon} alt="" className="w-6" />
          </button>
          <a
            href="#contact"
            className="font-ovo hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4"
          >
            Contact
            <Image src={assets.arrow_icon} alt="." className="w-3"></Image>
          </a>
          <button className="block md:hidden ml-3">
            <Image src={assets.menu_black} alt="" className="w-6 cursor-pointer" onClick={openMenu} />
          </button>
        </div>
        <ul ref={sideMenuRef} className="flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 transition duration-500">
          <div className="absolute right-6 top-6">
            <Image src={assets.close_black} onClick={closeMenu} alt="" className="w-5 cursor-pointer" />
          </div>
          <li>
            <a href="#top" className="">
              Home
            </a>
          </li>
          <li>
            <a href="#about">About me</a>
          </li>
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#work">Work Experience</a>
          </li>
          <li>
            <a href="#contact">Contact me</a>
          </li>
        </ul>
      </nav>
    </>
  )
}

export default Navbar

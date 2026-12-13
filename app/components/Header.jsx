import { assets, profile } from "@/assets/assets"
import React from "react"
import Image from "next/image"

const Header = () => {
  return (
    <div
      id="top"
      className="w-11/12 max-w-3xl text-center mx-auto min-h-screen pt-24 flex flex-col items-center justify-center gap-4"
    >
      <div>
        <Image
          src={assets.profile_pic}
          alt={profile.name}
          className="rounded-full w-32"
          priority
        />
      </div>
      <h3 className="flex items-end gap-2 text-xl md:text-2xl mb-3 font-ovo">
        Hi! I&apos;m {profile.name} 👋🏻
      </h3>
      <h1 className="text-3xl sm:text-6xl lg:text-[66px] font-ovo">
        {profile.role} based in Indonesia
      </h1>
      <p className="max-w-2xl mx-auto font-ovo">
        I build and maintain internal business applications, SAP ERP
        integrations and IoT monitoring systems for automotive manufacturing at
        New Armada Group in Bekasi.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
        <a
          href="#contact"
          className="px-10 py-3 border border-white rounded-full bg-black text-white dark:bg-transparent flex items-center gap-2"
        >
          contact me
          <Image src={assets.right_arrow_white} alt="" className="w-4" />
        </a>
        <a
          href="/Adiatma-Dewa-Laksana-CV.pdf"
          download
          className="px-10 py-3 border rounded-full border-gray-500 flex dark:bg-white dark:text-black items-center gap-2"
        >
          my resume
          <Image src={assets.download_icon} alt="" className="w-4" />
        </a>
      </div>
    </div>
  )
}

export default Header

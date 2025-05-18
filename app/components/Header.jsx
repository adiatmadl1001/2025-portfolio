import { assets } from "@/assets/assets"
import React from "react"
import Image from "next/image"

const Header = () => {
  return (
    <>
      <div className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4">
        <div>
          <Image
            src={assets.profile_pic}
            alt=""
            className="rounded-full w-32"
          />
        </div>
        <h3 className="flex items-end gap-2 text-xl md:text-2xl mb-3 font-ovo">
          Hi! I'm Adiatma Dewa L.👋🏻
        </h3>
        <h1 className="text-3xl sm:text-6xl lg:text-[-66px] font-ovo">
          Fullstack Web Developer based in Indonesia
        </h1>
        <p className="max-w-2xl mx-auto font-vvo">
          I am a Web Developer from Bekasi, Indonesia, with 2 years of
          experience working in manufacturing industry as an IT Staff and 3
          years of college majoring in informatics engineering
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
          <a
            href="#contact"
            className="font-outfit px-10 py-3 border border-white rounded-full bg-black text-white flex items-center gap-2"
          >
            contact me
            <Image src={assets.right_arrow_white} alt="" className="w-4" />
          </a>
          <a
            href="/sample-resume.pdf"
            download
            className="font-outfit px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2"
          >
            my resume
            <Image src={assets.download_icon} alt="" className="w-4" />
          </a>
        </div>
      </div>
    </>
  )
}

export default Header

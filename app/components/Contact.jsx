import { assets, profile } from "@/assets/assets"
import React from "react"
import Image from "next/image"

const Contact = () => {
  return (
    <div id="contact" className="w-full px-[12%] py-20 scroll-mt-20 text-center">
      <h4 className="mb-2 text-lg font-ovo">Connect with me</h4>
      <h2 className="text-5xl font-ovo">Get in touch</h2>
      <p className="max-w-2xl mx-auto mt-5 mb-10 font-ovo">
        Open to IT application development roles and collaboration. Reach me by
        email or on LinkedIn.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={`mailto:${profile.email}`}
          className="px-8 py-3 rounded-full bg-black text-white flex items-center gap-2 dark:bg-white dark:text-black"
        >
          <Image src={assets.mail_icon_dark} alt="" className="w-5 dark:hidden" />
          <Image src={assets.mail_icon} alt="" className="w-5 hidden dark:block" />
          {profile.email}
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-3 rounded-full border border-gray-500 flex dark:border-white/50 items-center gap-2"
        >
          LinkedIn
          <Image src={assets.arrow_icon} alt="" className="w-3 dark:hidden" />
          <Image src={assets.arrow_icon_dark} alt="" className="w-3 hidden dark:block" />
        </a>
      </div>
      <footer className="mt-20 pt-6 border-t border-gray-300 text-sm text-gray-500 dark:border-white/20 dark:text-white/60">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </footer>
    </div>
  )
}

export default Contact

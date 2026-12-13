import { assets, infoList, profile, skillGroups } from "@/assets/assets"
import React from "react"
import Image from "next/image"

const About = () => {
  return (
    <div id="about" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-lg font-ovo">Introduction</h4>
      <h2 className="text-center text-5xl font-ovo">About me</h2>
      <div className="flex w-full flex-col lg:flex-row items-center gap-20 my-20">
        <div className="w-64 sm:w-80 rounded-3xl max-w-none">
          <Image src={assets.user_pic} alt={profile.name} className="w-full rounded-3xl" />
        </div>

        <div className="flex-1">
          <p className="mb-10 max-w-2xl font-ovo">{profile.summary}</p>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
            {infoList.map(({ icon, iconDark, title, description }) => (
              <li
                className="border-[0.5px] border-gray-400 rounded-xl p-6 hover:bg-lightHover hover:-translate-y-1 duration-500 dark:border-white/50 dark:hover:bg-darkHover/50"
                key={title}
              >
                <Image src={icon} alt="" className="w-7 mt-3 dark:hidden" />
                <Image src={iconDark} alt="" className="w-7 mt-3 hidden dark:block" />
                <h3 className="my-4 font-semibold text-gray-700 dark:text-white">{title}</h3>
                <p className="text-gray-600 text-sm dark:text-white/80">{description}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 max-w-2xl flex flex-col gap-4">
            {skillGroups.map(({ title, items }) => (
              <div key={title}>
                <h4 className="text-gray-700 dark:text-white font-semibold mb-2">{title}</h4>
                <ul className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-6 px-3 py-1 border border-gray-300 rounded-full text-gray-600 dark:border-white/30 dark:text-white/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default About

import { serviceData } from "@/assets/assets"
import React from "react"
import Image from "next/image"

const Services = () => {
  return (
    <div id="services" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-lg font-ovo">What I do</h4>
      <h2 className="text-center text-5xl font-ovo">My services</h2>
      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-ovo">
        From the production floor to the ERP back office, I build the systems
        that connect people, machines and data.
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 my-10">
        {serviceData.map(({ icon, iconDark, title, description }) => (
          <div
            key={title}
            className="border border-gray-400 rounded-lg px-8 py-12 hover:shadow-[4px_4px_0_#000] hover:bg-lightHover hover:-translate-y-1 duration-500 dark:border-white/50 dark:hover:bg-darkHover dark:hover:shadow-[4px_4px_0_#fff]"
          >
            <Image src={icon} alt="" className="w-10 dark:hidden" />
            <Image src={iconDark ?? icon} alt="" className="w-10 hidden dark:block" />
            <h3 className="text-lg my-4 text-gray-700 dark:text-white">{title}</h3>
            <p className="text-sm text-gray-600 leading-5 dark:text-white/80">{description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services

import { achievementData, experienceData, projectData } from "@/assets/assets"
import React from "react"

const Work = () => {
  return (
    <div id="work" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-lg font-ovo">My journey</h4>
      <h2 className="text-center text-5xl font-ovo">Work experience</h2>

      <div className="max-w-3xl mx-auto my-16 flex flex-col gap-10">
        {experienceData.map(({ company, role, location, period, points }) => (
          <div key={company} className="border-l-2 border-gray-400 pl-6 dark:border-white/50">
            <p className="text-sm text-gray-500 dark:text-white/60">{period}</p>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">{role}</h3>
            <p className="text-gray-600 mb-4 dark:text-white/80">
              {company} · {location}
            </p>
            <ul className="list-disc pl-5 flex flex-col gap-2 text-gray-600 text-sm leading-6 dark:text-white/80">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="text-center text-3xl font-ovo mb-10">Selected projects</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {projectData.map(({ title, stack, description }) => (
          <div
            key={title}
            className="border border-gray-400 rounded-lg p-6 hover:shadow-[4px_4px_0_#000] hover:-translate-y-1 duration-500 dark:border-white/50 dark:hover:shadow-[4px_4px_0_#fff]"
          >
            <h4 className="text-lg font-semibold text-gray-800 dark:text-white">{title}</h4>
            <p className="text-sm text-gray-600 leading-6 dark:text-white/80 my-3">{description}</p>
            <ul className="flex flex-wrap gap-2">
              {stack.map((tech) => (
                <li
                  key={tech}
                  className="text-xs leading-5 px-2 py-0.5 rounded-full bg-lightHover text-gray-700 dark:bg-darkHover dark:text-white"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="text-center text-3xl font-ovo mt-16 mb-8">Achievements</h3>
      <div className="max-w-3xl mx-auto flex flex-col gap-4">
        {achievementData.map(({ title, detail }) => (
          <div key={title} className="border border-gray-400 rounded-lg p-6 dark:border-white/50">
            <h4 className="font-semibold text-gray-800 dark:text-white">🏆 {title}</h4>
            <p className="text-sm text-gray-600 leading-6 dark:text-white/80 mt-2">{detail}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Work

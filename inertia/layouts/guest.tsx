import { PropsWithChildren } from 'react'

export default function GuestLayout({ children }: PropsWithChildren) {
  return (
    <div className="h-full min-h-screen flex items-center px-8 lg:px-14 bg-[url('https://www.mdanderson.org/content/mda/en/cancerwise/2023/10/healthy-foods-to-eat-during-cancer-treatment/jcr:content/blog/adaptiveimage.resize.1296.0.high.jpg/1696015121644.jpg')] bg-cover">
      <div className="w-full lg:w-1/3 bg-white rounded-3xl p-1 lg:p-4 shadow-lg  bg-opacity-80 min-h-80">
        {children}
      </div>
      <div className="flex-1"></div>
    </div>
  )
}

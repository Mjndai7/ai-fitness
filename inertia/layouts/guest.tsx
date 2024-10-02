import { PropsWithChildren } from 'react'

export default function GuestLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex col gap-4 bg-white bg-opacity-0">
      <div className="w-full pt-20 md:pt-0 md:w-1/2  bg-white rounded-3xl p-1 lg:p-4   bg-opacity-0 min-h-70 flex justify-center items-center">
        {children}
      </div>
      
      <div className="hidden sm:flex h-full w-1/2 min-h-screen justify-center items-center px-8 lg:px-14 bg-[url('https://img.freepik.com/free-photo/clipboard-fitness-elements_23-2147692042.jpg?t=st=1727885797~exp=1727889397~hmac=e7361771377626e2b8b27cb837a2f9ba2f313f643900f2dcdbdbef4dd4c2b98b&w=740')] bg-cover"></div>


    
    </div>
  )
}




import { PropsWithChildren } from 'react'

import Footer from '~/components/footer'

export default function GuestLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex flex-col min-h-screen bg-white ">
      {/* Header */}
      <header className="  h-[70px] z-30 w-full flex justify-center content-center max-w-6xl mt-4">
        <div className="w-full mx-4  flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className=" ">
              <img
                src="/icons/aura.png"
                alt="MyFitnessBuddy Logo"
                className="object-cover h-[35px] w-[45px] lg:h-[55px] lg:w-[75px] "
              />
            </div>
            <div className="font-bold text:2xl lg:text-3xl tracking-tighter leading-none text-gray-900">
              MYFITNESS
              <br />
              <span className="text-[#95E792]">
                BUDDY
                <sup className="text-xs md:align-super ml-0.5 ">©</sup>
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow ">
        <div className="relative flex flex-col md:flex-row min-h-[calc(100vh-128px)] bg-white">
          {/* Mobile version */}
          <div className="md:hidden w-full bg-white">
            <div className=" ">
              <div
                className="absolute inset-0 bg-cover bg-center "
                style={{
                  backgroundImage:
                    "url('https://img.freepik.com/free-photo/clipboard-fitness-elements_23-2147692042.jpg?t=st=1727885797~exp=1727889397~hmac=e7361771377626e2b8b27cb837a2f9ba2f313f643900f2dcdbdbef4dd4c2b98b&w=740')",
                  opacity: 0,
                }}
              ></div>
              <div className="relative h-full  bg-white bg-transparent p-8 ">{children}</div>
            </div>
          </div>

          {/* Desktop version */}
          <div className="hidden md:flex w-full p-2 md:my-3 md:mx-auto max-w-6xl bg-white  ">
            <div className="w-1/2 flex justify-start mt-16 mx-auto">
              <div className="w-full mx-auto max-w-md ">{children}</div>
            </div>
            <div
              className="w-[500px] h-[600px] xl:w-[550px] bg-cover bg-center rounded-2xl"
              style={{
                backgroundImage:
                  "url('https://img.freepik.com/free-photo/clipboard-fitness-elements_23-2147692042.jpg?t=st=1727885797~exp=1727889397~hmac=e7361771377626e2b8b27cb837a2f9ba2f313f643900f2dcdbdbef4dd4c2b98b&w=740')",
              }}
            ></div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mx-2 md:mx-4 mb-2 md:mb-4">
        <Footer />
      </footer>
    </div>
  )
}

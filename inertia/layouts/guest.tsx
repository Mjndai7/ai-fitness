import { PropsWithChildren } from 'react'
import { GalleryVerticalEnd } from 'lucide-react'

export default function GuestLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex flex-col min-h-screen ">
      {/* Header */}
      <header className=" md:bg-[#e0eaf5] h-[70px] z-30 w-full flex justify-center content-center">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <a href="/" className='flex col gap-2'>
            <img src="/icons/logo.svg" alt="Logo" className="w-10 h-10" />
            <span className="text-[#2e77ae] ml-2 text-xl font-bold hidden md:block">MyFitnessBuddy</span>
            </a>
           
          </div>
          <div className="space-x-4">
            <a href="/login" className="text-[#2e77ae] hover:text-primary-600">
              Login
            </a>
            <a href="/register" className=" bg-[#2e77ae] text-white px-4 py-2 rounded-md hover:bg-primary-600">
              Join Us Today
            </a>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow ">
        <div className="relative flex flex-col md:flex-row min-h-[calc(100vh-128px)] bg-[#e0eaf5]">
          {/* Mobile version */}
          <div className="md:hidden w-full ">
            <div className=" ">
              <div 
                className="absolute inset-0 bg-cover bg-center "
                style={{
                  backgroundImage: "url('https://img.freepik.com/free-photo/clipboard-fitness-elements_23-2147692042.jpg?t=st=1727885797~exp=1727889397~hmac=e7361771377626e2b8b27cb837a2f9ba2f313f643900f2dcdbdbef4dd4c2b98b&w=740')",
                  opacity: 0.1
                }}
              ></div>
              <div className="relative h-full  bg-white bg-transparent p-8 ">              
                {children}
              </div>
            </div>
          </div>

          {/* Desktop version */}
          <div className="hidden md:flex w-full p-10 md:my-10 md:mx-auto max-w-5xl bg-white  ">
            <div className="w-1/2 flex justify-center items-center p-8">
              <div className="w-full max-w-md">               
                {children}
              </div>
            </div>
            <div 
              className="w-[500px] h-[600px] bg-cover bg-center"
              style={{
                backgroundImage: "url('https://img.freepik.com/free-photo/clipboard-fitness-elements_23-2147692042.jpg?t=st=1727885797~exp=1727889397~hmac=e7361771377626e2b8b27cb837a2f9ba2f313f643900f2dcdbdbef4dd4c2b98b&w=740')"
              }}
            ></div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 py-4">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <nav className="space-x-4">
            <a href="/terms" className="hover:text-gray-900">
              Terms and Conditions
            </a>
            <a href="/privacy" className="hover:text-gray-900">
              Privacy Policy
            </a>
            <a href="/data-protection" className="hover:text-gray-900">
              Data Protection
            </a>
          </nav>
          <p className="mt-2">&copy; {new Date().getFullYear()} MyFitnessBuddy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
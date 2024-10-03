import { PropsWithChildren } from 'react'

export default function GuestLayout({ children }: PropsWithChildren) {
  return (
    <div className="relative flex flex-col md:flex-row min-h-screen bg-white">
      {/* Background image for small devices */}
      <div 
        className="absolute inset-0 bg-cover bg-center md:hidden"
        style={{
          backgroundImage: "url('https://img.freepik.com/free-photo/clipboard-fitness-elements_23-2147692042.jpg?t=st=1727885797~exp=1727889397~hmac=e7361771377626e2b8b27cb837a2f9ba2f313f643900f2dcdbdbef4dd4c2b98b&w=740')",
          opacity: 0.3
        }}
      ></div>

      {/* Content area */}
      <div className="relative z-10 w-full md:w-1/2 flex justify-center items-center p-4 md:p-8">
        <div className="w-full max-w-md bg-white bg-opacity-90 md:bg-opacity-100 rounded-3xl p-6 md:p-8 shadow-lg">
          {children}
        </div>
      </div>

      {/* Background image for medium and large devices */}
      <div className="hidden md:block w-1/2 bg-cover bg-center" style={{
        backgroundImage: "url('https://img.freepik.com/free-photo/clipboard-fitness-elements_23-2147692042.jpg?t=st=1727885797~exp=1727889397~hmac=e7361771377626e2b8b27cb837a2f9ba2f313f643900f2dcdbdbef4dd4c2b98b&w=740')"
      }}></div>
    </div>
  )
}
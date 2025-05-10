import {
  BiDumbbell,
  BiLogoInstagram,
  BiLogoTwitter,
  BiLogoFacebook,
  BiLogoYoutube,
} from 'react-icons/bi'

export default function Footer() {
  return (
    <footer className="bg-black text-white rounded-3xl ">
      {/* Logo Section */}
      <div className="container mx-auto py-16 px-4">
        <div className="flex flex-col items-center justify-center text-center mb-10">
          <div className="flex items-center gap-2">
            <div className=" ">
              <img
                src="/icons/aura.png"
                alt="MyFitnessBuddy Logo"
                className="object-cover  h-[55px] w-[75px] "
              />
            </div>
            <div className="font-bold text-left text-3xl it tracking-tighter leading-none">
              MYFITNESS
              <br />
              <span className="text-[#95E792]">
                BUDDY<sup className="text-xs align-super ml-0.5">©</sup>
              </span>
            </div>
          </div>
          <p className="text-gray-400 mt-4 max-w-md text-base">
            Your personal companion for fitness tracking, nutrition logging, and progress
            visualization. Start your journey to a healthier, stronger you today.
          </p>
        </div>

        {/* Social Media Links */}
        <div className="flex justify-center space-x-4 ">
          <a
            href="#"
            className="border border-gray-700 rounded-full p-3 hover:border-emerald-400 hover:bg-black transition-colors"
            aria-label="Instagram"
          >
            <BiLogoInstagram className="h-5 w-5 text-gray-300 hover:text-emerald-400" />
          </a>
          <a
            href="#"
            className="border border-gray-700 rounded-full p-3 hover:border-emerald-400 hover:bg-black transition-colors"
            aria-label="Twitter"
          >
            <BiLogoTwitter className="h-5 w-5 text-gray-300 hover:text-emerald-400" />
          </a>
          <a
            href="#"
            className="border border-gray-700 rounded-full p-3 hover:border-emerald-400 hover:bg-black transition-colors"
            aria-label="Facebook"
          >
            <BiLogoFacebook className="h-5 w-5 text-gray-300 hover:text-emerald-400" />
          </a>
          <a
            href="#"
            className="border border-gray-700 rounded-full p-3 hover:border-emerald-400 hover:bg-black transition-colors"
            aria-label="YouTube"
          >
            <BiLogoYoutube className="h-5 w-5 text-gray-300 hover:text-emerald-400" />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} MyFitnessBuddy. All rights reserved.
            </p>
            <p className="text-sm text-gray-400 mt-2 md:mt-0">
              Designed with ♥ for a healthier you
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}


import Link from "next/link";
import { footerLinks, socialMedia, openingHours } from "@/constants/data";
import Image from "next/image";
import { Content } from "../ui";
import { getOpeningHours } from "@/services/api";

const Footer = async () => {
const openingHours = await getOpeningHours();
  return (
    <footer className="bg-[#151515] text-white">
      <div className="page-wrapper pt-14 pb-8">
        <div className="grid grid-cols-0 md:grid-cols-2 lg:grid-cols-6 md:gap-16 gap-8 mb-8">
          {/* Left Column - Logo and Description */}
          <div className="space-y-[30px] col-span-2">
            <Link href="/">
           <div className="flex justify-start">
  <div className="relative w-[116px] md:w-[136px] h-14 md:h-[68px]">
    <Image
      src="/logo.png"
      alt="Bedia Pottery Logo"
      fill
      className="object-contain"
    />
  </div>
</div>
            </Link>
            <Content className="2xl:text-[22px]  xl:text-lg !md:text-base  !text-white mb-2.5">
            The World’s First Luxury Clay & Dine​
            </Content>
            <div className="flex">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.967 15.3869C16.3607 15.1444 15.6743 15.2131 15.1281 15.571L14.1158 16.2342C13.4914 16.6433 12.685 16.6794 12.0644 16.2646C10.3512 15.1197 8.87993 13.6484 7.73496 11.9352C7.32018 11.3146 7.35633 10.5082 7.76541 9.88377L8.42864 8.87148C8.78647 8.32533 8.85516 7.63889 8.61267 7.03265L7.5025 4.25722C7.19877 3.4979 6.46335 3 5.64554 3H3.82804C3.2976 3 2.7889 3.21071 2.41382 3.58579L1.76624 4.23337C1.34409 4.65552 1.12676 5.24512 1.21166 5.83606C1.82507 10.1054 3.8044 14.0716 6.86619 17.1334C9.92797 20.1952 13.8942 22.1745 18.1636 22.7879C18.7545 22.8729 19.3441 22.6555 19.7662 22.2334L20.4138 21.5858C20.7889 21.2107 20.9996 20.702 20.9996 20.1716V18.3541C20.9996 17.5363 20.5017 16.8008 19.7424 16.4971L16.967 15.3869Z" stroke="white" strokeWidth="1.5" strokeMiterlimit="10"/>
<path d="M16.5 4H18.9C20.0046 4 20.9 4.89543 20.9 6V8.5" stroke="white" strokeWidth="1.5" strokeMiterlimit="10"/>
<path d="M20.9004 4L15.9004 9" stroke="white" strokeWidth="1.5" strokeMiterlimit="10"/>
</svg>
 <Content className="  !text-white !font-medium mb-2.5 ml-2">
          Mob: +971569569088 

            </Content>
            </div>
        
          </div>

          {/* Middle-Left Column - Links */}
        

          {/* Middle-Right Column - Opening Hours */}
          <div className="mt-4">
            <h3 className="font-semibold lg:mb-10 mb-6 2xl:text-2xl  xl:text-xl">Opening Hours</h3>
            <ul className="space-y-4  2xl:text-[22px]  xl:text-lg">
              <li>
                <p className="font-normal">{openingHours[0]?.days}</p>
           <p className="font-light">
  {openingHours[0]?.openTime}: {openingHours[0]?.closeTime}
</p>
              </li>
            </ul>
          </div>

          {/* Right Column - Newsletter & Social Media */}
          <div className="mt-4">
              <h3 className=" 2xl:text-2xl  xl:text-xl font-medium lg:mb-10 mb-6">Follow Us On:</h3>
              <div className="flex gap-8">
                {socialMedia.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="md:w-14 md:h-14 w-9 h-9 rounded-full border-[0.5px] border-secondary-off flex items-center justify-center hover:border-white/50 transition-colors duration-200"
                    aria-label={social.name}
                  >
                    <Image
                      src={social.icon}
                      alt={social.name}
                      width={24}
                      height={24}
                      className="md:w-7 md:h-7 w-4 h-4 object-contain"
                    />
                  </a>
                ))}
              </div>
          </div>
              <div className="relative  overflow-hidden h-64 rounded-[5px] col-span-2">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.198509554!2d55.2703!3d25.2048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDEyJzE3LjMiTiA1NcKwMTYnMTMuMSJF!5e0!3m2!1sen!2sae!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
              <div className="absolute bottom-2 right-2 bg-gray-200/90 px-3 py-1.5 rounded flex items-center gap-1.5 text-gray-700 text-sm cursor-pointer hover:bg-gray-300/90 transition-colors">
                <span>View large map</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                  />
                </svg>
              </div>
            </div>
        </div>

        <div className=" pt-12 flex flex-col md:flex-row justify-between md:items-center ">
          <Content className="  !text-white order-2 md:order-1  md:mb-0 xl:text-lg !md:text-base">
            Made With Love By Bedia Prive LLC © 2026
          </Content>
          <Content className="  !text-white order-1 md:order-2 mb-4 md:mb-0 xl:text-lg !md:text-base">
            <Link href="/privacy" className="">
              Privacy Policy
            </Link>
          </Content>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

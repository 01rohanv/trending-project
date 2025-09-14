import Image from "next/image";
import { FaLinkedin, FaFacebook, FaYoutube, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10">
          <div>
            <Image
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDLAfA6ZdAvVCUHJ7-etfTr5nKLSlOidIxGQ&s"
              alt="AL Circle"
              width={140}
              height={40}
              className="mb-6"
              loading="lazy"
            />
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4 uppercase text-sm">
              About AL Circle
            </h3>
            <div className="flex">
              <div>
                <ul className="space-y-2 text-sm">
                  <li>Company Profile</li>
                  <li>Team</li>
                  <li>Careers</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li>Information Services</li>
                  <li>Business Tools</li>
                  <li>FAQs</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4 uppercase text-sm">
              What We Offer
            </h3>
            <div className="flex gap-4">
              <div>
                <ul className="space-y-2 text-sm">
                  <li>News</li>
                  <li>Advertisement Opportunities</li>
                  <li>Reports</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li>e-Magazine</li>
                  <li>Business Leads</li>
                  <li>Featured Companies</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 my-8"></div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <ul className="space-y-2 text-sm">
              <li>Press Release</li>
              <li>Contact Us</li>
              <li>Disclaimer</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          <div>
            <ul className="space-y-2 text-sm">
              <li>Aluminium Associations</li>
              <li>Testimonials</li>
              <li>Privacy Policy</li>
              <li>Site Map</li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold">AL Circle News App</p>
            <div className="flex gap-2 mt-2">
              <Image
                src="/appstore.png"
                alt="App Store"
                width={120}
                height={40}
                loading="lazy"
              />
              <Image
                src="/playstore.png"
                alt="Google Play"
                width={120}
                height={40}
                loading="lazy"
              />
            </div>
            <p className="text-sm font-semibold mt-4">AL Biz App</p>
            <div className="flex gap-2 mt-2">
              <Image
                src="/appstore.png"
                alt="App Store"
                width={120}
                height={40}
                loading="lazy"
              />
              <Image
                src="/playstore.png"
                alt="Google Play"
                width={120}
                height={40}
                loading="lazy"
              />
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4 text-sm">
              AL Circle Newsletter
            </h3>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-3 py-2 w-full text-black rounded-l-md"
              />
              <button className="bg-purple-600 px-4 rounded-r-md text-white font-medium">
                SUBSCRIBE
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-400">
              Sign up to get handpicked news and features in your inbox
            </p>

            <div className="flex gap-4 mt-4 text-xl text-white">
              <FaLinkedin className="hover:text-purple-500 cursor-pointer" />
              <FaFacebook className="hover:text-purple-500 cursor-pointer" />
              <FaYoutube className="hover:text-purple-500 cursor-pointer" />
              <MdEmail className="hover:text-purple-500 cursor-pointer" />
              <FaInstagram className="hover:text-purple-500 cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} AL Circle. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

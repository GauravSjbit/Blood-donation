import React from 'react';

function FooterPage() {
  return (
   
      <footer className="bg-white border-t border-gray-200 ">
        <div className="mx-auto max-w-7xl px-4  sm:px-6 lg:px-8 ml-36">
          <div className="grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
             
            <div>
              <h2 className="mb-6 text-sm font-semibold text-black uppercase light:text-black">Company</h2>
              <ul className="text-black space-y-3">
                <li><a href="#" className="hover:underline">About</a></li>
                <li><a href="#" className="hover:underline">Careers</a></li>
                <li><a href="#" className="hover:underline">Brand Center</a></li>
                <li><a href="#" className="hover:underline">Blog</a></li>
              </ul>
            </div>

            {/* Help Center */}
            <div>
              <h2 className="mb-6 text-sm font-semibold text-black uppercase  ">Help Center</h2>
              <ul className="text-black space-y-3">
                <li><a href="#" className="hover:underline">Discord Server</a></li>
                <li><a href="#" className="hover:underline">Twitter</a></li>
                <li><a href="#" className="hover:underline">Facebook</a></li>
                <li><a href="#" className="hover:underline">Contact Us</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h2 className="mb-6 text-sm font-semibold text-black uppercase ">Legal</h2>
              <ul className="text-black space-y-3">
                <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                <li><a href="#" className="hover:underline">Licensing</a></li>
                <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
              </ul>
            </div>

            {/* Download */}
            <div>
              <h2 className="mb-6 text-sm font-semibold text-black uppercase  ">Download</h2>
              <ul className="text-black space-y-3">
                <li><a href="#" className="hover:underline">iOS</a></li>
                <li><a href="#" className="hover:underline">Android</a></li>
                <li><a href="#" className="hover:underline">Windows</a></li>
                <li><a href="#" className="hover:underline">MacOS</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between border-t border-gray-200 py-6">
            <span className="text-sm text-black   text-center md:text-left">
              © 2025 <a href="#" className="hover:underline">YourCompany™</a>. All Rights Reserved.
            </span>

            <div className="flex space-x-5 mt-4 md:mt-0">
              {[
                { label: 'Facebook', icon: 'facebook', href: '#' },
                { label: 'Discord', icon: 'discord', href: '#' },
                { label: 'Twitter', icon: 'twitter', href: '#' },
                { label: 'GitHub', icon: 'github', href: '#' },
                { label: 'Dribbble', icon: 'dribbble', href: '#' },
              ].map((item, index) => (
                <a key={index} href={item.href} className="text-gray-400 hover:text-gray-900 dark:hover:text-white" aria-label={item.label}>
                  <span className="sr-only">{item.label}</span>
                  <svg className="w-5 h-5" fill="currentColor" aria-hidden="true">
                    {/* Placeholder for icon paths */}
                    <circle cx="10" cy="10" r="8" /> {/* Replace with actual icons if using Heroicons or Lucide */}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
  
  );
}

export default FooterPage;

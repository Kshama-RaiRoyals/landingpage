import React, { useState } from "react";

const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About Us", href: "#" },
    { name: "Services", href: "#" },
    { name: "Contact Us", href: "#" },
  ];

  return (
    <header className="bg-white shadow-sm h-[12vh] flex items-center">
      <nav
        className="mx-auto flex max-w-[100vw] items-center justify-between px-[4vw] w-full"
        aria-label="Global"
      >
        {/* Logo */}
        <div className="flex lg:flex-1">
          <a
            href="#"
            className="font-bold tracking-tight text-blue-500 text-[3vmax]"
          >
            Hello.
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="p-[1vmin] text-gray-700"
            onClick={() => setMobileMenuOpen(true)}
          >
            <svg
              className="w-[6vmin] h-[6vmin]"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-3.75 5.25h3.75"
              />
            </svg>
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex gap-[3vw]">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-[1.2vw] font-semibold text-gray-900"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <a
            href="#"
            className="rounded-full bg-sky-500 px-[2vw] py-[1vh] text-[1.1vw] font-semibold text-white shadow hover:bg-sky-600"
          >
            Get Started.
          </a>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 z-10 ${
          mobileMenuOpen ? "block" : "hidden"
        }`}
      >
        <div className="fixed inset-0 bg-black/20" />

        <div className="fixed right-0 top-0 h-full w-[80vw] bg-white px-[6vw] py-[4vh] shadow-xl">
          <div className="flex items-center justify-between">
            <a
              href="#"
              className="font-bold text-blue-500 text-[6vmin]"
            >
              Hello.
            </a>
            <button
              type="button"
              className="p-[1vmin] text-gray-700"
              onClick={() => setMobileMenuOpen(false)}
            >
              <svg
                className="w-[6vmin] h-[6vmin]"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="mt-[5vh]">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-[3vw] py-[2vh] rounded-lg text-[4vmin] font-semibold text-gray-900 hover:bg-gray-100"
              >
                {item.name}
              </a>
            ))}

            <a
              href="#"
              className="mt-[3vh] block text-center rounded-full bg-sky-500 px-[5vw] py-[2vh] text-[4vmin] font-semibold text-white shadow hover:bg-sky-600"
            >
              Get Started.
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

import Image from "next/image";
import Link from "next/link";

export function TopNavbar() {
  return (
    <div className="flex items-center justify-between py-5 px-5 text-black">
      <Link href="/" className="flex items-center gap-2">
        <Image
          src="/sidebar/logo.png"
          height={20}
          width={20}
          alt="Logo"
          className="size-10"
        />
        <h3 className="text-3xl font-semibold uppercase">
          Revio AI<span className="text-blue-500 ">.</span>
        </h3>
      </Link>

      <div className=" font-medium">
        {/* <Link href="/signUp">
          <button className="py-2 px-4 border-2 border-black text-black rounded-full hover:bg-black hover:text-white transition duration-300">
            Get Started
          </button>
        </Link> */}

        <Link href="/login">
          <div className="relative group">
            <button className="relative inline-block p-px font-semibold leading-6 text-white bg-gray-800  cursor-pointer rounded-xl shadow-zinc-900 transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95">
              <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-400 via-blue-500 to-purple-500 p-[2px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></span>

              <span className="relative z-10 block px-4 py-2 rounded-xl bg-gray-950">
                <div className="relative z-10 flex items-center space-x-1">
                  <span className="transition-all duration-500 group-hover:translate-x-1">
                  Get Started
                  </span>
                  <svg
                    className="w-6 h-6 transition-transform duration-500 group-hover:translate-x-1"
                    data-slot="icon"
                    aria-hidden="true"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      clip-rule="evenodd"
                      d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
                      fill-rule="evenodd"
                    ></path>
                  </svg>
                </div>
              </span>
            </button>
          </div>
          </Link>
        {/* <Link href="/login">
          <button className="py-2 px-4 border-2 border-black bg-black text-white rounded-full hover:bg-white hover:text-black transition duration-300">
            Login
          </button>
        </Link> */}
      </div>
    </div>
  );
}

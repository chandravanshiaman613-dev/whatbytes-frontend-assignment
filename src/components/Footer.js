import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#003366] text-white mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold text-base mb-3">Filters</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              <li>
                <Link href="/?category=All" className="hover:text-white">
                  All
                </Link>
              </li>
              <li>
                <Link href="/?category=Electronics" className="hover:text-white">
                  Electronics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-3">About Us</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              <li>
                <Link href="/" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-3">Follow Us</h3>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-[#1877f2] flex items-center justify-center font-bold text-sm hover:opacity-90"
              >
                f
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-8 h-8 rounded-full bg-[#1da1f2] flex items-center justify-center font-bold text-sm hover:opacity-90"
              >
                t
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-[#2563eb] flex items-center justify-center font-bold text-sm hover:opacity-90"
              >
                in
              </a>
            </div>
          </div>
        </div>
        <p className="text-xs text-blue-300 mt-8 text-center">
          Copyright Whatbytes
        </p>
      </div>
    </footer>
  );
}

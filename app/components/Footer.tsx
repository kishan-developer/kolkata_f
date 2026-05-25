export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 py-16 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Logo + Social + Copyright */}
        <div>
          <h2 className="text-3xl font-semibold">Media FleeBlue</h2>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-4">
            <a href="#" className="text-black text-xl">f</a>
            <a href="#" className="text-black text-xl">in</a>
            <a href="#" className="text-black text-xl">□</a>
            <a href="#" className="text-black text-xl">⟠</a>
            <a href="#" className="text-black text-xl">✕</a>
          </div>

          {/* Copyright */}
          <p className="text-sm mt-6">© Media FleetBlue.</p>
          <p className="text-sm">All rights reserved 2026</p>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Services</h3>
          <ul className="space-y-3 text-[15px]">
            <li>SEO</li>
            <li>Social Media Marketing</li>
            <li>Website Development</li>
            <li>Google My Business</li>
            <li>Branding</li>
            <li>Whatsapp Marketing</li>
          </ul>
        </div>

        {/* About */}
        <div>
          <h3 className="text-lg font-semibold mb-4">About</h3>
          <ul className="space-y-3 text-[15px]">
            <li>About Us</li>
            <li>Team</li>
            <li>Career</li>
            <li>Clients</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-[15px]">
            <li>Work</li>
            <li>Blog</li>
            <li>Reach Us</li>
            <li>Site Map</li>
          </ul>

         
        </div>
      </div>
    </footer>
  );
}
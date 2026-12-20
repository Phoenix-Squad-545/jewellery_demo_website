import Divider from "../common/Divider";

export default function ContactStrip() {
  return (

    <section
      id="contact"
      className="bg-offwhite py-20"
    >

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">

        {/* Left Logo Box */}

        <div className="bg-charcoal p-10">

          <h3 className="font-cinzel text-xl tracking-widest">

            ✦ Radha Gold Jewellers

          </h3>

          <span className="block font-cormorant text-gold italic mt-1">

            

          </span>

          <p className="text-white/60 text-sm leading-relaxed mt-6">

            Old No.43, New No.36, North Mada Street, <br />
            Mylapore, Chennai-600004, <br />
            Tamil Nadu

          </p>

        </div>

        {/* Contact Info */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Phone */}

          <div>

         <span className="text-gold text-xs tracking-[0.3em]">

              ✦

            </span>

            <h4 className="font-cinzel text-xs tracking-widest mt-2">

              Phone Number

            </h4>

            <p className="text-sm text-gray-600 mt-3">

              +91 44 2462 0000

            </p>

          </div>

          {/* Working Hours */}

          <div>

            <span className="text-gold text-xs tracking-[0.3em]">

              ✦

            </span>

            <h4 className="font-cinzel text-xs tracking-widest mt-2">

              Working Hours

            </h4>

            <p className="text-sm text-gray-600 mt-3">

              Monday to Saturday <br />
              10:30 AM to 2:00 PM &amp; 4:00 PM to 9:00 PM

            </p>

            <span className="text-xs text-gray-400">

              Sunday Holiday

            </span>

          </div>

          {/* Email */}

          <div>

            <span className="text-gold text-xs tracking-[0.3em]">

              ✦

            </span>

            <h4 className="font-cinzel text-xs tracking-widest mt-2">

              Email Address

            </h4>

            <p className="text-sm text-gray-600 mt-3">

              radhajewellers@yahoo.com

            </p>

          </div>

        </div>

      </div>

    </section>

  );
}
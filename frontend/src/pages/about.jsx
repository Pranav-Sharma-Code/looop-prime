import { Link } from "react-router-dom";

function About() {
  return (
    <div>

      {/* Header */}
      <section className="bg-[#FAFAF8] border-b border-gray-100">

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">

          <p className="text-[#C8102E] text-sm font-semibold tracking-[0.2em] uppercase">
            About Us
          </p>

          <h1 className="mt-4 text-5xl md:text-6xl font-bold text-[#151922] max-w-4xl">
            Technology with a
            <span className="text-[#C8102E]"> purpose.</span>
          </h1>

          <p className="mt-6 text-gray-500 text-lg max-w-2xl leading-8">
            We combine technology, practical thinking and innovation to
            create solutions that help businesses move forward.
          </p>

        </div>

      </section>


      {/* About */}
      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-16">

            <div>

              <p className="text-[#C8102E] text-sm font-semibold tracking-[0.2em] uppercase">
                Who We Are
              </p>

              <h2 className="mt-4 text-4xl font-bold text-[#151922]">
                Building solutions that make a difference.
              </h2>

            </div>

            <div className="space-y-6 text-gray-500 text-lg leading-8">

              <p>
                Looop Prime System is focused on delivering practical,
                reliable and innovative technology solutions for modern
                organizations.
              </p>

              

              <p>
                Established in 2022 and based in Noida, Looop Prime System
                has quickly become a trusted name as a premier reseller and
                service provider of advanced fire alarm systems. We don’t just
                sell hardware; we provide peace of mind. From state-of-the-art
                smoke detectors to industrial-grade control panels, we curate
                only the best-in-class products from brands like Honeywell and Agni.
              </p>

              <p>
                Our approach is simple — understand the challenge, identify
                the right solution and build something that creates real
                value.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* Values */}
      <section className="py-24 bg-[#FAFAF8]">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center">

            <p className="text-[#C8102E] text-sm font-semibold tracking-[0.2em] uppercase">
              Our Values
            </p>

            <h2 className="mt-3 text-4xl font-bold text-[#151922]">
              What drives us
            </h2>

          </div>


          <div className="grid md:grid-cols-3 gap-6 mt-14">

            <div className="bg-white p-8 rounded-xl border border-gray-100">

              <span className="text-[#F5B51B] text-3xl">
                ●
              </span>

              <h3 className="mt-6 text-xl font-bold">
                Innovation
              </h3>

              <p className="mt-3 text-gray-500 leading-7">
                Always looking for smarter and more effective ways to solve
                problems.
              </p>

            </div>


            <div className="bg-[#C8102E] text-white p-8 rounded-xl">

              <span className="text-[#F5B51B] text-3xl">
                ●
              </span>

              <h3 className="mt-6 text-xl font-bold">
                Reliability
              </h3>

              <p className="mt-3 text-white/70 leading-7">
                Building solutions people can depend on today and tomorrow.
              </p>

            </div>


            <div className="bg-white p-8 rounded-xl border border-gray-100">

              <span className="text-[#C8102E] text-3xl">
                ●
              </span>

              <h3 className="mt-6 text-xl font-bold">
                Partnership
              </h3>

              <p className="mt-3 text-gray-500 leading-7">
                Working together with our clients to achieve meaningful
                results.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="py-20">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold text-[#151922]">
            Let's create something meaningful.
          </h2>

          <p className="mt-5 text-gray-500 text-lg">
            Have a project or idea? We'd love to hear about it.
          </p>

          <Link
            to="/services"
            className="inline-block mt-8 bg-[#C8102E] text-white px-8 py-3.5 rounded-md font-semibold hover:bg-[#A80D26] transition"
          >
            Explore Our Services
          </Link>

        </div>

      </section>

    </div>
  );
}

export default About;
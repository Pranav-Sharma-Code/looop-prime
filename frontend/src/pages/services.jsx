const services = [
  {
    number: "01",
    title: "Technology Solutions",
    description:
      "Modern and scalable technology solutions designed around your business requirements.",
  },
  {
    number: "02",
    title: "System Integration",
    description:
      "Connect applications, platforms and workflows to create a seamless technology ecosystem.",
  },
  {
    number: "03",
    title: "Digital Transformation",
    description:
      "Modernize your processes and adopt technology that improves productivity and performance.",
  },
  {
    number: "04",
    title: "Business Solutions",
    description:
      "Practical solutions that simplify operations and help your organization work smarter.",
  },
  {
    number: "05",
    title: "Custom Solutions",
    description:
      "Purpose-built solutions created around your unique business challenges and requirements.",
  },
  {
    number: "06",
    title: "Support & Maintenance",
    description:
      "Reliable ongoing support to keep your systems efficient, secure and up to date.",
  },
];

function Services() {
  return (
    <div>

      {/* Header */}
      <section className="bg-[#FAFAF8] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">

          <p className="text-[#C8102E] text-sm font-semibold tracking-[0.2em] uppercase">
            Our Services
          </p>

          <h1 className="mt-4 text-5xl md:text-6xl font-bold text-[#151922]">
            Solutions built around
            <span className="text-[#C8102E]"> your needs.</span>
          </h1>

          <p className="mt-6 text-gray-500 text-lg max-w-2xl leading-8">
            From technology and integration to business solutions and
            ongoing support, we help organizations operate better.
          </p>

        </div>
      </section>


      {/* Services */}
      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {services.map((service) => (
              <div
                key={service.number}
                className="group p-8 border border-gray-200 rounded-xl hover:border-[#C8102E]/40 hover:shadow-lg transition duration-300"
              >

                <div className="flex justify-between items-start">

                  <span className="text-5xl font-bold text-[#C8102E]/10 group-hover:text-[#C8102E]/20 transition">
                    {service.number}
                  </span>

                  <span className="text-[#F5B51B] text-2xl">
                    ●
                  </span>

                </div>

                <h2 className="mt-8 text-xl font-bold text-[#151922]">
                  {service.title}
                </h2>

                <p className="mt-4 text-gray-500 leading-7">
                  {service.description}
                </p>

                <div className="mt-7 text-[#C8102E] text-xl">
                  →
                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

    </div>
  );
}

export default Services;
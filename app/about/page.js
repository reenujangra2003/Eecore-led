import CTA from "@/components/CTA";

export const metadata = { title: "About" };

const values = [
  ["Innovation", "We invest in research and technology."],
  ["Quality", "Every product passes through strict testing."],
  ["Customer first", "Your needs guide our solutions."],
  ["Integrity", "We build relationships based on trust."],
  ["Sustainability", "We support Make in India and energy-efficient technology."],
];

export default function About() {
  return (
    <>
      <section className="bg-mist py-14 sm:py-20 lg:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">Light that informs and connects people</h1>
            <p className="lede mt-7">Eecore LED began in 2016 as a small venture with a big vision: to transform India's digital signage landscape.</p>
            <p className="lede mt-4">Headquartered in Delhi and operating under Ananta Sales Corporation, we manufacture locally while meeting international standards, and have delivered projects for brands, government bodies and institutions.</p>
          </div>
          <img className="w-full rounded-3xl" src="/img/cube.webp" alt="Corner LED display showing green leaves in a city" />
        </div>
      </section>

      <section className="section wrap">
        <div className="grid gap-12 md:grid-cols-2 lg:gap-16">
          <div><h2 className="h2">Our vision</h2><p className="lede mt-5">To become the most trusted provider of LED display solutions in India, helping businesses and organizations create impactful visual experiences.</p></div>
          <div><h2 className="h2">Our mission</h2><p className="lede mt-5">To design, manufacture and deliver innovative, durable and cost-effective LED display products that meet international standards and serve multiple industries.</p></div>
        </div>
        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {values.map(([t, d]) => (
            <li key={t} className="border-t-2 border-brand pt-5"><h3 className="text-lg font-semibold">{t}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{d}</p></li>
          ))}
        </ul>
      </section>

      <section className="section bg-mist">
        <div className="wrap grid items-center gap-12 md:grid-cols-[auto_1fr] lg:gap-20">
          <figure>
            <img src="/img/founder.webp" alt="Rahul Gupta" className="w-64 rounded-3xl" />
            <figcaption className="mt-4 font-bold">Rahul Gupta<span className="block font-normal text-muted">Founder and Managing Director</span></figcaption>
          </figure>
          <div>
            <h2 className="h2">Why Eecore</h2>
            <ul className="ticks mt-6">
              <li>Trusted by top brands and institutions across India</li>
              <li>Made in India to international quality standards</li>
              <li>4K/Ultra HD with Wi-Fi, HDMI, LAN and USB connectivity</li>
              <li>Customized to your needs and budget</li>
              <li>Support across the whole project, from planning to maintenance</li>
            </ul>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

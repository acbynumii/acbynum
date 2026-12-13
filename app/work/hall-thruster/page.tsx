import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Low-Cost Argon Hall Effect Thruster | ES55',
  description:
    'ES55 final project: a design process from systems map to proof-of-principle plan for a low-cost argon Hall effect thruster for small satellites.',
};

const IMG = '/images/hall-thruster';

const chapters = [
  { id: 'need', label: 'Need statement' },
  { id: 'systems-map', label: '1. Systems map' },
  { id: 'needs-finding', label: '2. Needs finding' },
  { id: 'need-screening', label: '3. Need screening' },
  { id: 'concept-generation', label: '4. Concept generation' },
  { id: 'concept-selection', label: '5. Concept screening and selection' },
  { id: 'proof-of-concept', label: '6. Proof of concept' },
  { id: 'proof-of-principle', label: '7. Proof of principle strategy' },
];

function Chapter({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-gray-200 pt-10 dark:border-gray-800">
      {eyebrow && (
        <p className="mb-1 text-sm font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
          {eyebrow}
        </p>
      )}
      <h2 className="mb-4 text-2xl font-bold text-black dark:text-gray-100">{title}</h2>
      <div className="space-y-4 text-gray-900 dark:text-gray-400">{children}</div>
    </section>
  );
}

function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="pt-4 text-lg font-semibold text-black dark:text-gray-100">{children}</h3>
  );
}

function Figure({
  src,
  alt,
  caption,
  width,
  height,
  zoom = false,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  zoom?: boolean;
}) {
  const img = (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className="h-auto w-full rounded-lg border border-gray-200 bg-white dark:border-gray-800"
    />
  );
  return (
    <figure className="space-y-2">
      {zoom ? (
        <a href={src} target="_blank" rel="noopener noreferrer" title="Open full size">
          {img}
        </a>
      ) : (
        img
      )}
      <figcaption className="text-center text-sm text-gray-600 dark:text-gray-400">
        {caption}
        {zoom && ' (click to open full size)'}
      </figcaption>
    </figure>
  );
}

function Table({
  head,
  rows,
  caption,
  highlightCol,
}: {
  head: string[];
  rows: (string | number)[][];
  caption?: string;
  highlightCol?: number;
}) {
  return (
    <figure className="space-y-2">
      <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-black dark:bg-gray-900 dark:text-gray-100">
            <tr>
              {head.map((h, i) => (
                <th
                  key={i}
                  className={`whitespace-nowrap px-3 py-2 font-semibold ${
                    i === highlightCol ? 'bg-gray-200 dark:bg-gray-800' : ''
                  }`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {rows.map((r, ri) => (
              <tr key={ri}>
                {r.map((c, ci) => (
                  <td
                    key={ci}
                    className={`px-3 py-2 align-top ${ci === 0 ? 'font-medium text-black dark:text-gray-200' : ''} ${
                      ci === highlightCol ? 'bg-gray-100 font-semibold dark:bg-gray-800/60' : ''
                    }`}
                  >
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && (
        <figcaption className="text-center text-sm text-gray-600 dark:text-gray-400">{caption}</figcaption>
      )}
    </figure>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 text-center dark:border-gray-800 dark:bg-gray-900">
      <div className="text-2xl font-bold text-black dark:text-gray-100">{value}</div>
      <div className="text-xs text-gray-600 dark:text-gray-400">{label}</div>
    </div>
  );
}

const tags = [
  'ES55',
  'Electric Propulsion',
  'Hall Effect Thruster',
  'Systems Thinking',
  'Needs Finding',
  'Concept Selection',
  'CAD',
  'Plasma Physics',
];

export default function HallThruster() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Link
          href="/work"
          className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-gray-100"
        >
          ← Back to projects
        </Link>

        {/* Header */}
        <header className="mb-10">
          <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">ES55 Final Project · Fall 2026</p>
          <h1 className="mb-4 text-4xl font-bold text-black dark:text-gray-100">
            Low-Cost Argon Hall Effect Thruster
          </h1>
          <p className="text-lg text-gray-900 dark:text-gray-400">
            Small satellites are cheaper than ever to launch, but most still fly without a way to
            change their orbit, because propulsion costs too much and takes up too much room. I
            followed the full design process, from a systems map to a proof-of-principle plan, and
            it led me to a Hall effect thruster that runs on welding-grade argon, uses permanent
            magnets instead of coils, and can be built on a lathe.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
              >
                {t}
              </span>
            ))}
          </div>
        </header>

        <div className="mb-10">
          <Figure
            src={`${IMG}/cad-model.webp`}
            alt="CAD model of the argon Hall thruster"
            caption="My CAD model of the 44 mm argon Hall thruster"
            width={1422}
            height={840}
          />
        </div>

        <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat value="5 mN" label="Target thrust" />
          <Stat value="~175 W" label="Discharge power at 250 V" />
          <Stat value="~1,617 s" label="Specific impulse" />
          <Stat value="44 mm" label="Channel outer diameter" />
        </div>

        {/* Chapter nav */}
        <nav className="mb-12 rounded-lg border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
          <p className="mb-3 text-sm font-semibold text-black dark:text-gray-100">Chapters</p>
          <ol className="grid gap-1 text-sm sm:grid-cols-2">
            {chapters.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="text-gray-700 underline-offset-2 hover:text-black hover:underline dark:text-gray-400 dark:hover:text-gray-100"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-12">
          <Chapter id="need" title="Need statement">
            <blockquote className="border-l-4 border-gray-400 pl-4 text-lg italic text-black dark:border-gray-600 dark:text-gray-200">
              A way to reduce the cost of changing orbits in small satellite teams that makes
              propulsion affordable on a limited budget.
            </blockquote>
            <p>
              Without propulsion, missions are shorter, and it is harder to deorbit on time or
              dodge a collision. A butane cold gas system can cost around $300,000 and take up half
              of a CubeSat unit, so many teams simply leave it off.
            </p>
          </Chapter>

          <Chapter id="systems-map" eyebrow="Chapter 1" title="Systems map">
            <Figure
              src={`${IMG}/systems-map.webp`}
              alt="Causal loop diagram of the small satellite propulsion system"
              caption="Causal loop diagram of the small satellite propulsion system"
              width={1600}
              height={1013}
              zoom
            />
            <p>
              I mapped the small satellite propulsion system as a causal loop diagram and chose to
              intervene at <strong>Propulsion System Cost</strong>. It sits right before Onboard
              Propulsion, and two separate problems feed into it: propellant price (more satellites
              flying propulsion drives up demand for rare gases like xenon) and hardware complexity
              (which raises cost and lowers reliability). Launch price and deorbit rules matter too,
              but those are not things I can change as an engineer.
            </p>
            <p>
              Lowering cost lets more satellites carry propulsion, which strengthens the loops for
              longer, more valuable missions and for flight heritage, and reduces congestion. The
              map also showed the catch: if a cheaper system still relies on rare gases, demand
              pushes the price right back up. So the fix only works long term if it also cuts
              dependence on rare gases and keeps the hardware simple.
            </p>
          </Chapter>

          <Chapter id="needs-finding" eyebrow="Chapter 2" title="Needs finding">
            <p>
              I collected <strong>20 pain points</strong> from NASA reports, university papers,
              patents, industry articles and my own thruster research, and wrote a root cause and a
              solution-free need statement for each. I split them into two levels:
            </p>
            <ul className="list-disc space-y-1 pl-6">
              <li>
                <strong>Mission pain points</strong>: problems small satellite teams have, like cost,
                the new 5-year deorbit rule and collision avoidance.
              </li>
              <li>
                <strong>Technology pain points</strong>: where today&apos;s thrusters fall short,
                like expensive power electronics, short lifetime, fragile cathodes and scarce xenon.
              </li>
            </ul>
            <p>
              The mission level says what to solve. The technology level explains why existing
              thrusters don&apos;t already solve it.
            </p>
            <Table
              head={['Pain point', 'Source', 'Root cause']}
              rows={[
                [
                  'A butane gas system can cost around $300,000 and takes up half of a CubeSat unit',
                  'Tiny Tech, Big Potential (Purdue)',
                  'Systems are custom and built in small numbers, so development cost is spread over very few units',
                ],
                [
                  'Xenon tripled in price over six months and the main supplier ran out of stock',
                  'Make the U.S. Electric Propulsion Supply Chain More Secure',
                  'Xenon is rare and most production sites are in Russia, Ukraine and China',
                ],
                [
                  'A student team spent $500 of its $1,900 budget on xenon and never got to fire',
                  'Designing an Accessible Hall Effect Thruster (Western Michigan)',
                  'High purity rare gas is expensive even in small test amounts',
                ],
                [
                  'Power electronics drive the cost of electric propulsion on small satellites',
                  "NASA State-of-the-Art for Small Satellite Propulsion",
                  'Thrusters need voltages far above what a small satellite bus supplies',
                ],
                [
                  'A student team ran on argon for cost, but called argon far from ideal',
                  'Hall Effect Thruster Technical Paper (Olin College)',
                  'Argon is lighter and harder to ionize than xenon',
                ],
              ]}
              caption="A sample of the 20 pain points"
            />
          </Chapter>

          <Chapter id="need-screening" eyebrow="Chapter 3" title="Need screening">
            <p>
              I compared eight needs against a reference need (leaving orbit on time to meet the
              5-year rule), scoring each criterion as better (+), the same (0) or worse (−).
            </p>
            <Table
              head={['Criteria', 'Ref', 'N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8']}
              highlightCol={5}
              rows={[
                ['Technical feasibility', '0', '−', '0', '+', '0', '−', '−', '−', '−'],
                ['Regulatory pathway', '0', '0', '0', '0', '0', '0', '0', '0', '0'],
                ['Stakeholder benefit', '0', '0', '0', '0', '+', '0', '0', '+', '0'],
                ['# People impacted', '0', '0', '0', '−', '+', '−', '−', '0', '−'],
                ['Economic impact', '0', '0', '0', '+', '+', '0', '+', '−', '0'],
                ['Competition', '0', '0', '−', '−', '0', '0', '0', '0', '−'],
                ['Total', '0', '−1', '−1', '0', '+3', '−2', '−1', '−1', '−3'],
              ]}
              caption="Need screening matrix. Need 4, reducing the cost of changing orbits, scored +3."
            />
            <details className="rounded-lg border border-gray-200 p-4 text-sm dark:border-gray-800">
              <summary className="cursor-pointer font-medium text-black dark:text-gray-100">
                The eight need statements
              </summary>
              <ol className="mt-3 list-decimal space-y-1 pl-6">
                <li>Shorten maneuver time in power-limited small satellites</li>
                <li>Get more orbit change from limited propellant volume in CubeSats</li>
                <li>Reduce dependence on scarce propellants</li>
                <li>
                  <strong>Reduce the cost of changing orbits so propulsion is affordable on a limited budget</strong>
                </li>
                <li>Hold altitude against drag in low-orbit small satellites</li>
                <li>Address expensive power conversion in electrically propelled small satellites</li>
                <li>Respond quickly to collision warnings</li>
                <li>Reduce wall erosion in low-power electric thrusters</li>
              </ol>
            </details>
            <p>
              Cost was the only need that beat the reference on three criteria. It blocks almost
              every team, from universities to startups, and every other mission need (deorbiting,
              avoiding collisions, fighting drag) depends on a team affording propulsion first. It
              also matched my intervention point from the systems map. The technology needs scored
              lower on their own, so I carried them forward as criteria for picking a concept.
            </p>
          </Chapter>

          <Chapter id="concept-generation" eyebrow="Chapter 4" title="Concept generation">
            <Figure
              src={`${IMG}/concept-board.webp`}
              alt="Concept generation board with four innovation targets"
              caption="Concept generation board with four innovation targets"
              width={1600}
              height={1016}
              zoom
            />
            <p>
              I broke the cost of changing orbits into four innovation targets, one for each place
              the cost comes from, and used MECE to split each into Electrical, Mechanical,
              Materials and Process mitigations. That produced <strong>112 ideas</strong>, ranging
              from mild (buy propellant from welding suppliers) to wild (breathe air from the upper
              atmosphere as propellant).
            </p>
            <Table
              head={['Innovation target', 'What it covers', 'Ideas']}
              rows={[
                ['1. Propellant', 'Cheap, available propellant', 28],
                ['2. Power', 'Affordable power electronics', 28],
                ['3. Hardware', 'Low-cost thruster hardware', 28],
                ['4. Testing', 'Cheaper testing and qualification', 28],
              ]}
            />
          </Chapter>

          <Chapter id="concept-selection" eyebrow="Chapter 5" title="Concept screening and selection">
            <H3>Screening</H3>
            <p>
              I combined the ideas into <strong>11 concepts</strong> and screened them against a
              butane cold gas system, which is what most CubeSat teams fly today. The Argon Hall
              Thruster and the Teflon Pulsed Plasma Module tied for first at +2. I dropped the
              Vacuum Arc Metal Thruster despite its +1, because its thrust is too low to change
              orbits in a useful amount of time.
            </p>
            <Table
              head={['Concept', 'Cost', 'Perf.', 'Feasib.', 'Propellant', 'Safety', 'Flight rel.', 'Total']}
              highlightCol={7}
              rows={[
                ['Butane Cold Gas (ref)', '0', '0', '0', '0', '0', '0', '0'],
                ['Argon Hall Thruster', '0', '+', '0', '0', '0', '+', '+2'],
                ['Teflon Pulsed Plasma Module', '+', '0', '0', '0', '+', '0', '+2'],
                ['Water Microwave Thruster', '0', '+', '−', '+', '+', '−', '+1'],
                ['Iodine Hall Thruster', '0', '+', '−', '0', '+', '0', '+1'],
                ['Water Electrolysis Thruster', '0', '+', '−', '+', '+', '−', '+1'],
                ['Ammonia Resistojet', '0', '+', '+', '0', '−', '0', '+1'],
                ['Vacuum Arc Metal Thruster', '+', '−', '0', '+', '+', '−', '+1'],
                ['RF Argon Ion Thruster', '−', '+', '−', '0', '0', '+', '0'],
                ['Air-Breathing Electric Thruster', '−', '+', '−', '+', '+', '−', '0'],
                ['Electrospray Chip', '−', '+', '−', '−', '+', '0', '−1'],
              ]}
              caption="Concept screening against the butane cold gas reference"
            />

            <H3>Morphing and scoring</H3>
            <p>
              Before scoring, I reshuffled the concepts to make them stronger. The argon Hall
              thruster picked up lathe-only parts, permanent magnets that remove the magnet power
              supply, and an open design other teams can copy. The two water concepts merged into
              one Dual-Mode Water Thruster. Cost carried the most weight, since it is the need I am
              solving.
            </p>
            <Table
              head={['Criteria', 'Weight', 'Argon Hall Kit', 'Teflon PPT', 'Iodine Hall', 'Dual-Mode Water', 'Ammonia Resistojet']}
              highlightCol={2}
              rows={[
                ['Cost to build', '0.3', 4, 5, 3, 3, 4],
                ['Performance', '0.2', 4, 2, 4, 3, 2],
                ['Technical feasibility', '0.2', 4, 4, 2, 2, 4],
                ['Propellant cost and availability', '0.1', 5, 4, 3, 5, 3],
                ['Safety on shared launch', '0.1', 4, 5, 5, 5, 2],
                ['Flight relevance', '0.1', 5, 3, 4, 2, 3],
                ['Weighted total', '1.0', '4.20', '3.90', '3.30', '3.10', '3.20'],
              ]}
              caption="Weighted scoring (1 to 5, 5 is best)"
            />

            <H3>Top concept 1: Argon Hall Thruster Kit</H3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Figure
                src={`${IMG}/argon-render.webp`}
                alt="Argon Hall Thruster Kit render"
                caption="Concept render (AI-generated)"
                width={1152}
                height={864}
              />
              <Figure
                src={`${IMG}/argon-cross-section.webp`}
                alt="Argon Hall Thruster Kit cross-section sketch"
                caption="Cross-section sketch"
                width={1167}
                height={911}
              />
            </div>
            <p>
              A small Hall thruster that runs on argon, the same gas used for welding. Six SmCo
              permanent magnets in a low-carbon steel shunt make the magnetic field, so there are no
              coils and only one main power supply. Every metal part can be made on a lathe, and the
              design is open so university teams can build their own. It cuts cost in three places
              at once (propellant, power electronics and hardware) while keeping the performance of
              the most flown electric thruster type.
            </p>

            <H3>Top concept 2: Teflon Pulsed Plasma Module</H3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Figure
                src={`${IMG}/teflon-render.webp`}
                alt="Teflon Pulsed Plasma Module render"
                caption="Concept render (AI-generated)"
                width={1152}
                height={864}
              />
              <Figure
                src={`${IMG}/teflon-top-view.webp`}
                alt="Teflon Pulsed Plasma Module top-view sketch"
                caption="Top-view sketch"
                width={1270}
                height={823}
              />
            </div>
            <p>
              A capacitor bank discharges across a solid Teflon bar between two copper rails,
              ablating a thin layer and throwing it out as a puff of plasma. With no tank, valve or
              pressurized gas, it is the cheapest and safest concept, but its very low thrust suits
              small adjustments better than real orbit changes.
            </p>

            <H3>Corner concept: Air-Breathing Electric Thruster</H3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Figure
                src={`${IMG}/air-breathing-render.webp`}
                alt="Air-Breathing Electric Thruster render"
                caption="Concept render (AI-generated)"
                width={1344}
                height={756}
              />
              <Figure
                src={`${IMG}/air-breathing-side-view.webp`}
                alt="Air-Breathing Electric Thruster side-view sketch"
                caption="Side-view sketch"
                width={1505}
                height={876}
              />
            </div>
            <p>
              At around 200 km there is still a thin layer of air. An intake scoops it up, an RF coil
              ionizes it, and an electric stage pushes it out to cancel drag, so propellant cost
              drops to zero. It is far from flight ready, but it shows where cheap propulsion could
              go in the long run.
            </p>
          </Chapter>

          <Chapter id="proof-of-concept" eyebrow="Chapter 6" title="Proof of concept">
            <p>
              The final design is a 44 mm Hall thruster that runs on welding-grade argon at 250 V
              and about 175 W, targeting 5 mN of thrust. I set the requirements myself and derived
              the rest of the numbers from them.
            </p>

            <H3>How it works</H3>
            <p>
              Argon flows in through a ring anode at the bottom of a ceramic channel. The cathode
              outside the channel sends electrons toward the anode, and the radial magnetic field
              near the exit traps them so they spin around the channel. Those trapped electrons
              collide with and ionize the argon, and the electric field between anode and cathode
              accelerates the ions out at about 32 km/s, which makes thrust.
            </p>

            <H3>Iterations from feedback</H3>
            <p>
              I checked my first design against the Goebel and Katz textbook and three past builds
              (Olin College, Western Michigan University and MIT). Each round changed the design:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Coils to permanent magnets.</strong> I started with tunable electromagnet
                coils, then switched to SmCo magnets in an iron shunt to remove the coil supply and
                the coil heat.
              </li>
              <li>
                <strong>Anode layer to a deep channel.</strong> Argon is harder to ionize than xenon
                and needs a longer ionization region, so I kept a deep channel.
              </li>
              <li>
                <strong>Deeper channel for argon.</strong> The argon ionization length came out to
                about 7.1 mm, so I made the channel at least 25 mm deep, deeper than the
                xenon-oriented Olin and Western Michigan builds.
              </li>
              <li>
                <strong>Fixed the published math.</strong> Some numbers in the Olin paper, like the
                ion Larmor radius, were off by orders of magnitude, so I redid them from the
                textbook.
              </li>
            </ul>

            <H3>Design point</H3>
            <Table
              head={['Parameter', 'Value']}
              rows={[
                ['Propellant', 'Argon (welding supply)'],
                ['Discharge voltage', '250 V'],
                ['Discharge current', '0.698 A'],
                ['Discharge power', '174.5 W'],
                ['Beam current', '0.419 A'],
                ['Target thrust', '5 mN'],
                ['Argon flow', '10.61 sccm'],
                ['Specific impulse', '1,617 s'],
                ['Total efficiency', '0.227'],
                ['Channel outer / inner diameter', '44 / 34 mm'],
                ['Channel width', '5 mm'],
                ['Channel depth', '≥ 25 mm'],
                ['Peak radial field near exit', '~200 G'],
              ]}
              caption="Design point for argon at 250 V and 5 mN"
            />

            <H3>Parts and materials</H3>
            <Table
              head={['Part', 'Material', 'Why']}
              rows={[
                ['Cathode', 'Tungsten filament', 'Simple, cheap, and needs no separate heater supply'],
                ['Outer pole and lip', '1018 low-carbon steel', 'Guides the magnetic field across the channel exit'],
                ['Channel walls', 'Boron nitride', 'Insulates, handles heat and resists plasma erosion'],
                ['Anode and gas ring', 'Non-magnetic stainless steel', 'Conducts at +250 V without bending the field'],
                ['Magnets (6)', 'SmCo', 'Keeps its strength at high temperature, unlike neodymium'],
                ['Shunt body and back plate', '1018 low-carbon steel', 'Cheap, lathe-friendly, carries the magnetic flux'],
                ['Center pole', '1018 low-carbon steel', 'Completes the magnetic circuit'],
                ['Magnet holder and heat sink', '6061 aluminum', 'Non-magnetic and spreads heat'],
              ]}
            />

            <H3>Meeting the innovation targets</H3>
            <Table
              head={['Target', 'How the design meets it']}
              rows={[
                ['Propellant', 'Argon costs far less than xenon and comes from any welding supplier'],
                ['Power', 'Permanent magnets and a filament cathode cut the supplies down to one main discharge supply'],
                ['Hardware', 'Every metal part is a lathe part made from common stock'],
                ['Testing', 'Teams test with the same cheap argon they fly, and the field can be checked without a vacuum chamber'],
              ]}
            />
            <p>
              What makes it new is that it is designed around cost from the start. Flight Hall
              thrusters run on xenon and need custom power electronics, while this one is built from
              welding gas, off-the-shelf magnets and lathe parts.
            </p>
          </Chapter>

          <Chapter id="proof-of-principle" eyebrow="Chapter 7" title="Proof of principle strategy">
            <p>
              The next step is to prove the thruster can make a steady argon plasma and push ions
              out. The plan is to test each risky part on its own first, cheaply and outside vacuum
              where possible, before putting everything in a chamber.
            </p>
            <H3>Highest technical risks</H3>
            <Table
              head={['#', 'Risk', 'How I would burn it down']}
              rows={[
                [1, 'Vacuum pumping: ~1,350 L/s needed to hold ~10⁻⁴ Torr at 10.6 sccm', 'Get the chamber pump speed first; if too small, run lower flow or pulse the thruster'],
                [2, 'Cathode will not start (Western Michigan never fired for this reason)', 'Bench test the tungsten filament in a bell jar against the 0.698 A it must supply'],
                [3, 'Wrong magnetic field shorts electrons to the anode', 'Simulate in FEMM, then build only the iron and magnets and map the field in air with a Gauss probe'],
                [4, 'Argon ionizes poorly', 'Sweep voltage and flow at first plasma and compare current to the model'],
                [5, 'Arcing between the 250 V anode and grounded parts', 'Check every gap against the Paschen curve and test voltage at low pressure before flowing gas'],
                [6, 'Heat weakens the SmCo magnets', 'Thermocouples near the magnets and short initial runs'],
              ]}
            />
            <H3>Prototyping plan, low fidelity first</H3>
            <ol className="list-decimal space-y-2 pl-6">
              <li><strong>3D printed fit model</strong> to check fit, assembly order and gas routing for a few dollars.</li>
              <li><strong>Magnetic simulation</strong> in FEMM, tuning magnet count and shunt shape for ~200 G at the exit.</li>
              <li><strong>Magnetic circuit in air</strong>: machine the steel shunt and aluminum holder, add magnets, map the field.</li>
              <li><strong>Cathode bench test</strong> in a small bell jar, measuring electron emission vs. filament current.</li>
              <li><strong>Gas flow check</strong> at 10.6 sccm through the anode ring.</li>
              <li><strong>First plasma</strong> in the chamber, short pulses first, then a steady discharge.</li>
              <li><strong>Thrust</strong>, first estimated from beam current, then measured on a simple pendulum stand.</li>
            </ol>
            <H3>Success criteria</H3>
            <ul className="list-disc space-y-1 pl-6">
              <li><strong>Must have:</strong> measured magnetic field matches simulation, and the cathode emits enough current.</li>
              <li><strong>Should have:</strong> a steady argon discharge with measured current and voltage.</li>
              <li><strong>Stretch:</strong> a thrust measurement near 5 mN.</li>
            </ul>
            <H3>What&apos;s next</H3>
            <p>
              I plan to keep working on this after the class: get the specs of the vacuum chamber I
              would test in, finalize the CAD, get advice from propulsion professionals and
              professors, order the SmCo magnets and boron nitride, and machine the steel shunt so I
              can map the magnetic field.
            </p>
          </Chapter>

          <p className="border-t border-gray-200 pt-6 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">
            Tools: I used Claude to help research sources, draft matrices and sketches, and edit
            the write-up, and Google Gemini for the photorealistic concept renders. I made the
            design decisions, checked the work, and did the thruster CAD myself.
          </p>
        </div>
      </div>
    </main>
  );
}

import Image from 'next/image';

const JOIN_URL = 'https://lovegiving.co.uk/maths-world-uk';

const TIER_COLORS = [
  {bg: 'from-p1 to-p5', text: 'text-p5'},
  {bg: 'from-p3 to-p2', text: 'text-p2'},
  {bg: 'from-p4 to-p1', text: 'text-p1'},
];

interface TierProps {
  title: string;
  /** Position in its row, which sets the colours. */
  index: number;
  benefits: string[];
  /** Shown under the title. */
  price?: string;
  /** Shown on a "Join" button. */
  join?: string;
}

function Tier({title, index, benefits, price, join}: TierProps) {
  const color = TIER_COLORS[index]!;
  return (
    <div
      className={`grow self-start rounded-xl bg-linear-to-br/srgb px-5 pt-4 pb-6 text-base text-white ${color.bg}`}>
      <h3 className="mb-2 text-center text-2xl">{title}</h3>
      {price && <p className="-mt-3 mb-3.5 text-center font-bold">{price}</p>}
      <ul className="ml-4">
        {benefits.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      {join && (
        <a
          href={JOIN_URL}
          target={'_blank'}
          className={`mx-auto my-6 block w-fit rounded-full bg-white px-4 py-1 text-xl font-bold ${color.text}`}>
          Join for {join} <span className="text-xs">/year</span>
        </a>
      )}
    </div>
  );
}

export function SupportPage({siteName}: {siteName: string}) {
  return (
    <div>
      <title>{`${siteName} – Support Us`}</title>
      <Image
        src={'/images/banners/leeds1.jpg'}
        className={'hero'}
        alt={''}
        width={820}
        height={200}
      />
      <h1>Support MathsWorld</h1>
      <p>
        Our mission at MathsWorld is to make maths accessible, engaging, relevant and playful for
        all. Your generous support makes this possible: help us{' '}
        <strong>build young people’s confidence</strong> and interest in mathematics, reduce
        negative perceptions, and <strong>inspire visitors of all ages</strong> to discover, explore
        and enjoy mathematical thinking and ideas.
      </p>

      <h2>Individual Supporters</h2>
      <p>
        Help us to grow and develop MathsWorld: build new exhibits, host more events, and inspire
        even more visitors. Choose a level that matches your enthusiasm for maths, and enjoy
        exclusive benefits.
      </p>
      <div className={'row'}>
        <Tier
          index={0}
          title={'Arithmetic'}
          join={'£250'}
          benefits={[
            'Free entry to our centres in London and Leeds',
            'Free entry to all public talks and events',
          ]}
        />
        <Tier
          index={1}
          title={'Geometric'}
          join={'£2,000'}
          benefits={[
            'All benefits from the Arithmetic tier',
            'Invitation to exclusive events for supporters',
            'Receive a limited edition T-shirt and mug',
            'Feature on our website in a list of all supporters',
          ]}
        />
        <Tier
          index={2}
          title={'Exponential'}
          join={'£5,000'}
          benefits={[
            'All benefits from the previous two tiers',
            'Free entry to our centres for you and up to 5 guests',
            'Free visit of a school class once per year',
            'Feature on our donor tessellation wall in London',
          ]}
        />
      </div>

      <h2>Corporate Sponsorship</h2>
      <p>
        Partner with us to inspire the next generation of creative innovators and problem-solvers.
        Our bespoke sponsorship packages for companies (an individuals) include employee benefits,
        hospitality, special events, marketing partnerships, and more.
      </p>
      <p>
        Please contact <a>katie@mathsworld.com</a> if you are interested in one of these packages,
        if you have any questions, to explore employee engagement opportunities, or if you have
        other ideas how your organisation could support us.
      </p>
      <div className={'row'}>
        <Tier
          index={0}
          title={'Prismatic'}
          price={'£25,000 per year'}
          benefits={[
            'Use the MathsWorld branding on your website or social media',
            'Feature on our donor tessellation wall in London',
            'Inclusion of your logo on the MathsWorld website',
            '50 tickets for employees and their families',
          ]}
        />
        <Tier
          index={1}
          title={'Archimedean'}
          price={'£50,000 per year'}
          benefits={[
            'All benefits from the Prismatic tier',
            'Host two events per year at MathsWorld London',
            'Invitation to high profile donor events',
            '100 tickets for employees and their families',
          ]}
        />
        <Tier
          index={2}
          title={'Platonic'}
          price={'£100,000 per year'}
          benefits={[
            'All benefits from the previous two tiers',
            'Two exhibits or events per year named after your organisation',
            'Use of MathsWorld for a further two events',
            'Collaboration on joint events in UK location of your choice',
          ]}
        />
      </div>
      <p>
        <em>
          Join now as a founding sponsor for reduced tier prices when you commit to three years of
          support.
        </em>
      </p>

      <h2>Philanthropy</h2>
      <p>
        Individuals or organisations who want to donate larger amounts to support MathsWorld, or
        leave a legacy in their will, please contact us at <a>katie@mathsworld.com</a>. We look
        forward to hearing more about your goals and working together on a bespoke plan.
      </p>

      <h2>Other ways to support us</h2>
      <p>There are many other ways you can support MathsWorld and help us grow. For example:</p>
      <ul>
        <li>You can help spread the word;</li>
        <li>You can volunteer your time with us;</li>
        <li>You can share ideas for new exhibits, exhibitions or events.</li>
      </ul>
    </div>
  );
}

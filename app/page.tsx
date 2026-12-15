import type { ReactNode } from "react";
import Image from "next/image";
import NightSky from "./components/NightSky";
import Mountains from "./components/Mountains";
import Foothills from "./components/Foothills";
import Faq, { type FaqItem } from "./components/Faq";
import Gallery from "./components/Gallery";
import Tracks, { type Track } from "./components/Tracks";
import InfoModal from "./components/InfoModal";

const SIGNUP_URL =
  "https://airtable.com/appqLcVWO8PLg3JUG/pagFLvyHYqEaqfd52/form";

const SCHEDULE = [
  {
    time: "10:00 to 10:30",
    event: "Check-in",
    details: "2 to 3 tables; consent forms collected before the day",
  },
  { time: "10:30 to 10:50", event: "Opening; tracks announced", details: "" },
  { time: "10:50 to 11:05", event: "Icebreakers", details: "" },
  {
    time: "11:05 to 11:55",
    event: "Optional workshops in separate rooms",
    details: "Students who skip can start forming teams and building",
  },
  {
    time: "11:55 to 12:15",
    event: "Team formation and track pick",
    details: "Group by experience level; share beginner project ideas",
  },
  {
    time: "12:15 to 1:00",
    event: "Lunch and networking",
    details:
      "Short, casual panel (20 to 25 min) while students eat: 2 or 3 people in tech, design or startups on how they got started. Asked Nick about space (open space vs. a classroom, mic) and format (moderated interview vs. short talks). Collect student questions at check-in.",
  },
  {
    time: "1:00 to 3:00",
    event: "Buildathon",
    details:
      "Workshop leads stay on as mentors; asked Launchpad staff to mentor 1 to 3 PM; Nick is sourcing more. Mentors need UI/UX (Figma) or web/no-code experience, no coding required",
  },
  {
    time: "3:00 to 3:15",
    event: "Project submissions",
    details: "Share the submission form at the start of the build",
  },
  {
    time: "3:15 to 4:15",
    event: "Science-fair judging",
    details: "Judges rotate on a timer",
  },
  {
    time: "4:15 to 4:45",
    event: "Awards and closing",
    details: "Take the group photo before awards",
  },
  { time: "4:45 to 5:00", event: "Departure", details: "" },
] as const;

const TRACKS: Track[] = [
  {
    title: "Social Good",
    tagline: "Build for the people around you.",
    body: "Build a site or app for a nonprofit, or design tools for community support, education, and civic life. A great starting point if you’re new to hackathons.",
  },
  {
    title: "Health + Sustainability",
    tagline: "Tackle wellbeing and the planet.",
    body: "Projects based on the UN Sustainable Development Goals, from cleaner energy and better food systems to mental health support and everyday sustainability.",
  },
  {
    title: "Future Tech",
    tagline: "Experiment with what’s next.",
    body: "Explore space, AI privacy and safety, accessible tech, robotics, and new interfaces. If it feels like the future, this is the track for it.",
  },
];

// Swap the placeholder slides for real photos as they become available.
const GALLERY_SLIDES = [
  <iframe
    key="video"
    src="https://www.youtube-nocookie.com/embed/2twu0M5QLCw?enablejsapi=1"
    title="Build for Tomorrow hackathon video"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />,
  <div
    key="photo-1"
    className="ph"
    role="img"
    aria-label="Past hackathon photo (placeholder)"
  />,
  <div
    key="photo-2"
    className="ph"
    role="img"
    aria-label="Past hackathon photo (placeholder)"
  />,
  <div
    key="photo-3"
    className="ph"
    role="img"
    aria-label="Past hackathon photo (placeholder)"
  />,
];

function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="section" id={id}>
      <header className="section-head">
        <h2 className="section-title">{title}</h2>
      </header>
      {children}
    </section>
  );
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Who can attend?",
    answer: (
      <>Any high school student ages 13–18. Beginners are especially welcome!</>
    ),
  },
  {
    question: "Do I need coding experience?",
    answer: (
      <>
        Nope. Workshops, mentors, and starter ideas are there to help you ship
        something real, even if you’ve never written a line of code.
      </>
    ),
  },
  {
    question: "Is it free?",
    answer: (
      <>
        Free to attend but you’ll need to bring your own laptop. We have a
        limited number of loaner chromebooks available for students who need
        one.
      </>
    ),
  },
  {
    question: "Can I bring a team?",
    answer: (
      <>
        Absolutely. Teams of up to five are welcome. Coming solo and want a
        team? We’ll help you find teammates during team formation on Monday
        morning.
      </>
    ),
  },
  {
    question: "What should I bring?",
    answer: (
      <>
        Your laptop and charger, a water bottle, and comfortable clothes. We’ll
        provide food and Wi-Fi.
      </>
    ),
  },
  {
    question: "Can parents visit or stay?",
    answer: <>Yes.</>,
  },
  {
    question: "Will students be supervised?",
    answer: <>Yes. Organizers and chaperones are on site all day.</>,
  },
  {
    question: "I have more questions!",
    answer: (
      <>
        Reach out to the team through the contact details provided in your
        registration confirmation.
      </>
    ),
  },
];

export default function Home() {
  return (
    <>
      <div className="backdrop" aria-hidden="true" />
      <div className="overscroll" aria-hidden="true" />
      <NightSky />
      <Mountains />

      <div className="below">
        <main>
          <section className="hero" aria-label="Build for Tomorrow">
            <header className="title">
              <h1>
                <span
                  className="ph logo-ph"
                  role="img"
                  aria-label="Build for Tomorrow logo"
                />
              </h1>
              <p className="event-meta">January 18, 2027 · Philadelphia, PA</p>
              <p>A hackathon where high schoolers build a better future.</p>
              <a
                className="signup"
                href={SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Register Now
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
              <p className="hero-label involve">
                High schoolers ages 13–18 · beginners welcome
              </p>
            </header>

            <a className="scroll-hint" href="#faq" aria-label="Scroll to FAQ">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 9l7 7 7-7" />
              </svg>
            </a>
          </section>

          <Foothills />

          <div className="ground">
            <section className="logo-strip" aria-labelledby="partners-title">
              <p className="logo-label" id="partners-title">
                Made possible by
              </p>
              <div className="logo-row">
                <ExternalLink
                  className="logo-tile"
                  href="https://www.nocodeher.org/"
                >
                  <Image
                    src="/logo.png"
                    alt="nocodeher"
                    width={1348}
                    height={185}
                  />
                </ExternalLink>
                <ExternalLink
                  className="logo-tile"
                  href="https://www.instagram.com/hack4philly/"
                >
                  <Image
                    src="/Group 5.svg"
                    alt="Hack4Philly"
                    width={2172}
                    height={724}
                  />
                </ExternalLink>
                <ExternalLink
                  className="logo-tile"
                  href="https://hackclub.com/"
                >
                  <Image
                    src="/flag-standalone.svg"
                    alt="hack club flag"
                    width={300}
                    height={100}
                  />
                </ExternalLink>
              </div>
            </section>

            <Section title="What is a hackathon?">
              <div className="two-col">
                <article className="card">
                  <h3>For students</h3>
                  <p>
                    Pick a problem you care about, form a small team, and build
                    a working project in one day. No experience, no problem!
                    This event is beginner-friendly and we’ll have workshops and
                    mentors to help you.
                  </p>
                </article>
                <article className="card">
                  <h3>For parents</h3>
                  <p>
                    Build for Tomorrow is free and fully supervised. Students
                    stay on site with chaperones for the day. Lunch will be
                    provided. Feel free to reach out via an email at{" "}
                    <a href="mailto:joemama@gmail.com">joemama@gmail.com</a>
                  </p>
                </article>
              </div>
            </Section>

            <Section title="Schedule">
              <article className="card">
                <div className="schedule-table-wrap">
                  <table className="schedule-table">
                    <thead>
                      <tr>
                        <th scope="col">Time</th>
                        <th scope="col">Event</th>
                        <th scope="col">Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SCHEDULE.map(({ time, event, details }) => (
                        <tr key={time}>
                          <td>{time}</td>
                          <td>{event}</td>
                          <td>{details}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            </Section>

            <Tracks tracks={TRACKS} />

            <Section title="From past hackathons">
              <Gallery slides={GALLERY_SLIDES} />
            </Section>

            <Section id="faq" title="FAQ">
              <Faq items={FAQ_ITEMS} />
            </Section>
          </div>
        </main>

        <footer>
          <InfoModal label="Code of Conduct" title="Code of Conduct">
            <p>
              Be kind and respectful. Harassment, discrimination, and harmful
              behavior aren&apos;t welcome at Build for Tomorrow. Keep the space
              safe for everyone, follow organizer instructions, and speak up if
              something feels wrong.
            </p>
          </InfoModal>
          <InfoModal label="AI Use" title="AI Use">
            <p>
              This site was built with help from AI coding tools. Organizers
              review and edit everything before it goes live.
            </p>
            <p>
              At the event, you can use AI tools in your project. If you do,
              tell the judges which tools you used and what they helped with.
            </p>
          </InfoModal>
        </footer>
      </div>
    </>
  );
}

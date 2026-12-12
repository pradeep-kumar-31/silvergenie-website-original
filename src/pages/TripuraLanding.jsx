import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import tripuraHero from "../assets/TravelWithCare/Tripura.jpg";
import "../styles/TripuraLanding.css";

const imagePath = (name) => `${import.meta.env.BASE_URL}images/tripura/${name}`;

const slides = [
  {
    src: tripuraHero,
    alt: "Ujjayanta Palace in Agartala",
    title: "Ujjayanta Palace",
    note: "The royal heart of Agartala",
  },
  {
    src: imagePath("tripura-sundari-temple.jpg"),
    alt: "Tripura Sundari Temple",
    title: "Tripura Sundari Temple",
    note: "A sacred place shaped by history",
  },
  {
    src: imagePath("neermahal.jpg"),
    alt: "Neermahal in Tripura",
    title: "Neermahal",
    note: "A palace on the waters of Rudrasagar",
  },
];

const inclusions = [
  "Accommodation in Agartala, Jampui Hill and Narikel Kunjo on double or triple sharing basis.",
  "Meal plan: CPAI (room + breakfast).",
  "Assistance at arrival and departure points.",
  "Sightseeing in a private air-conditioned vehicle as per the itinerary.",
  "Sightseeing as listed in the itinerary.",
];

const exclusions = [
  "Airfare, train fare or overland journey not mentioned in the itinerary.",
  "Medical or rescue evacuation due to mishaps.",
  "Personal expenses such as laundry, bar bills, table bills, camera fees, tips or any other personal item.",
  "Boat rides at Chabimura and Dumboor Lake (payable directly by guests).",
];
const facts = [
  "Ujjayanta Palace is one of Agartala’s best-known landmarks and a reminder of Tripura’s royal past.",
  "Tripura Sundari Temple at Udaipur is revered as a Shaktipeeth and is closely associated with the Manikya dynasty.",
  "Kamalasagar Kali Bari stands beside a broad lake close to the Bangladesh border.",
  "Basanti Puja and Durga Bari carry forward public traditions connected with Tripura’s royal history.",
];

const itinerary = [
  {
    day: "DAY 01",
    route: "Pickup & Agartala Local",
    text: "On arrival at Agartala Airport, you will be received and transferred to the hotel. Check in and freshen up, then visit Ujjayanta Palace – Tripura State Museum, Heritage Park, Purbasa, Akhaura Integrated Check Post (Parag on Saturday & Sunday), 14th Good Temple, Jagannath Bari Temple and the Museum Sound & Light Show. Return to the hotel. Overnight stay at Agartala.",
  },
  {
    day: "DAY 02",
    route: "Neermahal & Tripura Sundari Temple",
    text: "After breakfast, check out from the hotel and proceed for sightseeing at Kasba Kalibari, Water Palace Neermahal and Tripura Sundari Temple. After sightseeing, transfer to the hotel. Overnight stay at Agartala.",
  },
  {
    day: "DAY 03",
    route: "Dumboor & Chabimura",
    text: "After breakfast, check out from the hotel and proceed for sightseeing at Chabimura (boat ride at own cost) and Dumboor Lake (boat ride at own cost). Overnight stay at Narikel Kunjo Resort.",
  },
  {
    day: "DAY 04",
    route: "Unakoti Sightseeing & Jampui Hill",
    text: "After breakfast, check out from the hotel and visit Unakoti, the historical place known as ‘less than one crore’, and Balaji Temple. After sightseeing, proceed to Jampui Hill (100 km). Overnight stay at Jampui.",
  },
  {
    day: "DAY 05",
    route: "Jampui Hill Sightseeing & Agartala",
    text: "Enjoy a beautiful sunrise at Jampui Hill at 5 AM from the hotel. After breakfast, check out and visit Betlingchhip, Tripura’s highest hill point, the Cleanest Village and the Church. After sightseeing, proceed to Agartala (210 km). Overnight stay at Agartala.",
  },
  {
    day: "DAY 06",
    route: "Departure",
    text: "After breakfast, check out from the hotel and transfer to Agartala MBB Airport or station as per your schedule.",
  },
];
const tripuraVideos = [
  {
    title: "Tripura Journey Video 1",
    youtubeUrl: "https://youtube.com/shorts/B_0DnxlwKQQ?feature=share",
  },
  {
    title: "Tripura Journey Video 2",
    youtubeUrl: "https://youtube.com/shorts/Tle3BQwwAmI?feature=share",
  },
  {
    title: "Tripura Journey Video 3",
    youtubeUrl: "https://youtu.be/oohEW7odE6k?si=ywRlvfOxl-pHG3cT",
  },
];

function getYouTubeVideoId(url = "") {
  if (!url) return "";
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.hostname.includes("youtu.be")) {
      return parsedUrl.pathname.split("/").filter(Boolean)[0] || "";
    }
    if (parsedUrl.pathname.startsWith("/embed/")) {
      return parsedUrl.pathname.split("/")[2] || "";
    }
    if (parsedUrl.pathname.startsWith("/shorts/")) {
      return parsedUrl.pathname.split("/")[2] || "";
    }
    return parsedUrl.searchParams.get("v") || "";
  } catch {
    return "";
  }
}
const faqs = [
  {
    question: "How much walking is involved?",
    answer:
      "The pace can be adjusted to your comfort. Some temple and heritage sites involve walking on uneven surfaces, so tell us your mobility needs while planning.",
  },
  {
    question: "Can the itinerary be changed?",
    answer:
      "Yes. This is a six-day itinerary. The final route and visit timings can be discussed around your interests, travel dates and comfort.",
  },
  {
    question: "Are meals and hotel stays included?",
    answer:
      "Your final quote will clearly list the selected stay, meals, transfers and any included experiences before you confirm the journey.",
  },
  {
    question: "Can you support accessibility requirements?",
    answer:
      "Share any mobility, health or accessibility requirements with our team in advance so we can discuss suitable stays, transfers and pacing.",
  },
];

function TripuraPhoto({ name, alt, className = "" }) {
  return (
    <img
      className={className}
      src={imagePath(name)}
      alt={alt}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = tripuraHero;
      }}
    />
  );
}

export default function TripuraLanding() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);
  const whatsappLink = `https://wa.me/9810534232?text=${encodeURIComponent(
    "Hello SilverGenie! I am interested in the Tripura cultural journey. Please share details and available travel packages.",
  )}`;

  const goToSlide = (offset) => {
    setActiveSlide(
      (current) => (current + offset + slides.length) % slides.length,
    );
  };

  return (
    <div className="tripura-package-page">
      <section className="tripura-package-hero">
        <div className="tripura-hero-gallery">
          <img
            className="tripura-gallery-image"
            src={slides[activeSlide].src}
            alt={slides[activeSlide].alt}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = tripuraHero;
            }}
          />

          <div className="tripura-gallery-caption">
            <span>{slides[activeSlide].title}</span>
            <small>{slides[activeSlide].note}</small>
          </div>
          <button
            className="tripura-gallery-arrow tripura-gallery-prev"
            type="button"
            onClick={() => goToSlide(-1)}
            aria-label="Previous Tripura photo"
          >
            ‹
          </button>
          <button
            className="tripura-gallery-arrow tripura-gallery-next"
            type="button"
            onClick={() => goToSlide(1)}
            aria-label="Next Tripura photo"
          >
            ›
          </button>
          <div
            className="tripura-gallery-dots"
            aria-label="Choose a Tripura photo"
          >
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                className={index === activeSlide ? "active" : ""}
                onClick={() => setActiveSlide(index)}
                aria-label={`Show ${slide.title}`}
              />
            ))}
          </div>
        </div>

        <aside className="tripura-booking-card">
          <span className="tripura-offer-label">TRIPURA CULTURAL JOURNEY</span>
          <p className="tripura-booking-price">₹23,999</p>
          <p className="tripura-price-unit">per person</p>
          <p className="tripura-booking-subtitle">
            6 Days / 5 Nights · Multiple departures till March 2027
          </p>
          <div className="tripura-booking-divider" />
          <h2>Trip Details</h2>
          <p className="tripura-booking-summary">
            Discover Tripura’s royal heritage, sacred temples and living
            traditions on a relaxed, thoughtfully paced journey.
          </p>
          <a
            className="tripura-booking-whatsapp"
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Full Trip Details on WhatsApp <span>↗</span>
          </a>
        </aside>
      </section>

      <section className="tripura-overview">
        <div className="tripura-overview-title">
          <span className="tripura-section-pill">
            Curated Group Trip for Seniors
          </span>
          <h2>
            Tripura — Royal Heritage & <em>Living Traditions</em>
          </h2>
          <p className="tripura-date-pill">
            6 Days / 5 Nights · Multiple departures till March 2027
          </p>
        </div>
        <div className="tripura-package-cards">
          <article className="tripura-overview-card tripura-overview-story">
            <h3>Designed for the Silver Generation</h3>
            <p>
              A thoughtfully planned journey through Tripura’s temples, royal
              landmarks and cultural traditions. Travel at a comfortable pace
              with time to rest, explore and enjoy each place.
            </p>
            <div className="tripura-comfort-list">
              <div>
                <span>♡</span>
                <b>Physical comfort</b>
              </div>
              <div>
                <span>♧</span>
                <b>Thoughtful pacing</b>
              </div>
              <div>
                <span>✧</span>
                <b>Worry-free planning</b>
              </div>
            </div>
          </article>
          <article className="tripura-overview-card tripura-includes-card">
            <h3>
              <span>✓</span> Tour Includes
            </h3>
            <ul>
              {inclusions.map((item) => (
                <li key={item}>
                  <span className="tripura-list-icon">✓</span>
                  <div>
                    <b>{item}</b>
                  </div>
                </li>
              ))}
            </ul>
            <p className="tripura-inclusion-note">
              Meal plan: CPAI (room + breakfast).
            </p>
          </article>
          <article className="tripura-overview-card tripura-excludes-card">
            <h3>
              <span>×</span> Tour Excludes
            </h3>
            <ul>
              {exclusions.map((item) => (
                <li key={item}>
                  <span className="tripura-exclusion-icon">×</span>
                  <b>{item}</b>
                </li>
              ))}
            </ul>
            <p className="tripura-exclusion-note">
              Boat rides at Chabimura and Dumboor Lake are payable directly by
              guests.
            </p>
          </article>
        </div>
      </section>

      <section className="tripura-did-you-know">
        <div className="tripura-fact-heading">
          <span aria-hidden="true">✳</span>
          <h2>Did You Know?</h2>
        </div>
        <ul>
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <p>
          Experience Tripura’s rich culture, sacred heritage, royal history and
          welcoming traditions on a relaxed journey designed around your
          comfort.
        </p>
      </section>

      <section className="tripura-itinerary-section">
        <div className="tripura-itinerary-heading">
          <span className="tripura-section-pill">Explore Your Journey</span>
          <h2>Tripura Tour Itineraries</h2>
          <p>Detailed day-by-day itinerary for your Tripura journey.</p>
        </div>
        <div className="tripura-itinerary-card">
          <header className="tripura-itinerary-card-header">
            <div>
              <span>6 DAYS / 5 NIGHTS</span>
              <h3>Tripura — Royal Heritage & Living Traditions</h3>
              <p>Multiple departures till March 2027</p>
            </div>
            <span className="tripura-senior-badge">
              Senior-friendly journey
            </span>
          </header>
          <div className="tripura-day-grid">
            {itinerary.map((item) => (
              <article className="tripura-day-card" key={item.day}>
                <span>{item.day}</span>
                <h4>{item.route}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="tripura-itinerary-footnote">
            Sightseeing order may be adjusted to local conditions and the
            departure schedule.
          </p>
        </div>
      </section>

      <section className="tripura-why-faq">
        <section className="tripura-why">
          <h2>Why Travel with SilverGenie Wanderlust?</h2>
          <p>
            A senior care company offering thoughtfully designed senior-friendly
            travel experiences with care, comfort and trust.
          </p>
          <div className="tripura-why-grid">
            <article>
              <span>♡</span>
              <div>
                <b>Care-first itineraries</b>
                <p>
                  Every itinerary is designed with comfort, health and pacing in
                  mind.
                </p>
              </div>
            </article>
            <article>
              <span>▦</span>
              <div>
                <b>Premium & accessible stays</b>
                <p>
                  We discuss suitable stays and accessibility needs while
                  planning.
                </p>
              </div>
            </article>
            <article>
              <span>♙</span>
              <div>
                <b>On-board travel care concierge</b>
                <p>
                  Ask our team about the support available for your selected
                  departure.
                </p>
              </div>
            </article>
            <article>
              <span>☏</span>
              <div>
                <b>24×7 emergency support</b>
                <p>
                  Round-the-clock assistance through the SilverGenie care
                  ecosystem.
                </p>
              </div>
            </article>
          </div>
        </section>
        <section className="tripura-faq-section">
          <div className="tripura-faq-title">
            <span>Ask Away</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="tripura-faq-layout">
            <div className="tripura-faq-list">
              {faqs.map((faq, index) => (
                <details key={faq.question} open={index === 0}>
                  <summary>
                    <span>{index + 1}.</span> {faq.question}
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
            <aside className="tripura-faq-help">
              <h3>Still Have Questions?</h3>
              <p>
                Can’t find the answer you’re looking for? Connect with our
                friendly team.
              </p>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                ☏ WhatsApp us
              </a>
            </aside>
          </div>
        </section>
      </section>

      <section className="tripura-gallery-section">
        <h2>Tripura Videos</h2>
        <p className="tripura-videos-intro">
          Tripura travel moments and destination highlights.
        </p>
        <div className="tripura-video-grid">
          {tripuraVideos.map((video) => {
            const videoId = getYouTubeVideoId(video.youtubeUrl);
            return (
              <article className="tripura-video-card" key={video.title}>
                <div className="tripura-video-frame">
                  {videoId ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  ) : (
                    <div className="tripura-video-placeholder">
                      <span className="tripura-video-play" aria-hidden="true">
                        ▶
                      </span>
                      <span>
                        Add YouTube link in <code>tripuraVideos</code>
                      </span>
                    </div>
                  )}
                </div>
                <h3>{video.title}</h3>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

import thumbnail from "../../assets/thumbnailINGCO5.png";
import feedINGCO from "../../assets/feedINGCO.png";
import eventFeedINGCO from "../../assets/eventFeedINGCO.png";
import flyerINGCO from "../../assets/flyerINGCO.png";
import bannerINGCO from "../../assets/BannerINGCO.png";
import videoCoverINGCO from "../../assets/videoCoverINGCO.png";

export default function IngcoProject({ dark }) {
  return (
    <div className="w-full px-6 md:px-20 pt-16 pb-28 space-y-20 text-white">
      {/* HERO */}
      <section className="space-y-6">
        <img src={thumbnail} className="w-full max-w-3xl mx-auto rounded-lg" />

        <section className="max-w-3xl mx-auto space-y-3">
          <h1
            className={`text-2xl md:text-3xl font-medium ${
              dark ? "text-white/75" : "text-black"
            }`}
          >
            INGCO Indonesia
          </h1>

          <p
            className={`text-sm md:text-base leading-relaxed ${
              dark ? "text-white/75" : "text-black"
            }`}
          >
            This page showcases my role as the main creative contributor for
            INGCO Indonesia. I handled design, video editing, and almost all
            visual-related needs used by the company, both for digital and
            offline purposes. My scope of work also covered INGCO Indonesia’s
            sub-store, City Hardware.
          </p>

         
        </section>
      </section>

      {/* BEFORE AFTER */}
      <section className="space-y-3 -mt-8">
        <div className="max-w-3xl mx-auto">
          <img src={feedINGCO} className="rounded-md" />
        </div>
        <p
          className={`text-xs md:-mt-6 -mt-4 text-center ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          Instagram feed designed for INGCO Indonesia
        </p>
      </section>

      {/* CONTEXT
      <section className="max-w-3xl mx-auto space-y-1 -mt-10">
        <h2
          className={`text-base font-medium ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          Context
        </h2>
        <p
          className={`text-sm md:text-base leading-relaxed ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          INGCO Indonesia required fast, consistent, and flexible creative
          output to support frequent promotions, product launches, and offline
          events. Many design decisions were influenced by requests, preferences,
          and feedback from internal users such as the head of department and
          event coordinators.
        </p>
        <p
          className={`text-sm md:text-base leading-relaxed ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          My role was to translate those needs and critiques into clear visual
          executions—adjusting layout, typography, and visual density to match
          their expectations while keeping the design functional and readable.
        </p>
      </section> */}

      {/* EVENT FEED */}
      <section className="max-w-3xl mx-auto space-y-3 md:-mt-4 -mt-10 ">
        <h2
          className={`text-base font-medium ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          Event Feed Design
        </h2>
        <img src={eventFeedINGCO} className="mx-auto" />
        <p
          className={`text-xs md:text-xs text-center leading-relaxed ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          Event feed designs to support promotions and in-store
          events.
        </p>
      </section>

      {/* BANNER & FLYER */}
      <section className="max-w-3xl mx-auto space-y-3 md:-mt-4 -mt-10">
        <h2
          className={`text-base font-medium ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          Banner & Flyer Design
        </h2>

        <img src={flyerINGCO} className="mx-auto" />
        <p
          className={`text-xs text-center ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          Printed flyer design for offline promotions and event support
        </p>

        <img src={bannerINGCO} className="mx-auto" />
        <p
          className={`text-xs text-center ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          Banner design used for store displays and campaign events
        </p>

        <img src={videoCoverINGCO} className="mx-auto" />
        <p
          className={`text-xs text-center ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          thumbnail design for promotional videos
        </p>
        <br />
        <h2
          className={`text-base mt-2 font-medium ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          Context
        </h2>
         <p
            className={`text-sm md:text-base leading-relaxed ${
              dark ? "text-white/75" : "text-black"
            }`}
          >
            Most of the visual direction was shaped through collaboration with
            the head of department and other stakeholders involved in marketing
            and event execution. As a result, the design style leaned toward
            practical, bold, and information-heavy visuals rather than a
            minimalistic or clean approach. The designs shown here represent only a portion of the work I created for INGCO during my time there.
          </p>

        <p
          className={`text-sm md:text-base leading-relaxed ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          Beyond digital content, I handled almost all creative assets for
          INGCO Indonesia. This included flyers, banners, video covers, vehicle
          branding for cars and motorcycles, and various printed materials. I
          also edited promotional videos and adjusted visual styles based on
          direct feedback from internal users and decision-makers.
        </p>
      </section>

      {/* THE QUESTION */}
      <section className="max-w-3xl mx-auto space-y-3 md:-mt-4 -mt-6 -mb-16">
        <h1
          className={`text-base font-medium ${
            dark ? "text-white/85" : "text-black"
          }`}
        >
          The Question
        </h1>

        <p
          className={`text-sm md:text-base leading-relaxed ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          <span className="text-white">
            What was your role and contribution to the company?
          </span>
          <br />
          I worked as the main creative contributor for INGCO Indonesia, handling
          design, video editing, and all visual-related needs. I executed designs
          based on internal user requirements, feedback, and visual preferences
          from the head of department and other stakeholders.
        </p>

        <p
          className={`text-sm md:text-base leading-relaxed ${
            dark ? "text-white/75" : "text-black"
          }`}
        >
          <span className="text-white">
            Why does the visual style differ from minimal or clean design?
          </span>
          <br />
          The visual style reflects stakeholder needs and real-world execution.
          Design choices—including typography, layout density, and visual
          hierarchy—were adapted to meet internal requests, event demands, and
          promotional goals rather than following a purely minimal design
          approach.
        </p>
      </section>
    </div>
  );
}

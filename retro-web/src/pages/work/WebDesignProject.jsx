import categories from "../../assets/categories.png";
import prototypeProces from "../../assets/prototypeProces.png";
import video from "../../assets/VideoDemo.gif";
import tags from "../../assets/tags.png";
import compare from "../../assets/compare2.png";
import before from "../../assets/beforeComick.png";
import after from "../../assets/afterRedesign.png";

export default function WebDesignProject({dark}) {
  return (
    <div className="w-full px-6 md:px-20 pt-16 pb-28 space-y-20 text-white">

      {/* HERO */}
      <section className="space-y-6">
        <img
          src={compare}
          className="w-full max-w-3xl mx-auto rounded-lg"
        />

        {/* TITLE */}
        <section className="max-w-3xl mx-auto space-y-3">
          <h1 className={`text-2xl md:text-3xl font-medium ${
    dark ? "text-white/75" : "text-black"
  }`}>
            Comick PWA — Categories Page Redesign
          </h1>
          <p className={`text-sm md:text-base leading-relaxed ${
    dark ? "text-white/75" : "text-black"
  }`}>
            Comick is a Progressive Web App for reading comics that aggregates content
            from multiple online sources — including scanlation groups,
            translation providers, and comic platforms — into one unified experience.
          </p>
          <p className={`text-sm md:text-base leading-relaxed ${
    dark ? "text-white/75" : "text-black"
  }`}>
            Because Comick pulls content from many different providers,
            discovery becomes a critical part of the user journey.
            Categories act as a primary entry point before users search
            or apply more specific filters.
          </p>
        </section>
      </section>

      {/* BEFORE AFTER */}
      <section className="space-y-3 -mt-8">
        <div className="grid grid-cols-2 gap-4 max-w-3xl mx-auto">
          <img src={before} className="rounded-md" />
          <img src={after} className="rounded-md" />
        </div>
        <p className={`text-xs  text-center ${
    dark ? "text-white/75" : "text-black"
  }`}>
          Categories Page — Before vs After
        </p>
      </section>

      {/* CONTEXT */}
      <section className="max-w-3xl mx-auto space-y-1 -mt-10">
        <h2 className={`text-base font-medium ${
    dark ? "text-white/75" : "text-black"
  }`}>Context</h2>
        <p className={`text-sm md:text-base leading-relaxed ${
    dark ? "text-white/75" : "text-black"
  }`}>
          I have been an active Comick user for over three years,
          using it regularly as my main platform for discovering and reading comics.
          Over time, most parts of the app have evolved into clear,
          efficient, and easy-to-use experiences.
        </p>
        <p className={`text-sm md:text-base leading-relaxed ${
    dark ? "text-white/75" : "text-black"
  }`}>
          However, the Categories page consistently felt out of place.
          Compared to other pages, it required more effort to scan,
          understand, and use effectively — despite its importance.
        </p>
      </section>

      {/* PROBLEM */}
      <section className="max-w-3xl mx-auto space-y-1 -mt-10">
        <h2 className={`text-base font-medium ${
    dark ? "text-white/75" : "text-black"
  }`}>Problem</h2>
        <p className={`text-sm md:text-base leading-relaxed ${
    dark ? "text-white/75" : "text-black"
  }`}>
          The original layout was text dense and cognitively heavy.
          Too many category options were presented at once without
          enough spacing or hierarchy to guide attention.
        </p>
        <p className={`text-sm md:text-base leading-relaxed ${
    dark ? "text-white/75" : "text-black"
  }`}>
          This increased cognitive load, slowed down scanning,
          and made discovery feel more exhausting than necessary
          for a page that users visit frequently.
        </p>
      </section>

      {/* FINAL + TAGS */}
      <section className="grid grid-cols-2 -mt-4  gap-6 md:gap-6 items-start max-w-4xl mx-auto justify-items-center ">
        <div className="space-y-3">
          <h3 className={`text-base font-medium ${
    dark ? "text-white/75" : "text-black"
  }`}>Final Categories Layout</h3>
          <img
            src={categories}
            className="w-full max-w-xs rounded-md"
          />
          <p className={`text-sm md:text-base max-w-xs leading-relaxed ${
    dark ? "text-white/75" : "text-black"
  }`}>
           Categories are grouped within a dropdown menu to improve scanability and reduce visual noise.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className={`text-base font-medium ${
    dark ? "text-white/75" : "text-black"
  }`}>Tag Filtering</h3>
          <img
            src={tags}
            className="w-full max-w-xs rounded-md"
          />
          <p className={`text-sm md:text-base leading-relaxed max-w-xs ${
    dark ? "text-white/75" : "text-black"
  }`}>
            Tags act as a lightweight filtering layer,
            allowing users to refine results quickly
            without breaking their browsing flow.
          </p>
        </div>
      </section>

      {/* PROTOTYPE */}
      <section className="max-w-3xl mx-auto space-y-3 -mt-4">
        <h2 className={`text-base font-medium ${
    dark ? "text-white/75" : "text-black"
  }`}>Prototype</h2>
        <img
          src={prototypeProces}
            className="w-full max-w-lg mx-auto rounded-md"
        />
        <p className={`text-sm md:text-base leading-relaxed ${
    dark ? "text-white/75" : "text-black"
  }`}>
          The redesign process was intentionally kept simple.
          Instead of complex flows, the focus was on quick iterations
          and validating clarity through layout, spacing, and hierarchy.
        </p>
      </section>

      {/* VIDEO */}
      <section className="space-y-4 md:mt-0 -mt-4">
        <h2 className={`text-base font-medium max-w-3xl mx-auto ${
    dark ? "text-white/75" : "text-black"
  }`}>Demo</h2>
        <img
          src={video}
          className="w-full max-h-screen object-contain mx-auto rounded-md"
        />
        <p className={`max-w-3xl mx-auto text-sm md:text-base leading-relaxed ${
    dark ? "text-white/75" : "text-black"
  }`}>
          The interaction demo highlights smoother navigation,
          clearer filtering behavior, and a calmer visual rhythm
          that supports faster, more confident content discovery.
        </p>
      </section>

    {/* note: The question */}
    <section className="max-w-3xl mx-auto space-y-3 md:-mt-4 -mt-6 -mb-16">
        <h1 className={`text-base font-medium ${
    dark ? "text-white/85" : "text-black"
  }`}>The Question</h1>
        
        <p className={`text-sm md:text-base leading-relaxed ${
    dark ? "text-white/75" : "text-black"
  }`}>
          <span className="text-white">Why No User Flow?</span> <br></br>
          This redesign does not include a user flow because the Categories page is exploratory and non-linear. Users scan and filter freely rather than follow a fixed sequence, making a traditional flow less meaningful. The focus is instead placed on hierarchy, spacing, and interaction clarity to improve discoverability and reduce cognitive load.
        </p>

        <p className={`text-sm md:text-base leading-relaxed ${
    dark ? "text-white/75" : "text-black"
  }`}>
          <span className="text-white">Why No User Testing?</span> <br></br>
          This redesign does not include formal user testing and was approached as a personal exploratory exercise. Design decisions were informed by long-term usage and repeated interaction patterns observed over several years as an active user of the platform. While these insights helped identify friction points, the redesign intentionally avoids tailoring solutions to personal preference alone. Instead, changes focus on improving clarity, hierarchy, and interaction affordances based on widely established UX principles. Formal user testing would be a necessary next step to validate these assumptions across a broader range of users.
        </p>
      </section>

    </div>
  );
}

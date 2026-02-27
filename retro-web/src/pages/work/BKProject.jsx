import thumbnail from "../../assets/BK/thumbnailBK.png";
import homePage from "../../assets/BK/homepage.webp";
import homePage2 from "../../assets/BK/homepage2.webp";
import popUp from "../../assets/BK/itemPopup.webp";
import search from "../../assets/BK/search.webp";
import vidBK from "../../assets/BK/vidBK.gif";


export default function BKProject({ dark }) {
  return (
    <div className="w-full px-6 md:px-20 pt-16 pb-28 space-y-20">

      {/* HERO */}
      <section className="space-y-6">
        <img
          src={thumbnail}
          className="w-full max-w-3xl mx-auto rounded-lg"
        />

        <section className="max-w-3xl mx-auto space-y-3">
          <h1
            className={`text-2xl md:text-3xl font-medium ${
              dark ? "text-white/80" : "text-black"
            }`}
          >
            BK App — Price Checking PWA
          </h1>

          <p
            className={`text-sm md:text-base leading-relaxed ${
              dark ? "text-white/70" : "text-black"
            }`}
          >
            BK App is a Progressive Web App <span className="font-bold">I built to support daily operations in a
            small family-owned retail store</span> by providing a simple and reliable
            way to check product prices.
          </p>

          <p
            className={`text-sm md:text-base leading-relaxed ${
              dark ? "text-white/70" : "text-black"
            }`}
          >
            The store operates without a digital inventory system and does not
            display price labels, making price recall dependent on memory and
            verbal confirmation.
          </p>
        </section>
      </section>

     {/* HOMEPAGE
      <section className="grid grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto -mt-14 justify-items-center items-center">

        <img
          src={homePage}
          className="w-full max-w-xs rounded-md"
        />

        <div className="space-y-3 max-w-xs">
          <h3 className={`text-base font-medium ${dark ? "text-white/80" : "text-black"}`}>
            Homepage Overview
          </h3>

          <p className={`text-sm md:text-base leading-relaxed ${dark ? "text-white/70" : "text-black"}`}>
            The homepage provides a simple entry point for staff, focusing on fast
            access to product search.
          </p>

          <p className={`text-sm md:text-base leading-relaxed ${dark ? "text-white/70" : "text-black"}`}>
            The layout is intentionally minimal so users immediately understand
            where to start.
          </p>

          <p className={`text-sm md:text-base leading-relaxed ${dark ? "text-white/70" : "text-black"}`}>
            The layout is intentionally minimal so users immediately understand
            where to start.
          </p>
        </div>

      </section> */}


      {/* HOMEPAGE */}
      <section className="grid grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto -mt-14 justify-items-center items-center">

        <img
          src={homePage}
          className="w-full max-w-xs rounded-md"
          alt="BK App Homepage"
        />

        <img
          src={homePage2}
          className="w-full max-w-xs rounded-md"
          alt="BK App Homepage Alternative"
        />

      </section>



      {/* CONTEXT */}
      <section className="max-w-3xl mx-auto space-y-2 -mt-10">
        <h2 className={`text-base font-medium ${dark ? "text-white/80" : "text-black"}`}>
          Context
        </h2>

        <p className={`text-sm md:text-base leading-relaxed ${dark ? "text-white/70" : "text-black"}`}>
          The store is managed by my parents and several employees, most of whom
          are not familiar with modern digital tools. Daily operations rely on
          manual processes and shared knowledge.
        </p>

        <p className={`text-sm md:text-base leading-relaxed ${dark ? "text-white/70" : "text-black"}`}>
          This often resulted in delays during transactions, inconsistent
          pricing, and repeated interruptions between staff members.
        </p>
      </section>

      {/* PROBLEM */}
      <section className="max-w-3xl mx-auto space-y-2 -mt-12">
        <h2 className={`text-base font-medium ${dark ? "text-white/80" : "text-black"}`}>
          Problem
        </h2>

        <p className={`text-sm md:text-base leading-relaxed ${dark ? "text-white/70" : "text-black"}`}>
          With a large number of products and no centralized reference, relying
          on memory for pricing was inefficient and error-prone.
        </p>

        <p className={`text-sm md:text-base leading-relaxed ${dark ? "text-white/70" : "text-black"}`}>
          Any system that was complex or visually dense would be difficult to
          adopt, especially for non-technical users.
        </p>
      </section>

     

      {/* INTERFACE */}
      <section className="grid grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto -mt-6 justify-items-center">
        <div className="space-y-3">
          <h3 className={`text-base ml-2 font-medium ${dark ? "text-white/80" : "text-black"}`}>
            Search Flow
          </h3>

          <img
            src={search}
            className="w-full max-w-xs rounded-md"
          />

          <p className={`text-sm md:text-base leading-relaxed max-w-xs ${dark ? "text-white/70" : "text-black"}`}>
            Products can be searched quickly with minimal input, allowing staff
            to retrieve price information without disrupting the transaction
            flow.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className={`text-base ml-2  font-medium ${dark ? "text-white/80" : "text-black"}`}>
            Item Detail
          </h3>

          <img
            src={popUp}
            className="w-full max-w-xs rounded-md"
          />

          <p className={`text-sm md:text-base leading-relaxed max-w-xs ${dark ? "text-white/70" : "text-black"}`}>
            Price information is presented clearly and directly, avoiding
            secondary details that could cause confusion.
          </p>
        </div>
      </section>

      {/* DESIGN DECISION */}
<section className="max-w-3xl mx-auto space-y-3 -mt-6">
  <h2 className={`text-base font-medium ${dark ? "text-white/80" : "text-black"}`}>
    Design Decisions
  </h2>

  <p className={`text-sm md:text-base leading-relaxed ${dark ? "text-white/70" : "text-black"}`}>
    The design focuses on simplicity and ease of use, making sure anyone can navigate the app without guidance.
  </p>

  <p className={`text-sm md:text-base leading-relaxed ${dark ? "text-white/70" : "text-black"}`}>
    Every layout choice was made to support fast product browsing and reduce unnecessary steps for daily store operations.
  </p>
</section>


      {/* DEMO */}
      <section className="space-y-4 -mt-4">
        <h2 className={`text-base font-medium max-w-3xl mx-auto ${dark ? "text-white/80" : "text-black"}`}>
          Demo
        </h2>

        <img
          src={vidBK}
          className="w-full max-h-screen object-contain mx-auto rounded-md"
        />

        <p className={`max-w-3xl mx-auto text-sm md:text-base leading-relaxed ${dark ? "text-white/70" : "text-black"}`}>
          The app is actively used during daily store operations.
        </p>
      </section>

      {/* note: The question */}
<section className="max-w-3xl mx-auto space-y-3 md:-mt-4 -mt-6 -mb-16">
  <h1
    className={`text-base font-medium ${
      dark ? "text-white/85" : "text-black"
    }`}
  >
    The Question
  </h1>

  {/* QUESTION 1 */}
  <p
    className={`text-sm md:text-base leading-relaxed ${
      dark ? "text-white/75" : "text-black"
    }`}
  >
    <span className="text-white">Does this app use a backend?</span> <br />
    Yes — a backend was initially implemented to manage product data. However, hosting and maintaining it required additional costs. Since this app is currently used to support my parents’ small business, I decided to remove the backend temporarily and allow manual product input instead. This keeps the system lightweight while still solving their day-to-day needs. A backend can always be reintroduced Later.
  </p>

  {/* QUESTION 2 */}
  <p
    className={`text-sm md:text-base leading-relaxed ${
      dark ? "text-white/75" : "text-black"
    }`}
  >
    <span className="text-white">What was the main goal of this project?</span> <br />
    This project was built to help my parents manage their product catalog more efficiently. The focus is on making products easy to find, reducing manual work, and creating a lightweight PWA that can be accessed anytime — even on low-end devices. The design prioritizes clarity and usability over complexity, ensuring the app remains practical for everyday business operations.
  </p>
</section>


    </div>
  );
}

import HomeBanner from "@/components/Banner";
import FeaturePost from "@/components/FeaturePost";
import HowItWorks from "@/components/HowItWorks";
import NewsletterSection from "@/components/Newsletter";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto my-6">
        <HomeBanner />
      </section>

      <section>
        <FeaturePost />
      </section>

      <section>
        <HowItWorks />
      </section>

      <section>
        <Testimonials />
      </section>

      <section>
        <NewsletterSection />
      </section>

      {/* ANIMATIONS */}
      <style>{`
        .animate-fadeIn {
          animation: fadeIn .6s ease-out forwards;
          opacity: 0;
        }

        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .animate-slideUp {
          animation: slideUp .7s ease-out forwards;
          opacity: 0;
        }

        @keyframes slideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

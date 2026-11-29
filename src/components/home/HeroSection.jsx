import { Link } from "@tanstack/react-router";
import { ArrowRight, Mic } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useLang } from "@/lib/LanguageContext";

const HERO_IMAGE =
  "https://media.base44.com/images/public/6b0841c3ddcb55f4a16613c2/78dbea68698560295d8702b995024ed5_generated_image.png";

const styles = `
.js-hero{
  --js-bg:#050d1a;
  --js-glow:12,74,130;
  --js-fg:#ffffff;
  --js-muted:#c9d2dd;
  --js-line:rgba(255,255,255,.42);
  position:relative;width:100%;overflow:hidden;color:var(--js-fg);
  background:
    radial-gradient(78% 112% at 22% 38%, rgba(var(--js-glow),.55) 0%, rgba(var(--js-glow),.2) 36%, rgba(5,13,26,0) 70%),
    radial-gradient(50% 66% at 92% 98%, rgba(245,138,20,.16) 0%, rgba(245,138,20,0) 72%),
    var(--js-bg);
}
.js-hero *,.js-hero *::before,.js-hero *::after{box-sizing:border-box}
.js-hero-stage{
  display:flex;flex-direction:column;gap:clamp(30px,6vw,44px);
  padding:clamp(48px,7vw,76px) 0;
}
.js-hero-content{min-width:0;display:flex;flex-direction:column;gap:clamp(24px,5vw,36px)}
.js-hero-eyebrow{
  margin:0;display:inline-flex;align-items:center;gap:8px;align-self:flex-start;
  font-family:var(--font-body);font-size:11.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;
  color:#f7b56a;
}
.js-hero-eyebrow::before{content:"";display:block;width:26px;height:1px;background:rgba(247,181,106,.6)}
.js-hero-title{
  margin:0;font-family:var(--font-display);font-weight:800;
  font-size:clamp(2.1rem,5.4vw,62px);line-height:1.04;letter-spacing:-.03em;color:var(--js-fg);
}
.js-hero-title em{font-style:normal;color:#f7b56a}
.js-hero-lower{display:flex;flex-direction:column;align-items:flex-start;gap:clamp(20px,3vw,26px)}
.js-hero-body{
  margin:0;max-width:44ch;font-family:var(--font-body);font-weight:400;
  font-size:clamp(14.5px,1.35vw,16.5px);line-height:1.6;color:var(--js-muted);
}
.js-hero-actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.js-hero-cta{
  display:inline-flex;align-items:center;gap:10px;
  padding:14px 24px;border-radius:999px;border:1px solid var(--js-line);
  background:transparent;color:var(--js-fg);text-decoration:none;
  font-family:var(--font-body);font-weight:600;font-size:12px;letter-spacing:.12em;text-transform:uppercase;
  transition:background-color .25s ease,border-color .25s ease,transform .25s ease;
}
.js-hero-cta:hover,.js-hero-cta:focus-visible{background:rgba(255,255,255,.08);border-color:var(--js-fg)}
.js-hero-cta svg{width:19px;height:19px;flex:none;transition:transform .25s ease}
.js-hero-cta:hover svg{transform:translateX(3px)}
.js-hero-cta--solid{
  background:#f5921e;border-color:#f5921e;color:#08131f;
}
.js-hero-cta--solid:hover,.js-hero-cta--solid:focus-visible{background:#ffa63a;border-color:#ffa63a}
.js-hero-note{
  margin:0;font-family:var(--font-body);font-size:12.5px;letter-spacing:.01em;color:rgba(255,255,255,.62);
}
.js-hero-media{
  position:relative;width:100%;aspect-ratio:4/3;margin:0;
  border-radius:20px;overflow:hidden;background:#04101f;
  border:1px solid rgba(255,255,255,.09);
  box-shadow:0 40px 90px -50px rgba(0,0,0,.9);
}
.js-hero-photo{width:100%;height:100%;object-fit:cover;display:block}
@media (min-width:880px){
  .js-hero-stage{
    display:grid;grid-template-columns:minmax(0,1.06fr) minmax(0,.94fr);
    column-gap:clamp(36px,4vw,56px);align-items:stretch;
    padding:clamp(56px,5vw,80px) 0;
  }
  .js-hero-content{justify-content:space-between;gap:0}
  .js-hero-lower{gap:16px}
  .js-hero-media{aspect-ratio:602/628;height:100%}
}
`;

export default function HeroSection() {
  const { t } = useLang();

  return (
    <section className="js-hero" aria-label="Jan Sahayak introduction">
      <style>{styles}</style>
      <div className="container-page">
        <div className="js-hero-stage">
          <div className="js-hero-content">
            <div>
              <p className="js-hero-eyebrow">{t("tagline")}</p>
              <h1 className="js-hero-title" style={{ marginTop: "18px" }}>
                Government Services,
                <br />
                Made <em>Simple</em> for Everyone.
              </h1>
            </div>

            <div className="js-hero-lower">
              <p className="js-hero-body">
                Confused about government procedures? Don&apos;t know where to complain or how to
                write an official application? Just tell Jan Sahayak your problem. Our AI-powered
                assistant understands your concern, guides you to the right government service and
                helps you prepare your application.
              </p>

              <div className="js-hero-actions">
                <Link to="/assistant" className="js-hero-cta js-hero-cta--solid">
                  <Mic aria-hidden="true" />
                  Talk to Jan Sahayak
                </Link>
                <Link to="/services" className="js-hero-cta">
                  Explore Government Services
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>

              <p className="js-hero-note">
                Speak in Hindi, English or Hinglish · No registration needed to start
              </p>
            </div>
          </div>

          <figure className="js-hero-media">
            <Image
              src={HERO_IMAGE}
              alt="An elderly citizen explaining a problem into his phone with the help of Jan Sahayak."
              className="js-hero-photo"
              fittingType="fill"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
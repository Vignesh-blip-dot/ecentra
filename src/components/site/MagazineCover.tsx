import { MAGAZINE } from "@/data/fest";
import { LOGO_URL } from "./BrandLogo";

export function MagazineCover() {
  if (MAGAZINE.coverUrl) {
    return (
      <img
        src={MAGAZINE.coverUrl}
        alt="ECENTRA 2K27 magazine cover"
        loading="lazy"
        className="aspect-[4/5] w-full object-cover shadow-hard"
      />
    );
  }
  return (
    <div
      className="magazine-cover"
      role="img"
      aria-label="ECENTRA 2K27 magazine concept cover — Department of Electronics and Communication Engineering"
    >
      <div className="magazine-cover-grid" aria-hidden />
      <div className="magazine-cover-content">
        <div className="magazine-top label-mono">
          <span>DEPARTMENT OF ECE</span>
          <span>2027</span>
        </div>
        <p className="magazine-masthead display">ECENTRA</p>
        <p className="magazine-edition display">2K27</p>
        <div className="magazine-emblem">
          <img src={LOGO_URL} alt="" width={1080} height={1080} loading="lazy" />
        </div>
        <p className="magazine-subtitle">Beyond the screen.</p>
        <div className="magazine-bottom label-mono">
          <span>
            Digital magazine
            <br />
            JNTU-GV CE, Vizianagaram
          </span>
          <span>
            Concept
            <br />
            cover
          </span>
        </div>
      </div>
    </div>
  );
}

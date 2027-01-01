import Link from "next/link";
import FlxHeader from "./FlxHeader";
import StreamFooter from "./StreamFooter";
import { BASE } from "./lib";
import { ROWS, getTitle, titlesByIds } from "./data";
import Pic from "@/app/components/Pic";

function Tile({ t, rank }) {
  return (
    <Link href={`${BASE}/title/${t.id}`} className="flx-ranked">
      {rank && <span className="flx-rank-num">{rank}</span>}
      <div className="flx-tile" style={{ background: t.c }}>
        <Pic name={t.img} />
        {t.tag && <span className="flx-tile__tag">{t.tag}</span>}
        <span className="flx-tile__title">{t.title}</span>
      </div>
    </Link>
  );
}

export default function StreamHome() {
  const hero = getTitle("spiderman");
  return (
    <>
      <FlxHeader />

      <section className="flx-hero">
        <div className="flx-hero__bg" style={{ background: hero.c }}><Pic name={hero.img} /></div>
        <div className="flx-hero__inner">
          <h1>{hero.title}</h1>
          <div className="flx-hero__meta">
            Film · {hero.genre} · {hero.year} · {hero.rating}
          </div>
          <p>{hero.desc}</p>
          <div className="flx-hero__btns">
            <Link href={`${BASE}/watch/${hero.id}`} className="flx-btn flx-btn--play">
              ▶ Play
            </Link>
            <Link href={`${BASE}/title/${hero.id}`} className="flx-btn flx-btn--info">
              ⓘ More Info
            </Link>
          </div>
        </div>
      </section>

      <div className="flx-rows">
        {ROWS.map((row) => (
          <section className="flx-row" key={row.title}>
            <h2>{row.title}</h2>
            <div className="flx-row__list">
              {titlesByIds(row.ids).map((t, i) => (
                <Tile t={t} key={t.id + row.title} rank={row.ranked ? i + 1 : null} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <StreamFooter />
    </>
  );
}

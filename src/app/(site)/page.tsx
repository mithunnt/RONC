import { PortableText } from "next-sanity";
import { Nav } from "@/components/Nav";
import { getHomeContent, groupByDay } from "@/lib/content";

export const revalidate = 60;

const initials = (name: string) =>
  name.replace(/^(Dr|Rev|Pastor)\.?\s+/i, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export default async function Home() {
  const { settings: s, services, ministries, leaders } = await getHomeContent();
  const sunday = services.filter((x) => x.day === "Sunday");
  const days = groupByDay(services);
  const tel = s.phone ? `tel:+1${s.phone.replace(/\D/g, "").slice(-10)}` : undefined;
  const mapUrl = s.address ? `https://maps.google.com/?q=${encodeURIComponent(s.address)}` : undefined;

  return (
    <>
      {s.announcement && (
        <div className="announce">
          {s.announcementLink ? <a href={s.announcementLink}>{s.announcement}</a> : s.announcement}
        </div>
      )}
      <Nav logoUrl={s.logoUrl} />

      <main id="top">
        <section
          className="hero"
          style={{ ["--hero" as string]: s.heroImageUrl ? `url("${s.heroImageUrl}")` : "none" }}
        >
          <div className="wrap">
            <div className="eyebrow">Norwalk · Greater Los Angeles</div>
            <h1>{s.heroTitle}</h1>
            {s.heroText && <p>{s.heroText}</p>}
            <div className="ctas">
              <a className="btn btn-gold" href="#visit">Plan your visit</a>
              {s.youtube && <a className="btn btn-ghost" href={s.youtube} target="_blank" rel="noopener">Watch online</a>}
            </div>
            <div className="langs"><span>English</span><span>Hindi</span><span>Malayalam</span></div>
          </div>
        </section>

        {sunday.length > 0 && (
          <section className="times">
            <div className="wrap">
              <div className="times-card">
                <div className="time">
                  <span className="eyebrow">Every Sunday</span>
                  <b style={{ fontSize: "1.5rem", marginTop: 6 }}>Join us</b>
                </div>
                {sunday.map((x) => (
                  <div className="time" key={x.name + x.time}><b>{x.time}</b><span>{x.name}</span></div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="about">
          <div className="wrap welcome">
            <div>
              <div className="eyebrow">Welcome home</div>
              <h2>{s.aboutTitle}</h2>
              {s.aboutText?.length ? <PortableText value={s.aboutText} /> : s.aboutParagraphs?.map((p) => <p key={p}>{p}</p>)}
              <a className="btn btn-navy" href="#visit" style={{ marginTop: 10 }}>Join us this Sunday</a>
            </div>
            <div className="pillars">
              {s.mission && <div className="pillar"><h3>Our mission</h3><p>{s.mission}</p></div>}
              {s.vision && <div className="pillar"><h3>Our vision</h3><p>{s.vision}</p></div>}
              {s.beliefs && <div className="pillar"><h3>What we believe</h3><p>{s.beliefs}</p></div>}
            </div>
          </div>
        </section>

        <section className="week" id="services">
          <div className="wrap">
            <div className="head">
              <div className="eyebrow">Gather with us</div>
              <h2>Weekly services</h2>
              <p>In person in Norwalk, and online through the week.</p>
            </div>
            <div className="grid-week">
              {days.map(([day, items]) => (
                <div className="day" key={day}>
                  <h3>{day}</h3>
                  <ul>
                    {items.map((x) => (
                      <li key={x.name + x.time}>
                        <span>{x.name}{x.online && <span className="tag">Online</span>}</span>
                        <em>{x.time}</em>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="ministries">
          <div className="wrap">
            <div className="head">
              <div className="eyebrow">Find your place</div>
              <h2>Ministries</h2>
              <p>There&apos;s a place for everyone to grow, belong and serve.</p>
            </div>
            <div className="grid-min">
              {ministries.map((m) => (
                <div className="min" key={m.title}>
                  <div className="ic">{m.icon || "✝️"}</div>
                  <h3>{m.title}</h3>
                  {m.description && <p>{m.description}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="leaders" id="leadership">
          <div className="wrap">
            <div className="head">
              <div className="eyebrow">Shepherds</div>
              <h2>Our leadership</h2>
            </div>
            <div className="grid-lead">
              {leaders.map((l) => (
                <div className="lead" key={l.name}>
                  <div className="avatar">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {l.photoUrl ? <img src={l.photoUrl} alt={l.name} /> : initials(l.name)}
                  </div>
                  <h3>{l.name}</h3>
                  {l.role && <p>{l.role}</p>}
                </div>
              ))}
            </div>
            {s.pastorSearchNote && <p className="hiring">{s.pastorSearchNote}</p>}
          </div>
        </section>

        <section id="visit">
          <div className="wrap split">
            <div className="panel visit">
              <div className="eyebrow">Plan your visit</div>
              <h2>We&apos;d love to meet you</h2>
              {s.address && <p><strong>{s.address}</strong></p>}
              <p>Come as you are. Stay after the Sunday service for lunch and fellowship.</p>
              <p>
                {s.phone && <>📞 <a href={tel}>{s.phone}</a><br /></>}
                {s.email && <>✉️ <a href={`mailto:${s.email}`}>{s.email}</a></>}
              </p>
              {mapUrl && <a className="btn btn-navy" href={mapUrl} target="_blank" rel="noopener">Get directions</a>}
            </div>
            <div className="panel give" id="give">
              <div className="eyebrow">Generosity</div>
              <h2>Give</h2>
              <p>Your giving supports our ministries in Norwalk and our missions around the world. Thank you for partnering with us.</p>
              <p style={{ fontFamily: "var(--serif)", fontSize: "1.2rem", color: "#fff", fontStyle: "italic" }}>
                &ldquo;Each of you should give what you have decided in your heart to give… for God loves a cheerful giver.&rdquo; · 2 Corinthians 9:7
              </p>
              {s.giveUrl && <a className="btn btn-gold" href={s.giveUrl} target="_blank" rel="noopener">Give online</a>}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <h4>Rock of the Nations Church</h4>
              <p>{s.address}<br />A Pentecostal church for every nation, since 1993.</p>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#ministries">Ministries</a></li>
                <li><a href="#give">Give</a></li>
              </ul>
            </div>
            <div>
              <h4>Follow</h4>
              <ul>
                {s.youtube && <li><a href={s.youtube} target="_blank" rel="noopener">YouTube</a></li>}
                {s.facebook && <li><a href={s.facebook} target="_blank" rel="noopener">Facebook</a></li>}
                {s.instagram && <li><a href={s.instagram} target="_blank" rel="noopener">Instagram</a></li>}
              </ul>
            </div>
          </div>
          <div className="copy">© {new Date().getFullYear()} Rock of the Nations Church</div>
        </div>
      </footer>
    </>
  );
}

import { useLang } from "../../i18n/LangContext.jsx";
import { Pin, Nav, Calendar, Card } from "../Icons/Icons.jsx";
import "./Features.css";

const ICONS = [Pin, Nav, Calendar, Card];

export default function Features() {
  const { t } = useLang();
  const f = t.feat;
  return (
    <section className="feat" id="features">
      <div className="feat__wrap">
        <header>
          <h2>{f.title}</h2>
          <p>{f.description}</p>
        </header>
        <ul>
          {f.cards.map((c, i) => {
            const Icon = ICONS[i];
            return (
              <li key={c.t}>
                <Icon width={30} height={30} />
                <div><h3>{c.t}</h3><p>{c.s}</p></div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

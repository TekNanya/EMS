import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  MessageCircle,
  Menu,
  X,
  ShieldCheck,
  Clock,
  Globe,
  Calculator,
} from "lucide-react";

const WHATSAPP_NUMBER = "237657603435";

const FEE_PERCENT = 1.5;

type Country = {
  code: string;
  name: string;
  currency: string;
  rate: number;
  region: string;
};

const countries: Country[] = [
  // CENTRAL AFRICA — XAF
  { code: "CM", name: "Cameroun", currency: "XAF", rate: 7.2, region: "Afrique centrale" },
  { code: "CF", name: "République centrafricaine", currency: "XAF", rate: 7.2, region: "Afrique centrale" },
  { code: "TD", name: "Tchad", currency: "XAF", rate: 7.2, region: "Afrique centrale" },
  { code: "CG", name: "République du Congo", currency: "XAF", rate: 7.2, region: "Afrique centrale" },
  { code: "GA", name: "Gabon", currency: "XAF", rate: 7.2, region: "Afrique centrale" },
  { code: "GQ", name: "Guinée équatoriale", currency: "XAF", rate: 7.2, region: "Afrique centrale" },

  // WEST AFRICA — XOF
  { code: "BJ", name: "Bénin", currency: "XOF", rate: 7.2, region: "Afrique de l'Ouest" },
  { code: "BF", name: "Burkina Faso", currency: "XOF", rate: 7.2, region: "Afrique de l'Ouest" },
  { code: "CI", name: "Côte d'Ivoire", currency: "XOF", rate: 7.2, region: "Afrique de l'Ouest" },
  { code: "GW", name: "Guinée-Bissau", currency: "XOF", rate: 7.2, region: "Afrique de l'Ouest" },
  { code: "ML", name: "Mali", currency: "XOF", rate: 7.2, region: "Afrique de l'Ouest" },
  { code: "NE", name: "Niger", currency: "XOF", rate: 7.2, region: "Afrique de l'Ouest" },
  { code: "SN", name: "Sénégal", currency: "XOF", rate: 7.2, region: "Afrique de l'Ouest" },
  { code: "TG", name: "Togo", currency: "XOF", rate: 7.2, region: "Afrique de l'Ouest" },

  // EAST AFRICA
  { code: "KE", name: "Kenya", currency: "KES", rate: 1.65, region: "Afrique de l'Est" },
  { code: "TZ", name: "Tanzanie", currency: "TZS", rate: 29, region: "Afrique de l'Est" },
  { code: "UG", name: "Ouganda", currency: "UGX", rate: 40, region: "Afrique de l'Est" },
];

const faqData = [
  {
    question: "Comment envoyer de l'argent avec ESM Exchange ?",
    answer:
      "Choisissez votre pays de destination, entrez le montant en roubles et consultez le montant estimé à recevoir. Cliquez ensuite sur WhatsApp pour envoyer votre demande. Notre équipe vous accompagnera pour les prochaines étapes.",
  },
  {
    question: "Quels pays sont disponibles ?",
    answer:
      "ESM prévoit de desservir plusieurs pays d'Afrique centrale, de l'Ouest et de l'Est. Consultez la liste des destinations sur cette page. La disponibilité réelle des transferts doit être confirmée auprès de notre équipe.",
  },
  {
    question: "Quels sont les frais de transfert ?",
    answer:
      "Les frais affichés dans le calculateur sont estimatifs. Le taux de change, les frais applicables et le montant final seront confirmés avant toute opération.",
  },
  {
    question: "Combien de temps prend un transfert ?",
    answer:
      "Le délai dépend du pays de destination, du canal de paiement et de la confirmation des fonds. Notre équipe vous informera du délai estimé avant la validation.",
  },
  {
    question: "Comment payer depuis la Russie ?",
    answer:
      "Après votre demande, notre équipe vous communiquera les moyens de paiement disponibles et les instructions. Attendez toujours la confirmation avant de procéder au paiement.",
  },
  {
    question: "Puis-je annuler un transfert ?",
    answer:
      "Contactez-nous immédiatement. Les possibilités d'annulation dépendent du statut de l'opération et des conditions applicables.",
  },
  {
    question: "Puis-je envoyer n'importe quel montant ?",
    answer:
      "Les limites minimales et maximales peuvent varier selon le pays et le canal de transfert. Contactez-nous pour confirmer les limites applicables à votre transfert.",
  },
];

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

function CountryFlag({ code, name }: { code: string; name: string }) {
  return (
    <img
      src={`https://flagcdn.com/w80/${code.toLowerCase()}.png`}
      alt={`Drapeau ${name}`}
      className="country-flag"
      loading="lazy"
    />
  );
}

export default function App() {
  const [amount, setAmount] = useState("10000");
  const [selectedCode, setSelectedCode] = useState("CM");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenu, setMobileMenu] = useState(false);

  const selectedCountry =
    countries.find((country) => country.code === selectedCode) ?? countries[0];

  const rubAmount = Math.max(0, Number(amount) || 0);
  const fee = rubAmount * (FEE_PERCENT / 100);
  const amountToConvert = Math.max(0, rubAmount - fee);
  const recipientAmount = amountToConvert * selectedCountry.rate;

  const whatsappText = `Bonjour ESM Exchange,

Je souhaite demander un transfert d'argent.

Destination : ${selectedCountry.name}
Montant envoyé : ${formatNumber(rubAmount)} RUB
Frais estimés : ${formatNumber(fee)} RUB
Taux indicatif : 1 RUB = ${selectedCountry.rate} ${selectedCountry.currency}
Montant estimé reçu : ${formatNumber(recipientAmount, 0)} ${selectedCountry.currency}

Merci de confirmer le taux, les frais et les instructions pour effectuer mon transfert.`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;

  const scrollToCalculator = () => {
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="esm-site">
      {/* HEADER */}
      <header className="header">
        <div className="container header-inner">
          <a href="#" className="brand">
            <div className="brand-symbol">E</div>
            <div className="brand-text">
              <strong>ESM <span>EXCHANGE</span></strong>
              <small>DIRECT LINK TO AFRICA</small>
            </div>
          </a>

          <nav className="desktop-nav">
            <a href="#calculator">Calculateur</a>
            <a href="#destinations">Destinations</a>
            <a href="#how">Comment ça marche</a>
            <a href="#faq">FAQ</a>
          </nav>

          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="header-contact">
            <MessageCircle size={17} />
            <span>Nous contacter</span>
          </a>

          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Ouvrir le menu"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenu && (
          <nav className="mobile-nav">
            <a href="#calculator" onClick={() => setMobileMenu(false)}>Calculateur</a>
            <a href="#destinations" onClick={() => setMobileMenu(false)}>Destinations</a>
            <a href="#how" onClick={() => setMobileMenu(false)}>Comment ça marche</a>
            <a href="#faq" onClick={() => setMobileMenu(false)}>FAQ</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">Contacter sur WhatsApp</a>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="eyebrow">
              TRANSFERTS D'ARGENT · RUSSIE – AFRIQUE
            </div>

            <h1>
              Un lien direct
              <br />
              <span>vers l'Afrique.</span>
            </h1>

            <p className="hero-description">
              Envoyez de l'argent depuis la Russie vers vos proches en Afrique.
              Consultez le taux, calculez le montant et contactez-nous simplement
              pour organiser votre transfert.
            </p>

            <div className="hero-actions">
              <button onClick={scrollToCalculator} className="primary-button">
                Calculer mon transfert <ArrowRight size={17} />
              </button>
              <a href="#how" className="text-button">
                Comment ça marche ?
              </a>
            </div>

            <div className="hero-points">
              <span><CheckMark /> Taux transparent</span>
              <span><CheckMark /> Assistance humaine</span>
              <span><CheckMark /> Simple et pratique</span>
            </div>
          </div>

          {/* CALCULATOR */}
          <div id="calculator" className="calculator">
            <div className="calculator-heading">
              <div>
                <span className="section-label">CALCULATEUR DE TRANSFERT</span>
                <h2>Combien vont-ils recevoir ?</h2>
              </div>
              <Calculator className="calculator-icon" size={24} />
            </div>

            <div className="field-label">Vous envoyez</div>
            <div className="amount-field">
              <input
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
                aria-label="Montant envoyé en roubles"
              />
              <span className="currency-badge">RUB <span>🇷🇺</span></span>
            </div>

            <div className="rate-line">
              <span />
              <strong>1 RUB = {selectedCountry.rate} {selectedCountry.currency}</strong>
              <span />
            </div>

            <div className="field-label">Pays de destination</div>
            <div className="country-select-field">
              <CountryFlag code={selectedCountry.code} name={selectedCountry.name} />
              <select
                value={selectedCode}
                onChange={(e) => setSelectedCode(e.target.value)}
                aria-label="Choisir le pays de destination"
              >
                {countries.map((country) => (
                  <option value={country.code} key={country.code}>
                    {country.name} — {country.currency}
                  </option>
                ))}
              </select>
              <ChevronDown size={18} />
            </div>

            <div className="receive-box">
              <div className="receive-label">Votre bénéficiaire reçoit environ</div>
              <div className="receive-amount">
                {formatNumber(recipientAmount, 0)}
              </div>
              <div className="receive-currency">{selectedCountry.currency}</div>
            </div>

            <div className="calculator-breakdown">
              <div>
                <span>Montant envoyé</span>
                <strong>{formatNumber(rubAmount)} RUB</strong>
              </div>
              <div>
                <span>Frais estimés ({FEE_PERCENT}%)</span>
                <strong>{formatNumber(fee)} RUB</strong>
              </div>
              <div className="breakdown-total">
                <span>Total à payer</span>
                <strong>{formatNumber(rubAmount)} RUB</strong>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="whatsapp-cta"
            >
              <MessageCircle size={19} />
              Continuer sur WhatsApp
              <ArrowRight size={17} />
            </a>

            <p className="calculator-disclaimer">
              Taux et frais indicatifs. Les détails définitifs seront confirmés avant toute opération.
            </p>
          </div>
        </div>
      </section>

  {/* SERVICE STRIP */}
      <section className="service-strip">
        <div className="container service-strip-inner">
          <div><Globe size={18} /><span>Destinations africaines</span></div>
          <div><ShieldCheck size={18} /><span>Tarification transparente</span></div>
          <div><MessageCircle size={18} /><span>Support humain</span></div>
          <div><Clock size={18} /><span>Demande simple</span></div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="destinations" className="destinations section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">DESTINATIONS</div>
              <h2>Nos pays de destination</h2>
            </div>
            <p>
              Sélectionnez un pays pour calculer votre transfert.
              Les destinations ci-dessous sont soumises à confirmation de disponibilité.
            </p>
          </div>

          <div className="country-grid">
            {countries.map((country) => (
              <button
                key={country.code}
                className={`country-card ${selectedCode === country.code ? "selected" : ""}`}
                onClick={() => {
                  setSelectedCode(country.code);
                  scrollToCalculator();
                }}
              >
                <div className="country-card-left">
                  <CountryFlag code={country.code} name={country.name} />
                  <div>
                    <strong>{country.name}</strong>
                    <small>{country.region}</small>
                  </div>
                </div>
                <div className="country-currency">
                  <strong>{country.currency}</strong>
                  <ArrowRight size={16} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="how-section section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">COMMENT ÇA MARCHE</div>
              <h2>Trois étapes simples.</h2>
            </div>
            <p>Un parcours simple, de la demande à la réception.</p>
          </div>

          <div className="steps-grid">
            <div className="step">
              <div className="step-number">01</div>
              <h3>Calculez votre transfert</h3>
              <p>
                Entrez le montant en roubles, choisissez votre pays et
                découvrez le montant estimé que votre bénéficiaire recevra.
              </p>
            </div>
            <div className="step">
              <div className="step-number">02</div>
              <h3>Envoyez votre demande</h3>
              <p>
                Contactez-nous via WhatsApp. Nous confirmons le taux,
                les frais, les détails et les instructions de paiement.
              </p>
            </div>
            <div className="step">
              <div className="step-number">03</div>
              <h3>Votre proche reçoit</h3>
              <p>
                Une fois l'opération confirmée et traitée, les fonds sont
                remis au bénéficiaire via le canal disponible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY ESM */}
      <section className="why-section section">
        <div className="container why-layout">
          <div className="why-copy">
            <div className="eyebrow">POURQUOI ESM EXCHANGE ?</div>
            <h2>Chaque transfert est important.</h2>
            <p>
              Derrière chaque transfert, il y a une famille, un projet,
              des études ou un besoin. Nous voulons rendre cette connexion
              plus simple entre la Russie et l'Afrique.
            </p>
          </div>

          <div className="why-list">
            <div className="why-item">
              <span className="why-index">01</span>
              <div>
                <h3>Des frais clairement affichés</h3>
                <p>Consultez les frais estimés avant d'envoyer votre demande.</p>
              </div>
            </div>
            <div className="why-item">
              <span className="why-index">02</span>
              <div>
                <h3>Un contact direct</h3>
                <p>Parlez à une personne pour vos questions et votre transfert.</p>
              </div>
            </div>
            <div className="why-item">
              <span className="why-index">03</span>
              <div>
                <h3>Une approche centrée sur l'Afrique</h3>
                <p>Un service pensé pour les personnes qui soutiennent leurs proches.</p>
              </div>
            </div>
            <div className="why-item">
              <span className="why-index">04</span>
              <div>
                <h3>Une expérience simple</h3>
                <p>Calculez, vérifiez les détails et envoyez votre demande facilement.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <div className="eyebrow">DIRECT LINK TO AFRICA</div>
            <h2>La distance ne doit pas compliquer les choses.</h2>
            <p>Calculez votre transfert ou contactez notre équipe.</p>
          </div>
          <button className="cta-button" onClick={scrollToCalculator}>
            Faire une simulation <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="faq-section section">
        <div className="container faq-layout">
          <div className="faq-intro">
            <div className="eyebrow">FOIRE AUX QUESTIONS</div>
            <h2>Vous avez des questions ?</h2>
            <p>Retrouvez les réponses aux questions les plus fréquentes.</p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="faq-contact">
              Nous contacter <ArrowRight size={16} />
            </a>
          </div>

          <div className="faq-list">
            {faqData.map((faq, index) => (
              <div className="faq-item" key={faq.question}>
                <button
                  className="faq-question"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={openFaq === index ? "rotated" : ""} size={19} />
                </button>
                {openFaq === index && (
                  <p className="faq-answer">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <a href="#" className="brand brand-footer">
                <div className="brand-symbol">E</div>
                <div className="brand-text">
                  <strong>ESM <span>EXCHANGE</span></strong>
                  <small>DIRECT LINK TO AFRICA</small>
                </div>
              </a>
              <p>
                Un lien direct entre la Russie<br />
                et vos proches en Afrique.
              </p>
            </div>

            <div className="footer-links">
              <h4>Navigation</h4>
              <a href="#calculator">Calculateur</a>
              <a href="#destinations">Destinations</a>
              <a href="#how">Comment ça marche</a>
              <a href="#faq">FAQ</a>
            </div>

            <div className="footer-links">
              <h4>Contact</h4>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle size={16} /> WhatsApp
              </a>
              <span>Telegram — bientôt disponible</span>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              Les taux, frais, destinations et délais affichés sont indicatifs.
              Toute opération est soumise à confirmation et aux conditions applicables.
            </p>
            <div className="copyright">
              <span>© {new Date().getFullYear()} ESM Exchange</span>
              <span>Direct Link to Africa.</span>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        aria-label="Contacter ESM Exchange sur WhatsApp"
      >
        <MessageCircle size={25} />
      </a>
    </div>
  );
}

function CheckMark() {
  return <span className="check-mark">✓</span>;
}
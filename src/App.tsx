import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Menu,
  Phone,
  MessageCircle,
  X,
} from "lucide-react";

const WHATSAPP_NUMBER = "237657603435";

// Illustrative rates only. These are NOT live exchange rates.
// Value = approximate RUB value of one unit of foreign currency.
// Update these with your actual approved rates before going live.

const currencies = [
  { code: "RUB", name: "Russian Ruble", symbol: "₽", rubValue: 1, flag: "ru" },
  { code: "EUR", name: "Euro", symbol: "€", rubValue: 105, flag: "eu" },
  { code: "USD", name: "US Dollar", symbol: "$", rubValue: 92, flag: "us" },
  { code: "GBP", name: "British Pound", symbol: "£", rubValue: 125, flag: "gb" },
  { code: "XAF", name: "Central African CFA", symbol: "FCFA", rubValue: 0.14, flag: "cm" },
  { code: "XOF", name: "West African CFA", symbol: "FCFA", rubValue: 0.14, flag: "ci" },
  { code: "NGN", name: "Nigerian Naira", symbol: "₦", rubValue: 0.058, flag: "ng" },
  { code: "GHS", name: "Ghanaian Cedi", symbol: "GH₵", rubValue: 5.7, flag: "gh" },
  { code: "KES", name: "Kenyan Shilling", symbol: "KSh", rubValue: 0.65, flag: "ke" },
  { code: "UGX", name: "Ugandan Shilling", symbol: "USh", rubValue: 0.025, flag: "ug" },
  { code: "TZS", name: "Tanzanian Shilling", symbol: "TSh", rubValue: 0.036, flag: "tz" },
  { code: "ZAR", name: "South African Rand", symbol: "R", rubValue: 5.1, flag: "za" },
];

const feePercent = 1.5;

function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const generalWhatsAppMessage =
  "Bonjour ESM Exchange, je souhaite avoir plus d'informations sur vos services de transfert d'argent. Merci.";

function formatAmount(value: number, currency: string) {
  const decimals = ["XAF", "XOF", "NGN", "KES", "UGX", "TZS"].includes(currency)
    ? 0
    : 2;

  return new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

function Flag({ code }: { code: string }) {
  return (
    <img
      src={`https://flagcdn.com/w40/${code.toLowerCase()}.png`}
      className="flag"
      alt=""
    />
  );
}

export default function App() {
  const [sendCurrency, setSendCurrency] = useState("RUB");
  const [receiveCurrency, setReceiveCurrency] = useState("XAF");
  const [destination, setDestination] = useState(""); // country name, set when a country row is clicked
  const [amount, setAmount] = useState("10000");
  const [mobileMenu, setMobileMenu] = useState(false);

  const sender = currencies.find((c) => c.code === sendCurrency)!;
  const receiver = currencies.find((c) => c.code === receiveCurrency)!;

  const numericAmount = Math.max(0, Number(amount) || 0);
  const fee = (numericAmount * feePercent) / 100;
  const netAmount = Math.max(0, numericAmount - fee);

  // Cross-currency calculation through RUB as the base.
  const rate = sender.rubValue / receiver.rubValue;
  const received = netAmount * rate;

  function swapCurrencies() {
    setSendCurrency(receiveCurrency);
    setReceiveCurrency(sendCurrency);
    setDestination(""); // the old destination no longer matches
  }

  // Message with the user's calculation
  const transferWhatsAppMessage = [
    "Bonjour ESM Exchange, je souhaite effectuer un transfert.",
    "",
    ...(destination ? [`Destination : ${destination}`] : []),
    `Montant envoyé : ${formatAmount(numericAmount, sendCurrency)} ${sendCurrency}`,
    `Frais estimés : ${formatAmount(fee, sendCurrency)} ${sendCurrency} (${feePercent}%)`,
    `Devise de réception : ${receiveCurrency}`,
    `Montant estimé reçu : ${formatAmount(received, receiveCurrency)} ${receiveCurrency}`,
    `Taux indicatif : 1 ${sendCurrency} = ${formatAmount(rate, receiveCurrency)} ${receiveCurrency}`,
    "",
    "Merci de confirmer le taux, les frais et les modalités du transfert.",
  ].join("\n");

  const transferWhatsAppUrl = whatsappUrl(transferWhatsAppMessage);
  const generalWhatsAppUrl = whatsappUrl(generalWhatsAppMessage);

  // Sends the calculation when there is an amount, otherwise the generic message
  const smartWhatsAppUrl =
    numericAmount > 0 ? transferWhatsAppUrl : generalWhatsAppUrl;

  return (
    <div className="site">
      <div className="topline">
        <div className="container topline-inner">
          <span>Service de change & transfert international</span>
          <div className="topline-right">
            <span><Phone size={13} /> +237 657 60 34 35</span>
            <span>Français <ChevronDown size={12} /></span>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <a href="#" className="brand">
            <div className="brand-mark">ESM</div>
            <div className="brand-text">
              <strong>EXCHANGE</strong>
              <small>DIRECT LINK TO AFRICA</small>
            </div>
          </a>

          <nav className="desktop-nav">
            <a href="#exchange">Conversion</a>
            <a href="#countries">Destinations</a>
            <a href="#how">Comment ça marche</a>
            <a href="#about">À propos</a>
            <a href="#faq">Questions</a>
          </nav>

          <a href="#exchange" className="header-cta">
            Faire une demande <ArrowRight size={15} />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Menu"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenu && (
          <nav className="mobile-nav">
            <a href="#exchange" onClick={() => setMobileMenu(false)}>Conversion</a>
            <a href="#countries" onClick={() => setMobileMenu(false)}>Destinations</a>
            <a href="#how" onClick={() => setMobileMenu(false)}>Comment ça marche</a>
            <a href="#about" onClick={() => setMobileMenu(false)}>À propos</a>
            <a href="#faq" onClick={() => setMobileMenu(false)}>Questions</a>
          </nav>
        )}
      </header>

      <main>
        <section className="intro">
          <div className="container intro-inner">
            <div className="intro-copy">
              <p className="eyebrow">TRANSFERTS INTERNATIONAUX · CHANGE</p>
              <h1>Votre argent.<br />Au-delà des frontières.</h1>
              <p className="intro-description">
                Un lien direct entre vous et vos proches en Afrique.
                Estimez votre transfert, consultez les devises et
                contactez-nous pour organiser votre opération.
              </p>
              <a href="#exchange" className="primary-button">
                Calculer un transfert <ArrowRight size={16} />
              </a>
              <div className="intro-note">
                <Globe size={15} /> Russie · Europe · Afrique
              </div>
            </div>

            <div className="exchange-panel" id="exchange">
              <div className="panel-heading">
                <div>
                  <span className="panel-kicker">CONVERTISSEUR</span>
                  <h2>Estimez votre transfert</h2>
                </div>
                <span className="panel-reference">ESM / 01</span>
              </div>

              <div className="currency-field">
                <label>VOUS ENVOYEZ</label>
                <div className="currency-input-row">
                  <input
                    type="number"
                    min="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    aria-label="Montant envoyé"
                  />
                  <div className="currency-select">
                    <Flag code={sender.flag} />
                    <select
                      value={sendCurrency}
                      onChange={(e) => setSendCurrency(e.target.value)}
                    >
                      {currencies.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={14} />
                  </div>
                </div>
              </div>

              <button
                className="swap-button"
                onClick={swapCurrencies}
                aria-label="Inverser les devises"
                title="Inverser les devises"
              >
                ⇅
              </button>

              <div className="currency-field receive-field">
                <label>LE DESTINATAIRE REÇOIT (ESTIMATION)</label>
                <div className="currency-input-row">
                  <div className="received-amount">
                    {formatAmount(received, receiveCurrency)}
                  </div>
                  <div className="currency-select">
                    <Flag code={receiver.flag} />
                    <select
                      value={receiveCurrency}
                      onChange={(e) => {
                        setReceiveCurrency(e.target.value);
                        setDestination(""); // currency changed manually, so drop the country
                      }}
                    >
                      {currencies.filter((c) => c.code !== sendCurrency).map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={14} />
                  </div>
                </div>
              </div>

              <div className="rate-details">
                <div>
                  <span>Taux indicatif</span>
                  <strong>1 {sendCurrency} = {formatAmount(rate, receiveCurrency)} {receiveCurrency}</strong>
                </div>
                <div>
                  <span>Frais estimés ({feePercent}%)</span>
                  <strong>{formatAmount(fee, sendCurrency)} {sendCurrency}</strong>
                </div>
              </div>

              <a className="request-button" href={transferWhatsAppUrl} target="_blank" rel="noreferrer">
                Demander un transfert sur WhatsApp <ArrowRight size={17} />
              </a>

              <p className="calculator-disclaimer">
                Estimation indicative uniquement. Le taux final et les frais
                seront confirmés avant toute opération.
              </p>
            </div>
          </div>
        </section>

        <section className="trust-bar">
          <div className="container trust-inner">
            <div><strong>01</strong><span>Des taux communiqués clairement</span></div>
            <div><strong>02</strong><span>Une prise en charge personnalisée</span></div>
            <div><strong>03</strong><span>Un contact direct avec notre équipe</span></div>
          </div>
        </section>

        <section className="destinations section" id="countries">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">NOS DEVISES</p>
                <h2>Des destinations,<br />plusieurs possibilités.</h2>
              </div>
              <p className="section-side-copy">
                Sélectionnez une devise de réception dans le convertisseur
                pour calculer une estimation selon votre destination.
              </p>
            </div>

            <div className="country-table">
              <div className="country-table-head">
                <span>ZONE</span>
                <span>DESTINATION / DEVISE</span>
                <span>CODE</span>
              </div>

              {[
                { region: "Afrique centrale", countries: [
                  { name: "Cameroun", code: "cm", currency: "XAF" },
                  { name: "Gabon", code: "ga", currency: "XAF" },
                  { name: "Congo", code: "cg", currency: "XAF" },
                  { name: "Tchad", code: "td", currency: "XAF" },
                  { name: "Centrafrique", code: "cf", currency: "XAF" },
                  { name: "Guinée équatoriale", code: "gq", currency: "XAF" },
                ]},
                { region: "Afrique de l'Ouest", countries: [
                  { name: "Côte d'Ivoire", code: "ci", currency: "XOF" },
                  { name: "Sénégal", code: "sn", currency: "XOF" },
                  { name: "Mali", code: "ml", currency: "XOF" },
                  { name: "Burkina Faso", code: "bf", currency: "XOF" },
                  { name: "Bénin", code: "bj", currency: "XOF" },
                  { name: "Togo", code: "tg", currency: "XOF" },
                  { name: "Niger", code: "ne", currency: "XOF" },
                  { name: "Guinée-Bissau", code: "gw", currency: "XOF" },
                ]},
                { region: "Autres destinations", countries: [
                  { name: "Nigeria", code: "ng", currency: "NGN" },
                  { name: "Ghana", code: "gh", currency: "GHS" },
                  { name: "Kenya", code: "ke", currency: "KES" },
                  { name: "Ouganda", code: "ug", currency: "UGX" },
                  { name: "Tanzanie", code: "tz", currency: "TZS" },
                  { name: "Afrique du Sud", code: "za", currency: "ZAR" },
                ]},
              ].map((group) => (
                <div className="country-group" key={group.region}>
                  <div className="country-region">{group.region}</div>
                  {group.countries.map((country) => (
                    <button
                      className="country-row"
                      key={country.name}
                      onClick={() => {
                        // If the current send currency equals the new receive currency, reset it to RUB
                        if (sendCurrency === country.currency) {
                          setSendCurrency("RUB");
                        }
                        setReceiveCurrency(country.currency);
                        setDestination(country.name);
                        document.getElementById("exchange")?.scrollIntoView({
                          behavior: "smooth",
                        });
                      }}
                    >
                      <span className="country-name">
                        <Flag code={country.code} />
                        {country.name}
                      </span>
                      <span className="country-currency">{country.currency}</span>
                      <span className="country-arrow"><ArrowRight size={14} /></span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
            <p className="country-footnote">
              La disponibilité de chaque destination dépend de la confirmation de notre équipe.
            </p>
          </div>
        </section>

        <section className="how-section section" id="how">
          <div className="container">
            <p className="eyebrow">COMMENT ÇA MARCHE</p>
            <h2>Simple. Direct. Transparent.</h2>
            <div className="steps-grid">
              <article className="step">
                <span className="step-number">01</span>
                <h3>Estimez votre transfert</h3>
                <p>Choisissez les devises, saisissez le montant et consultez l'estimation de réception.</p>
              </article>
              <article className="step">
                <span className="step-number">02</span>
                <h3>Contactez ESM</h3>
                <p>Envoyez votre demande sur WhatsApp. Notre équipe confirme les détails et les modalités.</p>
              </article>
              <article className="step">
                <span className="step-number">03</span>
                <h3>Confirmez l'opération</h3>
                <p>Le transfert est organisé après confirmation du taux, des frais et des conditions applicables.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="about-section section" id="about">
          <div className="container about-inner">
            <div className="about-label">
              <span className="eyebrow">ESM EXCHANGE</span>
              <span className="about-number">EST. / ESM</span>
            </div>
            <div className="about-copy">
              <h2>Un lien direct.<br />Une relation de confiance.</h2>
              <p>
                ESM Exchange a pour vocation de rapprocher les personnes,
                les familles et les communautés au-delà des frontières.
                Nous croyons qu'un service de change et de transfert doit
                être compréhensible, accessible et humain.
              </p>
              <p>
                Notre approche privilégie la clarté des informations,
                le contact direct et la confirmation de chaque demande.
              </p>
            </div>
          </div>
        </section>

        <section className="faq-section section" id="faq">
          <div className="container faq-inner">
            <div className="faq-title">
              <p className="eyebrow">INFORMATIONS</p>
              <h2>Questions<br />fréquentes.</h2>
            </div>
            <div className="faq-list">
              {[
                ["Le taux affiché est-il définitif ?", "Non. Le calculateur affiche une estimation illustrative. Le taux applicable sera confirmé par notre équipe avant toute opération."],
                ["Puis-je envoyer dans différentes devises ?", "Vous pouvez choisir une devise d'envoi et une devise de réception dans le convertisseur. Les routes effectivement disponibles doivent être confirmées."],
                ["Comment faire une demande ?", "Utilisez le convertisseur puis cliquez sur le bouton WhatsApp. Votre demande sera transmise à notre équipe pour vérification."],
                ["Quels sont les frais ?", `Le calculateur utilise actuellement un taux de frais de démonstration de ${feePercent}%. Les frais réels seront confirmés avant votre opération.`],
                ["Le transfert est-il automatique ?", "Non. Pour le moment, les demandes sont examinées et traitées manuellement après confirmation des conditions."],
              ].map(([question, answer]) => (
                <details className="faq-item" key={question}>
                  <summary>{question}<ChevronDown size={17} /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-strip">
          <div className="container contact-inner">
            <div>
              <p className="eyebrow">CONTACT DIRECT</p>
              <h2>Parlons de votre transfert.</h2>
              <p>Notre équipe est disponible pour répondre à votre demande.</p>
            </div>
            <a
              className="contact-button"
              href={smartWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <a href="#" className="brand footer-brand">
            <div className="brand-mark">ESM</div>
            <div className="brand-text">
              <strong>EXCHANGE</strong>
              <small>DIRECT LINK TO AFRICA</small>
            </div>
          </a>
          <p>Change & transferts internationaux.<br />Un lien direct vers l'essentiel.</p>
          <div className="footer-links">
            <a href="#exchange">Convertisseur</a>
            <a href="#countries">Destinations</a>
            <a href="#faq">FAQ</a>
            <a href={generalWhatsAppUrl} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} ESM Exchange. Tous droits réservés.</span>
          <span>Les taux et frais affichés sont indicatifs. Toute opération est soumise à confirmation et disponibilité.</span>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={smartWhatsAppUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Contacter ESM Exchange sur WhatsApp"
        title="Contacter ESM Exchange sur WhatsApp"
      >
        <MessageCircle size={24} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

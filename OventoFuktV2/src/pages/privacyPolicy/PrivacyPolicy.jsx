import "./PrivacyPolicy.css";
import SEO from "../../components/SEO";
const PrivacyPolicy = () => {
  return (
    <main className="privacyPolicy page contact">
      <SEO
        title="Integritetspolicy - Ovento Fukt AB"
        description="Så behandlar Ovento Fukt AB dina personuppgifter: vilka uppgifter vi samlar in, hur länge vi sparar dem och vilka rättigheter du har."
        path="/integritetspolicy"
      />
      
      <article className="privacyCard">
        <header className="privacyHeader">
          <h1 className="title h2">Så behandlar vi dina personuppgifter</h1>
          <p className="subtitle">Integritetspolicy för Ovento Fukt AB</p>
        </header>

        <p className="introText">
          Det är viktigt för oss att du känner dig trygg med hur vi hanterar dina personuppgifter. Vi samlar bara in den
          information som krävs för att kunna utföra våra tjänster inom fuktmätning och avfuktning.
        </p>

        <section className="privacySection">
          <h2 className="title h3">Vilka uppgifter samlar vi in?</h2>
          <p>
            När du använder vårt kontaktformulär samlar vi in de uppgifter du själv väljer att lämna till oss. Det rör
            sig vanligtvis om:
          </p>
          <ul className="privacyList">
            <li>
              <strong>Namn</strong>
            </li>
            <li>
              <strong>E-postadress</strong>
            </li>
            <li>
              <strong>Telefonnummer</strong>
            </li>
            <li>
              <strong>Fastighetsadress</strong> (för att veta var fuktmätningen/avfuktningen ska utföras)
            </li>
          </ul>
        </section>

        <section className="privacySection">
          <h2 className="title h3">Vad använder vi uppgifterna till? (Ändamål och rättslig grund)</h2>
          <p>
            Vi behandlar dina uppgifter för att kunna kontakta dig, ge prisförslag samt planera och utföra det fukt-
            eller avfuktningsarbete du har bett om. Den rättsliga grunden för vår hantering är att kunna fullgöra det
            avtal eller den kundrelation vi har eller håller på att upprätta med dig.
          </p>
        </section>

        <section className="privacySection">
          <h2 className="title h3">Vi skickar ingen reklam</h2>
          <p>
            Vi använder inte dina personuppgifter för marknadsföring, nyhetsbrev eller reklam, och vi säljer aldrig dina
            uppgifter vidare till tredje part.
          </p>
        </section>

        <section className="privacySection">
          <h2 className="title h3">Hur länge sparar vi uppgifterna?</h2>
          <p>
            Vi sparar dina uppgifter så länge det är nödvändigt för att slutföra vårt uppdrag och hantera eventuell
            garanti- eller faktureringsuppföljning. Uppgifter som krävs enligt bokföringslagen sparas i sju år.
          </p>
        </section>

        <section className="privacySection">
          <h2 className="title h3">Dina rättigheter</h2>
          <p>Du har när som helst rätt att:</p>
          <ul className="privacyList">
            <li>Få ett utdrag på vilka uppgifter vi har sparade om dig.</li>
            <li>Begära att felaktiga uppgifter korrigeras.</li>
            <li>
              Begära att vi raderar dina uppgifter (såvida det inte krockar med andra lagkrav, som bokföringslagen).
            </li>
          </ul>
        </section>

        <section className="contactBox">
          <h2 className="title h3">Kontaktuppgifter</h2>
          <p>
            <strong>Ovento Fukt AB</strong> (Org.nr: 559482-0770) är personuppgiftsansvarig för behandlingen av dina
            uppgifter. Om du har frågor eller vill använda dina rättigheter, kontakta oss på:
          </p>
          <div className="contactDetails">
            <p>
              <strong>E-post:</strong> <a href="mailto:kontakt@oventofukt.se">Kontakt@oventofukt.se</a>
            </p>
            <p>
              <strong>Telefon:</strong> <a href="tel:+468333801">08-33 38 01</a>
            </p>
          </div>
        </section>
      </article>
    </main>
  );
};

export default PrivacyPolicy;

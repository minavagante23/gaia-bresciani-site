import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import PageHeader from '@/components/PageHeader';
import Link from 'next/link';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Privacy Policy | Gaia Bresciani Psicologa',
  description:
    'Privacy policy del sito di Gaia Bresciani Psicologa: trattamento dati, finalità e diritti dell\'utente ai sensi del GDPR.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Privacy Policy' }]} />
      <PageHeader title="Privacy Policy" />

      <section className="section-container pb-20">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-8 text-sm sm:text-base leading-relaxed text-primary/75">
            <p className="body-md italic">Ultimo aggiornamento: 22 novembre 2026</p>

            <div>
              <h2 className="heading-md mb-3">Titolare del trattamento</h2>
              <p className="body-md">
                <strong>Dott.ssa Gaia Bresciani</strong> &ndash; Psicologa e Psicoterapeuta<br />
                Via Piave 7, 24060 Credaro (BG)<br />
                Email:{' '}
                <a href="mailto:gaia.bresciani23@gmail.com" className="link-inline">
                  gaia.bresciani23@gmail.com
                </a><br />
                Telefono / WhatsApp:{' '}
                <a href="tel:+393408389958" className="link-inline">
                  +39 340 838 9958
                </a><br />
                P.IVA: 04558220168
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-3">Normativa di riferimento</h2>
              <p className="body-md">
                La presente informativa &egrave; resa ai sensi dell&apos;art. 13 del Regolamento (UE)
                2016/679 (GDPR) e del D.lgs. 196/2003 (Codice Privacy) come modificato
                dal D.lgs. 101/2018.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-3">Tipologie di dati raccolti</h2>

              <h3 className="font-serif font-semibold text-lg mt-5 mb-2">Dati di navigazione</h3>
              <p className="body-md mb-3">
                I sistemi informatici preposti al funzionamento di questo sito acquisiscono,
                nel corso del loro normale esercizio, alcuni dati la cui trasmissione &egrave;
                implicita nell&apos;uso dei protocolli di comunicazione Internet (es. indirizzi IP,
                orari delle richieste, metodo HTTP). Questi dati non sono associati a utenti
                identificati e vengono utilizzati per garantire il funzionamento del servizio.
                Con il consenso ai cookie analitici, Google Analytics 4 pu&ograve; inoltre
                raccogliere dati aggregati di utilizzo (pagine visitate, percorsi), con IP anonimizzato.
              </p>

              <h3 className="font-serif font-semibold text-lg mt-5 mb-2">Dati forniti volontariamente</h3>
              <p className="body-md mb-3">
                Tramite il modulo di contatto del sito, l&apos;utente pu&ograve; fornire
                volontariamente: nome, cognome, indirizzo email, numero di telefono,
                sede e fascia oraria preferite, oggetto e un messaggio di testo libero.
                Questi dati vengono trattati per rispondere alla richiesta di contatto
                o di primo colloquio.
              </p>
              <p className="body-md mb-3">
                <strong>Importante:</strong> ti chiediamo di <strong>non inserire nel modulo
                (n&eacute; nei messaggi WhatsApp/email di primo contatto) dettagli clinici,
                diagnosi, documenti sanitari o altre informazioni sanitarie sensibili</strong>.
                Per il primo contatto bastano zona, disponibilit&agrave; e una riga su cosa
                stai cercando. Gli aspetti clinici si affrontano in seduta, in un contesto
                protetto dal segreto professionale.
              </p>

              <h3 className="font-serif font-semibold text-lg mt-5 mb-2">
                Categorie particolari di dati (art. 9 GDPR)
              </h3>
              <p className="body-md">
                Il sito non &egrave; pensato per raccogliere dati relativi alla salute.
                Se, nonostante l&apos;avviso, l&apos;utente inserisse spontaneamente nel messaggio
                informazioni riconducibili a categorie particolari (es. dati sulla salute),
                il trattamento avviene solo nella misura strettamente necessaria a rispondere
                alla richiesta, sulla base del <strong>consenso esplicito</strong> dell&apos;interessato
                (art. 9.2.a GDPR), e i contenuti non pertinenti vengono cancellati non appena
                possibile. Il fascicolo clinico e la documentazione sanitaria del percorso
                terapeutico, se avviati, sono gestiti separatamente dallo studio secondo
                obblighi deontologici e di legge, non tramite questo modulo web.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-3">Finalit&agrave; e base giuridica del trattamento</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-primary/10 rounded-lg overflow-hidden">
                  <thead className="bg-primary/[0.03]">
                    <tr>
                      <th className="text-left px-4 py-2.5 font-semibold text-primary/80 border-b border-primary/10">Finalit&agrave;</th>
                      <th className="text-left px-4 py-2.5 font-semibold text-primary/80 border-b border-primary/10">Base giuridica</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted">
                    <tr>
                      <td className="px-4 py-2.5 border-b border-primary/[0.06]">Risposta a richieste di contatto (form, email, telefono)</td>
                      <td className="px-4 py-2.5 border-b border-primary/[0.06]">Consenso dell&apos;interessato (art. 6.1.a GDPR)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 border-b border-primary/[0.06]">Contatto via WhatsApp per prenotazioni / informazioni</td>
                      <td className="px-4 py-2.5 border-b border-primary/[0.06]">Consenso dell&apos;interessato (art. 6.1.a GDPR)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 border-b border-primary/[0.06]">Eventuali dati sanitari inseriti spontaneamente nel messaggio</td>
                      <td className="px-4 py-2.5 border-b border-primary/[0.06]">Consenso esplicito (art. 9.2.a GDPR), nei limiti sopra descritti</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 border-b border-primary/[0.06]">Funzionamento tecnico del sito</td>
                      <td className="px-4 py-2.5 border-b border-primary/[0.06]">Legittimo interesse del Titolare (art. 6.1.f GDPR)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 border-b border-primary/[0.06]">Caricamento mappe interattive (Google Maps)</td>
                      <td className="px-4 py-2.5 border-b border-primary/[0.06]">Consenso dell&apos;interessato (art. 6.1.a GDPR)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5">Statistiche di utilizzo (Google Analytics 4)</td>
                      <td className="px-4 py-2.5">Consenso dell&apos;interessato (art. 6.1.a GDPR)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="heading-md mb-3">Servizi di terze parti e canali di contatto</h2>

              <h3 className="font-serif font-semibold text-lg mt-5 mb-2">Formspree (modulo di contatto)</h3>
              <p className="body-md mb-3">
                I dati del modulo vengono trasmessi tramite Formspree (Formspree Inc., USA)
                per l&apos;inoltro del messaggio alla casella email dello studio. Formspree
                agisce in qualit&agrave; di responsabile del trattamento; i rapporti con il
                fornitore sono regolati dalle condizioni del servizio e, ove disponibili,
                da accordi sul trattamento dei dati (DPA). I dati della richiesta sono
                conservati da Formspree secondo le policy del fornitore per il tempo
                necessario all&apos;erogazione del servizio di invio e, lato studio, per
                gestire la risposta (di norma fino a 12 mesi dalla chiusura della richiesta,
                salvo obblighi di legge diversi).{' '}
                <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer" className="link-inline">
                  Privacy Policy di Formspree
                </a>.
              </p>

              <h3 className="font-serif font-semibold text-lg mt-5 mb-2">Email (Google / Gmail)</h3>
              <p className="body-md mb-3">
                La casella di contatto dello studio &egrave; gestita tramite Google
                (Gmail / Google Workspace). I messaggi email e i relativi metadati possono
                essere trattati da Google LLC come fornitore del servizio di posta, anche
                con possibili trasferimenti extra-UE secondo le garanzie indicate da Google
                (DPF / SCC).{' '}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="link-inline">
                  Privacy Policy di Google
                </a>.
              </p>

              <h3 className="font-serif font-semibold text-lg mt-5 mb-2">WhatsApp</h3>
              <p className="body-md mb-3">
                Il sito propone WhatsApp come canale rapido per richiedere un primo colloquio.
                Scrivendo al numero indicato, l&apos;utente utilizza i servizi di Meta Platforms
                Ireland Limited / WhatsApp. Meta pu&ograve; trattare numero di telefono,
                contenuti e metadati della chat secondo la propria informativa. Si raccomanda
                di non inviare dati clinici sensibili via chat: per approfondimenti clinici
                si usa il setting terapeutico. L&apos;uso di WhatsApp implica l&apos;accettazione
                delle condizioni del fornitore.{' '}
                <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="link-inline">
                  Privacy Policy di WhatsApp
                </a>.
              </p>

              <h3 className="font-serif font-semibold text-lg mt-5 mb-2">Google Maps (mappe interattive)</h3>
              <p className="body-md mb-3">
                Nella pagina Contatti, previo consenso ai cookie funzionali, vengono caricate
                mappe interattive fornite da Google LLC. Google pu&ograve; impostare cookie
                e raccogliere dati secondo la propria informativa.{' '}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="link-inline">
                  Privacy Policy di Google
                </a>.
              </p>

              <h3 className="font-serif font-semibold text-lg mt-5 mb-2">MioDottore / Docplanner (prenotazioni)</h3>
              <p className="body-md mb-3">
                Previo consenso ai cookie funzionali, pu&ograve; essere caricato il widget di
                prenotazione MioDottore (Docplanner). Il fornitore pu&ograve; impostare cookie
                e trattare dati secondo la propria informativa; ove previsto, i rapporti
                commerciali includono condizioni sul trattamento dei dati.{' '}
                <a href="https://www.miodottore.it/documenti/informativa-sulla-privacy" target="_blank" rel="noopener noreferrer" className="link-inline">
                  Privacy Policy di MioDottore
                </a>.
              </p>

              <h3 className="font-serif font-semibold text-lg mt-5 mb-2">Google Analytics 4</h3>
              <p className="body-md mb-3">
                Previo consenso ai cookie analitici, il sito carica Google Analytics 4
                (Google LLC, ID misurazione G-CE4E4BH1CY) per statistiche aggregate sul
                traffico. Lo script di Google non viene caricato prima del consenso.
                L&apos;IP &egrave; anonimizzato. Alla revoca del consenso i cookie analitici
                vengono rimossi per quanto tecnicamente possibile dal sito.{' '}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="link-inline">
                  Privacy Policy di Google
                </a>.
              </p>

              <h3 className="font-serif font-semibold text-lg mt-5 mb-2">Link a social network</h3>
              <p className="body-md">
                Il sito contiene link verso profili LinkedIn e Facebook. Si tratta di
                collegamenti semplici: non vengono caricati SDK di tracciamento social
                nelle pagine. Cliccando, l&apos;utente lascia il sito e si applicano le
                informative dei rispettivi fornitori.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-3">Cookie</h2>
              <p className="body-md">
                Per informazioni dettagliate sui cookie utilizzati, sulle categorie,
                sulla gestione del consenso e sulle modalit&agrave; di revoca, consulta
                la{' '}
                <Link href="/cookie-policy/" className="link-inline">
                  Cookie Policy
                </Link>.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-3">Periodo di conservazione</h2>
              <p className="body-md">
                I dati delle richieste di contatto (form / email / WhatsApp di primo contatto)
                sono conservati per il tempo necessario a rispondere e a gestire l&apos;eventuale
                appuntamento e, di norma, non oltre 12 mesi dalla chiusura della richiesta,
                salvo obblighi di legge diversi. I dati di navigazione tecnici non vengono
                conservati oltre la sessione. I dati analitici di Google Analytics seguono
                le impostazioni del servizio (tipicamente fino a 14 mesi). La documentazione
                clinica del percorso terapeutico, se avviato, segue tempi e modalit&agrave;
                distinti previsti dalla normativa e dal codice deontologico.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-3">Trasferimento dati extra-UE</h2>
              <p className="body-md">
                L&apos;utilizzo di Formspree, Google (Analytics, Maps, Gmail), WhatsApp/Meta
                e MioDottore pu&ograve; comportare il trasferimento di dati verso Paesi terzi
                (in particolare USA). Il trasferimento avviene sulla base delle garanzie
                previste dal Data Privacy Framework (DPF) UE-USA o, ove applicabili, delle
                clausole contrattuali standard (SCC) approvate dalla Commissione Europea,
                secondo quanto dichiarato dai rispettivi fornitori.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-3">Diritti dell&apos;utente</h2>
              <p className="body-md mb-3">
                Ai sensi degli artt. 15&ndash;22 del GDPR, l&apos;utente pu&ograve; esercitare
                i seguenti diritti:
              </p>
              <ul className="list-disc pl-6 space-y-1 body-md">
                <li><strong>Accesso</strong> ai propri dati personali (art. 15)</li>
                <li><strong>Rettifica</strong> dei dati inesatti (art. 16)</li>
                <li><strong>Cancellazione</strong> (&ldquo;diritto all&apos;oblio&rdquo;, art. 17)</li>
                <li><strong>Limitazione</strong> del trattamento (art. 18)</li>
                <li><strong>Portabilit&agrave;</strong> dei dati (art. 20)</li>
                <li><strong>Opposizione</strong> al trattamento (art. 21)</li>
                <li><strong>Revoca del consenso</strong> in qualsiasi momento (art. 7.3)</li>
              </ul>
              <p className="body-md mt-3">
                Le richieste possono essere inviate via email a{' '}
                <a href="mailto:gaia.bresciani23@gmail.com" className="link-inline">
                  gaia.bresciani23@gmail.com
                </a>.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-3">Reclamo all&apos;Autorit&agrave; di controllo</h2>
              <p className="body-md">
                L&apos;utente ha il diritto di proporre reclamo all&apos;Autorit&agrave;
                Garante per la protezione dei dati personali qualora ritenga che il
                trattamento dei propri dati violi la normativa vigente:{' '}
                <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" className="link-inline">
                  www.garanteprivacy.it
                </a>.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-3">Aggiornamenti</h2>
              <p className="body-md">
                La presente informativa pu&ograve; essere aggiornata periodicamente.
                La data dell&apos;ultimo aggiornamento &egrave; indicata all&apos;inizio
                del documento. Si consiglia di consultare regolarmente questa pagina.
              </p>
            </div>

            <div className="pt-4">
              <Link href="/cookie-policy/" className="link-inline">
                &larr; Consulta anche la Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

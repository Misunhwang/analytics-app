import "./LegalPage.css";

export default function PrivacyPage() {
  return (
    <div className="legal">
      <div className="legal-header">
        <h1 className="legal-title">Privacy Policy</h1>
        <p className="legal-subtitle">
          This Website collects some Personal Data from its Users. Users may be
          subject to different protection standards; therefore, wider standards
          may apply to some.
        </p>
      </div>

      <section className="legal-card">
        <h2>1. Mode and place of processing the data</h2>

        <h4>1.1 Methods of processing</h4>
        <p>
          The Owner takes appropriate security measures to prevent unauthorized
          access, disclosure, modification, or destruction of the Data. Data
          processing is carried out using IT enabled tools and organizational
          procedures strictly related to the purposes indicated.
        </p>

        <p>
          In addition to the Owner, the Data may be accessible to certain types
          of persons involved with the operation of this Website or external
          parties appointed as Data Processors.
        </p>

        <h4>1.2 Legal basis of processing</h4>
        <ul>
          <li>User consent for one or more specific purposes.</li>
          <li>Performance of a contract with the User.</li>
          <li>Compliance with a legal obligation.</li>
          <li>Public interest or official authority.</li>
          <li>Legitimate interests pursued by the Owner.</li>
        </ul>

        <h2>2. The purposes of processing</h2>
        <p>
          The Data concerning the User is collected to allow the Owner to
          provide its Services, as well as for Analytics, Spam protection, and
          Contacting the User.
        </p>
        <p>
          Users can find further detailed information about such purposes of
          processing and about the specific Personal Data used for each purpose
          in the respective sections of this document.
        </p>

        <h2>3. Contacting the user</h2>
        <p>
          Byregistering on the mailing list orfor the newsletter, the User’s
          emailaddress will be added tothe contact list of those who may receive
          email messages containing information of commercial orpromotional
          nature concerning this Website. Your email address might also be added
          to this list as a result of signing up to this Website or after making
          a purchase.
        </p>
      </section>
    </div>
  );
}

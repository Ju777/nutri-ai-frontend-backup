import React from "react";

const LegalMentions = () => {
  return (
    <>
      <div className="policy-container">
        <h2>1. Éditeur du site</h2>
        <p>
          Le présent site internet <strong>[Nom du site]</strong> est édité par
          :
        </p>
        <ul>
          <li>
            <strong>Nom de l'entreprise ou du responsable :</strong> [Nom de
            l'entreprise ou du propriétaire]
          </li>
          <li>
            <strong>Statut juridique :</strong> [Ex. SARL, SAS,
            micro-entrepreneur]
          </li>
          <li>
            <strong>Capital social :</strong> [Capital social de l'entreprise,
            si applicable]
          </li>
          <li>
            <strong>Siège social :</strong> [Adresse complète de l'entreprise]
          </li>
          <li>
            <strong>Numéro d'immatriculation :</strong> [Numéro SIRET/SIREN]
          </li>
          <li>
            <strong>RCS :</strong> [Ville d’immatriculation au Registre du
            Commerce et des Sociétés]
          </li>
          <li>
            <strong>Numéro de TVA intracommunautaire :</strong> [Si applicable]
          </li>
          <li>
            <strong>Directeur de la publication :</strong> [Nom du directeur de
            la publication]
          </li>
        </ul>
        <p>
          Pour toute question concernant ce site ou son contenu, vous pouvez
          contacter l'éditeur par email à :{" "}
          <a href="mailto:[Email de contact]">[Email de contact]</a>.
        </p>

        <h2>2. Hébergeur du site</h2>
        <p>
          Le site <strong>[Nom du site]</strong> est hébergé par :
        </p>
        <ul>
          <li>
            <strong>Nom de l'hébergeur :</strong> [Nom de l'hébergeur]
          </li>
          <li>
            <strong>Adresse de l'hébergeur :</strong> [Adresse complète de
            l'hébergeur]
          </li>
          <li>
            <strong>Téléphone :</strong> [Numéro de téléphone de l'hébergeur]
          </li>
          <li>
            <strong>Site web :</strong>{" "}
            <a href="[URL de l'hébergeur]">[URL de l'hébergeur]</a>
          </li>
        </ul>

        <h2>3. Propriété intellectuelle</h2>
        <p>
          Le contenu du site <strong>[Nom du site]</strong>, incluant, de façon
          non exhaustive, les textes, images, vidéos, graphiques, logos, icônes,
          sons, logiciels, est la propriété exclusive de{" "}
          <strong>[Nom de l'entreprise]</strong> ou de ses partenaires, sauf
          mention contraire. Toute reproduction, représentation, modification,
          publication, adaptation de tout ou partie des éléments du site, quel
          que soit le moyen ou le procédé utilisé, est interdite, sauf
          autorisation écrite préalable de{" "}
          <strong>[Nom de l'entreprise]</strong>.
        </p>

        <h2>4. Responsabilité</h2>
        <p>
          Le site <strong>[Nom du site]</strong> s'efforce de fournir des
          informations aussi précises que possible. Toutefois, il ne saurait
          garantir l'exactitude, la complétude et l'actualité des informations
          diffusées sur son site. En conséquence, l'utilisateur reconnaît
          utiliser ces informations sous sa responsabilité exclusive.
        </p>

        <h2>5. Données personnelles et cookies</h2>
        <p>
          Conformément à la réglementation en vigueur, notamment au Règlement
          Général sur la Protection des Données (RGPD), l'utilisateur est
          informé que les données personnelles collectées via le formulaire de
          contact ou par d'autres moyens sont destinées exclusivement à{" "}
          <strong>[Nom de l'entreprise]</strong> et ne seront en aucun cas
          transmises à des tiers sans le consentement préalable de
          l'utilisateur.
        </p>
        <ul>
          <li>
            <strong>Finalité du traitement :</strong> Les données collectées
            sont utilisées uniquement pour répondre aux demandes d'information
            et améliorer l'expérience utilisateur.
          </li>
          <li>
            <strong>Durée de conservation :</strong> Les données sont conservées
            pour la durée strictement nécessaire à la finalité de leur
            traitement.
          </li>
          <li>
            <strong>Droits de l'utilisateur :</strong> Conformément à la loi
            "Informatique et Libertés", l'utilisateur dispose d'un droit
            d'accès, de rectification, de suppression et de portabilité de ses
            données. Il peut également s'opposer à leur traitement. Pour exercer
            ces droits, contactez :{" "}
            <a href="mailto:[Email de contact]">[Email de contact]</a>.
          </li>
        </ul>
        <p>
          Le site <strong>[Nom du site]</strong> utilise des{" "}
          <strong>cookies</strong> afin d'améliorer la navigation de
          l'utilisateur et de réaliser des statistiques d'audience.
          L'utilisateur peut à tout moment désactiver ces cookies en configurant
          les paramètres de son navigateur.
        </p>

        <h2>6. Liens hypertextes</h2>
        <p>
          Le site <strong>[Nom du site]</strong> peut contenir des liens
          hypertextes vers d'autres sites. Cependant,{" "}
          <strong>[Nom de l'entreprise]</strong> ne peut être tenue responsable
          du contenu de ces sites externes.
        </p>

        <h2>7. Droit applicable</h2>
        <p>
          Le présent site et ses mentions légales sont soumis au droit français.
          En cas de litige, et à défaut de solution amiable, les tribunaux
          compétents seront ceux du ressort de{" "}
          <strong>[Ville du siège social]</strong>.
        </p>
      </div>
    </>
  );
};

export default LegalMentions;

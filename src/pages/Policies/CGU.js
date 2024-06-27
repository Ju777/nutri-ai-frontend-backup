import React from "react";

const CGU = () => {
  return (
    <>
      <div className="policy-container">
        <p>Bienvenue sur [Nom du site] !</p>
        <p>
          Veuillez lire attentivement les conditions d'utilisation suivantes
          ("Conditions") avant d'utiliser ce site internet ("le Site"). En
          accédant ou en utilisant le Site, vous acceptez d'être lié par ces
          Conditions. Si vous n'acceptez pas toutes les Conditions, veuillez ne
          pas utiliser le Site.
        </p>
        <ol>
          <li>
            1. Utilisation du Site
            <ol>
              {" "}
              <li>
                1.1. Vous devez avoir au moins [âge minimum] ans pour utiliser
                ce Site.
              </li>{" "}
              <li>
                1.2. Vous acceptez de ne pas utiliser le Site à des fins
                illégales ou non autorisées.
              </li>{" "}
              <li>
                1.3. Vous acceptez de ne pas perturber, endommager ou accéder de
                manière non autorisée aux systèmes, serveurs ou réseaux
                connectés au Site.
              </li>
            </ol>
          </li>{" "}
          <li>
            2. Contenu utilisateur
            <ol>
              {" "}
              <li>
                2.1. En publiant, téléchargeant ou soumettant du contenu sur le
                Site (collectivement, "Contenu utilisateur"), vous accordez à
                [Nom du site] une licence mondiale, non exclusive, transférable,
                libre de redevance et susceptible de sous-licence pour utiliser,
                reproduire, modifier, adapter, publier, traduire, créer des
                œuvres dérivées, distribuer et afficher ce Contenu utilisateur
                dans le cadre du fonctionnement du Site.
              </li>{" "}
              <li>
                2.2. Vous déclarez et garantissez que vous avez le droit
                d'utiliser et de partager le Contenu utilisateur et que ce
                dernier ne viole aucun droit de tiers.
              </li>{" "}
              <li>
                2.3. [Nom du site] se réserve le droit (mais n'a aucune
                obligation) de surveiller, modifier ou supprimer tout Contenu
                utilisateur qui, à son entière discrétion, est jugé inapproprié,
                offensant, illégal ou en violation de ces Conditions.
              </li>
            </ol>
          </li>{" "}
          <li>
            3. Propriété intellectuelle
            <ol>
              {" "}
              <li>
                3.1. Le contenu du Site, y compris mais sans s'y limiter, le
                texte, les graphiques, les logos, les icônes, les images, les
                clips audio, les téléchargements numériques et les logiciels,
                est la propriété de [Nom du site] ou de ses fournisseurs de
                contenu et est protégé par les lois sur la propriété
                intellectuelle.
              </li>{" "}
              <li>
                3.2. Vous acceptez de ne pas reproduire, distribuer, modifier,
                afficher publiquement, exécuter publiquement ou exploiter de
                quelque manière que ce soit le contenu du Site, sauf dans la
                mesure expressément autorisée par [Nom du site].
              </li>
            </ol>
          </li>{" "}
          <li>
            4. Limitation de responsabilité
            <ol>
              {" "}
              <li>
                4.1. [Nom du site] ne garantit pas que le Site sera sans
                interruption, sécurisé ou exempt d'erreurs.
              </li>{" "}
              <li>
                4.2. Vous utilisez le Site à vos propres risques. [Nom du site]
                ne sera pas responsable de tout dommage direct, indirect,
                accessoire, spécial, consécutif ou punitif résultant de votre
                accès ou utilisation du Site.
              </li>
            </ol>
          </li>
          <li>
            5. Modifications des conditions d'utilisation
            <ol>
              {" "}
              <li>
                5.1. [Nom du site] se réserve le droit de modifier ces
                Conditions à tout moment. Les modifications prendront effet dès
                leur publication sur le Site. Il est de votre responsabilité de
                consulter régulièrement ces Conditions pour vous tenir informé
                des modifications éventuelles.
              </li>
            </ol>
          </li>{" "}
          <li>
            6. Droit applicable et juridiction compétente
            <ol>
              {" "}
              <li>
                6.1. Ces Conditions sont régies par les lois de
                [Pays/Juridiction], sans égard aux principes de conflit de lois.
              </li>{" "}
              <li>
                6.2. Tout litige découlant de ou en relation avec ces Conditions
                sera soumis à la juridiction exclusive des tribunaux de
                [Ville/Juridiction].
              </li>
            </ol>
          </li>
        </ol>
        <p>
          En utilisant ce Site, vous acceptez toutes les Conditions énoncées
          ci-dessus. Si vous avez des questions ou des préoccupations concernant
          ces Conditions, veuillez nous contacter à [adresse e-mail/contact].
        </p>
      </div>
    </>
  );
};

export default CGU;

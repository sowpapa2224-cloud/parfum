/* ==========================================================================
   LUMA — script.js (jQuery)
   ========================================================================== */
$(function () {

  /* ---------- Bandeau promo — carousel auto-rotatif ---------- */
  function initPromoBar() {
    const $items = $(".promo-item");
    const $dotsWrap = $(".promo-dots");
    if (!$items.length) return;

    if ($dotsWrap.length) {
      const dotsHTML = $items.map(function (i) {
        return `<span class="promo-dot${i === 0 ? " actif" : ""}"></span>`;
      }).get().join("");
      $dotsWrap.html(dotsHTML);
    }
    const $dots = $(".promo-dot");

    let index = 0;
    $items.removeClass("actif").eq(0).addClass("actif");
    if ($items.length < 2) return;

    setInterval(function () {
      $items.eq(index).removeClass("actif");
      $dots.eq(index).removeClass("actif");
      index = (index + 1) % $items.length;
      $items.eq(index).addClass("actif");
      $dots.eq(index).addClass("actif");
    }, 4000);
  }
  initPromoBar();

  /* ---------- Barre de recherche (header) ---------- */
  function initRecherche() {
    const $wrap = $(".recherche-wrap");
    const $icone = $(".icone-recherche");
    const $input = $(".recherche-input");
    const $resultats = $(".recherche-resultats");
    if (!$wrap.length || typeof LUMA_PRODUCTS === "undefined") return;

    $icone.on("click", function (e) {
      e.stopPropagation();
      $wrap.toggleClass("ouvert");
      if ($wrap.hasClass("ouvert")) setTimeout(() => $input.focus(), 150);
    });

    $(document).on("click", function (e) {
      if (!$(e.target).closest(".recherche-wrap").length) $wrap.removeClass("ouvert");
    });

    function chercher(valeur) {
      const q = valeur.trim().toLowerCase();
      if (!q) { $resultats.html(""); return; }
      const matches = LUMA_PRODUCTS.filter(p =>
        p.nom.toLowerCase().includes(q) ||
        p.marque.toLowerCase().includes(q) ||
        p.famille.toLowerCase().includes(q)
      ).slice(0, 6);

      if (!matches.length) {
        $resultats.html(`<div class="recherche-vide">Aucun résultat pour « ${valeur} »</div>`);
        return;
      }

      const lignes = matches.map(p => `
        <a href="produit.html?id=${p.id}" class="recherche-ligne">
          <img src="${p.image}" alt="">
          <div>
            <div class="nom">${p.nom}</div>
            <div class="prix">${lumaFormatPrix(p.prix)}</div>
          </div>
        </a>`).join("");

      $resultats.html(lignes + `<a href="boutique.html?q=${encodeURIComponent(valeur)}" class="recherche-voir-tout">Voir tous les résultats</a>`);
    }

    $input.on("input", function () { chercher($(this).val()); });
    $input.on("keydown", function (e) {
      if (e.key === "Enter") {
        const val = $(this).val().trim();
        if (val) window.location.href = "boutique.html?q=" + encodeURIComponent(val);
      }
    });
  }
  initRecherche();

  /* ---------- Menu mobile ---------- */
  $(".burger").on("click", function () {
    $(".nav-mobile").toggleClass("ouvert");
  });

  /* ---------- Panier (localStorage) ---------- */
  const PANIER_CLE = "luma_panier";

  function lirePanier() {
    try {
      return JSON.parse(localStorage.getItem(PANIER_CLE)) || [];
    } catch (e) {
      return [];
    }
  }

  function ecrirePanier(panier) {
    localStorage.setItem(PANIER_CLE, JSON.stringify(panier));
    majCompteurPanier();
  }

  function ajouterAuPanier(id, quantite) {
    quantite = quantite || 1;
    const panier = lirePanier();
    const existant = panier.find(p => p.id === id);
    if (existant) {
      existant.qte += quantite;
    } else {
      panier.push({ id: id, qte: quantite });
    }
    ecrirePanier(panier);
    afficherToast("Ajouté au panier — " + (typeof LUMA_PRODUCTS !== "undefined" ? (LUMA_PRODUCTS.find(p => p.id === id) || {}).nom || "" : ""));
  }

  function majCompteurPanier() {
    const panier = lirePanier();
    const total = panier.reduce((acc, p) => acc + p.qte, 0);
    $(".compteur-panier").text(total);
  }

  majCompteurPanier();

  /* ---------- Toast ---------- */
  let toastTimeout;
  function afficherToast(texte) {
    $(".toast").text(texte).addClass("visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => $(".toast").removeClass("visible"), 2400);
  }

  /* Délégation : bouton "Ajouter au panier" sur les cartes produits */
  $(document).on("click", ".btn-ajout", function (e) {
    e.preventDefault();
    e.stopPropagation();
    const id = $(this).data("id");
    ajouterAuPanier(id, 1);
  });

  /* ---------- Wishlist (localStorage) ---------- */
  const WISHLIST_CLE = "luma_wishlist";

  function lireWishlist() {
    try {
      return JSON.parse(localStorage.getItem(WISHLIST_CLE)) || [];
    } catch (e) {
      return [];
    }
  }

  function toggleWishlist(id) {
    let wishlist = lireWishlist();
    if (wishlist.includes(id)) {
      wishlist = wishlist.filter(w => w !== id);
      afficherToast("Retiré des favoris");
    } else {
      wishlist.push(id);
      afficherToast("Ajouté aux favoris");
    }
    localStorage.setItem(WISHLIST_CLE, JSON.stringify(wishlist));
    majIconesWishlist();
  }

  function majIconesWishlist() {
    const wishlist = lireWishlist();
    $(".btn-favori").each(function () {
      const id = $(this).data("id");
      const actif = wishlist.includes(id);
      $(this).find("img").attr(
        "src",
        actif
          ? "https://api.iconify.design/mdi:heart.svg?color=%2317140F"
          : "https://api.iconify.design/mdi:heart-outline.svg?color=%2317140F"
      );
      $(this).toggleClass("actif", actif);
    });
  }

  $(document).on("click", ".btn-favori", function (e) {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist($(this).data("id"));
  });

  /* ==========================================================================
     Effet "spray" — particules dorées + brume/fumée
     (remplace la vidéo produit demandée par le client)
     ========================================================================== */
  window.lancerSpray = function (containerSelector) {
    const $zone = $(containerSelector);
    if (!$zone.length) return;
    const w = $zone.width();
    const h = $zone.height();

    // --- Particules fines (déjà existantes) ---
    const nbParticules = 26;
    for (let i = 0; i < nbParticules; i++) {
      const angle = (Math.random() * 100 - 50) * (Math.PI / 180);
      const distance = 60 + Math.random() * 140;
      const dx = Math.sin(angle) * distance;
      const dy = -Math.abs(Math.cos(angle) * distance) - 20;
      const duree = 0.9 + Math.random() * 0.7;
      const taille = 3 + Math.random() * 4;
      const startX = w / 2 + (Math.random() * 20 - 10);
      const startY = h * 0.32;

      const $p = $("<span>", { class: "particule" }).css({
        left: startX + "px",
        top: startY + "px",
        width: taille + "px",
        height: taille + "px",
        "--dx": dx + "px",
        "--dy": dy + "px",
        "--duree": duree + "s"
      });
      $zone.append($p);
      requestAnimationFrame(() => $p.addClass("actif"));
      setTimeout(() => $p.remove(), duree * 1000 + 100);
    }

    // --- Brume / fumée : quelques nuages doux qui montent et se dissipent ---
    const nbFumee = 6;
    for (let i = 0; i < nbFumee; i++) {
      const angle = (Math.random() * 60 - 30) * (Math.PI / 180);
      const distance = 50 + Math.random() * 90;
      const fx = Math.sin(angle) * distance;
      const fy = -Math.abs(Math.cos(angle) * distance) - 40;
      const fduree = 1.4 + Math.random() * 1;
      const taille = 34 + Math.random() * 40;
      const startX = w / 2 + (Math.random() * 30 - 15) - taille / 2;
      const startY = h * 0.3 - taille / 2;
      const fs = 1.8 + Math.random() * 1.2;

      const $f = $("<span>", { class: "fumee" }).css({
        left: startX + "px",
        top: startY + "px",
        width: taille + "px",
        height: taille + "px",
        "--fx": fx + "px",
        "--fy": fy + "px",
        "--fs": fs,
        "--fduree": fduree + "s"
      });
      $zone.append($f);
      requestAnimationFrame(() => $f.addClass("actif"));
      setTimeout(() => $f.remove(), fduree * 1000 + 150);
    }
  };

  $(document).on("click", "[data-spray]", function () {
    const cible = $(this).data("spray");
    window.lancerSpray(cible);
  });

  /* ---------- Accordéon fiche produit ---------- */
  $(document).on("click", ".accordeon-titre", function () {
    const $item = $(this).closest(".accordeon-item");
    const $contenu = $item.find(".accordeon-contenu");
    if ($item.hasClass("ouvert")) {
      $contenu.css("max-height", 0);
      $item.removeClass("ouvert");
    } else {
      $item.siblings().removeClass("ouvert").find(".accordeon-contenu").css("max-height", 0);
      $item.addClass("ouvert");
      $contenu.css("max-height", $contenu.prop("scrollHeight") + "px");
    }
  });

  /* ---------- Sélecteur de quantité ---------- */
  $(document).on("click", ".qte-moins", function () {
    const $input = $(this).siblings("input");
    let val = parseInt($input.val()) || 1;
    if (val > 1) $input.val(val - 1);
  });
  $(document).on("click", ".qte-plus", function () {
    const $input = $(this).siblings("input");
    let val = parseInt($input.val()) || 1;
    $input.val(val + 1);
  });

  /* ---------- Sélecteur de taille (fiche produit) ---------- */
  $(document).on("click", ".taille-pill", function () {
    if ($(this).prop("disabled")) return;
    $(this).siblings().removeClass("actif");
    $(this).addClass("actif");
  });

  /* ---------- Rendu dynamique : carte produit (accueil + boutique) ---------- */
  function carteProduitHTML(p) {
    return `
      <a href="produit.html?id=${p.id}" class="carte-produit reveal">
        <button class="btn-favori" data-id="${p.id}" aria-label="Ajouter ${p.nom} aux favoris">
          <img src="https://api.iconify.design/mdi:heart-outline.svg?color=%2317140F" alt="">
        </button>
        <div class="carte-visuel">
          ${!p.stock ? '<span class="badge-rupture">Rupture</span>' : ""}
          <img class="img-defaut" src="${p.image}" alt="${p.nom}">
          <img class="img-hover" src="${p.imageHover}" alt="">
        </div>
        <div class="carte-info">
          <div class="carte-marque">${p.marque}</div>
          <div class="carte-nom">${p.nom}</div>
          <div class="carte-contenance">${p.contenance}</div>
          <div class="carte-note">
            ${lumaEtoiles(p.note)}
            <span class="carte-note-chiffre">${p.note.toFixed(1)}</span>
          </div>
          <div class="carte-bas">
            <span class="carte-prix">${lumaFormatPrix(p.prix)}</span>
            <button class="btn-ajout" data-id="${p.id}" title="Ajouter au panier" aria-label="Ajouter ${p.nom} au panier">
              <img src="https://api.iconify.design/mdi:plus.svg?color=%23FFFFFF" alt="">
            </button>
          </div>
        </div>
      </a>`;
  }

  /* ---------- Révélation au scroll (cartes, sections marquées .reveal) ---------- */
  function initReveal() {
    if (!("IntersectionObserver" in window)) {
      $(".reveal").addClass("visible");
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => observer.observe(el));
  }

  /* ---------- Gestion des carousels (fleches + etat disabled) ---------- */
  function initCarousel($piste) {
    const $wrap = $piste.closest(".carousel-wrap");
    const $prev = $wrap.find(".carousel-prev");
    const $next = $wrap.find(".carousel-next");

    function majEtat() {
      const scrollLeft = $piste.scrollLeft();
      const maxScroll = $piste.prop("scrollWidth") - $piste.innerWidth() - 2;
      $prev.prop("disabled", scrollLeft <= 0);
      $next.prop("disabled", scrollLeft >= maxScroll);
    }

    $piste.on("scroll", majEtat);
    majEtat();

    function pasDeScroll() {
      const premiere = $piste.children().first();
      return premiere.length ? premiere.outerWidth(true) + 16 : 260;
    }

    $prev.off("click").on("click", function () {
      $piste.stop().animate({ scrollLeft: $piste.scrollLeft() - pasDeScroll() * 2 }, 350);
    });
    $next.off("click").on("click", function () {
      $piste.stop().animate({ scrollLeft: $piste.scrollLeft() + pasDeScroll() * 2 }, 350);
    });
  }

  if (typeof LUMA_PRODUCTS !== "undefined") {

    // Page d'accueil : Meilleures Ventes + Nouveautés en carousel
    const $bestsellers = $("#carousel-bestsellers");
    if ($bestsellers.length) {
      $bestsellers.html(LUMA_PRODUCTS.slice(0, 8).map(carteProduitHTML).join(""));
      initCarousel($bestsellers);
    }
    const $nouveautes = $("#carousel-nouveautes");
    if ($nouveautes.length) {
      $nouveautes.html(LUMA_PRODUCTS.slice().reverse().slice(0, 8).map(carteProduitHTML).join(""));
      initCarousel($nouveautes);
    }

    // Ancienne grille vedettes (compat si présente)
    const $vedettes = $("#grille-vedettes");
    if ($vedettes.length) {
      $vedettes.html(LUMA_PRODUCTS.slice(0, 4).map(carteProduitHTML).join(""));
    }

    // Page boutique : grille complète + filtres + recherche (2-3 par ligne, voir CSS)
    const $boutique = $("#grille-boutique");
    if ($boutique.length) {
      let categorieActuelle = "Tous";
      let rechercheActuelle = "";

      function rendreBoutique() {
        let liste = categorieActuelle !== "Tous"
          ? LUMA_PRODUCTS.filter(p => p.categorie === categorieActuelle)
          : LUMA_PRODUCTS;

        if (rechercheActuelle) {
          const q = rechercheActuelle.toLowerCase();
          liste = liste.filter(p =>
            p.nom.toLowerCase().includes(q) ||
            p.marque.toLowerCase().includes(q) ||
            p.famille.toLowerCase().includes(q)
          );
        }

        $boutique.html(
          liste.length
            ? liste.map(carteProduitHTML).join("")
            : `<p class="recherche-aucun">Aucun parfum ne correspond à « ${rechercheActuelle} ».</p>`
        );
        majIconesWishlist();
        initReveal();
      }

      $(".filtre-btn").on("click", function () {
        $(".filtre-btn").removeClass("actif");
        $(this).addClass("actif");
        categorieActuelle = $(this).data("categorie");
        rendreBoutique();
      });

      $("#recherche-boutique").on("input", function () {
        rechercheActuelle = $(this).val();
        rendreBoutique();
      });

      // Pré-remplissage si on arrive depuis la recherche du header (?q=...)
      const paramsBoutique = new URLSearchParams(window.location.search);
      const qParam = paramsBoutique.get("q");
      if (qParam) {
        rechercheActuelle = qParam;
        $("#recherche-boutique").val(qParam);
      }

      rendreBoutique();
    }

    // Page produit : lecture du paramètre ?id= dans l'URL
    const $fiche = $("#fiche-produit");
    if ($fiche.length) {
      const params = new URLSearchParams(window.location.search);
      const id = params.get("id");
      const produit = LUMA_PRODUCTS.find(p => p.id === id) || LUMA_PRODUCTS[0];

      $("#fp-marque").text(produit.marque);
      $("#fp-nom").text(produit.nom);
      $("#fp-prix").text(lumaFormatPrix(produit.prix));
      $("#fp-desc").text(produit.description);
      $("#fp-image").attr("src", produit.image).attr("alt", produit.nom);
      $("#fp-contenance").text(produit.contenance);
      $("#fp-famille").text(produit.famille);
      $("#fp-notes-tete").text(produit.notesTete);
      $("#fp-notes-coeur").text(produit.notesCoeur);
      $("#fp-notes-fond").text(produit.notesFond);
      $("#fp-fil-nom").text(produit.nom);
      $("#fp-etoiles").html(lumaEtoiles(produit.note));
      $("#fp-note-chiffre").text(produit.note.toFixed(2));
      $("#fp-avis").text("(" + produit.avis + ")");
      $(".btn-ajout-fiche").attr("data-id", produit.id);
      $(".btn-favori-fiche").attr("data-id", produit.id);
      document.title = produit.nom + " — " + produit.marque + " | LUMA";

      // Tailles disponibles
      const $tailles = $("#fp-tailles");
      if ($tailles.length && produit.tailles) {
        $tailles.html(produit.tailles.map((t, i) =>
          `<button type="button" class="taille-pill${i === 0 ? " actif" : ""}">${t}</button>`
        ).join(""));
      }

      if (!produit.stock) {
        $(".btn-ajout-fiche").text("Indisponible").prop("disabled", true).css({ opacity: 0.5, cursor: "not-allowed" });
      }

      // Produits associés — carousel si présent, sinon grille
      const associes = LUMA_PRODUCTS.filter(p => p.id !== produit.id).slice(0, 8);
      const $associesCarousel = $("#carousel-associes");
      if ($associesCarousel.length) {
        $associesCarousel.html(associes.map(carteProduitHTML).join(""));
        initCarousel($associesCarousel);
      }
      const $associesGrille = $("#grille-associes");
      if ($associesGrille.length) {
        $associesGrille.html(associes.slice(0, 3).map(carteProduitHTML).join(""));
      }
      majIconesWishlist();
    }

    // Ajout depuis la fiche produit (avec quantité choisie)
    $(document).on("click", ".btn-ajout-fiche", function () {
      const id = $(this).data("id");
      const qte = parseInt($(".selecteur-qte input").val()) || 1;
      ajouterAuPanier(id, qte);
    });
    $(document).on("click", ".btn-favori-fiche", function () {
      toggleWishlist($(this).data("id"));
    });

    majIconesWishlist();
  }

  initReveal();

  /* ---------- Formulaire de contact (démo, sans backend) ---------- */
  $("#form-contact").on("submit", function (e) {
    e.preventDefault();
    afficherToast("Message envoyé — nous vous répondons sous 24h");
    this.reset();
  });

});
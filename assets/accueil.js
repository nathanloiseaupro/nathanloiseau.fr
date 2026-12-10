(function () {
  "use strict";
  var fr = !/^en/i.test(document.documentElement.lang);

  // Filet sous l'en-tête une fois la page défilée
  var entete = document.querySelector(".entete");
  if (entete) {
    var surveiller = function () { entete.classList.toggle("defile", window.scrollY > 8); };
    window.addEventListener("scroll", surveiller, { passive: true });
    surveiller();
  }

  // Formulaire : vérification, puis message préparé dans la messagerie
  var form = document.getElementById("formulaire");
  if (!form) return;
  var regles = {
    nom: function (v) { return v.trim().length > 1; },
    message: function (v) { return v.trim().length > 4; }
  };
  var verifier = function (nom) {
    var el = form.elements[nom];
    var ok = regles[nom](el.value);
    el.setAttribute("aria-invalid", ok ? "false" : "true");
    var err = document.getElementById(nom + "-erreur");
    err.hidden = ok;
    if (ok) el.removeAttribute("aria-describedby"); else el.setAttribute("aria-describedby", nom + "-erreur");
    return ok;
  };
  Object.keys(regles).forEach(function (nom) {
    form.elements[nom].addEventListener("blur", function () { if (this.value) verifier(nom); });
    form.elements[nom].addEventListener("input", function () { if (this.getAttribute("aria-invalid") === "true") verifier(nom); });
  });
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var premier = null;
    Object.keys(regles).forEach(function (nom) { if (!verifier(nom) && !premier) premier = form.elements[nom]; });
    if (premier) { premier.scrollIntoView({ block: "center" }); premier.focus({ preventScroll: true }); return; }
    var nom = form.elements.nom.value.trim();
    var objet = form.elements.objet.value;
    var sujet = objet + (fr ? " : " : ": ") + nom;
    var corps = form.elements.message.value.trim() + "\n\n" + nom;
    window.location.href = "mailto:nathanloiseaupro@gmail.com?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corps);
  });
})();

/* ciagroupe.com v4 : le menu des petits écrans et la vidéo d'accueil. Le site se lit sans JavaScript. */
/* Le site ne s'affiche pas dans le cadre d'un autre site. */
if (window.top !== window.self) { try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.hidden = true; } }

(function () {
  var entete = document.querySelector(".entete");
  var bouton = document.querySelector(".menu-btn");
  if (!entete || !bouton) return;
  bouton.addEventListener("click", function () {
    var ouvert = entete.classList.toggle("ouvert");
    bouton.setAttribute("aria-expanded", ouvert ? "true" : "false");
    if (ouvert) { var premier = entete.querySelector(".nav a"); if (premier) premier.focus(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && entete.classList.contains("ouvert")) {
      entete.classList.remove("ouvert");
      bouton.setAttribute("aria-expanded", "false");
      bouton.focus();
    }
  });
})();

/* Vidéo d'accueil : chargée après la page, jamais en économie de données ni en mouvement réduit.
   Sans elle, la photographie reste affichée. */
(function () {
  var media = document.querySelector(".film-media[data-video]");
  if (!media) return;
  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cnx = navigator.connection || {};
  if (reduit || cnx.saveData || /(^|-)2g$/.test(cnx.effectiveType || "")) return;
  window.addEventListener("load", function () {
    var w = window.innerWidth;
    var taille = w > 1500 ? "-1920" : w > 700 ? "-1280" : "-720";
    var base = media.getAttribute("data-video") + taille;
    var v = document.createElement("video");
    v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
    v.preload = "auto";
    (taille === "-1920" ? [["mp4", "video/mp4"]] : [["webm", "video/webm"], ["mp4", "video/mp4"]]).forEach(function (f) {
      var s = document.createElement("source");
      s.src = base + "." + f[0]; s.type = f[1]; v.appendChild(s);
    });
    v.addEventListener("canplay", function () { v.classList.add("pret"); var p = v.play(); if (p && p.catch) p.catch(function () {}); });
    media.appendChild(v);
  });
})();

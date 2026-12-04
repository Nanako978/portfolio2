// ============================================
// Études page: English texts + mockup slider
// Language is controlled by the shared js/script.js, which fires a
// "languagechange" event; this file only supplies the English texts.
// ============================================

const en = {
  kicker:"Case study, RNCP Level 5 certification in web and mobile development",
  lead:"An online course platform, designed and built end to end.",
  k_role:"Role",v_role:"UX/UI, front-end, back-end, database",
  k_ctx:"Context",v_ctx:"Training project presented to the jury",
  k_stack:"Stack",k_host:"Hosting",
  l_over:"Overview",
  o1:"Études lets users browse a course catalogue, filter it by theme, then create an account or log in.",
  o2:"Three roles coexist: student, teacher and administrator. I designed and built the whole project, from the Figma mockups to the database.",
  cta1:"View the live site",cta2:"Source code",
  l_proc:"Process",
  p1t:"User flows",p1d:"Mapping the three roles and what each can do before drawing a single page.",
  p2t:"Mockups and design system",p2d:"Figma, desktop and iPhone, with a single typeface and a palette whose colors each have a documented role.",
  p3t:"Modeling",p3d:"From the conceptual to the physical model of the database.",
  p4t:"Development",p4d:"PHP back-end in an MVC architecture connected to SQL, HTML, CSS and JavaScript front-end, deployed on a PHP/SQL server.",
  l_flow:"User flows",
  f1:"One journey per role, starting from a shared homepage.",
  f2:"Students can browse courses without an account. Teachers must be approved by an administrator before they can log in, otherwise their registration is deleted. Administrators manage users, courses and enrolments.",
  f_cap:"Student, teacher and administrator journeys.",
  l_mock:"Mockups",
  c1:"Home, desktop",c2:"Catalogue, desktop",c3:"Login, desktop",c4:"Home, mobile",c5:"Catalogue, mobile",c6:"Login, mobile",c7:"Mobile menu open",
  l_ds:"Design system",
  ds_t:"Typography",ds_p:"A single typeface, Hammersmith One, for the whole site and the logo.",
  ds_c:"Colors",
  r1:"Primary",r2:"Primary action",r3:"Secondary action",r4:"Accent",r5:"Logo",r6:"Background",r7:"Footer",r8:"Text",
  l_data:"Architecture and data",
  a_t:"MVC architecture",a_p:"Logic (controllers), data (models) and display (views) are kept separate, for code that is easier to maintain.",
  b_t:"Database",ch1:"Conceptual",ch2:"Logical",ch3:"Physical",
  b_cap:"The database has 5 tables: user (login accounts), etudiant (students), professeur (teachers), cours (courses) and inscription (enrolments). A teacher gives several courses; the inscription table links students to courses and stores the enrolment date and the grade, from 0 to 20.",
  l_dec:"Key decisions",
  k1t:"A direct homepage",k1d:"A headline and two distinct calls to action, sign up or log in, on the very first screen.",
  k2t:"A readable catalogue",k2d:"Search, theme filter, and cards that summarize theme, teacher and duration.",
  k3t:"Mobile designed separately",k3d:"Dedicated iPhone mockups: burger menu, single column, one-card carousel.",
  k4t:"A consistent identity",k4d:"One typeface throughout, and the same solid drop shadow on the logo and buttons.",
  k5t:"A legal framework",k5d:"Data protection policy and legal notices in the footer of every page.",
  l_res:"Outcome",
  res1:"A complete project, from mockup to deployment: design, front-end and back-end.",
  res2:"Security: hashed passwords (bcrypt), PDO prepared statements on all queries and teacher accounts validated by an administrator. <br>Project validated by the RNCP jury."
  };
  
  // Remember the French original of every translatable element
  const els = [...document.querySelectorAll("[data-i]")];
  els.forEach(e => e.dataset.fr = e.innerHTML);
  
  // ---------- Slider ----------
  const track = document.getElementById("track"),
        prev  = document.getElementById("prev"),
        next  = document.getElementById("next"),
        count = document.getElementById("count");
  const total = track.children.length;
  
  function update(){
    const i = Math.round(track.scrollLeft / track.clientWidth);
    count.textContent = (i + 1) + " / " + total;
    prev.disabled = i <= 0;
    next.disabled = i >= total - 1;
  }
  const go = d => track.scrollBy({ left: d * track.clientWidth, behavior: "smooth" });
  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));
  track.addEventListener("scroll", update, { passive: true });
  track.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft")  { e.preventDefault(); go(-1); }
  });
  window.addEventListener("resize", update);
  update();
  
  // ---------- Language ----------
  const labels = { fr: ["Précédent", "Suivant"], en: ["Previous", "Next"] };
  
  function applyLang(l){
    if (!labels[l]) return;
    els.forEach(e => {
      e.innerHTML = l === "en" ? (en[e.dataset.i] ?? e.dataset.fr) : e.dataset.fr;
    });
    prev.setAttribute("aria-label", labels[l][0]);
    next.setAttribute("aria-label", labels[l][1]);
  }
  
  document.addEventListener("languagechange", e => applyLang(e.detail.lang));
  applyLang(document.documentElement.lang);   // language already chosen by script.js
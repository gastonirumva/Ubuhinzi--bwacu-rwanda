const translations = {
  en: {
    navGuides: "Farm guides", navAbout: "About", eyebrow: "MADE FOR RWANDAN FARMERS",
    heroTitle: "Grow better.<br><em>Harvest more.</em>",
    heroText: "Straightforward, locally minded farming knowledge for every season — from choosing seed to protecting your harvest.",
    heroCta: "Explore farm guides", heroNote: "Small steps. Stronger harvests.",
    heroLabel: "Knowledge for your field", heroSub: "Rooted in Rwanda",
    libraryEyebrow: "YOUR FARMING LIBRARY", libraryTitle: "Find the advice<br class=\"mobile-break\"> you need.",
    libraryText: "Useful, practical guidance to help you make confident decisions in the field.",
    searchPlaceholder: "Search crops, pests, or advice...", emptyTitle: "No guides found",
    emptyText: "Try another search or choose a different topic.", clearSearch: "Clear search",
    noteTitle: "Good farming starts with local knowledge.",
    noteText: "Conditions differ by district, altitude, soil, and season. Use these guides as a starting point, and confirm seed choice, fertilizer rates, and pesticide use with your local agronomist or Rwanda Agriculture and Animal Resources Development Board (RAB) extension officer.",
    footerText: "Growing knowledge, together. Made for Rwanda.", readGuide: "Read guide",
    categories: { all: "All guides", crops: "Crop growing", seed: "Potato seed", vegetables: "Vegetables", health: "Pests & disease", soil: "Soil & fertilizer" },
    guides: [
      { id: "maize", category: "crops", icon: "🌽", color: "#f7f0d8", title: "Maize: from planting to harvest", description: "Prepare, plant, manage weeds, and harvest maize at the right time.", tags: "maize corn planting crop season", sections: [
        ["Before planting", ["Choose a locally recommended, certified variety suited to your altitude and the current season. Ask your sector agronomist about varieties and seed availability.", "Plant at the onset of reliable rains in a well-drained field. Avoid waterlogged plots and rotate away from maize where possible.", "Prepare a fine, weed-free seedbed and follow the seed supplier's label for spacing and seed treatment."]],
        ["Crop care", ["Replant gaps early and keep the field weed-free during the first weeks, when maize competes poorly.", "Use fertilizer based on a soil test or local extension recommendation. Place it as advised; do not let fertilizer touch the seed or plant stem.", "Scout regularly for fall armyworm and other damage. Identify the pest before choosing a control method."]],
        ["Harvest and storage", ["Harvest when cobs and husks are dry and grain is hard. Dry grain thoroughly on a clean surface before storage.", "Store dry, clean grain in a pest-proof, dry container; inspect stored grain regularly."]]
      ]},
      { id: "beans", category: "crops", icon: "🫘", color: "#f4e9de", title: "Common beans: a healthy crop", description: "Choose good seed, manage spacing, and reduce disease pressure.", tags: "beans ibishyimbo legumes crop planting", sections: [
        ["Establish the crop", ["Use certified or trusted, clean seed of a variety recommended for your area. Avoid seed that is shriveled, discolored, or from a diseased crop.", "Plant into moist, well-drained soil after rains become reliable. Use spacing recommended for the variety and production system.", "Rotate with cereals or other non-legume crops; avoid repeatedly planting beans in the same field."]],
        ["Manage the field", ["Keep weeds under control, especially while plants are small. Avoid injuring plants during weeding.", "Do not work in a wet bean field: splashing and contact can spread some diseases.", "Check leaves and pods for spots, rust, insect damage, or rotting. Remove badly affected plant debris and seek an accurate diagnosis."]],
        ["Harvest", ["Harvest mature pods promptly in dry weather. Dry them well before threshing and store clean grain in a dry, sealed container."]]
      ]},
      { id: "potato-seed", category: "seed", icon: "🥔", color: "#f2eadc", title: "Potato seed production", description: "Start with clean planting material and protect seed quality in the field.", tags: "potato imbuto seed seedling tuber seed production", sections: [
        ["Start with healthy seed", ["Plant certified seed tubers from an approved, traceable source. Do not use ware potatoes or tubers from fields with bacterial wilt or serious virus symptoms.", "Select a field with good drainage and no recent potato, tomato, or other solanaceous crop history where practical. Follow local rotation advice.", "Keep seed lots and field records separate and labeled. Ask RAB or your district agronomist about current seed certification requirements."]],
        ["Field management", ["Plant at the recommended depth and spacing for the variety and local system. Earth up as plants grow so developing tubers are covered.", "Scout routinely for late blight, bacterial wilt, aphids, and other problems. Remove suspect plants carefully and get a diagnosis before taking action.", "Use only registered crop-protection products when necessary. Follow the label, protective equipment instructions, pre-harvest interval, and local regulations."]],
        ["Harvest and handling", ["Harvest at suitable maturity in dry soil; avoid cuts and bruising. Keep seed tubers separate from food potatoes.", "Sort out damaged or diseased tubers. Cure and store seed under clean, cool, ventilated, diffuse-light conditions appropriate to the variety and local guidance.", "Do not market a lot as certified seed unless it has passed the required inspection and certification process."]]
      ]},
      { id: "vegetables", category: "vegetables", icon: "🥬", color: "#e7f1e5", title: "Vegetable garden essentials", description: "Plan a productive plot for tomatoes, leafy greens, and more.", tags: "vegetable tomato cabbage sukuma wiki garden vegetables", sections: [
        ["Plan and prepare", ["Choose a sunny site with reliable access to clean water and well-drained soil. Use raised beds in areas prone to waterlogging.", "Choose varieties suited to your elevation, season, and market. Plan staggered planting so harvests do not all mature at once.", "Add well-decomposed manure or compost before planting. Never use fresh manure on edible crops close to harvest."]],
        ["Water and nutrition", ["Water consistently, preferably at the base of plants in the morning. Avoid prolonged leaf wetness where possible.", "Mulch with clean material to conserve moisture and limit soil splash. Keep mulch away from plant stems.", "Use soil-test or locally advised fertilizer rates. More fertilizer is not always better; excess nitrogen can encourage soft growth and reduce crop quality."]],
        ["Harvest safely", ["Harvest frequently at the right maturity and handle produce gently. Use clean water and clean containers.", "Observe all pesticide label intervals before harvest and keep treated produce separate as directed."]]
      ]},
      { id: "tomato-blight", category: "health", icon: "🍅", color: "#f8e9e3", title: "Tomato disease & pest checks", description: "Recognize common warning signs and use an integrated approach.", tags: "tomato blight disease pests insects aphids whitefly", sections: [
        ["Scout and identify", ["Look for leaf spots, wilting, stem lesions, curled leaves, and damaged fruit. Similar symptoms can have different causes, so check the whole plant and field pattern.", "Late blight can spread quickly in cool, wet conditions. Seek prompt local diagnosis if dark, expanding lesions appear on leaves or stems.", "Check leaf undersides for aphids, whiteflies, and eggs. Record where and when symptoms first appear."]],
        ["Reduce risk", ["Use healthy seedlings and resistant or tolerant varieties where available. Rotate crops and remove volunteer tomato and potato plants.", "Stake plants, maintain recommended spacing, and water at the soil surface to improve airflow and reduce leaf wetness.", "Remove and safely dispose of heavily diseased material; do not compost it unless your composting process reliably destroys pathogens."]],
        ["Choose controls carefully", ["Protect beneficial insects and use physical or cultural controls first when suitable.", "If a pesticide is needed, confirm the pest and use only a product registered for the crop and pest in Rwanda. Follow the label and ask a trained extension officer."]]
      ]},
      { id: "fertilizer", category: "soil", icon: "🧪", color: "#e9edf4", title: "Fertilizer: feed the soil wisely", description: "Match nutrients to your soil and crop instead of guessing.", tags: "fertilizer manure compost soil npk nutrients lime", sections: [
        ["Know your soil", ["A soil test is the best basis for choosing fertilizer and lime. Ask your local extension officer where samples can be tested.", "Sample different fields or visibly different soil areas separately. Follow the laboratory's sampling instructions.", "Consider soil texture, drainage, erosion, crop history, and local recommendations when planning amendments."]],
        ["Build fertility", ["Use mature compost or well-decomposed manure and return safe crop residues to the soil where practical.", "Rotate crops, including legumes, and use erosion-control measures such as contour planting, ground cover, or terraces suited to the site.", "Apply mineral fertilizer at the rate and timing recommended for the crop, variety, soil test, and local production system."]],
        ["Apply safely", ["Read the product label. Keep fertilizer away from waterways and store it dry, sealed, and out of reach of children and animals.", "Do not mix products unless the label or a qualified adviser says it is safe. Calibrate application tools and avoid spills.", "There is no single fertilizer rate that fits every Rwandan field; verify rates with a soil test or local agronomist."]]
      ]}
    ]
  },
  rw: {
    navGuides: "Amabwiriza y'ubuhinzi", navAbout: "Abo turi bo", eyebrow: "BIJYANYE N'ABAHINZI BO MU RWANDA",
    heroTitle: "Hinga neza.<br><em>Usarure byinshi.</em>",
    heroText: "Ubumenyi bw'ubuhinzi bwumvikana kandi bushingiye ku bihe byacu — kuva ku guhitamo imbuto kugeza ku kurinda umusaruro.",
    heroCta: "Reba amabwiriza y'ubuhinzi", heroNote: "Intambwe nto. Umusaruro mwiza.",
    heroLabel: "Ubumenyi bw'imirima yawe", heroSub: "Bushingiye ku Rwanda",
    libraryEyebrow: "ISOMERO RY'UBUHINZI", libraryTitle: "Shaka inama<br class=\"mobile-break\"> ukeneye.",
    libraryText: "Amabwiriza afatika agufasha gufata ibyemezo wizeye mu murima.",
    searchPlaceholder: "Shakisha imyaka, udukoko cyangwa inama...", emptyTitle: "Nta mabwiriza abonetse",
    emptyText: "Gerageza irindi jambo cyangwa uhitemo ikindi cyiciro.", clearSearch: "Siba ibyo washakishije",
    noteTitle: "Ubuhinzi bwiza butangirira ku bumenyi bw'aho utuye.",
    noteText: "Imiterere y'ubutaka, ubutumburuke, akarere n'ibihe biratandukanye. Koresha aya mabwiriza nk'intangiriro, ariko wemeze ubwoko bw'imbuto, ingano y'ifumbire n'imikoreshereze y'imiti ku bihingwa ubaza agronome w'akarere kawe cyangwa umukozi wa RAB ushinzwe ubujyanama mu buhinzi.",
    footerText: "Duharanire kongera ubumenyi bw'ubuhinzi. Byakorewe u Rwanda.", readGuide: "Soma amabwiriza",
    categories: { all: "Byose", crops: "Guhinga imyaka", seed: "Imbuto y'ibirayi", vegetables: "Imboga", health: "Indwara n'udukoko", soil: "Ubutaka n'ifumbire" },
    guides: [
      { id: "maize", category: "crops", icon: "🌽", color: "#f7f0d8", title: "Ibigori: kuva kubiba kugeza gusarura", description: "Tegura, biba, rinda ibyatsi bibi kandi usarure ku gihe.", tags: "maize corn planting crop season", sections: [
        ["Mbere yo kubiba", ["Hitamo imbuto zemewe kandi zikwiranye n'ubutumburuke n'igihe cy'ihinga. Baza agronome w'umurenge ubwoko bwemewe n'aho wazibona.", "Biba igihe imvura itangiye kugwa neza, mu murima udafata amazi. Aho bishoboka, hinduranya imyaka aho guhinga ibigori buri gihe.", "Tegura umurima udafite ibyatsi bibi kandi ukurikize amabwiriza y'uwaguhaye imbuto ku ntera no ku miti yazo."]],
        ["Kwita ku myaka", ["Subizamo imbuto aho zitameze hakiri kare kandi urandure ibyatsi bibi mu byumweru bya mbere.", "Koresha ifumbire hashingiwe ku isuzuma ry'ubutaka cyangwa inama y'abashinzwe ubuhinzi. Ntugashyire ifumbire ku mbuto cyangwa ku giti cy'igihingwa.", "Kora igenzura kenshi urebe igisiga n'ibindi byangiza ibigori. Banza umenye icyangiza mbere yo kugihashya."]],
        ["Gusarura no kubika", ["Sarura igihe ibigori n'ibishishwa byumye, kandi ibinyampeke bikomeye. Banza wumishe neza ku hantu hasukuye.", "Bika ibigori byumye neza mu bubiko butinjirwamo n'udukoko kandi butarimo ubuhehere; jya ugenzura."]]
      ]},
      { id: "beans", category: "crops", icon: "🫘", color: "#f4e9de", title: "Ibishyimbo: igihingwa kizima", description: "Hitamo imbuto nziza, ugenzure intera kandi ugabanye indwara.", tags: "beans ibishyimbo legumes crop planting", sections: [
        ["Gutegura umurima", ["Koresha imbuto zemewe cyangwa izizewe kandi zisukuye. Irinde imbuto zishaje, zifite ibara ridasanzwe cyangwa zivuye ku gihingwa cyarwaye.", "Biba mu butaka bufite ubuhehere kandi butagundira amazi, imvura imaze kugwa neza. Koresha intera isabwa ku bwoko wahisemo.", "Hinduranya ibishyimbo n'ibindi bihingwa bitari ibinyamisogwe; ntuhore uhinga ibishyimbo mu murima umwe."]],
        ["Kwita ku murima", ["Rwanya ibyatsi bibi cyane cyane ibishyimbo bikiri bito, wirinde kubikomeretsa.", "Irinde gukora mu bishyimbo bitose kuko amazi ashobora gukwirakwiza zimwe mu ndwara.", "Reba amababi n'imiteja niba bifite ibibara, ingese, udukoko cyangwa kubora. Saba ubufasha bwo kumenya indwara neza."]],
        ["Gusarura", ["Sarura imiteja yeze igihe ikirere cyumutse. Yumishe neza mbere yo kuyihura no kubika ibishyimbo mu kintu gisukuye kandi cyumye."]]
      ]},
      { id: "potato-seed", category: "seed", icon: "🥔", color: "#f2eadc", title: "Gukora imbuto y'ibirayi", description: "Tangirira ku mbuto nzima kandi urinde ubuziranenge bwazo mu murima.", tags: "potato imbuto seed seedling tuber seed production", sections: [
        ["Tangira n'imbuto nzima", ["Tera ibirayi by'imbuto byemewe kandi bifite aho bizwi byaturutse. Ntukoreshe ibirayi byo kurya cyangwa ibiva mu murima urimo indwara ya bacterial wilt cyangwa ibimenyetso bya virusi.", "Hitamo umurima udafata amazi kandi utaherukagamo ibirayi, inyanya cyangwa ibindi bihingwa byo mu muryango umwe aho bishoboka. Kurikiza inama zo guhinduranya imyaka.", "Bika inyandiko z'aho imbuto zaturutse n'ibyakozwe mu murima. Baza RAB cyangwa agronome w'akarere kawe ibisabwa ku igenzura n'iyemezwa ry'imbuto."]],
        ["Gucunga umurima", ["Tera ku burebure no ku ntera bisabwa ku bwoko wahisemo. Yubika ibirayi uko bikura kugira ngo ibirayi bishya bitajya ahabona.", "Genzura kenshi indwara ya mildiou, bacterial wilt, inda z'ibihingwa n'ibindi bibazo. Iyo ubonye igihingwa gishidikanywaho, banza usabe isuzuma.", "Koresha imiti yemewe gusa igihe bikenewe. Kurikiza ibiri ku kirango, ibikoresho byo kwirinda n'igihe cyo gutegereza mbere yo gusarura."]],
        ["Gusarura no kubika", ["Sarura ibirayi byeze mu butaka bwumutse; wirinde kubikomeretsa. Tandukanya imbuto n'ibirayi byo kurya.", "Tandukanya ibirayi byangiritse cyangwa birwaye. Bika imbuto ahantu hasukuye, hakonje, hahumeka kandi hari urumuri rucye ukurikije inama zihari.", "Ntugurishe ibirayi nk'imbuto zemewe utabanje kunyura mu igenzura no kwemezwa bisabwa."]]
      ]},
      { id: "vegetables", category: "vegetables", icon: "🥬", color: "#e7f1e5", title: "Iby'ingenzi ku murima w'imboga", description: "Tegura ahantu heza ho guhinga inyanya, imboga rwatsi n'izindi.", tags: "vegetable tomato cabbage sukuma wiki garden vegetables", sections: [
        ["Gutegura ubusitani", ["Hitamo ahantu habona izuba, hafi y'amazi meza kandi ubutaka butagundira amazi. Kora ibitabo birebire aho umurima ufata amazi.", "Hitamo ubwoko bujyanye n'ubutumburuke, igihe cy'ihinga n'isoko. Biba mu bihe bitandukanye kugira ngo usarure buhoro buhoro.", "Shyiramo ifumbire y'imborera imaze kubora neza mbere yo gutera. Ntukoreshe imborera nshya ku mboga zigiye gusarurwa."]],
        ["Amazi n'intungamubiri", ["Hira amazi mu buryo buhoraho, byaba byiza mu gitondo kandi uyashyira ku butaka. Irinde gutosa amababi igihe kirekire.", "Rambika ibyatsi byumye cyangwa ibindi bisukuye ku butaka kugira ngo amazi agumemo kandi ubutaka butarengerwa ku mababi.", "Koresha ifumbire ukurikije isuzuma ry'ubutaka cyangwa inama y'aho utuye. Ifumbire nyinshi si nziza buri gihe."]],
        ["Gusarura neza", ["Sarura igihe imboga zigeze igihe cyazo kandi uzikoreho witonze. Koresha amazi n'ibikoresho bisukuye.", "Kurikiza igihe kiri ku kirango cy'umuti mbere yo gusarura kandi utandukanye ibihingwa byatewe umuti uko amabwiriza abiteganya."]]
      ]},
      { id: "tomato-blight", category: "health", icon: "🍅", color: "#f8e9e3", title: "Indwara n'udukoko by'inyanya", description: "Menya ibimenyetso hakiri kare kandi ukoreshe uburyo butandukanye bwo kubirwanya.", tags: "tomato blight disease pests insects aphids whitefly", sections: [
        ["Genzura kandi umenye", ["Reba amababi afite ibibara, guhwera, ibikomere ku giti, amababi azinze n'imbuto zangiritse. Ibimenyetso bisa bishobora guterwa n'ibintu bitandukanye; genzura igihingwa cyose.", "Indwara ya mildiou ishobora gukwirakwira vuba mu mbeho n'ubushuhe. Saba ubufasha bwihuse ubona ibibara byijimye bikura ku mababi cyangwa ku biti.", "Reba munsi y'amababi niba harimo inda z'ibihingwa, isazi zera cyangwa amagi. Andika aho n'igihe ibimenyetso byatangiriye."]],
        ["Gabanya ibyago", ["Koresha ingemwe nzima n'ubwoko bwihanganira indwara aho buboneka. Hinduranya imyaka kandi ukureho inyanya n'ibirayi byimeza.", "Shingira ibiti ku nkoni, usige intera isabwa kandi uhira ku butaka kugira ngo umwuka ugende neza.", "Kuraho ibice byanduye cyane kandi ubijugunye mu buryo butazongera gukwirakwiza indwara."]],
        ["Hitamo uburyo bwo kurwanya", ["Rinda udukoko tugirira akamaro ibihingwa kandi ubanze ukoreshe uburyo bwo kubuza indwara n'ubw'ibikoresho igihe bishoboka.", "Niba umuti ukenewe, banza wemeze icyangiza kandi ukoreshe umuti wemewe mu Rwanda kuri icyo gihingwa. Kurikiza ikirango kandi ubaze umukozi w'ubuhinzi wabihuguriwe."]]
      ]},
      { id: "fertilizer", category: "soil", icon: "🧪", color: "#e9edf4", title: "Ifumbire: gaburira ubutaka neza", description: "Hitamo intungamubiri zijyanye n'ubutaka n'igihingwa aho gukeka.", tags: "fertilizer manure compost soil npk nutrients lime", sections: [
        ["Menya ubutaka bwawe", ["Isuzuma ry'ubutaka ni ryo ryiza mu guhitamo ifumbire n'ishwagara. Baza abashinzwe ubuhinzi aho ushobora gupimisha ubutaka.", "Pimisha imirima itandukanye cyangwa ahantu ubutaka butandukanye ukwabyo. Kurikiza amabwiriza ya laboratwari ku gufata icyitegererezo.", "Reba uko ubutaka bumeze, uko amazi acika, isuri, imyaka yahinzwe n'inama z'aho utuye."]],
        ["Ongera uburumbuke", ["Koresha ifumbire y'imborera yeze neza kandi usubize ibisigazwa by'ibihingwa mu butaka igihe bishoboka.", "Hinduranya imyaka, harimo ibinyamisogwe, kandi urinde isuri ukoresheje guhinga ku mirongo ikurikije imiterere y'ubutaka, ibihingwa bitwikira ubutaka cyangwa amaterasi.", "Koresha ifumbire mvaruganda ku ngano no ku gihe byasabwe hashingiwe ku gihingwa, ubwoko, isuzuma ry'ubutaka n'uburyo bwo guhinga."]],
        ["Koresha ifumbire mu mutekano", ["Soma ikirango cy'ifumbire. Irinde kuyishyira hafi y'amazi kandi uyibike yumye, ifunze, kure y'abana n'amatungo.", "Ntukavange ifumbire utabwiwe n'ikirango cyangwa inzobere ko nta kibazo. Irinde kuyimena.", "Nta rugero rumwe rw'ifumbire rukwiriye imirima yose yo mu Rwanda; banza ubaze agronome cyangwa ukore isuzuma ry'ubutaka."]]
      ]}
    ]
  }
};

const categoryOrder = ["all", "crops", "seed", "vegetables", "health", "soil"];
let language = "en";
let activeCategory = "all";
let query = "";

const grid = document.querySelector("#guide-grid");
const filterRow = document.querySelector("#filter-row");
const searchInput = document.querySelector("#search-input");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const languageButton = document.querySelector("#language-switch");

function currentText() { return translations[language]; }

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function renderFilters() {
  filterRow.innerHTML = categoryOrder.map(category => `
    <button class="filter-chip${activeCategory === category ? " active" : ""}" type="button"
      data-category="${category}" aria-pressed="${activeCategory === category}">
      ${escapeHtml(currentText().categories[category])}
    </button>`).join("");
}

function matchesSearch(guide, text) {
  if (!query.trim()) return true;
  const haystack = [
    guide.title, guide.description, guide.tags, ...guide.sections.flatMap(section => [section[0], ...section[1]])
  ].join(" ").toLocaleLowerCase(language);
  return haystack.includes(query.trim().toLocaleLowerCase(language)) ||
    (language === "rw" && [translations.en.guides.find(item => item.id === guide.id)?.title,
      translations.en.guides.find(item => item.id === guide.id)?.description].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
}

function renderGuides() {
  const text = currentText();
  const visible = text.guides.filter(guide =>
    (activeCategory === "all" || guide.category === activeCategory) && matchesSearch(guide, text)
  );
  grid.innerHTML = visible.map(guide => `
    <article class="guide-card">
      <div class="card-top">
        <span class="card-icon" style="--icon-bg:${escapeHtml(guide.color)}" aria-hidden="true">${guide.icon}</span>
        <span class="card-category">${escapeHtml(text.categories[guide.category])}</span>
      </div>
      <h3>${escapeHtml(guide.title)}</h3>
      <p>${escapeHtml(guide.description)}</p>
      <button class="card-link" type="button" data-guide="${escapeHtml(guide.id)}">
        <span>${escapeHtml(text.readGuide)}</span><span aria-hidden="true">→</span>
      </button>
    </article>`).join("");
  resultCount.textContent = language === "en"
    ? `${visible.length} ${visible.length === 1 ? "guide" : "guides"}`
    : `Amabwiriza ${visible.length}`;
  emptyState.hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
}

function applyTranslations() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-copy]").forEach(element => {
    const key = element.dataset.copy;
    if (currentText()[key] !== undefined) element.innerHTML = currentText()[key];
  });
  document.querySelectorAll("[data-copy-placeholder]").forEach(element => {
    element.placeholder = currentText()[element.dataset.copyPlaceholder];
  });
  languageButton.textContent = language === "en" ? "KIN" : "ENG";
  languageButton.setAttribute("aria-label", language === "en" ? "Switch to Kinyarwanda" : "Switch to English");
  searchInput.value = query;
  renderFilters();
  renderGuides();
}

function closeModal() {
  document.querySelector(".modal-backdrop")?.remove();
  document.body.classList.remove("modal-open");
}

function openGuide(id) {
  const guide = currentText().guides.find(item => item.id === id);
  if (!guide) return;
  closeModal();
  const backdrop = document.createElement("div");
  backdrop.className = "modal-backdrop";
  backdrop.innerHTML = `
    <section class="guide-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-heading">
        <div><span class="card-category">${escapeHtml(currentText().categories[guide.category])}</span>
          <h2 id="modal-title">${escapeHtml(guide.title)}</h2>
          <p>${escapeHtml(guide.description)}</p></div>
        <button class="modal-close" type="button" aria-label="Close guide">×</button>
      </div>
      <div class="modal-content">${guide.sections.map(([title, points]) => `
        <h3>${escapeHtml(title)}</h3><ul>${points.map(point => `<li>${escapeHtml(point)}</li>`).join("")}</ul>`).join("")}
        <p class="caution">${escapeHtml(currentText().noteText)}</p>
      </div>
    </section>`;
  backdrop.addEventListener("click", event => { if (event.target === backdrop || event.target.closest(".modal-close")) closeModal(); });
  document.body.append(backdrop);
  document.body.classList.add("modal-open");
  backdrop.querySelector(".modal-close").focus();
}

filterRow.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderGuides();
});
grid.addEventListener("click", event => {
  const button = event.target.closest("[data-guide]");
  if (button) openGuide(button.dataset.guide);
});
searchInput.addEventListener("input", () => { query = searchInput.value; renderGuides(); });
document.querySelector("#clear-search").addEventListener("click", () => {
  query = "";
  searchInput.value = "";
  renderGuides();
  searchInput.focus();
});
languageButton.addEventListener("click", () => {
  language = language === "en" ? "rw" : "en";
  applyTranslations();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});
document.querySelector("#year").textContent = new Date().getFullYear();
applyTranslations();

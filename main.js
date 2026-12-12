"use strict";
const P = [
    { slug: "star-trails", ar: 0.7494, src: "images/full/01-star-trails.webp", thumb: "images/thumb/01-star-trails.webp", title: "Star Trails", place: "Tilicho Base Camp", date: "May 2026", alt: "Star trails over a snow-covered peak",
        story: ["We walked around 14–16 km in five to six hours to reach Tilicho Base Camp, and by the time we arrived we were exhausted. The altitude hit us hard: headaches, no appetite, and I couldn’t sleep for more than ten minutes at a time. Around 3 or 4 am I looked up, and the whole Annapurna range stood clear under the stars. I grabbed my camera and tried a long exposure. This is the frame.", "Tilicho Base Camp sits at 4,150 m, on the side trip from Manang to Tilicho Lake. The lake itself, at around 4,900 m, is often called one of the highest lakes in the world."],
        facts: [["Place", "Tilicho Base Camp"], ["Altitude", "4,150 m"], ["Shot", "3–4 am, long exposure"]],
        trivia: "Annapurna I, at 8,091 m, was the first 8,000-metre peak ever climbed, in 1950." },
    { slug: "prayer-flags", ar: 1.7769, src: "images/full/02-prayer-flags.webp", thumb: "images/thumb/02-prayer-flags.webp", title: "Prayer Flags", place: "Alpine Home, Manang", date: "May 2026", alt: "Colourful guesthouses and prayer flags beneath a snowy mountain",
        story: ["Alpine Home is a well-known homestay in Manang, and we stayed there for two days. The sky was cloudy and overcast when we arrived, and we kept waiting for it to clear, but it didn’t. We still had hope, and that evening it finally turned super clear. I managed to take this picture, one of my bucket-list shots.", "Manang sits at about 3,500 m, in the dry rain shadow north of the Annapurna range. Its culture is Tibetan Buddhist, and flags, mani walls and prayer wheels line almost every path."],
        facts: [["Place", "Alpine Home, Manang"], ["Altitude", "About 3,500 m"], ["Stayed", "Two days"]],
        trivia: "The five flag colours stand for the elements: blue for sky, white for air, red for fire, green for water and yellow for earth. The wind is said to carry the prayers outward." },
    { slug: "blue-lake", ar: 1.7769, src: "images/full/03-blue-lake.webp", thumb: "images/thumb/03-blue-lake.webp", title: "Blue Lake", place: "Manang", date: "May 2026", alt: "A turquoise lake with a stone house and snow-capped peaks",
        story: ["All the way up to Manang we were hyped about how beautiful it was, and I thought we had already seen the peak of that beauty. Then we reached this lake, and it took the beauty somewhere else entirely.", "Cold meltwater lakes around Manang glow turquoise in the high sun, because fine glacial “rock flour” in the water scatters blue-green light. Behind the lake, the eroded cliffs are typical of the Manang valley’s dry, high-desert landscape, shaped by wind and ice."],
        facts: [["Place", "Blue Lake, Manang"], ["Altitude", "About 3,500 m"], ["Colour source", "Glacial rock flour"]],
        trivia: "Manang lies in the rain shadow of the Annapurna range, so it is far drier than the green valleys on the southern side of the same mountains." },
    { slug: "green-lake", ar: 1.7769, src: "images/full/04-green-lake.webp", thumb: "images/thumb/04-green-lake.webp", title: "Green Lake", place: "Manang", date: "May 2026", alt: "A misty green lake with colourful huts below forested mountains",
        story: ["Same valley, a different mood. After the bright turquoise of Blue Lake, this one is all low cloud, still water and deep green, with a few colourful huts along the shore.", "Lakes around Manang change colour with the light, the depth and what is dissolved in the water, so the same lake can look different an hour later."],
        facts: [["Place", "Manang"], ["Season", "May, before the monsoon"], ["Mood", "Mist and low cloud"]],
        trivia: "Spring (March to May) and autumn (October to November) are the two classic trekking seasons in Nepal, before and after the monsoon." },
    { slug: "monastery-dusk", ar: 1.7769, src: "images/full/05-monastery-dusk.webp", thumb: "images/thumb/05-monastery-dusk.webp", title: "Monastery at Dusk", place: "Yak Kharka", date: "May 2026", alt: "A monastery roof against orange clouds and snow mountains",
        story: ["I took this on the way to Tilicho Base Camp, at Yak Kharka. The trail was steep and narrow, and the wind was fierce. We stopped at the monastery to refill our water bottles, and the view stopped me too: the Annapurna range behind it, wrapped in cloud and glowing with colour. Another bucket-list shot.", "Kharka means pasture in Nepali, and Yak Kharka is a “yak pasture”, a name for high grazing places in the Himalaya. Walkers pass chortens and mani walls on the trail, and the custom is to keep them on your right, passing clockwise."],
        facts: [["Place", "Yak Kharka"], ["Route", "On the way to Tilicho Base Camp"], ["Tradition", "Tibetan Buddhism"]],
        trivia: "A prayer wheel holds rolled mantras, and one clockwise turn is believed to count as reciting them all." },
    { slug: "lakhey-dance", ar: 1.4901, src: "images/full/06-lakhey-dance.webp", thumb: "images/thumb/06-lakhey-dance.webp", title: "Lakhey Dance", place: "Nepal", date: "September 2023", alt: "A masked Lakhey dancer performing in a courtyard with a basketball hoop while children watch",
        story: ["This was shot at a school where Yuwa Khala, a local band, had been called to perform the Lakhey dance, and I was invited to photograph it. The courtyard was packed and the atmosphere was electric. Shooting among so many excited little kids was a real experience, and I enjoyed that day so much.", "Lakhey is a beloved figure in the Newar culture of the Kathmandu Valley. In legend he is a demon turned guardian, and his wild dance to drums and cymbals is believed to drive away evil spirits, which is why crowds gather wherever he appears, especially at festivals such as Indra Jatra."],
        facts: [["Place", "A school in Nepal"], ["Performed by", "Yuwa Khala, a local band"], ["Culture", "Newar, Kathmandu Valley"]],
        trivia: "Indra Jatra in Kathmandu includes the chariot procession of the Kumari, the living goddess." },
    { slug: "taj-mahal", ar: 1.0, src: "images/full/07-taj-mahal.webp", thumb: "images/thumb/07-taj-mahal.webp", title: "Taj Mahal", place: "Agra", date: "June 2025", alt: "Black and white view of the Taj Mahal and its reflecting pool",
        story: ["The Taj Mahal is one of the Seven Wonders of the World, and I never planned to see it. The trip to Agra came together suddenly and unexpectedly, so standing in front of it felt even bigger.", "The Mughal emperor Shah Jahan commissioned it in memory of his wife Mumtaz Mahal. The main mausoleum was finished around 1648 and the full complex around 1653."],
        facts: [["Place", "Agra, Uttar Pradesh"], ["Built", "c. 1632–1653"], ["Status", "UNESCO World Heritage Site, 1983"]],
        trivia: "The four minarets tilt slightly outward, a design often said to keep them from falling onto the tomb in an earthquake." },
    { slug: "ganga-aarti", ar: 1.5, src: "images/full/08-ganga-aarti.webp", thumb: "images/thumb/08-ganga-aarti.webp", title: "Ganga Aarti", place: "Varanasi", date: "June 2025", alt: "A priest lifting a lamp during the evening Ganga aarti",
        story: ["At dusk on the ghats of Varanasi, priests lift heavy brass lamps and swirl incense in front of the river while crowds press in behind them.", "Ganga Aarti is a daily fire ritual of thanks to the Ganges, which is sacred in Hinduism. Varanasi is often described as one of the world’s oldest continuously inhabited cities."],
        facts: [["Place", "Varanasi, Uttar Pradesh"], ["Ritual", "Ganga Aarti, every evening"], ["River", "The Ganges (Ganga)"]],
        trivia: "Varanasi is also called Kashi, the city of light, and is sacred to Shiva." },
    { slug: "the-sadhu", ar: 1.5, src: "images/full/09-the-sadhu.webp", thumb: "images/thumb/09-the-sadhu.webp", title: "The Sadhu", place: "Varanasi", date: "June 2025", alt: "A sadhu with long hair and beard exhaling smoke",
        story: ["A sadhu exhales a cloud of smoke on the ghats at dusk, while the soft lights of the riverfront melt into blur behind him.", "Sadhus are Hindu holy men who renounce ordinary life to focus on spiritual practice. Varanasi draws many of them, because it is one of Hinduism’s holiest cities."],
        facts: [["Place", "Varanasi"], ["Who", "A sadhu, a Hindu renunciant"], ["Light", "Blue hour on the ghats"]],
        trivia: "Sadhus often wear orange or saffron, a colour linked to renunciation." },
    { slug: "land-of-gods", ar: 1.6043, src: "images/full/10-land-of-gods.webp", thumb: "images/thumb/10-land-of-gods.webp", title: "Land of Gods", place: "Varanasi", date: "June 2025", alt: "A sadhu with a white and red painted face, with the word Varanasi across the photo",
        story: ["A sadhu with a face painted white and red looks straight into the camera. “Varanasi, The Land of Gods” is written across the frame.", "Marks on a sadhu’s forehead, called tilak, signal devotion and often show which tradition he follows. Varanasi, also called Kashi, is considered Shiva’s city."],
        facts: [["Place", "Varanasi"], ["Markings", "Tilak, sacred paint"], ["Also known as", "Kashi, Banaras"]],
        trivia: "Many Hindus believe that dying in Varanasi frees the soul from the cycle of rebirth." },
    { slug: "golden-paddy", ar: 1.7769, src: "images/full/11-golden-paddy.webp", thumb: "images/thumb/11-golden-paddy.webp", title: "Golden Paddy", place: "Nepal", date: "July 2022", alt: "A woman planting rice in a flooded field at golden hour",
        story: ["A woman bends into a flooded field at sunset, gathering rice seedlings. The water and the low sun turn everything gold.", "Rice is Nepal’s most important crop. Seedlings are first grown in a nursery bed, then pulled and replanted by hand in flooded fields during the monsoon."],
        facts: [["Place", "Nepal"], ["Season", "July, monsoon planting"], ["Crop", "Rice (dhan)"]],
        trivia: "Nepal marks Asar 15, around late June, as National Paddy Day, when farmers plant rice with songs and play in the mud." },
    { slug: "wings", ar: 1.5, src: "images/full/12-wings.webp", thumb: "images/thumb/12-wings.webp", title: "Wings", place: "Close-up", date: "November 2022", alt: "An orange butterfly resting on a small white flower",
        story: ["A butterfly rests on a tiny white flower, its orange wings lit from behind against a soft green blur.", "It looks like a plain tiger (Danaus chrysippus), one of the most widespread butterflies in Asia and Africa."],
        facts: [["Subject", "Probably a plain tiger butterfly"], ["Habitat", "Fields, gardens and roadsides"], ["Shot", "November 2022"]],
        trivia: "Butterflies taste with their feet: sensors there tell them whether a leaf is a good place to lay eggs." },
];
const T = [
    { name: "Annapurna Circuit", place: "Nepal", done: true },
    { name: "Manaslu Circuit", place: "Nepal", done: false },
    { name: "Kanchenjunga Base Camp", place: "Nepal", done: false },
    { name: "Everest Base Camp", place: "Nepal", done: false },
    { name: "Rara Lake", place: "Nepal", done: false },
    { name: "Shey Phoksundo", place: "Nepal", done: false },
    { name: "Api Base Camp", place: "Nepal", done: false },
    { name: "Patagonia", place: "Chile & Argentina", done: false },
    { name: "Dolomites", place: "Italy", done: false },
    { name: "Karakoram Range", place: "Asia", done: false },
];
const MAIL = "namannart@gmail.com";
const SIZES = ["A4", "A3", "A2"];
const PRINT_SLUGS = ["star-trails", "prayer-flags", "blue-lake", "taj-mahal", "ganga-aarti", "golden-paddy"];
const PRESETS = [
    { name: "Annapurna Gold", slug: "prayer-flags", blurb: "Warm oranges and deep shadows, built around the Prayer Flags photograph.", swatches: ["#222823", "#854c2e", "#b2784f", "#ebaa74", "#facfa9"] },
    { name: "Manang Blue", slug: "blue-lake", blurb: "Cool glacial teals and clean skies, built around the Blue Lake photograph.", swatches: ["#1b2626", "#34514e", "#6f8474", "#90c0d3", "#bdd2d9"] },
    { name: "Ghat Dusk", slug: "ganga-aarti", blurb: "Smoky reds and dark blacks, built around the Ganga Aarti photograph.", swatches: ["#0a0b11", "#160e13", "#300f14", "#472621", "#977e67"] },
    { name: "Silver Agra", slug: "taj-mahal", blurb: "Soft, grainy monochrome, built around the Taj Mahal photograph.", swatches: ["#050505", "#626262", "#b5b5b5", "#d4d4d4", "#dddddd"] },
];
const STAMPS = [
    { place: "Annapurna Circuit", country: "Nepal", date: "May 2026", r: -8, shape: "round" },
    { place: "National Geographic", country: "Pending", date: "Someday", r: 4, shape: "pending" },
];
/* approximate elevations along the Annapurna Circuit */
const STOPS = [
    { name: "Besisahar", elev: 760, key: true }, { name: "Dharapani", elev: 1860 }, { name: "Chame", elev: 2670 }, { name: "Pisang", elev: 3185 },
    { name: "Manang", elev: 3540, key: true, photos: ["prayer-flags", "blue-lake", "green-lake"] }, { name: "Yak Kharka", elev: 4020, photos: ["monastery-dusk"] }, { name: "Thorong Phedi", elev: 4450 },
    { name: "Thorong La", elev: 5416, key: true }, { name: "Muktinath", elev: 3760 }, { name: "Jomsom", elev: 2720 },
];
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const pad = (n) => String(n).padStart(2, "0");
const make = (tag, cls, html = "") => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };
const jump = (y) => { const d = document.documentElement; d.style.scrollBehavior = "auto"; window.scrollTo(0, y); d.style.scrollBehavior = ""; };
const SITE_TITLE = "Naman Shah — Travel Photographer";
/* tiny sleeping cat and its dreams */
const CAT = `<svg viewBox="0 0 160 90" role="img" aria-label="A sleeping cat"><g class="body" fill="currentColor"><ellipse cx="75" cy="62" rx="58" ry="24"/><circle cx="125" cy="58" r="20"/><path d="M110 44l4-18 14 12zM128 40l12-14 6 18z"/><path d="M22 66c-24 0-24 20 4 20h22" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/></g><path class="eyes-shut" d="M115 58q5 5 10 0M130 58q5 5 10 0" stroke="var(--bg)" stroke-width="2" fill="none" stroke-linecap="round"/><g class="eyes-open" fill="var(--bg)"><circle cx="120" cy="57" r="3"/><circle cx="135" cy="57" r="3"/></g><ellipse class="yawn" cx="127" cy="69" rx="4" ry="4" fill="var(--bg)"/></svg>`;
const DREAMS = {
    mountain: `<svg viewBox="0 0 170 100" aria-label="A dream of snowy mountains"><g fill="currentColor"><circle class="st2" cx="22" cy="18" r="1.6"/><circle class="st2" cx="150" cy="14" r="1.6" style="animation-delay:1s"/><circle cx="128" cy="26" r="8" opacity=".5"/><path d="M80 100L125 52 170 100z" opacity=".55"/><path d="M10 100L70 22 130 100z"/></g><g fill="var(--bg)"><path d="M70 22L59 40 66 36 71 43 77 36 82 40z"/><path d="M125 52L116 64 122 61 126 66 132 60 134 64z"/></g><g class="cl" fill="var(--bg)" stroke="currentColor" stroke-opacity=".35"><ellipse cx="24" cy="44" rx="17" ry="5"/><ellipse cx="36" cy="40" rx="10" ry="5"/></g></svg>`,
    camera: `<svg viewBox="0 0 170 100" aria-label="A dream of a camera"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><rect x="46" y="36" width="78" height="48" rx="8"/><circle cx="85" cy="60" r="15"/><path d="M62 36l6-10h32l6 10"/></g><circle cx="85" cy="60" r="6" fill="currentColor" opacity=".4"/><g stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path class="st2" d="M138 30l5-8M146 40l9-3M30 34l-6-6"/><path class="st2" d="M144 66l8 3M26 54l-9-1" style="animation-delay:1.2s"/></g></svg>`,
};
function mountDreams() {
    $$("[data-dream]").forEach((el) => {
        const kind = el.dataset.dream;
        const cap = el.dataset.caption ? `<span class="cap2">${el.dataset.caption}</span>` : "";
        el.innerHTML = `<div class="bubble">${DREAMS[kind]}</div><i class="dt d1"></i><i class="dt d2"></i><div class="cat"><span class="z">z</span><span class="z">z</span><span class="z">Z</span>${CAT}</div>${cap}`;
        el.setAttribute("role", "button");
        el.tabIndex = 0;
        el.title = "Tap the cat";
        let busy = false;
        const wake = () => {
            if (busy)
                return;
            busy = true;
            el.classList.add("awake");
            setTimeout(() => { el.classList.remove("awake"); el.classList.add("back"); setTimeout(() => { el.classList.remove("back"); busy = false; }, 700); }, 3000);
        };
        el.addEventListener("click", wake);
        el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            wake();
        } });
    });
}
/* full-screen viewer */
let cur = 0;
const lb = $("#lb"), li = $("#li");
/* pinch, double-tap and wheel zoom in the full-screen viewer */
const Z = { s: 1, x: 0, y: 0 };
const applyZ = () => { li.style.transform = Z.s === 1 && !Z.x && !Z.y ? "" : `translate(${Z.x}px,${Z.y}px) scale(${Z.s})`; };
const clampZ = () => {
    const st = li.parentElement;
    const mx = Math.max(0, (li.offsetWidth * Z.s - st.clientWidth) / 2), my = Math.max(0, (li.offsetHeight * Z.s - st.clientHeight) / 2);
    Z.x = Math.min(mx, Math.max(-mx, Z.x));
    Z.y = Math.min(my, Math.max(-my, Z.y));
};
const zoomAt = (target, cx, cy) => {
    const ns = Math.min(5, Math.max(1, target)), r = li.getBoundingClientRect();
    const bx = r.left + r.width / 2 - Z.x, by = r.top + r.height / 2 - Z.y, k = ns / Z.s;
    Z.x = cx - bx - (cx - bx - Z.x) * k;
    Z.y = cy - by - (cy - by - Z.y) * k;
    Z.s = ns;
    if (ns === 1) {
        Z.x = 0;
        Z.y = 0;
    }
    clampZ();
    applyZ();
};
function show(i) {
    Z.s = 1;
    Z.x = 0;
    Z.y = 0;
    applyZ();
    cur = (i + P.length) % P.length;
    const p = P[cur];
    li.src = p.src;
    li.alt = p.alt;
    $("#lcount").textContent = `${pad(cur + 1)} / ${pad(P.length)}`;
    $("#lcap").textContent = `${p.title} · ${p.place} · ${p.date}`;
    li.style.animation = "none";
    void li.offsetWidth;
    li.style.animation = "";
}
function openBox(i) {
    const f = $("#flash");
    f.classList.remove("go");
    void f.offsetWidth;
    f.classList.add("go");
    show(i);
    lb.classList.add("on");
    document.body.style.overflow = "hidden";
}
function closeBox() { lb.classList.remove("on"); document.body.style.overflow = ""; }
function setupLightbox() {
    $("#lx").onclick = closeBox;
    $("#lp").onclick = () => show(cur - 1);
    $("#lnx").onclick = () => show(cur + 1);
    document.addEventListener("keydown", (e) => {
        if (!lb.classList.contains("on"))
            return;
        if (e.key === "Escape")
            closeBox();
        if (e.key === "ArrowLeft")
            show(cur - 1);
        if (e.key === "ArrowRight")
            show(cur + 1);
    });
}
function setupZoom() {
    const pts = new Map();
    let d0 = 0, s0 = 1, moved = 0, pinched = false;
    let start = { x: 0, y: 0 }, last = { t: 0, x: 0, y: 0 };
    li.addEventListener("pointerdown", (e) => {
        li.setPointerCapture(e.pointerId);
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pts.size === 1) {
            pinched = false;
            moved = 0;
            start = { x: e.clientX, y: e.clientY };
        }
        if (pts.size === 2) {
            const [a, b] = [...pts.values()];
            d0 = Math.hypot(a.x - b.x, a.y - b.y);
            s0 = Z.s;
            pinched = true;
        }
    });
    li.addEventListener("pointermove", (e) => {
        const p = pts.get(e.pointerId);
        if (!p)
            return;
        const dx = e.clientX - p.x, dy = e.clientY - p.y;
        p.x = e.clientX;
        p.y = e.clientY;
        moved += Math.abs(dx) + Math.abs(dy);
        if (pts.size === 2) {
            const [a, b] = [...pts.values()];
            zoomAt((s0 * Math.hypot(a.x - b.x, a.y - b.y)) / d0, (a.x + b.x) / 2, (a.y + b.y) / 2);
        }
        else if (Z.s > 1) {
            Z.x += dx;
            Z.y += dy;
            clampZ();
            applyZ();
        }
    });
    const up = (e) => {
        if (!pts.has(e.pointerId))
            return;
        pts.delete(e.pointerId);
        if (pts.size || pinched)
            return;
        const dx = e.clientX - start.x, dy = e.clientY - start.y, now = performance.now();
        if (Z.s === 1 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
            show(cur + (dx < 0 ? 1 : -1));
            return;
        }
        if (Z.s === 1 && dy > 110 && dy > Math.abs(dx)) {
            closeBox();
            return;
        }
        if (moved < 10) {
            if (now - last.t < 300 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 40) {
                li.style.transition = "transform .25s ease-out";
                zoomAt(Z.s > 1 ? 1 : 2.6, e.clientX, e.clientY);
                setTimeout(() => { li.style.transition = ""; }, 280);
                last = { t: 0, x: 0, y: 0 };
            }
            else
                last = { t: now, x: e.clientX, y: e.clientY };
        }
    };
    li.addEventListener("pointerup", up);
    li.addEventListener("pointercancel", up);
    li.addEventListener("wheel", (e) => { e.preventDefault(); zoomAt(Z.s * Math.exp(-e.deltaY * 0.0022), e.clientX, e.clientY); }, { passive: false });
}
function setupStory() {
    const box = $("#story"), img = $("#simg"), bars = $("#sbars"), cap = $("#scap");
    let idx = 0;
    bars.innerHTML = P.map(() => "<i><u></u></i>").join("");
    const segs = Array.from(bars.children);
    const paint = () => {
        segs.forEach((sg, i) => { sg.classList.toggle("done", i < idx); sg.classList.remove("run"); });
        void bars.offsetWidth;
        segs[idx].classList.add("run");
        const p = P[idx];
        img.src = p.src;
        img.alt = p.alt;
        img.style.animation = "none";
        void img.offsetWidth;
        img.style.animation = "";
        cap.innerHTML = `<b>${p.title}</b><span>${p.place} · ${p.date}</span><a href="#photo-${p.slug}">Read the story →</a>`;
        cap.querySelector("a").onclick = close;
        if (P[idx + 1])
            new Image().src = P[idx + 1].src;
    };
    function close() { box.classList.remove("on", "hold"); document.body.style.overflow = ""; }
    const step = (dir) => {
        const n = idx + dir;
        if (n >= P.length) {
            close();
            return;
        }
        idx = Math.max(0, n);
        paint();
    };
    $("#play").onclick = () => { idx = 0; box.classList.add("on"); document.body.style.overflow = "hidden"; paint(); };
    $("#sx").onclick = close;
    box.addEventListener("animationend", (e) => { if (e.target.tagName === "U")
        step(1); });
    $$(".zone").forEach((z) => {
        let t0 = 0, y0 = 0;
        const dir = Number(z.dataset.d);
        z.addEventListener("pointerdown", (e) => { t0 = performance.now(); y0 = e.clientY; box.classList.add("hold"); });
        z.addEventListener("pointerup", (e) => {
            box.classList.remove("hold");
            if (e.clientY - y0 > 140) {
                close();
                return;
            }
            if (performance.now() - t0 < 250 && Math.abs(e.clientY - y0) < 30)
                step(dir);
        });
        z.addEventListener("pointercancel", () => box.classList.remove("hold"));
        z.addEventListener("pointerleave", () => box.classList.remove("hold"));
    });
    document.addEventListener("keydown", (e) => {
        if (!box.classList.contains("on"))
            return;
        if (e.key === "Escape")
            close();
        if (e.key === "ArrowRight")
            step(1);
        if (e.key === "ArrowLeft")
            step(-1);
    });
}
/* home: list and grid link to each photo's own page */
function buildWork() {
    const rows = $("#rows"), peek = $("#peek");
    $("#count").textContent = `${P.length} photographs`;
    P.forEach((p, i) => {
        const r = make("a", "row", `<span>${pad(i + 1)}</span><span>${p.title}</span><span>${p.place}</span><span>${p.date.split(" ").pop()}</span>`);
        r.href = `#photo-${p.slug}`;
        r.style.setProperty("--g", `url("${p.thumb}")`);
        r.style.setProperty("--ar", String(p.ar));
        r.onmouseenter = () => { peek.style.backgroundImage = `url("${p.thumb}")`; peek.classList.add("on"); };
        r.onmouseleave = () => peek.classList.remove("on");
        r.onmousemove = (e) => { peek.style.left = e.clientX + "px"; peek.style.top = e.clientY + "px"; };
        r.onclick = (e) => { e.preventDefault(); void go(p.slug, peek.classList.contains("on") ? peek : null); };
        rows.appendChild(r);
    });
    const rowEls = $$(".row"), mw = $("#more-work");
    let all = false;
    const label = () => (all ? "Show fewer ↑" : `Show all ${P.length} photographs ↓`);
    rowEls.forEach((r, i) => { if (i >= 6)
        r.hidden = true; });
    mw.textContent = label();
    mw.onclick = () => { all = !all; rowEls.forEach((r, i) => { if (i >= 6)
        r.hidden = !all; }); mw.textContent = label(); };
}
/* photo page */
function renderDetail(i) {
    const n = P.length, p = P[i];
    cur = i;
    $("#dnum").textContent = `${pad(i + 1)} / ${pad(n)}`;
    $("#dtitle").textContent = p.title;
    $("#dmeta").innerHTML = `<span>${p.place}</span><span>${p.date}</span>`;
    const img = $("#dimg");
    img.src = p.src;
    img.alt = p.alt;
    img.onclick = () => openBox(i);
    $("#dstory").innerHTML = `<p>${p.story[0]}</p><p>${p.story[1]}</p>`;
    $("#dfacts").innerHTML = p.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    $("#dtrivia").textContent = p.trivia;
    const pr = P[(i - 1 + n) % n], nx = P[(i + 1) % n];
    const a = $("#dprev"), b = $("#dnext");
    a.href = `#photo-${pr.slug}`;
    a.innerHTML = `<small>← Previous</small><span>${pr.title}</span>`;
    b.href = `#photo-${nx.slug}`;
    b.innerHTML = `<small>Next →</small><span>${nx.title}</span>`;
    document.title = `${p.title} — Naman Shah`;
}
let current = null;
function route() {
    const h = location.hash.slice(1);
    if (h === current)
        return;
    current = h;
    const home = $("#home"), detail = $("#detail");
    const idx = P.findIndex((p) => `photo-${p.slug}` === h);
    if (idx >= 0) {
        renderDetail(idx);
        home.hidden = true;
        detail.hidden = false;
        jump(0);
    }
    else {
        const wasDetail = !detail.hidden;
        detail.hidden = true;
        home.hidden = false;
        document.title = SITE_TITLE;
        const target = h ? document.getElementById(h) : null;
        if (target)
            requestAnimationFrame(() => target.scrollIntoView());
        else if (wasDetail)
            jump(0);
    }
}
async function go(slug, source) {
    const hash = `photo-${slug}`;
    const start = document.startViewTransition;
    if (!start || matchMedia("(prefers-reduced-motion:reduce)").matches) {
        location.hash = hash;
        return;
    }
    try {
        const im = new Image();
        im.src = bySlug(slug).src;
        await im.decode();
    }
    catch { /* carry on */ }
    source === null || source === void 0 ? void 0 : source.style.setProperty("view-transition-name", "hero-photo");
    const vt = start.call(document, () => {
        location.hash = hash;
        route();
        $("#peek").classList.remove("on");
        $("#dimg").style.setProperty("view-transition-name", "hero-photo");
    });
    vt.finished.finally(() => { source === null || source === void 0 ? void 0 : source.style.removeProperty("view-transition-name"); $("#dimg").style.removeProperty("view-transition-name"); });
}
/* trail profile of the Annapurna Circuit */
let gen = 0;
function buildTrail() {
    const my = ++gen;
    const mobile = matchMedia("(max-width:700px)").matches;
    const base = mobile ? 470 : 250, top = 50, F = mobile ? 26 : 13, n = STOPS.length, vbH = base + F * 2.8;
    const X = (i) => 50 + (i * 900) / (n - 1);
    const Y = (e) => base - (e * (base - top)) / 5500;
    const line = "M" + STOPS.map((s, i) => `${X(i).toFixed(1)} ${Y(s.elev).toFixed(1)}`).join(" L");
    const svg = $("#tsvg");
    svg.setAttribute("viewBox", `0 0 1000 ${vbH}`);
    const parts = [`<path class="area" d="${line} L950 ${base} L50 ${base} Z"/>`, `<path class="ln" d="${line}"/>`];
    STOPS.forEach((s, i) => {
        const x = X(i), y = Y(s.elev), nk = s.key ? "" : " nk", an = i === 0 ? "start" : i === n - 1 ? "end" : "middle";
        parts.push(`<line class="tk" x1="${x}" y1="${y}" x2="${x}" y2="${base}"/><circle class="pt" cx="${x}" cy="${y}" r="${mobile ? 6 : 3.5}"/>`);
        parts.push(`<text class="${nk.trim()}" x="${x}" y="${base + F * 1.9}" font-size="${F}" text-anchor="${an}">${s.name.toUpperCase()}</text>`);
        parts.push(`<text class="el${nk}" x="${x}" y="${y - F * 0.9}" font-size="${F}" text-anchor="${an}">${s.elev.toLocaleString("en-US")} M</text>`);
        if (s.name === "Manang")
            parts.push(`<circle class="spot" cx="${x}" cy="${y}" r="${mobile ? 16 : 10}"/><circle class="hit" cx="${x}" cy="${y}" r="${mobile ? 30 : 22}"/>`);
    });
    parts.push(`<circle id="hk" cx="${X(0)}" cy="${Y(STOPS[0].elev)}" r="${mobile ? 9 : 5}"/>`);
    svg.innerHTML = parts.join("");
    const pop = $("#tpop");
    pop.classList.remove("on");
    svg.querySelectorAll(".spot,.hit").forEach((el) => el.addEventListener("click", () => { location.hash = "photo-prayer-flags"; }));
    const path = svg.querySelector(".ln");
    const hk = svg.querySelector("#hk"), alt = $("#alt");
    let len = 2000;
    try {
        len = path.getTotalLength();
    }
    catch { /* hidden while measuring */ }
    path.style.strokeDasharray = String(len);
    path.style.strokeDashoffset = String(len);
    const lens = [];
    let acc = 0;
    STOPS.forEach((s, i) => { if (i)
        acc += Math.hypot(X(i) - X(i - 1), Y(s.elev) - Y(STOPS[i - 1].elev)); lens.push(acc); });
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const D = 18000, GAP = 2500;
    let prog = 0, hold = 0, lastTs = 0, cycle = 0, hideAt = 0, userUntil = 0, ready = false, dragging = false, popIdx = -1, ucycle = 0;
    const fired = new Set();
    const posOf = (i) => (lens[i] / acc) * len;
    const render = (p) => {
        const pt = path.getPointAtLength(p * len);
        hk.setAttribute("cx", String(pt.x));
        hk.setAttribute("cy", String(pt.y));
        alt.textContent = (Math.round((((base - pt.y) * 5500) / (base - top)) / 10) * 10).toLocaleString("en-US");
    };
    const showPop = (i, cyc) => {
        const s = STOPS[i], list = s.photos, p = bySlug(list[cyc % list.length]);
        pop.href = `#photo-${p.slug}`;
        pop.style.left = X(i) / 10 + "%";
        pop.style.top = (Y(s.elev) / vbH) * 100 + "%";
        pop.innerHTML = `<img src="${p.thumb}" alt=""><span>${p.title} · ${p.place}</span>`;
        pop.classList.add("on");
    };
    const locate = (clientX) => {
        const r = svg.getBoundingClientRect(), sx = ((clientX - r.left) / r.width) * 1000;
        let lo = 0, hi = len;
        for (let k = 0; k < 22; k++) {
            const mid = (lo + hi) / 2;
            if (path.getPointAtLength(mid).x < sx)
                lo = mid;
            else
                hi = mid;
        }
        return lo / len;
    };
    const userPop = (p) => {
        const L = p * len, idx = STOPS.findIndex((s, i) => !!s.photos && Math.abs(L - posOf(i)) < len * 0.025);
        if (idx !== popIdx) {
            popIdx = idx;
            if (idx >= 0)
                showPop(idx, ucycle++);
            else
                pop.classList.remove("on");
        }
    };
    const auto = (ts) => {
        if (my !== gen)
            return;
        const dt = lastTs ? Math.min(64, ts - lastTs) : 0;
        lastTs = ts;
        if (ts >= userUntil) {
            if (hold > 0) {
                hold -= dt;
                if (hold <= 0) {
                    hold = 0;
                    prog = 0;
                    fired.clear();
                    cycle++;
                }
            }
            else {
                prog += dt / D;
                if (prog >= 1) {
                    prog = 1;
                    hold = GAP;
                }
            }
            const L = prog * len;
            STOPS.forEach((s, i) => { if (s.photos && !fired.has(i) && L >= posOf(i)) {
                fired.add(i);
                showPop(i, cycle);
                hideAt = ts + 3300;
            } });
            if (hideAt && ts > hideAt) {
                pop.classList.remove("on");
                hideAt = 0;
            }
            render(prog);
        }
        requestAnimationFrame(auto);
    };
    svg.addEventListener("pointerdown", (e) => {
        if (!ready || e.target.closest(".hit,.spot"))
            return;
        dragging = true;
        userUntil = Infinity;
        hideAt = 0;
        svg.setPointerCapture(e.pointerId);
        prog = locate(e.clientX);
        render(prog);
        userPop(prog);
    });
    svg.addEventListener("pointermove", (e) => {
        if (!dragging)
            return;
        prog = locate(e.clientX);
        render(prog);
        userPop(prog);
    });
    const end = () => {
        if (!dragging)
            return;
        dragging = false;
        userUntil = performance.now() + 4500;
        fired.clear();
        STOPS.forEach((s, i) => { if (prog * len >= posOf(i))
            fired.add(i); });
        setTimeout(() => { if (!dragging) {
            pop.classList.remove("on");
            popIdx = -1;
        } }, 2500);
    };
    svg.addEventListener("pointerup", end);
    svg.addEventListener("pointercancel", end);
    const run = () => {
        path.style.transition = "stroke-dashoffset 2.6s cubic-bezier(.6,0,.2,1)";
        path.style.strokeDashoffset = "0";
        setTimeout(() => { ready = true; if (!reduce)
            requestAnimationFrame(auto); }, 2600);
    };
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) {
        o.disconnect();
        run();
    } }, { threshold: 0.3 }).observe(svg);
}
function buildPassport() {
    $("#mrz").textContent = ["P<NPLSHAH<<NAMAN", "2026<<<<NPL<TRAVEL<PHOTOGRAPHER"].map((l) => l.padEnd(44, "<")).join("\n");
    $("#stamps").innerHTML = STAMPS.map((t, i) => `<div class="stamp ${t.shape}" style="--r:${t.r}deg;--i:${i}"><b>${t.place}</b><span>${t.country}</span><i>${t.date}</i></div>`).join("");
    const pass = $("#pass");
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) {
        pass.classList.add("stamped");
        o.disconnect();
    } }, { threshold: 0.35 }).observe(pass);
}
const mailto = (subject, body) => `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const bySlug = (slug) => P.find((p) => p.slug === slug);
function buildShop() {
    const prints = $("#prints-grid"), presets = $("#presets-grid");
    PRINT_SLUGS.forEach((slug) => {
        const p = bySlug(slug);
        let size = SIZES[0];
        const card = make("article", "pc", `<a class="im" href="#photo-${p.slug}"><img src="${p.thumb}" alt="${p.alt}" loading="lazy" decoding="async"></a><div class="pm"><h3>${p.title}</h3><span>${p.place} · ${p.date.split(" ").pop()}</span></div><div class="sizes"></div>`);
        card.querySelector(".im").onclick = (e) => { e.preventDefault(); void go(p.slug, card.querySelector("img")); };
        const buy = make("a", "buy", "Enquire about this print →");
        const link = () => { buy.href = mailto(`Print enquiry: ${p.title} (${size})`, `Hi Naman, I’d like to order the print “${p.title}” (${p.place}, ${p.date}) in size ${size}.`); };
        const box = card.querySelector(".sizes");
        SIZES.forEach((z, i) => {
            const b = make("button", i === 0 ? "on" : "", z);
            b.onclick = () => { size = z; box.querySelectorAll("button").forEach((x) => x.classList.remove("on")); b.classList.add("on"); link(); };
            box.appendChild(b);
        });
        link();
        card.appendChild(buy);
        prints.appendChild(card);
    });
    PRESETS.forEach((pr) => {
        const p = bySlug(pr.slug);
        const card = make("article", "pc", `<a class="im" href="#photo-${p.slug}"><img src="${p.thumb}" alt="${p.alt}" loading="lazy" decoding="async"></a><div class="sw">${pr.swatches.map((c) => `<i style="background:${c}"></i>`).join("")}</div><div class="pm"><h3>${pr.name}</h3></div><p>${pr.blurb}</p>`);
        card.querySelector(".im").onclick = (e) => { e.preventDefault(); void go(p.slug, card.querySelector("img")); };
        const buy = make("a", "buy", `Get ${pr.name} →`);
        buy.href = mailto(`Preset enquiry: ${pr.name}`, `Hi Naman, I’m interested in the ${pr.name} preset pack.`);
        card.appendChild(buy);
        presets.appendChild(card);
    });
    const cards = Array.from(prints.children), more = $("#more-prints"), note = $("#shopnote");
    let open = false;
    const mlabel = () => (open ? "Show fewer ↑" : `See all ${cards.length} prints ↓`);
    cards.forEach((c, i) => { if (i >= 3)
        c.hidden = true; });
    more.textContent = mlabel();
    more.onclick = () => { open = !open; cards.forEach((c, i) => { if (i >= 3)
        c.hidden = !open; }); more.textContent = mlabel(); };
    const NOTES = { prints: "Pick a size, then send an enquiry. I’ll reply with price, paper options and shipping.", presets: "Each pack is built around the way one of these places looked through my lens." };
    const tabs = $$("[data-tab]");
    tabs.forEach((b) => {
        b.onclick = () => {
            const t = b.dataset.tab;
            tabs.forEach((x) => x.classList.toggle("on", x === b));
            prints.hidden = t !== "prints";
            presets.hidden = t !== "presets";
            more.hidden = t !== "prints";
            note.textContent = NOTES[t];
        };
    });
    presets.hidden = true;
    note.textContent = NOTES.prints;
}
function buildTreks() {
    const list = $("#trek");
    const count = () => { $("#tk").textContent = `${list.querySelectorAll(".done").length} / ${T.length} done`; };
    T.forEach((t) => {
        const item = make("li", t.done ? "done" : "", `<span class="bx"></span><span class="nm">${t.name}</span><span class="pl">${t.place}</span><span class="st">${t.done ? "Done" : "Someday"}</span>`);
        item.onclick = () => {
            item.classList.toggle("done");
            item.querySelector(".st").textContent = item.classList.contains("done") ? "Done" : "Someday";
            count();
        };
        list.appendChild(item);
    });
    count();
}
function setupHero() {
    const wm = $("#wm");
    wm.innerHTML = (wm.textContent || "").split("").map((c, i) => `<span class="l" style="--i:${i}">${c}</span>`).join("");
    $("#nr").onclick = () => $("#ntr").classList.toggle("on");
}
function reveal() {
    const io = new IntersectionObserver((es) => {
        es.forEach((e) => { if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
        } });
    }, { threshold: 0.12 });
    $$(".head,.statement,#pass,.pc,.grid a,.row,.trek li,.sub,.dreamer,.trail,footer .big,footer .meta").forEach((el, i) => {
        el.classList.add("rv");
        el.style.transitionDelay = (i % 5) * 70 + "ms";
        io.observe(el);
    });
}
function tilt() {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches)
        return;
    const card = $(".card");
    card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.transform = `perspective(900px) rotateX(${((0.5 - y) * 8).toFixed(2)}deg) rotateY(${((x - 0.5) * 10).toFixed(2)}deg)`;
        card.style.setProperty("--mx", (x * 100).toFixed(0) + "%");
        card.style.setProperty("--my", (y * 100).toFixed(0) + "%");
        card.classList.add("tilt");
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; card.classList.remove("tilt"); });
}
function viewfinder() {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches)
        return;
    const el = $("#vfc"), label = el.querySelector("b");
    let x = 0, y = 0, tx = 0, ty = 0, active = false, raf = 0;
    const loop = () => { x += (tx - x) * 0.25; y += (ty - y) * 0.25; el.style.transform = `translate(${x}px,${y}px)`; raf = requestAnimationFrame(loop); };
    document.addEventListener("pointermove", (e) => {
        tx = e.clientX;
        ty = e.clientY;
        const hit = e.target.closest(".row,.pc .im,#dimg");
        if (hit && !active) {
            active = true;
            x = tx;
            y = ty;
            el.classList.add("on");
            document.body.classList.add("vf-active");
            raf = requestAnimationFrame(loop);
        }
        if (!hit && active) {
            active = false;
            el.classList.remove("on");
            document.body.classList.remove("vf-active");
            cancelAnimationFrame(raf);
        }
        if (hit)
            label.textContent = hit.matches("#dimg") ? "FULL SCREEN" : "VIEW";
    });
}
function preloader() {
    const pre = $("#pre"), pn = $("#pn"), bar = $("#pbar");
    let fin = false;
    const done = () => {
        if (fin)
            return;
        fin = true;
        document.body.classList.add("ready");
        pre.classList.add("out");
        document.body.style.overflow = "";
        setTimeout(() => { pre.style.display = "none"; }, 1100);
    };
    let seen = false;
    try {
        seen = sessionStorage.getItem("seen") === "1";
    }
    catch { /* storage unavailable */ }
    if (seen || matchMedia("(prefers-reduced-motion:reduce)").matches) {
        pre.style.display = "none";
        document.body.classList.add("ready");
        return;
    }
    try {
        sessionStorage.setItem("seen", "1");
    }
    catch { /* ignore */ }
    document.body.style.overflow = "hidden";
    let t0 = 0;
    const frame = (ts) => {
        if (!t0)
            t0 = ts;
        const p = Math.min(1, (ts - t0) / 1200), n = Math.round((1 - Math.pow(1 - p, 2.2)) * 100);
        pn.textContent = String(n);
        bar.style.width = n + "%";
        if (p < 1)
            requestAnimationFrame(frame);
        else
            setTimeout(done, 250);
    };
    requestAnimationFrame(frame);
    setTimeout(done, 3500);
}
mountDreams();
buildWork();
buildTreks();
buildShop();
buildPassport();
setupLightbox();
setupZoom();
setupStory();
setupHero();
buildTrail();
reveal();
tilt();
viewfinder();
preloader();
matchMedia("(max-width:700px)").addEventListener("change", buildTrail);
window.addEventListener("hashchange", route);
route();

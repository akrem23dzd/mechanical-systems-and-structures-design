(()=>{const packedImages=null;
const factories={"components/editorial/model-viewer.tsx":function(module,exports,require){
"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelViewer = ModelViewer;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const link_1 = __importDefault(require("next/link"));
const geometry_1 = require("@/lib/projects/geometry");
const views = {
    "reducteur-a-engrenages": {
        yaw: -.38, pitch: .43, radius: 4.15, part: "les arbres",
        detail: "Le pignon jaune compte 16 dents et la roue bleue 32. Pour deux tours du pignon, la roue fait un tour en sens inverse.",
    },
    "support-mecanique": {
        yaw: -.69, pitch: .47, radius: 3.93, part: "l’axe",
        detail: "L’axe jaune traverse les deux oreilles de la chape. Retirez-le pour repérer les alésages alignés et les quatre fixations de la semelle.",
    },
    "echangeur-thermique": {
        yaw: 1.03, pitch: .37, radius: 3.65, part: "la calandre",
        detail: "La coupe laisse apparaître les tubes parallèles. Un fluide circule dans les tubes, l’autre dans la calandre, autour du faisceau.",
    },
};
function ModelViewer({ models }) {
    const [slug, select] = usePageOption("modele", models[0].slug, value => models.some(item => item.slug === value));
    const model = models.find(item => item.slug === slug) || models[0];
    return (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { role: "group", "aria-label": "Choix du mod\u00E8le", className: "model-tabs", children: models.map(item => (0, jsx_runtime_1.jsx)("button", { type: "button", "aria-pressed": item.slug === model.slug, onClick: () => select(item.slug), children: item.title }, item.slug)) }), (0, jsx_runtime_1.jsx)(Assembly, { model: model }, model.slug)] });
}
function Assembly({ model }) {
    const config = views[model.slug];
    const initial = { yaw: config.yaw, pitch: config.pitch, zoom: 1 };
    const [view, setView] = (0, react_1.useState)(initial);
    const [open, setOpen] = (0, react_1.useState)(false);
    const mesh = (0, react_1.useMemo)(() => (0, geometry_1.buildMesh)(model.slug, open), [model.slug, open]);
    const canvas = (0, react_1.useRef)(null);
    const drag = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(() => {
        const element = canvas.current;
        if (!element)
            return;
        let frame = 0;
        const schedule = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => (0, geometry_1.renderMesh)(element, mesh, view, config.radius));
        };
        const resize = typeof ResizeObserver === "function" ? new ResizeObserver(schedule) : null;
        if (resize) resize.observe(element);
        else window.addEventListener("resize", schedule);
        schedule();
        return () => {
            if (resize) resize.disconnect();
            else window.removeEventListener("resize", schedule);
            cancelAnimationFrame(frame);
        };
    }, [mesh, view, config.radius]);
    function move(dx, dy, zoom = 0) {
        setView(prev => ({ yaw: prev.yaw + dx, pitch: prev.pitch + dy,
            zoom: Math.min(2, Math.max(.6, prev.zoom + zoom)) }));
    }
    function reset() { setView(initial); setOpen(false); }
    const actions = {
        ArrowLeft: () => move(-.23, 0), ArrowRight: () => move(.23, 0),
        ArrowUp: () => move(0, -.23), ArrowDown: () => move(0, .23),
        "+": () => move(0, 0, .2), "-": () => move(0, 0, -.2), Home: reset,
    };
    return (0, jsx_runtime_1.jsxs)("div", { className: "model-grid", children: [(0, jsx_runtime_1.jsxs)("div", { className: "model-stage", children: [(0, jsx_runtime_1.jsx)("canvas", { tabIndex: 0, ref: canvas, role: "img", "aria-label": "Vue 3D interactive · " + model.title, "aria-describedby": "model-help model-description", onKeyDown: e => {
                            if (e.ctrlKey || e.altKey || e.metaKey || !Object.prototype.hasOwnProperty.call(actions, e.key))
                                return;
                            e.preventDefault();
                            actions[e.key]();
                        }, onPointerDown: e => {
                            if (e.button !== 0 || !e.isPrimary)
                                return;
                            e.currentTarget.setPointerCapture(e.pointerId);
                            drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
                        }, onLostPointerCapture: () => { drag.current = null; }, onPointerMove: e => {
                            const last = drag.current;
                            if (last?.id !== e.pointerId)
                                return;
                            move((e.clientX - last.x) * .012, (e.clientY - last.y) * .012);
                            last.x = e.clientX;
                            last.y = e.clientY;
                        }, children: "Le sch\u00E9ma PDF et la description sont disponibles sous la vue." }), (0, jsx_runtime_1.jsxs)("div", { className: "model-buttons", role: "group", "aria-label": "Commandes de la vue", children: [[["ArrowLeft", "←", "Tourner à gauche"], ["ArrowRight", "→", "Tourner à droite"],
                                ["ArrowUp", "↑", "Tourner vers le haut"], ["ArrowDown", "↓", "Tourner vers le bas"],
                                ["-", "−", "Réduire"], ["+", "+", "Agrandir"]].map(([key, icon, label]) => (0, jsx_runtime_1.jsx)("button", { type: "button", onClick: actions[key], "aria-label": label, title: label, children: icon }, key)), (0, jsx_runtime_1.jsxs)("output", { "aria-label": "Zoom", children: [Math.round(view.zoom * 100), " %"] }), (0, jsx_runtime_1.jsx)("button", { type: "button", onClick: reset, children: "R\u00E9initialiser" })] })] }), (0, jsx_runtime_1.jsxs)("section", { className: "model-notes", "aria-live": "polite", children: [(0, jsx_runtime_1.jsx)("span", { className: "resource-label", children: "D\u00E9monstration" }), (0, jsx_runtime_1.jsx)("h2", { children: model.title }), (0, jsx_runtime_1.jsx)("p", { id: "model-description", children: config.detail }), (0, jsx_runtime_1.jsxs)("button", { type: "button", onClick: () => setOpen(!open), children: [open ? "Afficher " : "Masquer ", config.part] }), (0, jsx_runtime_1.jsx)("p", { id: "model-help", children: "Glissez sur la vue ou utilisez les fl\u00E8ches. Les touches + et \u2212 r\u00E8glent le zoom." }), (0, jsx_runtime_1.jsx)(link_1.default, { className: "resource-link", href: "/projets/" + model.slug, children: "Voir le projet" }), model.drawing && (0, jsx_runtime_1.jsx)("a", { href: model.drawing, target: "_blank", rel: "noopener noreferrer", className: "resource-link", children: "Ouvrir le sch\u00E9ma PDF" })] })] });
}

},
"components/editorial/document-index.tsx":function(module,exports,require){
"use client";
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentIndex = DocumentIndex;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const link_1 = __importDefault(require("next/link"));
const lucide_react_1 = require("lucide-react");
const search_1 = require("@/lib/projects/search");
function DocumentIndex({ documents }) {
    const [term, setTerm] = usePageOption("q", "", value => value.length <= search_1.maxQueryLength);
    const [status, setStatus] = usePageOption("type", "", value => documents.some(doc => doc.status === value));
    const matches = (0, search_1.searchMatcher)(term);
    const results = documents.filter(doc => (!status || doc.status === status) &&
        matches([doc.title, doc.filename, doc.keywords, doc.status, "PDF"].join(" ")));
    return (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { role: "search", className: "doc-filters", children: [(0, jsx_runtime_1.jsxs)("label", { children: ["Rechercher un document", (0, jsx_runtime_1.jsx)("input", { type: "search", autoComplete: "off", value: term, maxLength: search_1.maxQueryLength, placeholder: "Titre, fichier, projet ou logiciel…", onChange: event => setTerm(event.target.value) })] }), (0, jsx_runtime_1.jsxs)("label", { children: ["Type de projet", (0, jsx_runtime_1.jsxs)("select", { autoComplete: "off", value: status, onChange: event => setStatus(event.target.value), children: [(0, jsx_runtime_1.jsx)("option", { value: "", children: "Tous les projets" }), Array.from(new Set(documents.map(doc => doc.status))).map(label => (0, jsx_runtime_1.jsx)("option", { children: label }, label))] })] })] }), (0, jsx_runtime_1.jsxs)("div", { className: "doc-count", children: [(0, jsx_runtime_1.jsxs)("h2", { role: "status", children: [results.length, " document", results.length > 1 ? "s" : "", " PDF"] }), (term || status) && (0, jsx_runtime_1.jsx)("button", { type: "button", onClick: () => { setTerm(""); setStatus(""); }, children: "Effacer les filtres" })] }), results.length === 0 && (0, jsx_runtime_1.jsx)("p", { children: "Aucun document trouv\u00E9. Essayez un autre mot-cl\u00E9 ou \u00E9largissez la s\u00E9lection." }), (0, jsx_runtime_1.jsx)("ul", { className: "doc-list", children: results.map(doc => (0, jsx_runtime_1.jsxs)("li", { children: [(0, jsx_runtime_1.jsx)(lucide_react_1.FileText, { size: 26, "aria-hidden": "true" }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("span", { className: "resource-label", children: doc.status }), (0, jsx_runtime_1.jsx)("h3", { children: doc.title }), (0, jsx_runtime_1.jsx)(link_1.default, { className: "resource-link", href: "/projets/" + doc.slug, children: doc.project })] }), (0, jsx_runtime_1.jsxs)("a", { className: "pdf-open", href: doc.url, "aria-label": "Ouvrir le PDF · " + doc.title, target: "_blank", rel: "noopener noreferrer", children: ["Ouvrir le PDF ", (0, jsx_runtime_1.jsx)(lucide_react_1.ArrowUpRight, { size: 17, "aria-hidden": "true" })] })] }, doc.url)) })] });
}

},
"lib/projects/geometry.ts":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.modelSlugs = void 0;
exports.buildMesh = buildMesh;
exports.renderMesh = renderMesh;
// Dimensions relatives, propres aux démonstrations. Aucun fichier CAO nécessaire.
exports.modelSlugs = ["reducteur-a-engrenages", "support-mecanique", "echangeur-thermique"];
const blue = [71, 142, 215], silver = [168, 192, 218];
const gold = [242, 164, 49], steel = [65, 90, 126];
const tau = Math.PI * 2;
function buildMesh(model, open) {
    const faces = [];
    function quad(color, ...corners) {
        faces.push({ corners, color });
    }
    function block(x, y, z, w, h, depth, color) {
        const edge = (i, d) => [x + (i === 1 || i === 2 ? w : -w) / 2,
            y + (i >= 2 ? h : -h) / 2, z + d * depth / 2];
        for (let i = 0; i < 4; i++) {
            const j = (i + 1) % 4;
            quad(color, edge(i, -1), edge(j, -1), edge(j, 1), edge(i, 1));
        }
        for (const d of [-1, 1])
            quad(color, edge(0, d), edge(1, d), edge(2, d), edge(3, d));
    }
    // Extrusion d’un contour polaire, avec alésage coaxial facultatif.
    function ring(x, y, z, outer, bore, depth, color, teeth = 0, phase = 0, sweep = tau, sides = 64) {
        const count = teeth ? 4 * teeth : sides;
        const edge = (i, inner, side) => {
            const step = i % 4;
            const angle = phase + sweep * (teeth ?
                (Math.floor(i / 4) + [-.32, -.16, .16, .32][step]) / teeth : i / count);
            const r = inner ? bore : outer + (teeth ? (step === 1 || step === 2 ? .145 : -.19) : 0);
            return [x + r * Math.cos(angle), y + r * Math.sin(angle), z + side * depth / 2];
        };
        for (let i = 0; i < count; i++) {
            for (const d of [-1, 1]) {
                quad(color, edge(i, true, d), edge(i, false, d), edge(i + 1, false, d), edge(i + 1, true, d));
            }
            for (const inner of bore ? [true, false] : [false]) {
                quad(color, edge(i, inner, -1), edge(i + 1, inner, -1), edge(i + 1, inner, 1), edge(i, inner, 1));
            }
        }
        if (sweep < tau)
            for (const i of [0, count]) {
                quad(color, edge(i, true, -1), edge(i, false, -1), edge(i, false, 1), edge(i, true, 1));
            }
    }
    if (model === "reducteur-a-engrenages") {
        function gear(x, teeth, color, phase) {
            const r = teeth * .075;
            ring(x, 0, 0, r, r * .72, .88, color, teeth, phase);
            ring(x, 0, 0, r * .72, .36, .55, color);
            ring(x, 0, 0, .61, .36, 1.18, silver);
            ring(x, 0, 0, .48, .36, 1.26, steel);
            if (!open) {
                ring(x, 0, 0, .354, 0, 3.3, silver);
                ring(x, 0, 0, .13, 0, 3.31, steel);
            }
        }
        gear(-2.4, 16, gold, 0);
        gear(1.2, 32, blue, Math.PI / 32);
    }
    else if (model === "support-mecanique") {
        block(0, -1.57, 0, 5.1, .45, 3.95, silver);
        for (const z of [-1.02, 1.02]) {
            block(0, -.43, z, 2.4, 1.84, .56, blue);
            ring(0, 1, z, 1.2, .51, .56, blue);
            ring(0, 1, z, .74, .49, .65, silver);
        }
        if (!open) {
            ring(0, 1, 0, .48, 0, 3.36, gold);
            ring(0, 1, 1.67, .67, 0, .2, gold);
            ring(0, 1, -1.49, .58, .48, .1, steel);
        }
        // Fixations verticales de la semelle.
        const start = faces.length;
        for (const x of [-1.91, 1.91])
            for (const z of [-1.36, 1.36]) {
                ring(x, z, -1.3, .35, 0, .095, steel);
                ring(x, z, -1.15, .275, 0, .21, silver, 0, 0, tau, 6);
            }
        for (const face of faces.slice(start))
            for (const p of face.corners)
                [p[1], p[2]] = [p[2], p[1]];
    }
    else {
        if (!open)
            ring(0, 0, 0, 1.54, 1.4, 5.3, blue, 0, Math.PI * 1.08, Math.PI * 1.22);
        for (const sign of [-1, 1]) {
            ring(0, 0, sign * 2.61, 1.74, 1.28, .27, silver);
            ring(0, 0, sign * 2.4, 1.56, 1.28, .13, steel);
            for (let i = 0; i < 12; i++) {
                const a = tau * i / 12;
                ring(1.52 * Math.cos(a), 1.52 * Math.sin(a), sign * 2.76, .102, 0, .12, steel, 0, 0, tau, 6);
            }
        }
        for (let j = -2; j <= 2; j++)
            for (let i = -2; i <= 2; i++) {
                if (Math.abs(i + j) <= 2)
                    ring((i + .5 * j) * .5, j * .433, 0, .196, .134, 5.66, gold, 0, 0, tau, 20);
            }
    }
    return faces;
}
// La profondeur par pixel garde les pièces cachées derrière les surfaces visibles,
// même sur un appareil sans accélération WebGL.
function renderMesh(canvas, faces, view, radius) {
    const ctx = canvas.getContext("2d");
    if (!ctx || !canvas.clientWidth || !canvas.clientHeight)
        return;
    const ratio = Math.min(2, 1400 / canvas.clientWidth, 900 / canvas.clientHeight);
    const w = Math.round(canvas.clientWidth * ratio), h = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
    }
    const image = ctx.createImageData(w, h);
    const depth = new Float32Array(w * h).fill(-Infinity);
    const scale = Math.min(w, h * 1.24) * .435 * view.zoom / radius;
    const cy = Math.cos(view.yaw), sy = Math.sin(view.yaw);
    const cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
    function rotate([x, y, z]) {
        const t = z * cy - x * sy;
        return [x * cy + z * sy, y * cp - t * sp, t * cp + y * sp];
    }
    function project([x, y, z]) {
        return [w / 2 + x * scale, h / 2 - y * scale, z];
    }
    function triangle(a, b, c, color) {
        const u = b[0] - a[0], v = b[1] - a[1], s = c[0] - a[0], t = c[1] - a[1];
        const det = u * t - v * s;
        if (Math.abs(det) < .00001)
            return;
        const xmin = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0])));
        const xmax = Math.min(w - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
        const ymin = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1])));
        const ymax = Math.min(h - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
        for (let y = ymin; y <= ymax; y++) {
            let f = ((xmin - a[0]) * t - (y - a[1]) * s) / det;
            let g = ((y - a[1]) * u - (xmin - a[0]) * v) / det;
            for (let x = xmin; x <= xmax; x++, f += t / det, g -= v / det) {
                if (f < -.00001 || g < -.00001 || f + g > 1.00001)
                    continue;
                const index = x + y * w, z = a[2] + f * (b[2] - a[2]) + g * (c[2] - a[2]);
                if (z < depth[index])
                    continue;
                depth[index] = z;
                const pixel = index * 4;
                image.data[pixel] = color[0];
                image.data[pixel + 1] = color[1];
                image.data[pixel + 2] = color[2];
                image.data[pixel + 3] = 255;
            }
        }
    }
    for (const face of faces) {
        const corners = face.corners.map(rotate);
        const [a, b, c] = corners;
        const u = b.map((p, i) => p - a[i]), v = c.map((p, i) => p - a[i]);
        const nx = u[1] * v[2] - u[2] * v[1], ny = u[2] * v[0] - u[0] * v[2], nz = u[0] * v[1] - u[1] * v[0];
        const len = Math.hypot(nx, ny, nz);
        if (!len || !nz)
            continue;
        const light = Math.sign(nz) * (-.42 * nx + .68 * ny + .6 * nz) / len;
        const sheen = 46 * Math.pow(Math.max(0, Math.sign(nz) * (-.23 * nx + .38 * ny + .895 * nz) / len), 20);
        const color = face.color.map(channel => channel * (.48 + .61 * Math.max(0, light)) + sheen);
        const [p, q, r, s] = corners.map(project);
        triangle(p, q, r, color);
        triangle(p, r, s, color);
    }
    ctx.putImageData(image, 0, 0);
}

},
"app/parcours/parcours.module.css":function(module,exports,require){
module.exports={"grid":"parcours_grid","sidebar":"parcours_sidebar","panel":"parcours_panel","sidebarHeading":"parcours_sidebarHeading","meta":"parcours_meta","heading":"parcours_heading","year":"parcours_year","source":"parcours_source","table":"parcours_table","note":"parcours_note","pfe":"parcours_pfe"}
},
"components/editorial/editorial.module.css":function(module,exports,require){
module.exports={"page":"editorial_page","inner":"editorial_inner","body":"editorial_body","intro":"editorial_intro","crumbs":"editorial_crumbs","links":"editorial_links","actions":"editorial_actions","textLink":"editorial_textLink","lead":"editorial_lead","grid":"editorial_grid","panel":"editorial_panel","aside":"editorial_aside","empty":"editorial_empty","contact":"editorial_contact","skill":"editorial_skill","bodyText":"editorial_bodyText","button":"editorial_button","secondary":"editorial_secondary","facts":"editorial_facts","eyebrow":"editorial_eyebrow","identity":"editorial_identity","emptyIcon":"editorial_emptyIcon","skillIcon":"editorial_skillIcon","skillGrid":"editorial_skillGrid","related":"editorial_related","relatedList":"editorial_relatedList","note":"editorial_note","field":"editorial_field","fieldError":"editorial_fieldError","draft":"editorial_draft","dash":"editorial_dash","dashNav":"editorial_dashNav","metricGrid":"editorial_metricGrid","metric":"editorial_metric","list":"editorial_list"}
},
"components/projects/projects.module.css":function(module,exports,require){
module.exports={"page":"projects_page","card":"projects_card","intro":"projects_intro","eyebrow":"projects_eyebrow","field":"projects_field","demo":"projects_demo","searchBar":"projects_searchBar","searchInput":"projects_searchInput","primary":"projects_primary","count":"projects_count","textLink":"projects_textLink","breadcrumb":"projects_breadcrumb","record":"projects_record","grid":"projects_grid","cardLink":"projects_cardLink","cardFigure":"projects_cardFigure","cardMeta":"projects_cardMeta","cardBody":"projects_cardBody","empty":"projects_empty","sheet":"projects_sheet","plate":"projects_plate","methodFigure":"projects_methodFigure","dossier":"projects_dossier","stageNumber":"projects_stageNumber","methodLink":"projects_methodLink","sourceNote":"projects_sourceNote","workPlan":"projects_workPlan","attachmentJump":"projects_attachmentJump","attachmentPanel":"projects_attachmentPanel","stageSelect":"projects_stageSelect","uploadActions":"projects_uploadActions","fileStatus":"projects_fileStatus","uploadDoc":"projects_uploadDoc","uploadPhoto":"projects_uploadPhoto","uploadNote":"projects_uploadNote","stageFiles":"projects_stageFiles","fileThumb":"projects_fileThumb","ownerAccess":"projects_ownerAccess","ownerButton":"projects_ownerButton"}
},
"app/a-propos/page.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = AboutPage;
exports.metadata = void 0;
var _lucideReact = require("lucide-react");
var _link = _interopRequireDefault(require("next/link"));
var _pageFrame = require("@/components/editorial/page-frame");
var _publicProfile = require("@/lib/public-profile");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const styles = require("@/components/editorial/editorial.module.css");
const metadata = exports.metadata = {
  title: "À propos",
  description: "Parcours de " + _publicProfile.publicProfile.name + ", étudiant en conception des systèmes et structures mécaniques à Annaba."
};
function AboutPage() {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_pageFrame.PageFrame, {
    section: "\xC0 propos",
    title: _publicProfile.publicProfile.name,
    description: _publicProfile.publicProfile.title + " à l’Université Badji Mokhtar – Annaba.",
    children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: styles.grid,
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
        className: styles.identity,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Cog, {
          size: 46,
          strokeWidth: 1.4,
          "aria-hidden": "true"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          children: "Conception des syst\xE8mes et structures m\xE9caniques"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: "Je pr\xE9pare le dipl\xF4me d\u2019Ing\xE9nieur d\u2019\xC9tat au D\xE9partement de G\xE9nie M\xE9canique de l\u2019Universit\xE9 Badji Mokhtar \u2013 Annaba."
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: "Ce portfolio rassemble mon parcours de formation et un espace pour documenter mes \xE9tudes de conception, de calcul et de simulation."
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
          className: styles.links,
          children: /*#__PURE__*/(0, _jsxRuntime.jsxs)(_pageFrame.PaperLink, {
            href: "/parcours",
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.GraduationCap, {
              size: 18
            }), "Consulter le parcours"]
          })
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("aside", {
        className: styles.aside,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          children: "Formation"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_pageFrame.FactList, {
          facts: [["Diplôme", _publicProfile.publicProfile.degree], ["Établissement", _publicProfile.publicProfile.university], ["Composante", _publicProfile.publicProfile.faculty], ["Pays", _publicProfile.publicProfile.country]]
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
          className: styles.actions,
          children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
            className: styles.textLink,
            href: "/cv",
            children: "Consulter le curriculum vitae"
          })
        })]
      })]
    })
  });
}

},
"app/competences/page.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = SkillsPage;
exports.metadata = void 0;
var _link = _interopRequireDefault(require("next/link"));
var _domains = require("@/lib/projects/domains");
var _lucideReact = require("lucide-react");
var _pageFrame = require("@/components/editorial/page-frame");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const styles = require("@/components/editorial/editorial.module.css");
const metadata = exports.metadata = {
  title: "Compétences",
  description: "Domaines techniques abordés en conception, simulation et génie mécanique."
};
const skillCards = [{
  icon: _lucideReact.Box,
  name: _domains.domains.cao,
  text: "Relier la géométrie des pièces aux fonctions et aux contraintes d’assemblage.",
  href: "/conception-cao",
  link: "Explorer la CAO"
}, {
  icon: _lucideReact.Layers,
  name: _domains.domains.structures,
  text: "Idéaliser les appuis, analyser les contraintes et vérifier la cohérence d’un maillage.",
  href: "/projets/support-mecanique",
  link: "Voir l’exemple du support"
}, {
  icon: _lucideReact.Activity,
  name: _domains.domains.simulation,
  text: "Construire un modèle, préciser ses hypothèses et interpréter les résultats.",
  href: "/simulation",
  link: "Explorer la simulation"
}, {
  icon: _lucideReact.Wrench,
  name: _domains.domains.fabrication,
  href: "/projets?domaine=fabrication",
  link: "Voir les projets associés",
  text: "Analyser une gamme de fabrication et le choix des procédés d’usinage."
}, {
  icon: _lucideReact.Waves,
  name: _domains.domains.dynamique,
  href: "/projets?domaine=dynamique",
  link: "Voir les projets associés",
  text: "Décrire le mouvement d’un mécanisme et étudier sa réponse aux sollicitations."
}, {
  icon: _lucideReact.Atom,
  name: _domains.domains.materiaux,
  href: "/projets?domaine=materiaux",
  link: "Voir les projets associés",
  text: "Comparer le comportement des matériaux selon le chargement et les conditions de service."
}, {
  icon: _lucideReact.Thermometer,
  name: _domains.domains.thermique,
  text: "Établir un bilan d’énergie et caractériser les transferts thermiques.",
  href: "/projets/echangeur-thermique",
  link: "Voir l’étude de l’échangeur"
}, {
  icon: _lucideReact.Code,
  name: _domains.domains.programmation,
  href: "/projets?domaine=programmation",
  link: "Voir les projets associés",
  text: "Formuler un problème de calcul et comparer les solutions selon des critères explicites."
}, {
  icon: _lucideReact.Cpu,
  name: _domains.domains.robotique,
  href: "/projets?domaine=robotique",
  link: "Voir les projets associés",
  text: "Étudier les liaisons entre la cinématique, les actionneurs et la commande."
}];
function SkillsPage() {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_pageFrame.PageFrame, {
    section: "Comp\xE9tences",
    title: "Comp\xE9tences techniques",
    description: "Les domaines de travail du portfolio et les m\xE9thodes qu\u2019ils mobilisent. Les \xE9tudes disponibles illustrent la d\xE9marche \xE0 titre d\u2019exemple.",
    children: /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: styles.skillGrid,
      children: skillCards.map(({
        icon: Icon,
        name,
        text,
        href,
        link
      }) => /*#__PURE__*/(0, _jsxRuntime.jsxs)("article", {
        className: styles.skill,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            className: styles.skillIcon,
            children: /*#__PURE__*/(0, _jsxRuntime.jsx)(Icon, {
              size: 24,
              "aria-hidden": "true"
            })
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
            children: name
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
            children: text
          })]
        }), href && /*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
          className: styles.textLink,
          href: href,
          children: link
        })]
      }, name))
    })
  });
}

},
"app/conception-cao/page.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = CadPage;
exports.metadata = void 0;
var _lucideReact = require("lucide-react");
var _domainPage = require("@/components/editorial/domain-page");
var _jsxRuntime = require("react/jsx-runtime");
const metadata = exports.metadata = {
  title: "Conception CAO"
};
function CadPage() {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_domainPage.DomainPage, {
    title: "Conception CAO",
    description: "De l\u2019intention de conception \xE0 l\u2019assemblage num\xE9rique des pi\xE8ces m\xE9caniques.",
    method: "Une \xE9tude de conception relie chaque choix de g\xE9om\xE9trie \xE0 une fonction, une liaison ou une contrainte de montage.",
    steps: ["Définir les fonctions et les interfaces entre les pièces.", "Construire la géométrie paramétrique et les liaisons.", "Examiner les interférences et préparer la mise en plan."],
    icon: /*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Box, {}),
    domain: "cao"
  });
}

},
"app/contact/channels.module.css":function(module,exports,require){
module.exports={"layout":"channels_layout","channels":"channels_channels","symbol":"channels_symbol","label":"channels_label","hint":"channels_hint"}
},
"app/contact/coordinates.json":function(module,exports,require){
module.exports=Object.assign({phone:"",whatsapp:"",facebook:"",instagram:""},document.getElementById("portfolio").dataset);
},
"app/contact/page.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = ContactPage;
exports.metadata = void 0;
var _lucideReact = require("lucide-react");
var _zod = require("zod");
var _pageFrame = require("@/components/editorial/page-frame");
var _contactForm = require("@/components/editorial/contact-form");
var _coordinates = _interopRequireDefault(require("./coordinates.json"));
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const styles = require("@/components/editorial/editorial.module.css");
const links = require("./channels.module.css");
const metadata = exports.metadata = {
  title: "Contact"
};
function WhatsAppIcon({
  size
}) {
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("path", {
      d: "M7.2 20.3 2.5 21.6l1.3-4.7a9.5 9.5 0 1 1 3.4 3.4Z",
      stroke: "currentColor",
      strokeWidth: "1.9",
      strokeLinejoin: "round"
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("path", {
      fill: "currentColor",
      d: "M8.2 6.6c-.4 0-.7.2-1 .6-1 1.3-.7 3 .3 4.6 1.6 2.7 4.5 5.2 7.2 5.4 1.6.1 3-1.2 3-2.6 0-.4-.2-.5-.5-.7l-2.4-1.1c-.4-.2-.6-.1-.8.2l-.9 1c-.2.2-.4.2-.7.1a8 8 0 0 1-3-3c-.1-.2 0-.4.2-.6l.7-.9c.2-.3.2-.5.1-.8l-.9-2c-.1-.2-.3-.3-.6-.3z"
    })]
  });
}
function internationalNumber(number) {
  const normalized = number.replace(/[\s().-]/g, "");
  return /^\+[1-9]\d{6,14}$/.test(normalized) ? normalized : null;
}
function socialProfile(value, domain) {
  const empty = {
    href: null,
    detail: ""
  };
  if (!value) return empty;
  try {
    var _url$pathname$match;
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.port || url.pathname === "/") return empty;
    if (![domain, "www." + domain].includes(url.hostname)) return empty;
    const handle = (_url$pathname$match = url.pathname.match(/^\/([\w.]+)\/?$/)) === null || _url$pathname$match === void 0 ? void 0 : _url$pathname$match[1];
    return {
      href: url.href,
      detail: handle && handle !== "profile.php" ? "@" + handle : "Voir le profil"
    };
  } catch {
    return empty;
  }
}
function ContactPage() {
  const email = _zod.z.string().trim().email().regex(/^[^?&#%\s]+$/).safeParse(process.env.PORTFOLIO_CONTACT_EMAIL);
  const recipient = email.success ? email.data : null;
  const phone = internationalNumber(_coordinates.default.phone);
  const whatsapp = internationalNumber(_coordinates.default.whatsapp);
  const channels = [{
    label: "Téléphone",
    detail: _coordinates.default.phone,
    href: phone && "tel:" + phone,
    icon: _lucideReact.Phone
  }, {
    label: "WhatsApp",
    detail: "Ouvrir la discussion",
    href: whatsapp && "https://wa.me/" + whatsapp.slice(1),
    icon: WhatsAppIcon
  }, {
    label: "Facebook",
    icon: _lucideReact.Facebook,
    ...socialProfile(_coordinates.default.facebook, "facebook.com")
  }, {
    label: "Instagram",
    icon: _lucideReact.Instagram,
    ...socialProfile(_coordinates.default.instagram, "instagram.com")
  }, {
    label: "E-mail",
    detail: recipient,
    href: recipient && "mailto:" + recipient,
    icon: _lucideReact.Mail
  }];
  const hasContact = channels.some(channel => channel.href);
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_pageFrame.PageFrame, {
    section: "Contact",
    title: "Prendre contact",
    description: "Une question sur un projet de conception, une m\xE9thode de calcul ou le parcours acad\xE9mique ?",
    children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: links.layout,
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("aside", {
        className: styles.aside,
        "aria-labelledby": "contact-title",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          id: "contact-title",
          children: hasContact ? "Me joindre" : "Brouillon local"
        }), hasContact && /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
          className: links.channels,
          children: channels.map(({
            label,
            href,
            detail,
            icon: Icon
          }) => href && /*#__PURE__*/(0, _jsxRuntime.jsx)("li", {
            children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("a", {
              href: href,
              ...(href.startsWith("https:") ? {
                target: "_blank",
                rel: "noopener noreferrer"
              } : {}),
              children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
                className: links.symbol,
                children: /*#__PURE__*/(0, _jsxRuntime.jsx)(Icon, {
                  size: 21,
                  "aria-hidden": "true"
                })
              }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
                className: links.label,
                children: [label, /*#__PURE__*/(0, _jsxRuntime.jsx)("small", {
                  dir: "auto",
                  children: detail
                })]
              }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.ArrowUpRight, {
                size: 18,
                "aria-hidden": "true"
              })]
            })
          }, label))
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          className: links.hint,
          children: recipient ? "Préparez votre message, puis ouvrez-le dans votre messagerie pour l’envoyer." : "Vous pouvez préparer un brouillon sur cet appareil, puis le copier ou le télécharger."
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_contactForm.ContactForm, {
        recipient: recipient
      })]
    })
  });
}

},
"app/cv/page.tsx":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.metadata = void 0;
exports.default = CvPage;
const jsx_runtime_1 = require("react/jsx-runtime");
const lucide_react_1 = require("lucide-react");
const link_1 = __importDefault(require("next/link"));
const page_frame_1 = require("@/components/editorial/page-frame");
const public_profile_1 = require("@/lib/public-profile");
const editorial_module_css_1 = __importDefault(require("@/components/editorial/editorial.module.css"));
exports.metadata = {
    title: "Curriculum vitae",
    description: "Consulter et télécharger le CV de Zennoun Akram Mouiz, étudiant en génie mécanique à Annaba.",
};
const pdf = "/mechanical-systems-and-structures-design/cssm/cv/CV-Zennoun-Akram-Mouiz.pdf";
function CvPage() {
    return (0, jsx_runtime_1.jsx)(page_frame_1.PageFrame, { section: "Curriculum vitae", title: "Curriculum vitae", description: public_profile_1.publicProfile.name + " · " + public_profile_1.publicProfile.title, children: (0, jsx_runtime_1.jsxs)("div", { className: editorial_module_css_1.default.grid + " cv-layout", children: [(0, jsx_runtime_1.jsxs)("aside", { className: editorial_module_css_1.default.aside, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.FileText, { size: 28, "aria-hidden": "true" }), (0, jsx_runtime_1.jsx)("h2", { children: "CV en fran\u00E7ais" }), (0, jsx_runtime_1.jsx)("p", { children: "Formation, outils et projet de conception m\u00E9canique sur une page A4." }), (0, jsx_runtime_1.jsxs)("div", { className: editorial_module_css_1.default.actions, children: [(0, jsx_runtime_1.jsx)("a", { className: editorial_module_css_1.default.button, href: pdf, download: "CV-Zennoun-Akram-Mouiz.pdf", children: "T\u00E9l\u00E9charger le CV (PDF)" }), (0, jsx_runtime_1.jsxs)("a", { className: editorial_module_css_1.default.secondary, href: pdf, target: "_blank", rel: "noopener noreferrer", children: ["Ouvrir le PDF ", (0, jsx_runtime_1.jsx)(lucide_react_1.ArrowUpRight, { size: 17, "aria-hidden": "true" })] })] })] }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsxs)("section", { className: editorial_module_css_1.default.panel, children: [(0, jsx_runtime_1.jsx)("h2", { children: "Formation en cours" }), (0, jsx_runtime_1.jsx)(page_frame_1.FactList, { facts: [["Diplôme", public_profile_1.publicProfile.degree], ["Spécialité", public_profile_1.publicProfile.specialty], ["Établissement", public_profile_1.publicProfile.university], ["Département", public_profile_1.publicProfile.department]] }), (0, jsx_runtime_1.jsx)(link_1.default, { className: "resource-link", href: "/parcours", children: "Parcours acad\u00E9mique" })] }), (0, jsx_runtime_1.jsxs)("section", { className: editorial_module_css_1.default.panel, children: [(0, jsx_runtime_1.jsx)("h2", { children: "Soufflante centrifuge CB300" }), (0, jsx_runtime_1.jsx)("p", { children: "Conception sous SOLIDWORKS, cotation GPS et \u00E9tude des \u00E9coulements. Comparaison de 43 cas en deux dimensions avec Python et MATLAB. La validation du calcul 3D reste en cours." }), (0, jsx_runtime_1.jsxs)("div", { className: editorial_module_css_1.default.actions, children: [(0, jsx_runtime_1.jsx)(link_1.default, { className: "resource-link", href: "/projets/soufflante-centrifuge-cb300", children: "Consulter l\u2019\u00E9tude" }), (0, jsx_runtime_1.jsx)(link_1.default, { className: "resource-link", href: "/contact", children: "Me contacter" })] })] })] })] }) });
}

},
"app/dashboard/page.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = DashboardPage;
exports.metadata = void 0;
var _pageFrame = require("@/components/editorial/page-frame");
var _dashboardPreview = require("@/components/editorial/dashboard-preview");
var _catalog = require("@/lib/projects/catalog");
var _jsxRuntime = require("react/jsx-runtime");
const metadata = exports.metadata = {
  title: "Aperçu du tableau de bord",
  robots: {
    index: false,
    follow: false
  }
};
function DashboardPage() {
  const projects = (0, _catalog.listPublicProjects)().map(({
    title,
    slug
  }) => ({
    title,
    slug
  }));
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_pageFrame.PageFrame, {
    section: "Aper\xE7u du tableau de bord",
    title: "Tableau de bord",
    description: "Aper\xE7u de d\xE9monstration en lecture seule. Parcourez les rubriques avec les donn\xE9es publiques du portfolio.",
    children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_dashboardPreview.DashboardPreview, {
      projects: projects
    })
  });
}

},
"app/documents/page.tsx":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.metadata = void 0;
exports.default = DocumentsPage;
const jsx_runtime_1 = require("react/jsx-runtime");
const page_frame_1 = require("@/components/editorial/page-frame");
const document_index_1 = require("@/components/editorial/document-index");
const catalog_1 = require("@/lib/projects/catalog");
exports.metadata = {
    title: "Documents publics",
    description: "Rechercher les plans et schémas des projets, ouvrir les PDF et retrouver chaque dossier technique.",
};
function DocumentsPage() {
    const filename = url => {
        const name = new URL(url).pathname.split("/").pop();
        try { return decodeURIComponent(name); } catch { return name; }
    };
    const documents = (0, catalog_1.listPublicProjects)().flatMap(project => project.files.flatMap(file => file.publicUrl && /\.pdf$/i.test(new URL(file.publicUrl).pathname) ? [{
            url: file.publicUrl, filename: filename(file.publicUrl), title: file.title.replace(/\s*\(PDF\)$/i, ""),
            project: project.title, slug: project.slug, keywords: (0, catalog_1.projectSearchText)(project),
            status: project.demo ? "Démonstration" : project.progress === "proposé" ? "Sujet proposé" :
                project.progress === "terminé" ? "Étude terminée" : "Étude en cours",
        }] : []));
    return (0, jsx_runtime_1.jsx)(page_frame_1.PageFrame, { section: "Documents", title: "Documents publics", description: "Retrouvez les plans cot\u00E9s et les sch\u00E9mas de principe. Chaque PDF s\u2019ouvre dans un nouvel onglet, \u00E0 c\u00F4t\u00E9 de son dossier technique.", children: (0, jsx_runtime_1.jsx)(document_index_1.DocumentIndex, { documents: documents }) });
}

},
"app/methodologie/page.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = MethodologyPage;
exports.metadata = void 0;
var _link = _interopRequireDefault(require("next/link"));
var _methodology = require("@/lib/projects/methodology");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const styles = require("@/components/projects/projects.module.css");
const metadata = exports.metadata = {
  title: "Méthodologie des projets",
  description: "Les étapes d’une étude de conception mécanique, du cahier des charges aux livrables techniques."
};
function MethodologyPage() {
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("main", {
    className: styles.page,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("header", {
      className: styles.intro,
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
        className: styles.textLink,
        href: "/projets",
        children: "Projets"
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("h1", {
        children: "M\xE9thodologie des projets"
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        children: "Ces treize rubriques servent de guide, de la pr\xE9sentation du projet aux fichiers sources. Chaque fiche affiche les rubriques qui contiennent du texte, des documents ou des images."
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: styles.dossier,
      children: _methodology.dossierStages.map((stage, index) => /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
        id: stage.id,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("h2", {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
            className: styles.stageNumber,
            children: [index + 1, "."]
          }), " ", stage.title]
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: stage.task
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
          children: "Trace \xE0 conserver"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: stage.evidence
        })]
      }, stage.id))
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
      className: styles.sourceNote,
      children: ["R\xE9f\xE9rence m\xE9thodologique \xB7 ", /*#__PURE__*/(0, _jsxRuntime.jsx)("cite", {
        children: "Proposition de projets individuels en g\xE9nie m\xE9canique"
      }), ", chapitre 6, p. 17\u201319."]
    })]
  });
}

},
"app/modeles-3d/page.tsx":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.metadata = void 0;
exports.default = ModelsPage;
const jsx_runtime_1 = require("react/jsx-runtime");
const page_frame_1 = require("@/components/editorial/page-frame");
const model_viewer_1 = require("@/components/editorial/model-viewer");
const catalog_1 = require("@/lib/projects/catalog");
const geometry_1 = require("@/lib/projects/geometry");
exports.metadata = {
    title: "Modèles 3D",
    description: "Explorer en 3D un réducteur à engrenages, une chape et un échangeur tubulaire avec leur schéma de principe.",
};
function ModelsPage() {
    const projects = (0, catalog_1.listPublicProjects)();
    const models = geometry_1.modelSlugs.flatMap(slug => {
        const project = projects.find(p => p.slug === slug && (p.demo || slug === "echangeur-thermique"));
        return project ? [{ slug, title: project.title, drawing: project.files.find(f => f.id === project.coverDocumentId)?.publicUrl }] : [];
    });
    return (0, jsx_runtime_1.jsx)(page_frame_1.PageFrame, { section: "Mod\u00E8les 3D", title: "Mod\u00E8les 3D", description: "Faites pivoter les assemblages pour comprendre le r\u00F4le de chaque pi\u00E8ce. Ces vues p\u00E9dagogiques sont simplifi\u00E9es et sans \u00E9chelle.", children: models.length ? (0, jsx_runtime_1.jsx)(model_viewer_1.ModelViewer, { models: models }) : (0, jsx_runtime_1.jsx)("p", { children: "Aucune d\u00E9monstration disponible." }) });
}

},
"app/not-found.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = NotFound;
var _link = _interopRequireDefault(require("next/link"));
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function NotFound() {
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("main", {
    className: "wrap home-section",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      className: "kicker",
      children: "Erreur 404"
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("h1", {
      className: "text-4xl font-bold",
      children: "Page introuvable"
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      className: "my-5",
      children: "Cette adresse ne correspond \xE0 aucune page publique."
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
      className: "secondary-btn",
      href: "/projets",
      children: "Consulter les projets"
    })]
  });
}

},
"app/parcours/page.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = CurriculumPage;
exports.metadata = void 0;
var _pageFrame = require("../../components/editorial/page-frame");
var _semesterBrowser = require("./semester-browser");
var _jsxRuntime = require("react/jsx-runtime");
const metadata = exports.metadata = {
  title: "Parcours académique",
  description: "Les dix semestres du diplôme d’ingénieur d’État en Conception des systèmes et structures mécaniques à l’Université Badji Mokhtar – Annaba."
};
function CurriculumPage() {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_pageFrame.PageFrame, {
    section: "Parcours",
    title: "Parcours acad\xE9mique",
    description: "Les enseignements du cycle d\u2019ing\xE9nieur d\u2019\xC9tat en Conception des syst\xE8mes et structures m\xE9caniques \xE0 l\u2019Universit\xE9 Badji Mokhtar \u2013 Annaba.",
    children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_semesterBrowser.SemesterBrowser, {})
  });
}

},
"app/parcours/semester-browser.tsx":function(module,exports,require){
"use strict";
"use client";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SemesterBrowser = SemesterBrowser;
var _react = require("react");
var _lucideReact = require("lucide-react");
var _curriculum = _interopRequireDefault(require("../../data/curriculum.json"));
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const styles = require("./parcours.module.css");
function listenToSemester(onChange) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}
function selectedSemester() {
  const match = /^#s(10|[1-9])$/.exec(window.location.hash);
  return match ? Number(match[1]) : null;
}
function SemesterBrowser() {
  const requested = (0, _react.useSyncExternalStore)(listenToSemester, selectedSemester, () => null);
  const number = requested !== null && requested !== void 0 ? requested : 7;
  const panel = (0, _react.useRef)(null);
  (0, _react.useEffect)(() => {
    if (!requested) return;
    const frame = requestAnimationFrame(() => {
      var _panel$current;
      const heading = (_panel$current = panel.current) === null || _panel$current === void 0 || (_panel$current = _panel$current.querySelector("h2")) === null || _panel$current === void 0 ? void 0 : _panel$current.getBoundingClientRect();
      if (heading && (heading.top < 0 || heading.bottom > window.innerHeight)) {
        var _panel$current2;
        (_panel$current2 = panel.current) === null || _panel$current2 === void 0 || _panel$current2.scrollIntoView({
          block: "start"
        });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [requested]);
  const current = _curriculum.default[number - 1];
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: styles.grid,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("aside", {
      className: styles.sidebar,
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: styles.sidebarHeading,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.GraduationCap, {
          size: 24,
          "aria-hidden": "true"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("strong", {
          children: "Cycle ing\xE9nieur"
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("nav", {
        "aria-label": "Choisir un semestre",
        children: [1, 2, 3, 4, 5].map(year => /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          className: styles.year,
          children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
            children: [year === 1 ? "1ʳᵉ" : year + "ᵉ", " ann\xE9e"]
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
            children: _curriculum.default.filter(item => item.year === year).map(item => /*#__PURE__*/(0, _jsxRuntime.jsxs)("a", {
              href: "#s" + item.semester,
              "aria-label": "Semestre " + item.semester,
              "aria-current": number === item.semester ? "true" : undefined,
              children: ["S", item.semester]
            }, item.semester))
          })]
        }, year))
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
      ref: panel,
      id: "s" + number,
      className: styles.panel,
      "aria-labelledby": "semester-heading",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: styles.meta,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.BookOpen, {
          size: 16,
          "aria-hidden": "true"
        }), " R\xE9f\xE9rentiel 2025\u20132026"]
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: styles.heading,
        "aria-live": "polite",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("h2", {
          id: "semester-heading",
          children: ["Semestre ", number]
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: current.courses.length ? current.courses.length + " matières" : "Projet de fin d’études"
        })]
      }), current.courses.length > 0 ? /*#__PURE__*/(0, _jsxRuntime.jsxs)("table", {
        className: styles.table,
        "aria-labelledby": "semester-heading",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("thead", {
          children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("tr", {
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
              scope: "col",
              children: "Mati\xE8re"
            }), /*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
              scope: "col",
              children: "Code"
            }), /*#__PURE__*/(0, _jsxRuntime.jsx)("th", {
              scope: "col",
              children: "Cr\xE9dits"
            })]
          })
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("tbody", {
          children: current.courses.map(course => {
            var _course$code;
            return /*#__PURE__*/(0, _jsxRuntime.jsxs)("tr", {
              children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("th", {
                scope: "row",
                children: [course.title, course.note && /*#__PURE__*/(0, _jsxRuntime.jsxs)("details", {
                  className: styles.note,
                  children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("summary", {
                    children: "Note du r\xE9f\xE9rentiel"
                  }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
                    children: [course.note, " ", /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
                      children: ["Fiche, page PDF ", course.detailPdfPage, "."]
                    })]
                  })]
                })]
              }), /*#__PURE__*/(0, _jsxRuntime.jsx)("td", {
                children: (_course$code = course.code) !== null && _course$code !== void 0 ? _course$code : "Non indiqué"
              }), /*#__PURE__*/(0, _jsxRuntime.jsx)("td", {
                children: course.credits
              })]
            }, course.id);
          })
        })]
      }) : /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: styles.pfe,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
          children: "M\xE9moire et soutenance"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: "Le projet de fin d\u2019\xE9tudes se d\xE9roule en entreprise, en relation avec une entreprise ou dans le cadre de l\u2019arr\xEAt\xE9 1275 (Start Up). Il donne lieu \xE0 un m\xE9moire et \xE0 une soutenance."
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: "Le tableau indicatif du semestre cite le travail personnel, le stage en entreprise, les s\xE9minaires et l\u2019encadrement. Les cases des cr\xE9dits et des coefficients sont vides."
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
        className: styles.source,
        children: ["Offre de formation CSSM 2025\u20132026 \xB7 Tableau du S", number, ", page imprim\xE9e ", current.printedPage, " (page PDF ", current.pdfPage, ")."]
      })]
    })]
  });
}

},
"app/projets/page.tsx":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.metadata = void 0;
exports.default = ProjectsPage;
const jsx_runtime_1 = require("react/jsx-runtime");
const link_1 = __importDefault(require("next/link"));
const lucide_react_1 = require("lucide-react");
const project_card_1 = require("@/components/projects/project-card");
const projects_module_css_1 = __importDefault(require("@/components/projects/projects.module.css"));
const catalog_1 = require("@/lib/projects/catalog");
const domains_1 = require("@/lib/projects/domains");
const search_1 = require("@/lib/projects/search");
exports.metadata = {
    title: "Projets",
    description: "Parcourir les dossiers de conception mécanique, de calcul des structures et de thermique du portfolio CSSM.",
};
async function ProjectsPage({ searchParams }) {
    const { query, domain, valid } = (0, search_1.readProjectSearch)(await searchParams);
    const projects = valid ? (0, catalog_1.filterProjects)((0, catalog_1.listPublicProjects)(), query, domain) : [];
    return (0, jsx_runtime_1.jsxs)("main", { className: projects_module_css_1.default.page, children: [(0, jsx_runtime_1.jsxs)("header", { className: projects_module_css_1.default.intro, children: [(0, jsx_runtime_1.jsx)("span", { className: projects_module_css_1.default.eyebrow, children: "Portfolio technique" }), (0, jsx_runtime_1.jsx)("h1", { children: "Projets d\u2019ing\u00E9nierie" }), (0, jsx_runtime_1.jsx)("p", { children: "Explorez la soufflante CB300, l’échangeur thermique HX12, les démonstrations et les sujets proposés en mécanique et en simulation." }), (0, jsx_runtime_1.jsx)(link_1.default, { className: projects_module_css_1.default.methodLink, href: "/methodologie", children: "Consulter la m\u00E9thodologie des projets" })] }), (0, jsx_runtime_1.jsxs)("form", { className: projects_module_css_1.default.searchBar, role: "search", autoComplete: "off", action: "/mechanical-systems-and-structures-design/cssm/projets/", children: [(0, jsx_runtime_1.jsxs)("label", { children: [(0, jsx_runtime_1.jsx)("span", { children: "Rechercher un projet" }), (0, jsx_runtime_1.jsxs)("span", { className: projects_module_css_1.default.searchInput, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Search, { "aria-hidden": true, size: 18 }), (0, jsx_runtime_1.jsx)("input", { name: "q", type: "search", placeholder: "Titre, logiciel, code de matière…", defaultValue: query, maxLength: search_1.maxQueryLength })] })] }), (0, jsx_runtime_1.jsxs)("label", { children: [(0, jsx_runtime_1.jsx)("span", { children: "Domaine scientifique" }), (0, jsx_runtime_1.jsxs)("select", { name: "domaine", defaultValue: domain, children: [(0, jsx_runtime_1.jsx)("option", { value: "", children: "Tous les domaines" }), Object.entries(domains_1.domains).map(([key, title]) => (0, jsx_runtime_1.jsx)("option", { value: key, children: title }, key))] })] }), (0, jsx_runtime_1.jsx)("button", { type: "submit", className: projects_module_css_1.default.primary, children: "Rechercher" })] }), (0, jsx_runtime_1.jsxs)("div", { className: projects_module_css_1.default.count, children: [(0, jsx_runtime_1.jsxs)("h2", { children: [projects.length, " ", projects.length > 1 ? "projets" : "projet"] }), (!valid || query || domain) && (0, jsx_runtime_1.jsx)(link_1.default, { href: "/projets", children: "Effacer les filtres" })] }), projects.length ? (0, jsx_runtime_1.jsx)("div", { className: projects_module_css_1.default.grid, children: projects.map((project) => (0, jsx_runtime_1.jsx)(project_card_1.ProjectCard, { project: project }, project.id)) }) : (0, jsx_runtime_1.jsxs)("div", { className: projects_module_css_1.default.empty, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.FilterX, { size: 32, "aria-hidden": true }), (0, jsx_runtime_1.jsx)("h3", { children: "Aucun projet pour cette recherche" }), (0, jsx_runtime_1.jsx)("p", { children: "Essayez un autre mot-cl\u00E9 ou consultez les autres domaines." }), (0, jsx_runtime_1.jsx)(link_1.default, { className: projects_module_css_1.default.textLink, href: "/projets", children: "Afficher tous les projets" })] })] });
}

},
"app/projets/[slug]/page.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = ProjectPage;
exports.dynamicParams = void 0;
exports.generateMetadata = generateMetadata;
exports.generateStaticParams = generateStaticParams;
var _projectDossier = require("@/components/projects/project-dossier");
var _link = _interopRequireDefault(require("next/link"));
var _image = _interopRequireDefault(require("next/image"));
var _navigation = require("next/navigation");
var _lucideReact = require("lucide-react");
var _catalog = require("@/lib/projects/catalog");
var _domains = require("@/lib/projects/domains");
var _siteUrl = require("@/lib/site-url");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const styles = require("@/components/projects/projects.module.css");
// Phase 1 publishes a finite catalogue of built-in examples.
const dynamicParams = exports.dynamicParams = false;
function generateStaticParams() {
  return (0, _catalog.listPublicProjects)().map(({
    slug
  }) => ({
    slug
  }));
}
async function generateMetadata({
  params
}) {
  var _project$conceptView$, _project$conceptView;
  const project = (0, _catalog.getPublicProject)((await params).slug);
  if (!project) (0, _navigation.notFound)();
  const origin = (0, _siteUrl.publicOrigin)();
  const url = origin ? origin + "/projets/" + project.slug : "https://akrem23dzd.github.io/mechanical-systems-and-structures-design/cssm/projets/" + project.slug + "/";
  const image = {
    url: url.replace(/\/$/, "") + "/partage.jpg",
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: (_project$conceptView$ = (_project$conceptView = project.conceptView) === null || _project$conceptView === void 0 ? void 0 : _project$conceptView.alt) !== null && _project$conceptView$ !== void 0 ? _project$conceptView$ : project.coverAlt
  };
  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: url
    },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: "CSSM Engineering Portfolio",
      url,
      title: project.title,
      description: project.summary,
      images: [image]
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: [{
        url: image.url,
        alt: image.alt
      }]
    }
  };
}
async function ProjectPage({
  params
}) {
  var _project$plannedDeliv, _project$plannedDeliv2, _project$analytical, _project$cad, _project$cad2, _project$simulation, _project$difficulties, _project$difficulties2, _project$optimization, _view$src, _view$alt, _view$caption;
  const project = (0, _catalog.getPublicProject)((await params).slug);
  if (!project) (0, _navigation.notFound)();
  const view = project.conceptView;
  const proposed = project.progress === "proposé";
  const finished = project.progress === "terminé";
  const drawing = project.files.find(file => file.id === project.coverDocumentId && file.publicUrl);
  const annexes = project.files.filter(file => file.publicUrl && file.id !== project.coverDocumentId);
  const isHX12 = project.slug === "echangeur-thermique";
  const objectives = project.objectives.filter(item => item.trim());
  const method = project.method.filter(item => item.trim());
  const planned = (_project$plannedDeliv = (_project$plannedDeliv2 = project.plannedDeliverables) === null || _project$plannedDeliv2 === void 0 ? void 0 : _project$plannedDeliv2.filter(item => item.trim())) !== null && _project$plannedDeliv !== void 0 ? _project$plannedDeliv : [];
  const hasModel = require("@/lib/projects/geometry").modelSlugs.includes(project.slug);
  const dossierLinks = /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
      className: styles.methodLink,
      href: "/methodologie",
      children: "Consulter la m\xE9thodologie commune"
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("a", {
      className: styles.attachmentJump,
      href: "#pieces-jointes",
      children: drawing ? "Consulter les pièces jointes" : "Parcourir le dossier"
    }), hasModel && (0, _jsxRuntime.jsx)(_link.default, {
      className: styles.methodLink,
      href: "/modeles-3d?modele=" + encodeURIComponent(project.slug),
      children: "Explorer le modèle 3D simplifié"
    })]
  });
  // Keep expected outcomes separate from numerical results of ongoing studies.
  const scope = !finished && (proposed || project.demo) && project.results.trim();
  const sections = {
    livrables: isHX12 && (0, _jsxRuntime.jsx)("p", { children: "Les six pages du rapport en arabe détaillent les jeux, les bilans, la température du cuivre et la lecture des trajectoires dans Flow Simulation." }),
    presentation: project.problem.trim() && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      children: project.problem
    }),
    methodologie: (method.length > 0 || planned.length > 0 || scope) && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
      children: [method.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsx)("ol", {
        children: method.map(step => /*#__PURE__*/(0, _jsxRuntime.jsx)("li", {
          children: step
        }, step))
      }), scope && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
          children: proposed ? "Résultats attendus" : "Portée de l’illustration"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: project.results
        })]
      }), planned.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
          children: "Livrables attendus"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
          children: planned.map(item => /*#__PURE__*/(0, _jsxRuntime.jsx)("li", {
            children: item
          }, item))
        })]
      })]
    }),
    "cahier-des-charges": (objectives.length > 0 || project.requirements.trim()) && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
      children: [objectives.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
          children: "Objectifs techniques"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
          children: objectives.map(goal => /*#__PURE__*/(0, _jsxRuntime.jsx)("li", {
            children: goal
          }, goal))
        })]
      }), project.requirements.trim() && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
          children: "Conditions et exigences"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: project.requirements
        })]
      })]
    }),
    "etude-preliminaire": project.assumptions.trim() && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
        children: "Hypoth\xE8ses de l\u2019\xE9tude"
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        children: project.assumptions
      })]
    }),
    "calcul-analytique": ((_project$analytical = project.analytical) === null || _project$analytical === void 0 ? void 0 : _project$analytical.trim()) && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      children: project.analytical
    }),
    cao: (view || ((_project$cad = project.cad) === null || _project$cad === void 0 ? void 0 : _project$cad.trim())) && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
      children: [((_project$cad2 = project.cad) === null || _project$cad2 === void 0 ? void 0 : _project$cad2.trim()) && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        children: project.cad
      }), view && /*#__PURE__*/(0, _jsxRuntime.jsxs)("figure", {
        className: `${styles.plate} ${styles.methodFigure}`,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_image.default, {
          src: project.cover,
          alt: project.coverAlt,
          width: 960,
          height: 587,
          sizes: "(max-width: 700px) 94vw, (max-width: 1250px) 46vw, 550px"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("figcaption", {
          children: project.caption
        })]
      })]
    }),
    simulation: ((_project$simulation = project.simulation) === null || _project$simulation === void 0 ? void 0 : _project$simulation.trim()) && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      children: project.simulation
    }),
    "verification-validation": (project.validation.trim() || project.conclusion.trim() || ((_project$difficulties = project.difficulties) === null || _project$difficulties === void 0 ? void 0 : _project$difficulties.trim())) && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
      children: [project.validation.trim() && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        children: project.validation
      }), ((_project$difficulties2 = project.difficulties) === null || _project$difficulties2 === void 0 ? void 0 : _project$difficulties2.trim()) && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
          children: "Difficult\xE9s rencontr\xE9es"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: project.difficulties
        })]
      }), project.conclusion.trim() && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
          children: finished ? "Conclusion et limites" : "Limites de l’étude"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: project.conclusion
        })]
      })]
    }),
    optimisation: ((_project$optimization = project.optimization) === null || _project$optimization === void 0 ? void 0 : _project$optimization.trim()) && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      children: project.optimization
    }),
    resultats: (finished || (!proposed && !project.demo)) && project.results.trim() && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      children: project.results
    }),
    annexes: isHX12 ? (0, _jsxRuntime.jsx)("p", { children: "Extraire tout le ZIP dans un même dossier. Ouvrir 01_Echangeur_thermique.SLDASM pour le montage ou 02_Echangeur_CFD.SLDASM pour le calcul. Le ZIP contient sept fichiers de pièces, les deux assemblages, le STEP, quatre profils DXF, la définition de l’étude et les résultats exportés. Relancer le calcul pour générer le champ 1.fld et animer les trajectoires." }) : annexes.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
      children: annexes.map(file => /*#__PURE__*/(0, _jsxRuntime.jsx)("li", {
        children: /*#__PURE__*/(0, _jsxRuntime.jsx)("a", {
          className: styles.textLink,
          href: file.publicUrl,
          children: file.title
        })
      }, file.id))
    })
  };
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("main", {
    className: styles.page,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("nav", {
      className: styles.breadcrumb,
      "aria-label": "Fil d\u2019Ariane",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
        href: "/projets",
        children: "Projets"
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.ChevronRight, {
        size: 15,
        "aria-hidden": true
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
        "aria-current": "page",
        children: project.title
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("header", {
      className: styles.intro,
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: styles.eyebrow,
        children: [project.field, " ", proposed ? /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: " / Projet propos\xE9"
        }) : /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: project.demo ? " / Démonstration" : finished ? " / Projet terminé" : " / Étude en cours"
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("h1", {
        children: project.title
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        children: project.summary
      }), !drawing && dossierLinks]
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: styles.sheet,
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("figure", {
        className: styles.plate,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_image.default, {
          src: (_view$src = view === null || view === void 0 ? void 0 : view.src) !== null && _view$src !== void 0 ? _view$src : project.cover,
          alt: (_view$alt = view === null || view === void 0 ? void 0 : view.alt) !== null && _view$alt !== void 0 ? _view$alt : project.coverAlt,
          priority: true,
          width: isHX12 ? 1504 : view ? 1086 : 960,
          height: isHX12 ? 562 : view ? 482 : 587,
          sizes: "(max-width: 700px) 94vw, (max-width: 1250px) 62vw, 760px"
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("figcaption", {
          children: [(_view$caption = view === null || view === void 0 ? void 0 : view.caption) !== null && _view$caption !== void 0 ? _view$caption : project.caption, isHX12 ? (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
            children: [
              (0, _jsxRuntime.jsx)("p", { children: (0, _jsxRuntime.jsx)("a", { href: location.pathname.split("/projets/")[0] + view.src, className: styles.textLink, target: "_blank", rel: "noopener noreferrer", children: "Agrandir la capture de la simulation" }) }),
              (0, _jsxRuntime.jsx)("div", { className: "hx12-links", children: annexes.map(file => (0, _jsxRuntime.jsx)("a", {
                href: file.publicUrl, className: styles.textLink, ...(file.id === "hx12-rapport" ? { target: "_blank", rel: "noopener noreferrer" } : { download: true }), children: file.title
              }, file.id)) }),
              drawing && (0, _jsxRuntime.jsx)("p", { children: (0, _jsxRuntime.jsx)("a", {
                href: drawing.publicUrl, className: styles.textLink, target: "_blank", rel: "noopener noreferrer", children: drawing.title
              }) }),
              (0, _jsxRuntime.jsx)("small", { children: "Le ZIP contient l’étude et les résultats exportés. Pour animer les trajectoires, relancez le calcul dans Flow Simulation." })
            ]
          }) : drawing && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
            children: /*#__PURE__*/(0, _jsxRuntime.jsx)("a", {
              className: styles.textLink,
              href: drawing.publicUrl,
              target: "_blank", rel: "noopener noreferrer",
              children: project.demo || proposed ? "Ouvrir le schéma en PDF" : drawing.title
            })
          })]
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("aside", {
        className: styles.record,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("h2", {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Layers3, {
            size: 18,
            "aria-hidden": true
          }), "Fiche technique"]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("dl", {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("dt", {
            children: "Domaines"
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("dd", {
            children: project.categories.map(category => /*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
              href: `/projets?domaine=${category}`,
              children: _domains.domains[category]
            }, category))
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("dt", {
            children: "Comp\xE9tences mobilis\xE9es"
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("dd", {
            children: project.skills.join(" · ")
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("dt", {
            children: proposed || project.demo ? "Outils envisagés" : "Outils et logiciels"
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("dd", {
            children: project.tools.join(" · ")
          }), project.sourceReference && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("dt", {
              children: "R\xE9f\xE9rence du sujet"
            }), /*#__PURE__*/(0, _jsxRuntime.jsx)("dd", {
              children: project.sourceReference
            })]
          }), project.courses.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("dt", {
              children: "Mati\xE8res associ\xE9es"
            }), /*#__PURE__*/(0, _jsxRuntime.jsx)("dd", {
              children: project.courses.map(c => /*#__PURE__*/(0, _jsxRuntime.jsxs)(_link.default, {
                href: `/parcours#${c.semester.toLowerCase()}`,
                children: [c.semester, " \xB7 ", c.title, c.code && ` (${c.code})`]
              }, c.semester + c.title))
            })]
          })]
        }), drawing && dossierLinks]
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_projectDossier.ProjectDossier, {
      slug: project.slug,
      sections: sections
    }, project.slug), /*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
      className: styles.textLink,
      href: "/projets",
      children: "Tous les projets"
    })]
  });
}

},
"app/simulation/page.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = SimulationPage;
exports.metadata = void 0;
var _lucideReact = require("lucide-react");
var _domainPage = require("@/components/editorial/domain-page");
var _jsxRuntime = require("react/jsx-runtime");
const metadata = exports.metadata = {
  title: "Simulation numérique"
};
function SimulationPage() {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_domainPage.DomainPage, {
    title: "Simulation num\xE9rique",
    description: "Mod\xE9lisation du comportement m\xE9canique et thermique sous des conditions de fonctionnement explicites.",
    method: "Le choix du mod\xE8le d\xE9pend de la question pos\xE9e. Les hypoth\xE8ses, les conditions aux limites et la validation d\xE9terminent comment interpr\xE9ter un r\xE9sultat.",
    steps: ["Préciser la grandeur recherchée et les hypothèses physiques.", "Définir les matériaux, la discrétisation et les conditions aux limites.", "Contrôler la sensibilité du calcul et comparer avec une estimation indépendante."],
    icon: /*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Activity, {}),
    domain: "simulation"
  });
}

},
"app/zennoun-akram-mouiz/conception-des-systemes-et-structures-mecaniques/page.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = Home;
exports.metadata = void 0;
var _link = _interopRequireDefault(require("next/link"));
var _publicProfile = require("@/lib/public-profile");
var _siteUrl = require("@/lib/site-url");
var _image = _interopRequireDefault(require("next/image"));
var _lucideReact = require("lucide-react");
var _projectCard = require("@/components/projects/project-card");
var _catalog = require("@/lib/projects/catalog");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const origin = (0, _siteUrl.publicOrigin)();
const metadata = exports.metadata = {
  title: _publicProfile.publicProfile.name + " · " + _publicProfile.publicProfile.specialty,
  ...(origin && {
    alternates: {
      canonical: origin + _publicProfile.publicProfile.homePath
    }
  })
};
const domains = [{
  href: "/conception-cao",
  icon: _lucideReact.DraftingCompass,
  title: "Conception mécanique",
  text: "Passer du besoin fonctionnel à une géométrie qui s’assemble."
}, {
  href: "/simulation",
  icon: _lucideReact.Activity,
  title: "Simulation numérique",
  text: "Traduire les hypothèses en modèles et interpréter leurs limites."
}, {
  href: "/modeles-3d",
  icon: _lucideReact.Boxes,
  title: "Modèles 3D",
  text: "Explorer les formes, les interfaces et les mouvements d’un mécanisme."
}];
function Home() {
  const projects = (0, _catalog.listPublicProjects)().filter(project => project.featured);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("main", {
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("section", {
      className: "hero",
      children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "wrap hero-grid",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          className: "hero-copy",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
            className: "kicker hero-kicker",
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("i", {}), "Portfolio d\u2019ing\xE9nierie m\xE9canique"]
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("h1", {
            children: ["Concevoir.", /*#__PURE__*/(0, _jsxRuntime.jsx)("br", {}), "Simuler.", /*#__PURE__*/(0, _jsxRuntime.jsx)("br", {}), /*#__PURE__*/(0, _jsxRuntime.jsx)("em", {
              children: "Optimiser."
            })]
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
            className: "hero-desc",
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("strong", {
              children: _publicProfile.publicProfile.name
            }), " \xB7 ", /*#__PURE__*/(0, _jsxRuntime.jsx)("bdi", {
              lang: "ar",
              dir: "rtl",
              children: _publicProfile.publicProfile.arabicName
            }), /*#__PURE__*/(0, _jsxRuntime.jsx)("br", {}), "\xC9l\xE8ve ing\xE9nieur \xE0 Annaba, sp\xE9cialit\xE9 \xAB ", _publicProfile.publicProfile.specialty, " \xBB."]
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
            className: "hero-actions",
            children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)(_link.default, {
              className: "primary-btn",
              href: "/projets",
              children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Layers3, {}), "Explorer les projets"]
            }), /*#__PURE__*/(0, _jsxRuntime.jsxs)(_link.default, {
              className: "outline-btn",
              href: "/parcours",
              children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.BookOpen, {}), "Mon parcours"]
            })]
          })]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("figure", {
          className: "assembly",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
            className: "visual-top",
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
              className: "target"
            }), "Vue \xE9clat\xE9e"]
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_image.default, {
            src: "/images/ensemble-planetaire.webp",
            alt: "Illustration d\u2019un train \xE9picyclo\xEFdal en vue \xE9clat\xE9e, avec arbre, couronne dent\xE9e et porte-satellites.",
            width: 1300,
            height: 867,
            priority: true,
            sizes: "(max-width: 730px) 100vw, 58vw"
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("figcaption", {
            children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
              children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Box, {
                size: 16
              }), "Train \xE9picyclo\xEFdal"]
            }), /*#__PURE__*/(0, _jsxRuntime.jsx)("small", {
              children: "Illustration de principe"
            })]
          })]
        })]
      })
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: "institute",
      children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "wrap institute-row",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.GraduationCap, {}), "Universit\xE9 Badji Mokhtar \u2013 Annaba"]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.DraftingCompass, {}), "G\xE9nie m\xE9canique"]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.MapPin, {}), "Annaba, Alg\xE9rie"]
        })]
      })
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
      className: "wrap home-section",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "section-row",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
            className: "kicker",
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("i", {}), "Portfolio technique"]
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("h2", {
            children: ["Projets \xE0 d\xE9couvrir", /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
              children: "."
            })]
          })]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)(_link.default, {
          className: "secondary-btn",
          href: "/projets",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.SlidersHorizontal, {}), "Tous les projets"]
        })]
      }), projects.length ? /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        className: "project-row",
        children: projects.slice(0, 3).map(project => /*#__PURE__*/(0, _jsxRuntime.jsx)(_projectCard.ProjectCard, {
          project: project
        }, project.slug))
      }) : /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        children: "Aucun projet publi\xE9 pour le moment."
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("section", {
      className: "disciplines",
      children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "wrap home-section",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
          className: "kicker",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("i", {}), "Domaines d\u2019\xE9tude"]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("h2", {
          children: ["Du dessin au calcul", /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            children: "."
          })]
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
          className: "domain-grid",
          children: domains.map(({
            href,
            icon: Icon,
            title,
            text
          }) => /*#__PURE__*/(0, _jsxRuntime.jsxs)(_link.default, {
            href: href,
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(Icon, {
              size: 29
            }), /*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
              children: title
            }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
              children: text
            })]
          }, href))
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)(_link.default, {
          className: "text-link",
          href: "/competences",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.ScanLine, {
            size: 17
          }), "Consulter les comp\xE9tences techniques"]
        })]
      })
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
      className: "wrap home-section profile-band",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
          className: "kicker",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("i", {}), "Profil \xE9tudiant"]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("h2", {
          children: [_publicProfile.publicProfile.name, /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            children: "."
          })]
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: "Dipl\xF4me d\u2019Ing\xE9nieur d\u2019\xC9tat en pr\xE9paration \xB7 Facult\xE9 de Technologie"
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "profile-actions",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)(_link.default, {
          className: "secondary-btn",
          href: "/cv",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.FileUser, {}), "Consulter le CV"]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)(_link.default, {
          className: "primary-btn",
          href: "/contact",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Mail, {}), "Contact"]
        })]
      })]
    })]
  });
}

},
"components/editorial/contact-form.tsx":function(module,exports,require){
"use strict";
"use client";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ContactForm = ContactForm;
var _react = require("react");
var _lucideReact = require("lucide-react");
var _zod = require("zod");
var _jsxRuntime = require("react/jsx-runtime");
const styles = require("./editorial.module.css");

// Keep the same validation rules without Zod's optional dynamic-code probe.
_zod.z.config({
  jitless: true
});
const schema = _zod.z.object({
  name: _zod.z.string().trim().min(1, "Indiquez votre nom.").max(100, "100 caractères maximum."),
  email: _zod.z.string().trim().email("Indiquez une adresse e-mail valide.").max(254, "Adresse trop longue."),
  subject: _zod.z.string().trim().min(1, "Renseignez l’objet du message.").max(140, "140 caractères maximum.").regex(/^[^\r\n]+$/, "L’objet doit tenir sur une seule ligne."),
  message: _zod.z.string().trim().min(1, "Écrivez votre message.").max(4000, "4 000 caractères maximum.")
});
const fields = [{
  name: "name",
  label: "Votre nom",
  limit: 100,
  autoComplete: "name"
}, {
  name: "email",
  label: "Votre e-mail",
  limit: 254,
  autoComplete: "email"
}, {
  name: "subject",
  label: "Objet",
  limit: 140
}, {
  name: "message",
  label: "Message",
  limit: 4000
}];
function formatBody(data) {
  return data.message + "\n\n" + data.name + "\n" + data.email;
}
function ContactForm({
  recipient
}) {
  const [draft, setDraft] = (0, _react.useState)(null);
  const [errors, setErrors] = (0, _react.useState)({});
  const [feedback, setFeedback] = (0, _react.useState)("");
  const body = draft ? formatBody(draft) : "";
  const text = draft ? "Objet : " + draft.subject + "\n\n" + body : "";
  function edit(field, value) {
    setDraft(null);
    setFeedback("");
    if (!errors[field]) return;
    const result = schema.shape[field].safeParse(value);
    setErrors(previous => ({
      ...previous,
      [field]: result.success ? undefined : result.error.issues[0].message
    }));
  }
  function prepare(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) {
      var _form$elements$namedI;
      const nextErrors = {};
      for (const issue of result.error.issues) {
        var _nextErrors$field;
        const field = issue.path[0];
        (_nextErrors$field = nextErrors[field]) !== null && _nextErrors$field !== void 0 ? _nextErrors$field : nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      (_form$elements$namedI = form.elements.namedItem(Object.keys(nextErrors)[0])) === null || _form$elements$namedI === void 0 || _form$elements$namedI.focus();
      return;
    }
    setErrors({});
    setDraft(result.data);
    setFeedback("Le brouillon est prêt.");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setFeedback("Brouillon copié dans le presse-papiers.");
    } catch {
      setFeedback("Copie automatique indisponible. Vous pouvez sélectionner le texte du brouillon ou le télécharger.");
    }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([text], {
      type: "text/plain;charset=utf-8"
    }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "message-portfolio.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setFeedback("Le téléchargement du brouillon a été demandé.");
  }
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
    className: styles.contact,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
      children: "Pr\xE9parer un message"
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      children: "Tous les champs sont requis."
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("noscript", {
      children: /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        children: "Activez JavaScript pour pr\xE9parer un brouillon sur cet appareil."
      })
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("form", {
      method: "dialog",
      noValidate: true,
      onSubmit: prepare,
      children: [fields.map(({
        name,
        label,
        limit,
        autoComplete
      }) => {
        const props = {
          id: "contact-" + name,
          name,
          maxLength: limit,
          required: true,
          autoComplete,
          onChange: event => edit(name, event.currentTarget.value),
          "aria-invalid": !!errors[name],
          "aria-describedby": errors[name] ? name + "-error" : undefined
        };
        return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          className: styles.field,
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("label", {
            htmlFor: props.id,
            children: label
          }), name === "message" ? /*#__PURE__*/(0, _jsxRuntime.jsx)("textarea", {
            ...props,
            rows: 6
          }) : /*#__PURE__*/(0, _jsxRuntime.jsx)("input", {
            ...props,
            type: name === "email" ? "email" : "text"
          }), errors[name] && /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            id: name + "-error",
            className: styles.fieldError,
            children: errors[name]
          })]
        }, name);
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("button", {
        className: styles.button,
        type: "submit",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.NotebookPen, {
          size: 18,
          "aria-hidden": "true"
        }), "Pr\xE9parer le brouillon"]
      })]
    }), draft && /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
      className: styles.draft,
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
        children: "Votre brouillon"
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("pre", {
        children: text
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: styles.links,
        children: [recipient && /*#__PURE__*/(0, _jsxRuntime.jsxs)("a", {
          className: styles.button,
          href: "mailto:" + recipient + "?subject=" + encodeURIComponent(draft.subject) + "&body=" + encodeURIComponent(body),
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Mail, {
            size: 16
          }), "Ouvrir ma messagerie"]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("button", {
          className: styles.secondary,
          onClick: copy,
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Copy, {
            size: 16
          }), "Copier"]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("button", {
          className: styles.secondary,
          onClick: download,
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Download, {
            size: 16
          }), "T\xE9l\xE9charger (.txt)"]
        })]
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      role: "status",
      "aria-live": "polite",
      children: feedback && /*#__PURE__*/(0, _jsxRuntime.jsxs)("p", {
        className: styles.note,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Check, {
          size: 16,
          "aria-hidden": "true"
        }), " ", feedback]
      })
    })]
  });
}

},
"components/editorial/dashboard-preview.tsx":function(module,exports,require){
"use strict";
"use client";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DashboardPreview = DashboardPreview;
var _react = require("react");
var _link = _interopRequireDefault(require("next/link"));
var _lucideReact = require("lucide-react");
var _publicProfile = require("@/lib/public-profile");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const styles = require("./editorial.module.css");
const sections = [{
  id: "overview",
  label: "Vue d’ensemble",
  icon: _lucideReact.LayoutDashboard
}, {
  id: "projects",
  label: "Projets",
  icon: _lucideReact.Folder
}, {
  id: "files",
  label: "Fichiers",
  icon: _lucideReact.Files,
  title: "Fichiers techniques",
  text: "Consultez les documents et les images publiés à chaque étape du projet.",
  href: "/projets",
  action: "Ouvrir un dossier"
}, {
  id: "library",
  label: "Bibliothèque",
  icon: _lucideReact.BookOpen,
  title: "Bibliothèque académique",
  text: "Les cours, TD et TP seront classés par semestre et par matière. Le programme est déjà consultable.",
  href: "/parcours",
  action: "Consulter le programme"
}, {
  id: "documents",
  label: "Documents",
  icon: _lucideReact.FileText,
  title: "Documents publics",
  text: "Les pièces publiées sont classées par projet et par étape.",
  href: "/documents",
  action: "Consulter les documents"
}, {
  id: "models",
  label: "Modèles 3D",
  icon: _lucideReact.Box,
  title: "Modèles 3D",
  text: "Les fichiers CAO sont associés aux dossiers de conception.",
  href: "/modeles-3d",
  action: "Voir les modèles publics"
}, {
  id: "simulation",
  label: "Simulations",
  icon: _lucideReact.Activity,
  title: "Simulations numériques",
  text: "Retrouvez les études et les sujets proposés en simulation mécanique et thermique.",
  href: "/simulation",
  action: "Consulter les études"
}, {
  id: "skills",
  label: "Compétences",
  icon: _lucideReact.Wrench,
  title: "Domaines de compétences",
  text: "Les méthodes de conception et de calcul sont réparties en neuf domaines scientifiques.",
  href: "/competences",
  action: "Voir les domaines"
}, {
  id: "profile",
  label: "Profil et CV",
  icon: _lucideReact.User,
  title: _publicProfile.publicProfile.name,
  text: _publicProfile.publicProfile.title + " · " + _publicProfile.publicProfile.university,
  href: "/cv",
  action: "Voir la fiche publique"
}, {
  id: "messages",
  label: "Messages",
  icon: _lucideReact.Mail,
  title: "Messagerie",
  text: "La réception dans le tableau de bord sera activée avec le service de contact sécurisé."
}, {
  id: "settings",
  label: "Paramètres",
  icon: _lucideReact.Settings,
  title: "Configuration",
  text: "Cette prévisualisation utilise les données de démonstration du portfolio. Les réglages de publication seront accessibles après authentification administrateur."
}];
function DashboardPreview({
  projects
}) {
  var _sections$find;
  const [active, setActive] = usePageOption("section", "overview", value => sections.some(item => item.id === value));
  const selected = (_sections$find = sections.find(item => item.id === active)) !== null && _sections$find !== void 0 ? _sections$find : sections[0];
  const Icon = selected.icon;
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: styles.dash,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("nav", {
      className: styles.dashNav,
      "aria-label": "Sections du tableau de bord",
      children: sections.map(item => /*#__PURE__*/(0, _jsxRuntime.jsxs)("button", {
        "aria-pressed": active === item.id,
        "aria-controls": "preview-panel",
        onClick: () => setActive(item.id),
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(item.icon, {
          size: 17,
          "aria-hidden": "true"
        }), item.label]
      }, item.id))
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      id: "preview-panel",
      role: "region",
      "aria-label": selected.label,
      children: [active === "overview" && /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: styles.metricGrid,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          className: styles.metric,
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Folder, {
            size: 20,
            "aria-hidden": "true"
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("strong", {
            children: projects.length
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            children: "Projets au catalogue"
          })]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
          className: styles.metric,
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.GraduationCap, {
            size: 20,
            "aria-hidden": "true"
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("strong", {
            children: "10"
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            children: "Semestres"
          })]
        })]
      }), active === "overview" || active === "projects" ? /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
        className: styles.panel,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          children: "Catalogue des projets"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: "Ouvrir une fiche pour consulter son contenu public."
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
          className: styles.list,
          children: projects.map(project => /*#__PURE__*/(0, _jsxRuntime.jsxs)("li", {
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Folder, {
              size: 18,
              "aria-hidden": "true"
            }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
              className: styles.textLink,
              href: "/projets/" + project.slug,
              children: project.title
            })]
          }, project.slug))
        })]
      }) : "title" in selected && /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
        className: styles.panel,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
          className: styles.skillIcon,
          children: /*#__PURE__*/(0, _jsxRuntime.jsx)(Icon, {
            "aria-hidden": "true"
          })
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          children: selected.title
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: selected.text
        }), "href" in selected && /*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
          className: styles.textLink,
          href: selected.href,
          children: selected.action
        })]
      })]
    })]
  });
}

},
"components/editorial/domain-page.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DomainPage = DomainPage;
var _projectCard = require("@/components/projects/project-card");
var _catalog = require("@/lib/projects/catalog");
var _pageFrame = require("./page-frame");
var _jsxRuntime = require("react/jsx-runtime");
const styles = require("./editorial.module.css");
function DomainPage({
  title,
  description,
  method,
  steps,
  domain,
  icon
}) {
  const projects = _catalog.filterProjects(_catalog.listPublicProjects(), "", domain);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_pageFrame.PageFrame, {
    section: title,
    title: title,
    description: description,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: styles.grid,
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
        className: styles.panel,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          children: "D\xE9marche de l\u2019\xE9tude"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: method
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
          className: styles.list,
          children: steps.map(step => /*#__PURE__*/(0, _jsxRuntime.jsx)("li", {
            children: step
          }, step))
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("aside", {
        className: styles.aside,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
          className: styles.skillIcon,
          "aria-hidden": "true",
          children: icon
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          children: "Ressources associ\xE9es"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: "Les mati\xE8res du parcours donnent le contexte universitaire des m\xE9thodes pr\xE9sent\xE9es."
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_pageFrame.PaperLink, {
          href: "/parcours",
          children: "Consulter les mati\xE8res"
        })]
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
      className: styles.related,
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
        children: "Projets associés"
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: styles.relatedList,
        children: [projects.map(project => /*#__PURE__*/(0, _jsxRuntime.jsx)(_projectCard.ProjectCard, {
          project: project
        }, project.slug)), projects.length === 0 && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: "Aucune \xE9tude publique disponible pour ce domaine."
        })]
      })]
    })]
  });
}

},
"components/editorial/page-frame.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.EmptyShelf = EmptyShelf;
exports.FactList = FactList;
exports.PageFrame = PageFrame;
exports.PaperLink = PaperLink;
var _link = _interopRequireDefault(require("next/link"));
var _publicProfile = require("@/lib/public-profile");
var _lucideReact = require("lucide-react");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const styles = require("./editorial.module.css");
function PageFrame({
  section,
  title,
  description,
  children
}) {
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("main", {
    className: styles.page,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("header", {
      className: styles.intro,
      children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: styles.inner,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("nav", {
          className: styles.crumbs,
          "aria-label": "Fil d\u2019Ariane",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
            href: _publicProfile.publicProfile.homePath,
            children: "Accueil"
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.ChevronRight, {
            size: 15,
            "aria-hidden": "true"
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
            "aria-current": "page",
            children: section
          })]
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("h1", {
          children: title
        }), description && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          className: styles.lead,
          children: description
        })]
      })
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: styles.body,
      children: children
    })]
  });
}
function PaperLink({
  href,
  children
}) {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
    className: styles.button,
    href: href,
    children: children
  });
}
function FactList({
  facts
}) {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)("dl", {
    className: styles.facts,
    children: facts.map(([label, value]) => /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("dt", {
        children: label
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("dd", {
        children: value
      })]
    }, label))
  });
}
function EmptyShelf({
  symbol,
  title,
  children,
  href,
  action
}) {
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
    className: styles.empty,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: styles.emptyIcon,
      "aria-hidden": "true",
      children: symbol
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
        children: title
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
        children: children
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(PaperLink, {
        href: href,
        children: action
      })]
    })]
  });
}

},
"components/projects/project-card.tsx":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectCard = ProjectCard;
const jsx_runtime_1 = require("react/jsx-runtime");
const image_1 = __importDefault(require("next/image"));
const link_1 = __importDefault(require("next/link"));
const lucide_react_1 = require("lucide-react");
const projects_module_css_1 = __importDefault(require("./projects.module.css"));
function ProjectCard({ project }) {
    const Icon = project.categories[0] === "thermique" ? lucide_react_1.Waves :
        project.categories[0] === "structures" ? lucide_react_1.Workflow : lucide_react_1.Box;
    const view = project.conceptView;
    return ((0, jsx_runtime_1.jsx)("article", { className: projects_module_css_1.default.card, children: (0, jsx_runtime_1.jsxs)(link_1.default, { href: `/projets/${project.slug}`, className: projects_module_css_1.default.cardLink, children: [(0, jsx_runtime_1.jsx)("div", { className: projects_module_css_1.default.cardFigure, children: (0, jsx_runtime_1.jsx)(image_1.default, { src: view?.src ?? project.cover, alt: view?.alt ?? project.coverAlt, width: project.slug === "echangeur-thermique" ? 1504 : view ? 1086 : 960, height: project.slug === "echangeur-thermique" ? 562 : view ? 482 : 587, sizes: "(max-width: 730px) 95vw, (max-width: 960px) 48vw, 410px" }) }), (0, jsx_runtime_1.jsxs)("div", { className: projects_module_css_1.default.cardBody, children: [(0, jsx_runtime_1.jsxs)("div", { className: projects_module_css_1.default.cardMeta, children: [(0, jsx_runtime_1.jsxs)("span", { className: projects_module_css_1.default.field, children: [(0, jsx_runtime_1.jsx)(Icon, { size: 16, "aria-hidden": true }), project.field] }), project.progress === "proposé" ? (0, jsx_runtime_1.jsx)("span", { className: projects_module_css_1.default.demo, children: "Projet propos\u00E9" }) : (0, jsx_runtime_1.jsx)("span", { className: projects_module_css_1.default.demo, children: project.demo ? "Démonstration" : project.progress === "terminé" ? "Projet terminé" : "Étude en cours" })] }), (0, jsx_runtime_1.jsx)("h3", { children: project.title }), (0, jsx_runtime_1.jsx)("p", { children: project.summary }), (0, jsx_runtime_1.jsx)("ul", { className: "project-tools", "aria-label": "Outils du dossier", children: project.tools.map(tool => (0, jsx_runtime_1.jsx)("li", { children: tool }, tool)) })] })] }) }));
}

},
"components/projects/owner-access.tsx":function(module,exports,require){
"use strict";
"use client";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useOwnerAccess = useOwnerAccess;
var _react = require("react");
var _jsxRuntime = require("react/jsx-runtime");
const styles = require("./projects.module.css");
const key = "cssm.owner.browser.v1";
const ownerId = 216971051;
const repositoryId = 1218389654;
const workflowId = 443219847;
const repository = "akrem23dzd/mechanical-systems-and-structures-design";
const workflow = "https://github.com/" + repository + "/actions/workflows/check-owner-access.yml";
const api = "https://api.github.com/repos/" + repository + "/actions/workflows/" + workflowId + "/runs";
const month = 30 * 24 * 60 * 60 * 1000;
const hex = data => Array.from(data, byte => byte.toString(16).padStart(2, "0")).join("");
async function isApproved(code, signal) {
  const since = new Date(Date.now() - month).toISOString().slice(0, 10);
  const filters = new URLSearchParams({
    event: "workflow_dispatch",
    branch: "main",
    actor: "akrem23dzd",
    status: "success",
    created: ">=" + since,
    per_page: "100"
  });
  const response = await fetch(api + "?" + filters, {
    signal,
    credentials: "omit",
    cache: "no-store",
    redirect: "error"
  });
  if (!response.ok) throw new Error("GitHub indisponible");
  const data = await response.json();
  return data.workflow_runs.some(run => {
    var _run$actor, _run$repository, _run$created_at;
    return ((_run$actor = run.actor) === null || _run$actor === void 0 ? void 0 : _run$actor.id) === ownerId && ((_run$repository = run.repository) === null || _run$repository === void 0 ? void 0 : _run$repository.id) === repositoryId && run.workflow_id === workflowId && run.event === "workflow_dispatch" && run.head_branch === "main" && run.conclusion === "success" && run.display_title === "CSSM device " + code && Date.parse((_run$created_at = run.created_at) !== null && _run$created_at !== void 0 ? _run$created_at : "") >= Date.now() - month;
  });
}
async function readTabCode(requested) {
  var _sessionStorage$getIt;
  let seed = (_sessionStorage$getIt = sessionStorage.getItem(key)) !== null && _sessionStorage$getIt !== void 0 ? _sessionStorage$getIt : "";
  if (!/^[a-f0-9]{64}$/.test(seed)) {
    if (!requested) return "";
    seed = hex(crypto.getRandomValues(new Uint8Array(32)));
    sessionStorage.setItem(key, seed);
  }
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("CSSM owner v1/" + seed));
  return hex(new Uint8Array(digest));
}
function useOwnerAccess() {
  const [approved, setApproved] = (0, _react.useState)(false);
  const [session, setSession] = (0, _react.useState)(null);
  const {
    setup,
    code
  } = session !== null && session !== void 0 ? session : {
    setup: false,
    code: ""
  };
  const [message, setMessage] = (0, _react.useState)("");
  const [attempt, setAttempt] = (0, _react.useState)(0);
  (0, _react.useEffect)(() => {
    const requested = new URLSearchParams(location.search).get("gestion") === "1";
    let active = true;
    // Retry the storage step too, in case permissions changed since the first attempt.
    readTabCode(requested).then(fingerprint => {
      if (!active || !fingerprint) return;
      setSession({
        setup: requested,
        code: fingerprint
      });
      setMessage("Vérification en cours…");
    }).catch(() => {
      if (!active || !requested) return;
      setSession({
        setup: true,
        code: ""
      });
      setMessage("Autorisez le stockage de session dans ce navigateur pour activer la gestion.");
    });
    return () => {
      active = false;
    };
  }, [attempt]);
  (0, _react.useEffect)(() => {
    const fingerprint = session === null || session === void 0 ? void 0 : session.code;
    if (!fingerprint) return;
    let pending;
    function cancel() {
      var _pending;
      (_pending = pending) === null || _pending === void 0 || _pending.abort();
      pending = undefined;
    }
    function suspend() {
      cancel();
      setApproved(false);
    }
    const verify = async () => {
      cancel();
      const controller = new AbortController();
      pending = controller;
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      try {
        // A restored history entry may outlive the tab's signed-in session.
        const current = await readTabCode(false);
        if (pending !== controller) return;
        if (current !== fingerprint) {
          setApproved(false);
          setSession(null);
          return;
        }
        const valid = await isApproved(fingerprint, controller.signal);
        if (pending !== controller) return;
        if (controller.signal.aborted) throw new Error("Délai dépassé");
        setApproved(valid);
        setMessage(valid ? "" : "En attente d’une autorisation du propriétaire sur GitHub.");
      } catch {
        if (pending !== controller) return;
        setApproved(false);
        setMessage("Vérification GitHub indisponible. Réessayez dans un instant.");
      } finally {
        window.clearTimeout(timeout);
        if (pending === controller) pending = undefined;
      }
    };
    const restore = event => {
      if (event.persisted) void verify();
    };
    void verify();
    window.addEventListener("focus", verify);
    window.addEventListener("pagehide", suspend);
    window.addEventListener("pageshow", restore);
    const timer = window.setInterval(verify, 10 * 60 * 1000);
    return () => {
      cancel();
      window.removeEventListener("focus", verify);
      window.removeEventListener("pagehide", suspend);
      window.removeEventListener("pageshow", restore);
      window.clearInterval(timer);
    };
  }, [session]);
  function close() {
    setSession(null);
    setApproved(false);
    setMessage("");
    try {
      sessionStorage.removeItem(key);
    } catch {/* Storage may now be blocked. */}
    const url = new URL(location.href);
    url.searchParams.delete("gestion");
    history.replaceState(history.state, "", url);
  }
  const controls = approved ? /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
    type: "button",
    className: styles.ownerButton,
    onClick: close,
    children: "Quitter le mode propri\xE9taire"
  }) : setup && /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: styles.ownerAccess,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
      children: "Autoriser cet onglet"
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      children: "Copiez le code de votre propre onglet. Sur GitHub, avec le compte akrem23dzd, choisissez \xAB Run workflow \xBB sur la branche main et collez ce code. Revenez ici apr\xE8s la fin de la v\xE9rification. Fermer cet onglet met fin \xE0 l\u2019acc\xE8s."
    }), code && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("label", {
        children: ["Code de cet onglet", /*#__PURE__*/(0, _jsxRuntime.jsx)("input", {
          readOnly: true,
          value: code,
          onFocus: event => event.currentTarget.select()
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("a", {
        href: workflow,
        target: "_blank",
        rel: "noopener noreferrer",
        children: "Ouvrir l\u2019autorisation sur GitHub"
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
      type: "button",
      className: styles.ownerButton,
      onClick: () => setAttempt(n => n + 1),
      children: "V\xE9rifier l\u2019autorisation"
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
      "aria-live": "polite",
      children: message
    })]
  });
  return {
    approved,
    controls
  };
}

},
"components/projects/project-dossier.tsx":function(module,exports,require){
"use strict";
"use client";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ProjectDossier = ProjectDossier;
var _react = require("react");
var _image = _interopRequireDefault(require("next/image"));
var _lucideReact = require("lucide-react");
var _methodology = require("@/lib/projects/methodology");
var _ownerAccess = require("./owner-access");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const styles = require("./projects.module.css");
const repository = "https://github.com/akrem23dzd/mechanical-systems-and-structures-design";
const imageFormat = /\.(avif|gif|jpe?g|png|webp)$/i;
function readPaths(value) {
  if (!Array.isArray(value)) throw new Error("Index invalide");
  return [...new Set(value.filter(path => {
    if (typeof path !== "string") return false;
    const [stage, group, ...parts] = path.split("/");
    return _methodology.dossierStages.some(s => s.id === stage) && (group === "images" || group === "documents") && parts.length > 0 && parts.every(p => p.length > 0 && !p.startsWith(".") && !p.includes("\\"));
  }))].sort((a, b) => a.localeCompare(b, "fr", {
    numeric: true
  }));
}
function FilePreview({
  src
}) {
  const [failed, setFailed] = (0, _react.useState)(false);
  return failed ? /*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Paperclip, {
    size: 17,
    "aria-hidden": true
  }) : /*#__PURE__*/(0, _jsxRuntime.jsx)(_image.default, {
    unoptimized: true,
    src: src,
    alt: "",
    width: 300,
    height: 190,
    className: styles.fileThumb,
    onError: () => setFailed(true)
  });
}
function UploadActions({
  folder,
  stage
}) {
  const destination = repository + "/upload/main/" + folder + "/" + stage.id;
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
    className: styles.uploadActions,
    role: "group",
    "aria-label": "Ajouter des pièces à l’étape « " + stage.title + " »",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("a", {
      className: styles.uploadDoc,
      href: destination + "/documents",
      target: "_blank",
      rel: "noopener noreferrer",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.FileUp, {
        size: 19,
        "aria-hidden": true
      }), "Ajouter un fichier"]
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("a", {
      className: styles.uploadPhoto,
      href: destination + "/images",
      target: "_blank",
      rel: "noopener noreferrer",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.ImagePlus, {
        size: 19,
        "aria-hidden": true
      }), "Ajouter des images"]
    })]
  });
}
function ProjectDossier({
  slug,
  sections
}) {
  var _dossierStages$find;
  const owner = (0, _ownerAccess.useOwnerAccess)();
  const [stage, setStage] = (0, _react.useState)(_methodology.dossierStages[0].id);
  const [paths, setPaths] = (0, _react.useState)([]);
  const [status, setStatus] = (0, _react.useState)("loading");
  const [refresh, setRefresh] = (0, _react.useState)(0);
  const pendingStage = (0, _react.useRef)(null);
  const sourceFolder = "cssm/pieces-projets/" + slug;
  const selectedStage = (_dossierStages$find = _methodology.dossierStages.find(s => s.id === stage)) !== null && _dossierStages$find !== void 0 ? _dossierStages$find : _methodology.dossierStages[0];
  const assetFolder = "/pieces-projets/" + slug + "/";
  const visibleStages = _methodology.dossierStages.map(stage => ({
    stage,
    content: sections[stage.id],
    files: paths.filter(path => path.startsWith(stage.id + "/"))
  })).filter(({
    content,
    files
  }) => owner.approved || content || files.length > 0);
  (0, _react.useEffect)(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      controller.abort();
      setStatus("error");
    }, 15000);
    // Both Next and the mounted Pages release keep the media folder alongside /projets/.
    const mount = location.pathname.split("/projets/")[0];
    fetch(mount + assetFolder + "index.json", {
      cache: "no-cache",
      signal: controller.signal,
      credentials: "omit",
      redirect: "error"
    }).then(response => {
      if (!response.ok) throw new Error("Index indisponible");
      return response.json();
    }).then(readPaths).then(items => {
      if (!controller.signal.aborted) {
        // New files can shift an already present target to the next grid row.
        // Respect manual scrolling and history restoration away from that section.
        const active = _methodology.dossierStages.find(s => location.hash === "#" + s.id);
        if (active && refresh === 0) {
          const node = document.getElementById(active.id);
          if (node) {
            const margin = parseFloat(getComputedStyle(node).scrollMarginTop) || 0;
            const top = node.getBoundingClientRect().top;
            const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
            if (Math.abs(top - margin) <= 2 || (atEnd && top > margin && top < window.innerHeight))
              pendingStage.current = active.id;
          }
        }
        setPaths(items);
        setStatus("ready");
      }
    }).catch(() => {
      if (!controller.signal.aborted) setStatus("error");
    }).finally(() => window.clearTimeout(timeout));
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [assetFolder, refresh]);

  // Keep a missing destination through a failed or empty first request.
  (0, _react.useEffect)(() => {
    const trackStage = () => {
      const target = _methodology.dossierStages.find(s => location.hash === "#" + s.id);
      pendingStage.current = target && !document.getElementById(target.id) ? target.id : null;
    };
    trackStage();
    window.addEventListener("hashchange", trackStage);
    return () => window.removeEventListener("hashchange", trackStage);
  }, [slug]);
  (0, _react.useLayoutEffect)(() => {
    const id = pendingStage.current;
    if (!id) return;
    const section = document.getElementById(id);
    if (!section) return;
    pendingStage.current = null;
    if (location.hash === "#" + id) section.scrollIntoView();
  }, [paths, owner.approved]);
  function refreshFiles() {
    if (status === "loading") return;
    setStatus("loading");
    setRefresh(value => value + 1);
  }
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      id: "pieces-jointes",
      className: styles.attachmentPanel,
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h2", {
          id: "ajouter-des-fichiers",
          children: "Dossier du projet"
        }), owner.approved && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: "Choisissez une rubrique et confirmez la publication sur GitHub. Les pi\xE8ces publi\xE9es sont accessibles \xE0 tous."
        })]
      }), owner.controls, owner.approved && /*#__PURE__*/(0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("label", {
          className: styles.stageSelect,
          children: ["\xC9tape du dossier", /*#__PURE__*/(0, _jsxRuntime.jsx)("select", {
            value: stage,
            onChange: event => setStage(event.target.value),
            children: _methodology.dossierStages.map((s, index) => /*#__PURE__*/(0, _jsxRuntime.jsxs)("option", {
              value: s.id,
              children: [index + 1, ". ", s.title]
            }, s.id))
          })]
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(UploadActions, {
          folder: sourceFolder,
          stage: selectedStage
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          className: styles.uploadNote,
          children: "Publication avec le compte akrem23dzd \xB7 25 Mio par fichier dans le navigateur."
        })]
      }), visibleStages.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsx)("nav", {
        "aria-label": "Sommaire du dossier",
        children: visibleStages.map(({
          stage,
          files
        }, index) => /*#__PURE__*/(0, _jsxRuntime.jsxs)("a", {
          href: "#" + stage.id,
          children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
            children: [index + 1, ". ", stage.title]
          }), files.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsxs)("small", {
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Paperclip, {
              size: 14,
              "aria-hidden": true
            }), files.length, " ", files.length === 1 ? "pièce" : "pièces"]
          })]
        }, stage.id))
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: styles.fileStatus,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          role: "status",
          children: status === "loading" ? "Chargement des pièces…" : status === "error" ? paths.length ? "Actualisation impossible. La dernière liste chargée reste affichée." : "La liste des pièces est momentanément indisponible." : paths.length ? `${paths.length} ${paths.length === 1 ? "pièce publiée" : "pièces publiées"}` : owner.approved || refresh > 0 ? "Aucune pièce jointe pour le moment." : ""
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          type: "button",
          onClick: refreshFiles,
          "aria-disabled": status === "loading",
          children: status === "ready" && !paths.length && !owner.approved && !refresh ? "Actualiser les pièces jointes" : "Actualiser"
        })]
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
      className: styles.dossier,
      children: visibleStages.map(({
        stage: s,
        files,
        content
      }, index) => {
        return /*#__PURE__*/(0, _jsxRuntime.jsxs)("section", {
          id: s.id,
          "aria-labelledby": s.id + "-titre",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("h2", {
            id: s.id + "-titre",
            children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
              className: styles.stageNumber,
              children: [index + 1, "."]
            }), " ", s.title]
          }), content, owner.approved && !content && files.length === 0 && /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
            children: s.evidence
          }), owner.approved && /*#__PURE__*/(0, _jsxRuntime.jsx)(UploadActions, {
            folder: sourceFolder,
            stage: s
          }), files.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
            className: styles.stageFiles,
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("h3", {
              children: "Pi\xE8ces jointes"
            }), /*#__PURE__*/(0, _jsxRuntime.jsx)("ul", {
              children: files.map(path => {
                const encoded = path.split("/").map(encodeURIComponent).join("/");
                const [, group, ...parts] = path.split("/");
                const name = parts.join(" / ");
                const isImage = group === "images" && imageFormat.test(path);
                const inline = isImage || /\.pdf$/i.test(path);
                const download = /\.(csv|zip)$/i.test(path);
                const href = inline || download ? location.pathname.split("/projets/")[0] + assetFolder + encoded :
                  repository + "/raw/refs/heads/main/" + sourceFolder + "/" + encoded;
                return /*#__PURE__*/(0, _jsxRuntime.jsx)("li", {
                  children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("a", {
                    href: href,
                    ...(download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" }),
                    children: [isImage ? /*#__PURE__*/(0, _jsxRuntime.jsx)(FilePreview, {
                      src: assetFolder + encoded
                    }, refresh) : /*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Paperclip, {
                      size: 17,
                      "aria-hidden": true
                    }), /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
                      children: name
                    })]
                  })
                }, path);
              })
            })]
          })]
        }, s.id);
      })
    })]
  });
}

},
"components/shell/brand.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Brand = Brand;
var _link = _interopRequireDefault(require("next/link"));
var _publicProfile = require("@/lib/public-profile");
var _lucideReact = require("lucide-react");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function Brand() {
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_link.default, {
    href: _publicProfile.publicProfile.homePath,
    className: "brand",
    "aria-label": "CSSM Engineering Portfolio \u2014 Accueil",
    children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
      className: "brand-mark",
      "aria-hidden": "true",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Hexagon, {
        size: 43,
        strokeWidth: 1.5
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Box, {
        size: 25,
        strokeWidth: 1.6
      })]
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("span", {
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("strong", {
        children: ["CSSM", /*#__PURE__*/(0, _jsxRuntime.jsx)("span", {
          children: "."
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)("small", {
        children: "Engineering Portfolio"
      })]
    })]
  });
}

},
"components/shell/footer.tsx":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Footer = Footer;
var _link = _interopRequireDefault(require("next/link"));
var _brand = require("./brand");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function Footer() {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)("footer", {
    className: "site-footer",
    children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "wrap footer-inner",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_brand.Brand, {}), /*#__PURE__*/(0, _jsxRuntime.jsx)("p", {
          children: "Conception, Simulation & Mechanical Design"
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("nav", {
        "aria-label": "Ressources",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
          href: "/documents",
          children: "Documents publics"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
          href: "/modeles-3d",
          children: "Mod\xE8les 3D"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
          href: "/cv",
          children: "Curriculum vit\xE6"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
          href: "/contact",
          children: "Contact"
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
          href: "/dashboard",
          children: "Aper\xE7u du dashboard"
        })]
      })]
    })
  });
}

},
"components/shell/header.tsx":function(module,exports,require){
"use strict";
"use client";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Header = Header;
var _react = require("react");
var _navigation = require("next/navigation");
var _link = _interopRequireDefault(require("next/link"));
var Dialog = _interopRequireWildcard(require("@radix-ui/react-dialog"));
var _lucideReact = require("lucide-react");
var _brand = require("./brand");
var _publicProfile = require("@/lib/public-profile");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const navigation = [[_publicProfile.publicProfile.homePath, "Accueil"], ["/projets", "Projets"], ["/parcours", "Parcours"], ["/competences", "Compétences"], ["/a-propos", "À propos"]];
function subscribeTheme(callback) {
  window.addEventListener("themechange", callback);
  return () => window.removeEventListener("themechange", callback);
}
function Header() {
  const pathname = (0, _navigation.usePathname)();
  const [open, setOpen] = (0, _react.useState)(false);
  (0, _react.useEffect)(() => {
    if (!open) return;
    const mobile = window.matchMedia("(max-width: 960px)");
    const closeOnDesktop = () => {
      if (!mobile.matches) {
        setOpen(false);
        requestAnimationFrame(() => {
          var _nav$querySelector;
          const nav = document.querySelector(".wide-nav");
          const active = (_nav$querySelector = nav === null || nav === void 0 ? void 0 : nav.querySelector('a[aria-current="page"]')) !== null && _nav$querySelector !== void 0 ? _nav$querySelector : nav === null || nav === void 0 ? void 0 : nav.querySelector("a");
          active === null || active === void 0 || active.focus({
            preventScroll: true
          });
        });
      }
    };
    if (mobile.addEventListener) {
      mobile.addEventListener("change", closeOnDesktop);
      return () => mobile.removeEventListener("change", closeOnDesktop);
    }
    mobile.addListener(closeOnDesktop);
    return () => mobile.removeListener(closeOnDesktop);
  }, [open]);
  const dark = (0, _react.useSyncExternalStore)(subscribeTheme, () => document.documentElement.dataset.theme === "dark", () => false);
  function switchTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("cssm-theme", theme);
    } catch {/* Theme remains active for this visit. */}
    window.dispatchEvent(new Event("themechange"));
  }
  function navLink([url, label]) {
    const active = pathname === url || pathname.startsWith(url + "/");
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(_link.default, {
      href: url,
      "aria-current": active ? "page" : undefined,
      onClick: () => setOpen(false),
      children: label
    }, url);
  }
  return /*#__PURE__*/(0, _jsxRuntime.jsx)("header", {
    className: "site-header",
    children: /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
      className: "wrap header-inner",
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_brand.Brand, {}), /*#__PURE__*/(0, _jsxRuntime.jsx)("nav", {
        className: "wide-nav",
        "aria-label": "Navigation principale",
        children: navigation.map(navLink)
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
        className: "header-tools",
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)("button", {
          className: "icon-control",
          onClick: switchTheme,
          "aria-label": dark ? "Activer le mode clair" : "Activer le mode sombre",
          children: dark ? /*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Sun, {}) : /*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Moon, {})
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)(_link.default, {
          className: "contact-nav",
          href: "/contact",
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Mail, {
            size: 16
          }), "Contact"]
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)(Dialog.Root, {
          open: open,
          onOpenChange: setOpen,
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(Dialog.Trigger, {
            className: "icon-control mobile-toggle",
            "aria-label": "Ouvrir le menu",
            children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.Menu, {})
          }), /*#__PURE__*/(0, _jsxRuntime.jsxs)(Dialog.Portal, {
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(Dialog.Overlay, {
              className: "mobile-overlay"
            }), /*#__PURE__*/(0, _jsxRuntime.jsxs)(Dialog.Content, {
              className: "mobile-menu",
              "aria-describedby": undefined,
              children: [/*#__PURE__*/(0, _jsxRuntime.jsxs)("div", {
                className: "menu-title",
                children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(Dialog.Title, {
                  children: "Navigation"
                }), /*#__PURE__*/(0, _jsxRuntime.jsx)(Dialog.Close, {
                  className: "icon-control",
                  "aria-label": "Fermer le menu",
                  children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_lucideReact.X, {})
                })]
              }), /*#__PURE__*/(0, _jsxRuntime.jsxs)("nav", {
                "aria-label": "Navigation mobile",
                children: [navigation.map(navLink), navLink(["/contact", "Contact"])]
              })]
            })]
          })]
        })]
      })]
    })
  });
}

},
"data/curriculum.json":function(module,exports,require){
module.exports=[
  {
    "semester": 1,
    "year": 1,
    "pdfPage": 17,
    "printedPage": 18,
    "courses": [
      {
        "id": "f0331678-6abc-59a1-bda8-e292e192c90d",
        "title": "Analyse 1",
        "code": "IST.1.1",
        "credits": 6,
        "coefficient": 3,
        "detailPdfPage": 28,
        "note": null
      },
      {
        "id": "825c83a0-0397-554c-a56f-f8eeebbdbf0e",
        "title": "Algèbre 1",
        "code": "IST.1.2",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 30,
        "note": null
      },
      {
        "id": "61854ec4-037f-5434-995c-a1f93f268b83",
        "title": "Éléments de chimie (Structure de la matière)",
        "code": "IST.1.3",
        "credits": 7,
        "coefficient": 4,
        "detailPdfPage": 34,
        "note": null
      },
      {
        "id": "de29e7b7-bb39-580c-9839-20f48a61ad7c",
        "title": "Éléments de Mécanique (Physique 1)",
        "code": "IST.1.4",
        "credits": 7,
        "coefficient": 4,
        "detailPdfPage": 32,
        "note": null
      },
      {
        "id": "679953b0-0632-57a6-a99a-cfa4b8407ab3",
        "title": "Probabilités et statistiques",
        "code": "IST.1.5",
        "credits": 2,
        "coefficient": 2,
        "detailPdfPage": 36,
        "note": null
      },
      {
        "id": "28233e97-5af1-5737-97ea-3a61df3c6be3",
        "title": "Structure des ordinateurs et applications",
        "code": "IST.1.6",
        "credits": 2,
        "coefficient": 2,
        "detailPdfPage": 38,
        "note": null
      },
      {
        "id": "5d313fbe-b33d-52eb-83bf-88b74db05063",
        "title": "Dimension Éthique et déontologie (les fondements)",
        "code": "IST.1.7",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 40,
        "note": "La fiche porte « Dimension éthique et déontologique (les fondements) »."
      },
      {
        "id": "5068db3f-6744-5163-abb8-9fa6e45cfb7d",
        "title": "Langue étrangère 1 (français ou anglais)",
        "code": "IST.1.8",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 42,
        "note": null
      }
    ]
  },
  {
    "semester": 2,
    "year": 1,
    "pdfPage": 18,
    "printedPage": 19,
    "courses": [
      {
        "id": "f37b2fee-66be-5450-b511-37a9ce7d7c93",
        "title": "Analyse 2",
        "code": "IST.2.1",
        "credits": 6,
        "coefficient": 3,
        "detailPdfPage": 48,
        "note": null
      },
      {
        "id": "8674f5d5-e348-5925-b96c-f72d55afed1c",
        "title": "Algèbre 2",
        "code": "IST.2.2",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 51,
        "note": null
      },
      {
        "id": "90da4ef0-3345-55a7-90d5-b545830b8735",
        "title": "Électricité et Magnétisme (physique 2)",
        "code": "IST.2.3",
        "credits": 7,
        "coefficient": 4,
        "detailPdfPage": 53,
        "note": null
      },
      {
        "id": "1c746682-85b2-5b0b-b59c-da80fcb81d61",
        "title": "Thermodynamique",
        "code": "IST.2.4",
        "credits": 7,
        "coefficient": 4,
        "detailPdfPage": 55,
        "note": null
      },
      {
        "id": "495a7e22-7764-584c-969d-d109715a18a7",
        "title": "Dessin technique",
        "code": "IST.2.5",
        "credits": 2,
        "coefficient": 2,
        "detailPdfPage": 57,
        "note": null
      },
      {
        "id": "5dabb695-0e68-5142-8739-bf62d67d6dab",
        "title": "Programmation (informatique 2)",
        "code": "IST.2.6",
        "credits": 2,
        "coefficient": 2,
        "detailPdfPage": 59,
        "note": null
      },
      {
        "id": "048aba38-23c3-52ed-925f-760f25abf237",
        "title": "Langue étrangère 2 (Anglais)",
        "code": "IST.2.7",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 64,
        "note": "La fiche indique ISGC 2.7."
      },
      {
        "id": "0a55dc41-fb69-596e-b69c-48d4c4ab08f5",
        "title": "Les métiers de l'ingénieur",
        "code": "IST.2.8",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 61,
        "note": null
      }
    ]
  },
  {
    "semester": 3,
    "year": 2,
    "pdfPage": 19,
    "printedPage": 20,
    "courses": [
      {
        "id": "851926b6-49eb-595a-a205-9a19fa57489f",
        "title": "Analyse 3",
        "code": "IST 3.1",
        "credits": 6,
        "coefficient": 3,
        "detailPdfPage": 68,
        "note": null
      },
      {
        "id": "059bcf36-a09a-55e2-946c-dbc145071453",
        "title": "Analyse numérique 1",
        "code": "IST 3.2",
        "credits": 5,
        "coefficient": 3,
        "detailPdfPage": 71,
        "note": null
      },
      {
        "id": "4b07aaca-e7f3-589d-8048-b4587d2d04af",
        "title": "Ondes et vibrations",
        "code": "IST 3.3",
        "credits": 5,
        "coefficient": 3,
        "detailPdfPage": 73,
        "note": null
      },
      {
        "id": "04080c4c-f02f-5a9a-bcf0-1b5822d61b2f",
        "title": "Mécanique des fluides",
        "code": "IST 3.4",
        "credits": 5,
        "coefficient": 3,
        "detailPdfPage": 74,
        "note": null
      },
      {
        "id": "b73b1fbe-403e-53a9-9093-68d8e69104a0",
        "title": "Mécanique rationnelle",
        "code": "IST 3.5",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 77,
        "note": null
      },
      {
        "id": "61458d29-8bf4-53af-a311-ea71836d01c7",
        "title": "Informatique 3 (Matlab)",
        "code": "IST 3.6",
        "credits": 2,
        "coefficient": 2,
        "detailPdfPage": 79,
        "note": null
      },
      {
        "id": "a80e7476-6665-5124-afaf-8b4f033b49f3",
        "title": "Dessin Assisté par Ordinateur",
        "code": "IST 3.7",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 80,
        "note": null
      },
      {
        "id": "2382297f-14ad-5ed8-ae3b-c4d98d0b8fba",
        "title": "Anglais technique",
        "code": "IST 3.8",
        "credits": 2,
        "coefficient": 2,
        "detailPdfPage": 82,
        "note": null
      }
    ]
  },
  {
    "semester": 4,
    "year": 2,
    "pdfPage": 20,
    "printedPage": 21,
    "courses": [
      {
        "id": "78d8915b-038c-58c5-8c79-0deb8253303c",
        "title": "Analyse numérique 2",
        "code": "IST 4.1",
        "credits": 5,
        "coefficient": 3,
        "detailPdfPage": 87,
        "note": "Deux fiches existent. La page PDF 85 indique Anal.Num.2 et un coefficient de 4. La page 87 reprend IST 4.1 et un coefficient de 3."
      },
      {
        "id": "69abdb97-8d2d-53ac-8470-dba0698c4f40",
        "title": "Résistance des matériaux",
        "code": "IST 4.2",
        "credits": 5,
        "coefficient": 3,
        "detailPdfPage": 93,
        "note": "La fiche donne IST 4.4. Les codes des fiches de résistance des matériaux et d’électricité diffèrent du tableau."
      },
      {
        "id": "ebd117aa-ce36-5fd8-a53b-24ea07a20756",
        "title": "Electronique fondamentale",
        "code": "IST 4.3",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 91,
        "note": null
      },
      {
        "id": "57c0081e-42c4-5667-b666-ff54efc3daa9",
        "title": "Electricité fondamentale",
        "code": "IST 4.4",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 89,
        "note": "La fiche « Electricité générale » donne IST 4.2."
      },
      {
        "id": "7f99676e-4c51-5497-93f9-0d3bbc682b0e",
        "title": "Théorie du signal",
        "code": "IST 4.5",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 95,
        "note": null
      },
      {
        "id": "2d420efa-a2b9-5910-91e5-4d6f6b368862",
        "title": "Mesure et métrologie",
        "code": "IST 4.6",
        "credits": 3,
        "coefficient": 2,
        "detailPdfPage": 97,
        "note": null
      },
      {
        "id": "d3a46328-ab4a-5ab8-856d-cb1dfedeea41",
        "title": "Informatique 4",
        "code": "IST 4.7",
        "credits": 2,
        "coefficient": 2,
        "detailPdfPage": 98,
        "note": "Les deux fiches aux pages PDF 98 et 101 indiquent IST 5.7."
      },
      {
        "id": "02df08be-ae4d-59c1-b721-d8298a8dbb87",
        "title": "Conception Assistée par Ordinateur",
        "code": "IST 4.8",
        "credits": 2,
        "coefficient": 2,
        "detailPdfPage": 103,
        "note": null
      },
      {
        "id": "72fc58e0-4879-5d59-97b3-b36602e57b61",
        "title": "Techniques d’expression, d’information et de communication",
        "code": "IST 4.9",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 105,
        "note": null
      }
    ]
  },
  {
    "semester": 5,
    "year": 3,
    "pdfPage": 21,
    "printedPage": 22,
    "courses": [
      {
        "id": "7ee73b13-f37a-5326-96cf-4e42e835e355",
        "title": "Mécanique des milieux continus 1",
        "code": "CSSM.5.1",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 108,
        "note": null
      },
      {
        "id": "8f8ec4f5-2d3c-5c34-8153-1a9c7adf9435",
        "title": "Thermodynamique et conversion d’énergie 1",
        "code": "CSSM.5.2",
        "credits": 5,
        "coefficient": 3,
        "detailPdfPage": 110,
        "note": "Le tableau indique 67 h 30 avec TP, la fiche 45 h sans TP."
      },
      {
        "id": "a6c0efe9-9b12-5aac-93da-ed378780c61d",
        "title": "Mécanique analytique",
        "code": "CSSM.5.3",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 111,
        "note": null
      },
      {
        "id": "2c23294a-f5bd-5eda-a5e8-d22e2c25a55d",
        "title": "Mécanique des fluides avancée",
        "code": "CSSM.5.4",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 113,
        "note": null
      },
      {
        "id": "23eea8c5-beeb-5a24-aa41-d2862fa6e900",
        "title": "Méthodes numériques et programmation 1",
        "code": "CSSM.5.5",
        "credits": 5,
        "coefficient": 3,
        "detailPdfPage": 115,
        "note": null
      },
      {
        "id": "447bb12d-91f1-5239-9509-b8b0f4347d71",
        "title": "Dessin industriel",
        "code": "CSSM.5.6",
        "credits": 3,
        "coefficient": 3,
        "detailPdfPage": 117,
        "note": null
      },
      {
        "id": "ff25b9e7-3088-5ee1-804e-a1d5b506d504",
        "title": "Mesure et Instrumentation",
        "code": "CSSM.5.7",
        "credits": 3,
        "coefficient": 2,
        "detailPdfPage": 119,
        "note": null
      },
      {
        "id": "216af981-9f13-50ba-9fb1-7a340c22c655",
        "title": "Anglais technique en relation avec la spécialité",
        "code": "CSSM.5.8",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 120,
        "note": null
      },
      {
        "id": "e334fe89-5832-5341-87cd-b661f9105f1d",
        "title": "ODD (Industrie, innovation et infrastructure)",
        "code": "CSSM.5.9",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 122,
        "note": "La fiche portant CSSM.5.9 s’intitule « Environnement et Developpement Durable »."
      }
    ]
  },
  {
    "semester": 6,
    "year": 3,
    "pdfPage": 22,
    "printedPage": 23,
    "courses": [
      {
        "id": "c6c56db8-ede6-585c-8704-b9e0ef404c14",
        "title": "Mécanique des milieux continus 2",
        "code": "CSSM.6.1",
        "credits": 6,
        "coefficient": 3,
        "detailPdfPage": 125,
        "note": null
      },
      {
        "id": "bdf94006-3cdf-5e50-a8e9-7fa3984eba5e",
        "title": "Thermodynamique et conversion d’énergie 2",
        "code": "CSSM.6.2",
        "credits": 5,
        "coefficient": 3,
        "detailPdfPage": 127,
        "note": null
      },
      {
        "id": "e50485c1-0670-52cc-9463-3db3f51b6c08",
        "title": "Sciences des matériaux",
        "code": "CSSM.6.3",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 129,
        "note": null
      },
      {
        "id": "83433d76-b73f-5f7a-886e-9970d52210e6",
        "title": "Résistance des matériaux avancée",
        "code": "CSSM.6.4",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 131,
        "note": null
      },
      {
        "id": "dad56833-fe4c-5110-a597-ee5910b0195f",
        "title": "Méthodes numériques et programmation 2",
        "code": "CSSM.6.5",
        "credits": 5,
        "coefficient": 3,
        "detailPdfPage": 133,
        "note": null
      },
      {
        "id": "3af709e5-9ddf-576c-8e24-3f5110bed300",
        "title": "Usinage conventionnel et techniques de soudage",
        "code": "CSSM6. 6",
        "credits": 3,
        "coefficient": 3,
        "detailPdfPage": 135,
        "note": null
      },
      {
        "id": "42fc5fd2-f17b-5190-b145-6ff23d2b83b7",
        "title": "Procédés de mise en forme",
        "code": "CSSM.6.7",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 137,
        "note": null
      },
      {
        "id": "a427e844-ae79-546d-968a-b326ee7c10e8",
        "title": "Stage dans un milieu industriel 1",
        "code": "CSSM.6.8",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 139,
        "note": null
      },
      {
        "id": "e4bd1d3d-7061-5da5-8e79-4ad7cb14dae4",
        "title": "Entrepreneuriat et start-up",
        "code": "CSSM.9.9",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 140,
        "note": "La fiche donne CSSM.6.9. Le code du tableau apparaît aussi au S9 pour Reverse engineering."
      }
    ]
  },
  {
    "semester": 7,
    "year": 4,
    "pdfPage": 23,
    "printedPage": 24,
    "courses": [
      {
        "id": "773e581d-be68-5f7b-b36b-914e45fcee36",
        "title": "Lois de comportement des matériaux",
        "code": "CSSM.7.2",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 144,
        "note": null
      },
      {
        "id": "04468e8d-a61c-52cc-baf5-f540254f6a28",
        "title": "Construction Mécanique 1",
        "code": "CSSM.7.3",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 146,
        "note": "La fiche mentionne 1 h 30 de TP par semaine. Le tableau laisse cette colonne sans volume."
      },
      {
        "id": "8f360a29-860d-530b-bd4e-ca8d12c076b1",
        "title": "Moteur à combustion interne",
        "code": "CSSM.7.4",
        "credits": 5,
        "coefficient": 3,
        "detailPdfPage": 148,
        "note": null
      },
      {
        "id": "ebe9118e-caca-518e-a530-6c55ced7de3e",
        "title": "Méthodes d’optimisation",
        "code": "CSSM.7.5",
        "credits": 4,
        "coefficient": 3,
        "detailPdfPage": 150,
        "note": null
      },
      {
        "id": "0672d8c9-5a93-5260-af22-7488522ef4b5",
        "title": "Programmation avancée python",
        "code": null,
        "credits": 2,
        "coefficient": 2,
        "detailPdfPage": 152,
        "note": "Code matière absent. La fiche « Programmation avancée en Python » indique l’unité UET 1.1.1. Le tableau classe la matière en UEM 4.1."
      },
      {
        "id": "57aa3fb3-4d50-5490-9861-5563f1a2f88b",
        "title": "Machine à Commande numérique",
        "code": "CSSM7. 6",
        "credits": 2,
        "coefficient": 2,
        "detailPdfPage": 157,
        "note": null
      },
      {
        "id": "81547f77-4150-50e5-9289-e128bb5a51ea",
        "title": "Méthode des éléments finis 1",
        "code": "CSSM.7.7",
        "credits": 5,
        "coefficient": 3,
        "detailPdfPage": 142,
        "note": "La fiche du cours indique CSSM.7.1 et 6 crédits. La fiche « TP éléments finis 1 » (page PDF 158) porte CSSM.7.7 et 1 crédit. Le tableau réunit cours, TD et TP sur une ligne de 5 crédits."
      },
      {
        "id": "d7c046dd-4334-51c5-945b-0f163a1547db",
        "title": "Logiciels de simulation numérique en mécanique (Abaqus, Ansys….)",
        "code": "CSSM.7.8",
        "credits": 2,
        "coefficient": 1,
        "detailPdfPage": 160,
        "note": "Le tableau donne un coefficient de 1 et 1 h 30 de TP. La fiche indique 2 et 3 h."
      },
      {
        "id": "a99592db-fa32-5c1e-8a0d-a9238829951b",
        "title": "Projet Personnel Professionnel",
        "code": "CSSM.7.9",
        "credits": 2,
        "coefficient": 1,
        "detailPdfPage": 161,
        "note": null
      }
    ]
  },
  {
    "semester": 8,
    "year": 4,
    "pdfPage": 24,
    "printedPage": 25,
    "courses": [
      {
        "id": "8d3a3448-d60e-5309-9d0d-77593ac1c3aa",
        "title": "Méthode des éléments finis 2",
        "code": "CSSM.8.1",
        "credits": 6,
        "coefficient": 3,
        "detailPdfPage": 163,
        "note": null
      },
      {
        "id": "5bd57ca4-f0e0-51b4-8396-953f024f4498",
        "title": "Construction Mécanique 2",
        "code": "CSSM.8.2",
        "credits": 5,
        "coefficient": 3,
        "detailPdfPage": 165,
        "note": "Le tableau indique 5 crédits et un coefficient de 3. La fiche indique 3 crédits et un coefficient de 5."
      },
      {
        "id": "43abd5bb-1661-569c-9ea2-73e09e2f8290",
        "title": "Modélisation des systèmes mécanique",
        "code": "CSSM.8.3",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 167,
        "note": "Le tableau indique 4 crédits et un coefficient de 2. La fiche indique 2 crédits et un coefficient de 4."
      },
      {
        "id": "62a96070-c270-56b0-ad8e-5f177a78ce1a",
        "title": "Théorie et analyse des Vibrations",
        "code": "CSSM.8.4",
        "credits": 5,
        "coefficient": 3,
        "detailPdfPage": 168,
        "note": null
      },
      {
        "id": "16b11cad-8e34-5014-86f6-15c4644011ac",
        "title": "Transfert de chaleur",
        "code": "CSSM.8.5",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 170,
        "note": "Le tableau donne 4 crédits. La fiche en donne 3."
      },
      {
        "id": "162c3cae-9314-5fad-b503-fe6030b9a7c1",
        "title": "Stage dans un milieu industriel 2",
        "code": "CSSM8. 6",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 172,
        "note": null
      },
      {
        "id": "4b36520d-f546-50e1-b130-7c927f881806",
        "title": "TP Transfert de chaleur",
        "code": "CSSM.8.7",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 173,
        "note": null
      },
      {
        "id": "0b0f9824-1ff1-5405-9a47-4dd28dd3927f",
        "title": "TP éléments finis 2",
        "code": "CSSM.8.8",
        "credits": 2,
        "coefficient": 2,
        "detailPdfPage": 174,
        "note": "Le tableau indique 3 h de TP hebdomadaires. La fiche indique 1 h 30."
      },
      {
        "id": "baa3272f-1630-5a5c-83fd-cf7343a08a0d",
        "title": "Logiciel de simulation open source",
        "code": "CSSM.8.9",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 175,
        "note": "La fiche portant CSSM.8.9 s’intitule « Respect des normes et règles d’éthique et d’intégrité »."
      },
      {
        "id": "302f9edc-88f5-5a18-a6e7-92fc634f7444",
        "title": "Maintenance industrielle",
        "code": "CSSM.8.10",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 178,
        "note": "Le tableau indique 1 h 30 de TD hebdomadaires. La fiche laisse cette colonne sans volume."
      }
    ]
  },
  {
    "semester": 9,
    "year": 5,
    "pdfPage": 25,
    "printedPage": 26,
    "courses": [
      {
        "id": "8ad6635b-f918-5323-a70c-e4706ca7c91b",
        "title": "Matériaux composites",
        "code": "CSSM.9.1",
        "credits": 6,
        "coefficient": 3,
        "detailPdfPage": 181,
        "note": null
      },
      {
        "id": "a10134e6-4c88-51f0-adfd-1b698d4141c8",
        "title": "Bureau d’études et méthodes",
        "code": "CSSM.9.2",
        "credits": 4,
        "coefficient": 3,
        "detailPdfPage": 183,
        "note": null
      },
      {
        "id": "eac9107f-65e9-5fe2-a5ff-79a67a18673d",
        "title": "Mécanique de la rupture",
        "code": "CSSM.9.3",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 185,
        "note": "Le tableau donne 67 h 30 de volume semestriel, la fiche 45 h."
      },
      {
        "id": "761726b3-4de4-56b8-8600-232007578c30",
        "title": "Dynamique et contrôle des structures",
        "code": "CSSM.9.4",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 186,
        "note": null
      },
      {
        "id": "5de776b5-ac0e-5084-b15a-bb993636a716",
        "title": "Mécanismes et robots articulés",
        "code": "CSSM.9.5",
        "credits": 4,
        "coefficient": 2,
        "detailPdfPage": 188,
        "note": null
      },
      {
        "id": "cdcbacbb-40db-563e-83be-6dd014267fc7",
        "title": "Usinage non conventionnel",
        "code": "CSSM9. 6",
        "credits": 3,
        "coefficient": 2,
        "detailPdfPage": 190,
        "note": null
      },
      {
        "id": "407f8161-52e6-584c-be31-ea3d8db4353f",
        "title": "Applications d'intelligence artificielle en ingénierie mécanique",
        "code": "CSSM.9.7",
        "credits": 2,
        "coefficient": 2,
        "detailPdfPage": 191,
        "note": null
      },
      {
        "id": "1fb59860-2b39-51bf-80d1-62c3217387ab",
        "title": "Recherche documentaire et Conception de mémoire",
        "code": "CSSM.9.8",
        "credits": 1,
        "coefficient": 1,
        "detailPdfPage": 192,
        "note": null
      },
      {
        "id": "b089ea0e-b4bd-5a67-b8b3-b7ec64d3e9fe",
        "title": "Reverse engineering",
        "code": "CSSM.9.9",
        "credits": 2,
        "coefficient": 2,
        "detailPdfPage": 193,
        "note": null
      }
    ]
  },
  {
    "semester": 10,
    "year": 5,
    "pdfPage": 26,
    "printedPage": 27,
    "courses": []
  }
]

},
"lib/projects/catalog.ts":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.selectPublicProjects = selectPublicProjects;
exports.listPublicProjects = listPublicProjects;
exports.getPublicProject = getPublicProject;
exports.projectSearchText = projectSearchText;
exports.filterProjects = filterProjects;
const fixtures_1 = require("./fixtures");
const domains_1 = require("./domains");
const search_1 = require("./search");
const permissions_1 = require("./permissions");
const site_url_1 = require("../site-url");
function selectPublicProjects(records) {
    return records.filter(permissions_1.isPublicProject).map((project) => {
        // Construct the public response explicitly, including nested records.
        return {
            id: project.id,
            slug: project.slug,
            title: project.title,
            summary: project.summary,
            field: project.field,
            categories: project.categories,
            tags: project.tags,
            skills: project.skills,
            progress: project.progress,
            demo: project.demo,
            featured: project.featured,
            conceptView: project.conceptView && {
                src: project.conceptView.src,
                alt: project.conceptView.alt,
                caption: project.conceptView.caption,
            },
            cover: project.cover,
            coverAlt: project.coverAlt,
            caption: project.caption,
            coverDocumentId: project.coverDocumentId,
            problem: project.problem,
            objectives: project.objectives,
            requirements: project.requirements,
            assumptions: project.assumptions,
            method: project.method,
            cad: project.cad,
            analytical: project.analytical,
            simulation: project.simulation,
            optimization: project.optimization,
            difficulties: project.difficulties,
            tools: project.tools,
            sourceReference: project.sourceReference,
            plannedDeliverables: project.plannedDeliverables,
            results: project.results,
            validation: project.validation,
            conclusion: project.conclusion,
            completedOn: project.completedOn,
            courses: project.courses.map(({ title, semester, code }) => ({ title, semester, code })),
            files: project.files.filter(file => (0, permissions_1.isPublicAttachment)(project, file)).map(({ id, title, publicUrl }) => {
                const url = (0, site_url_1.tryParseUrl)(publicUrl);
                return url?.protocol === "https:" && !url.username && !url.password
                    ? { id, title, publicUrl: url.href }
                    : { id, title };
            }),
        };
    });
}
function listPublicProjects() {
    const rank = project => project.demo ? 2 : project.progress === "proposé" ? 1 : 0;
    return selectPublicProjects(fixtures_1.projectExamples).sort((a, b) => rank(a) - rank(b));
}
function getPublicProject(slug) {
    return listPublicProjects().find((project) => project.slug === slug);
}
function projectSearchText(project) {
    const status = project.demo ? "Démonstration" : project.progress === "proposé" ? "Projet proposé" :
        project.progress === "terminé" ? "Projet terminé" : "Étude en cours";
    return [project.title, project.field, project.summary, status, ...project.courses.map(course => course.code), ...project.tags, ...project.skills,
        ...project.tools, ...project.categories.map(category => domains_1.domains[category])].join(" ");
}
function filterProjects(projects, query, domain) {
    const matches = (0, search_1.searchMatcher)(query);
    return projects.filter((project) => (!domain || project.categories.some((category) => category === domain)) &&
        matches(projectSearchText(project)));
}

},
"lib/projects/domains.ts":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.domains = void 0;
const domains = exports.domains = {
  cao: "Conception mécanique et CAO",
  structures: "Calcul des structures et éléments finis",
  simulation: "Simulation numérique",
  fabrication: "Fabrication mécanique et CNC",
  dynamique: "Dynamique, vibrations et mécanismes",
  materiaux: "Matériaux, composites et rupture",
  thermique: "Thermique et énergétique",
  programmation: "Programmation scientifique et optimisation",
  robotique: "Robotique et ingénierie avancée"
};

},
"lib/projects/fixtures.ts":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.projectExamples = void 0;
var _curriculum = _interopRequireDefault(require("@/data/curriculum.json"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function course(semester, code) {
  var _curriculum$find;
  const subject = (_curriculum$find = _curriculum.default.find(term => term.semester === semester)) === null || _curriculum$find === void 0 ? void 0 : _curriculum$find.courses.find(item => item.code === code);
  if (!subject) throw new Error(`Matière absente du référentiel : S${semester} / ${code}`);
  return {
    title: subject.title,
    code: subject.code,
    semester: `S${semester}`
  };
}

// Public educational fixtures. Never add private records or Storage paths here.
const example = {
  demo: true,
  featured: true,
  visibility: "public",
  status: "published",
  progress: "en cours",
  completedOn: null
};
const proposal = {
  demo: false,
  featured: false,
  visibility: "public",
  status: "published",
  progress: "proposé",
  completedOn: null
};
const sourceTitle = "Proposition de projets individuels en génie mécanique";

function illustratedProject(slug, stage, title) {
  const id = slug + "-schema";
  const folder = "https://akrem23dzd.github.io/mechanical-systems-and-structures-design/cssm/pieces-projets/";
  return {
    slug,
    coverDocumentId: id,
    files: [{
      id,
      title: title + " (PDF)",
      visibility: "public",
      publicUrl: folder + slug + "/" + stage + "/documents/" + slug + ".pdf",
    }],
  };
}

const projectExamples = exports.projectExamples = [{
    id: "ca396e50-5308-41c1-86bd-2bff227ca300",
    ...illustratedProject("soufflante-centrifuge-cb300", "cao", "Plans cotés et tolérancement GPS de la soufflante CB300, indice D"),
    demo: false,
    featured: true,
    visibility: "public",
    status: "published",
    progress: "en cours",
    completedOn: null,
    title: "Soufflante centrifuge CB300",
    summary: "Une roue de 300 mm peut-elle fournir 96 L/s sous 300 Pa ? Étude du jeu au bec de volute et des limites de la simulation.",
    field: "Turbomachines",
    categories: ["cao", "simulation", "dynamique", "programmation"],
    tags: ["Ventilateur", "Soufflante", "CB300", "Centrifugal blower", "CFD", "SOLIDWORKS", "Python", "MATLAB", "ISO GPS", "Motion Study"],
    skills: ["Assemblage et cotation GPS", "Cinématique", "Mécanique des fluides", "Analyse de convergence"],
    tools: ["SOLIDWORKS", "Motion Study", "Flow Simulation", "Python", "MATLAB R2023b"],
    courses: [course(4, "IST 4.8"), course(5, "CSSM.5.4"), course(7, "CSSM.7.3")],
    cover: "/images/projets/cb300.webp",
    coverAlt: "Vue en perspective de la soufflante avec entrée axiale, sortie verticale et moteur sur châssis.",
    caption: "Vue de principe du premier assemblage. Les 15 planches de l’indice D détaillent les fixations et les jeux révisés.",
    problem: "La roue aspire l’air dans l’axe et le refoule vers la volute. À chaque passage devant le bec, une pale crée une variation locale de pression. Quel jeu conserver pour éviter le contact sans dégrader le débit ni accentuer les pulsations ?",
    objectives: [
      "Définir la transmission du couple et contrôler les dégagements sur un tour.",
      "Comparer les effets de la vitesse, du diamètre, du nombre de pales, de leur inclinaison et du jeu au bec.",
      "Vérifier la conservation de la masse et la stabilité du couple avant de dimensionner le moteur.",
    ],
    requirements: "Roue de 300 mm à dix pales radiales, entrée de 150 mm, refoulement de 120 × 80 mm et vitesse de référence de 1 500 tr/min. La cible de 96 L/s pour une élévation de pression totale de 300 Pa sert à comparer les variantes. Le point de fonctionnement dépendra de la courbe de résistance du réseau.",
    assumptions: "L’étude cinématique suppose des pièces rigides. Le modèle plan remplace les pales par une force répartie et impose le débit. Il ne reproduit ni le virage axial à l’entrée ni les fuites en bout de pale. Les calculs 3D disponibles portent sur le jeu initial de 15 mm.",
    method: [
      "Comparer les positions du modèle assemblé aux transformations exportées après réouverture du fichier.",
      "Contrôler le volume balayé, puis calculer le débit et la fréquence de passage des pales à la main.",
      "Simuler les écoulements interne et externe en 3D. Comparer 43 cas plans sous Python et recalculer leurs indicateurs sous MATLAB sur les trois derniers tours.",
    ],
    analytical: "À 96 L/s, la vitesse moyenne normale dans la section de 0,0096 m² vaut 10 m/s. Le produit du débit par la pression visée donne 28,8 W de puissance aéraulique utile. L’arbre tourne à 25 Hz. Les dix pales passent devant le bec toutes les 4 ms, soit une excitation à 250 Hz.",
    cad: "L’assemblage est passé de 23 à 43 composants. L’indice D introduit un alésage de 25,25 ± 0,05 mm pour l’arbre de 25 mm, quatre taraudages M8, huit vis de liaison M6 et trois goupilles élastiques fendues. Les huit perçages de la bride sont contrôlés en groupe sur un cercle de 178 mm. Le jeu nominal au bec passe de 15 à 16 mm.",
    simulation: "Dans Motion Study, les sept composants mobiles effectuent un tour en 40 ms à vitesse imposée. Le contrôle géométrique ne relève pas d’interférence volumique à la position initiale. Le calcul interne impose un débit au refoulement. Le calcul externe laisse le jet se développer librement. Les deux configurations répondent à des questions différentes.",
    validation: "Le dernier itéré du calcul 3D interne indique 359,14 Pa. Pourtant, sur le maillage le plus fin testé, le déséquilibre massique reste à 14,81 % pour un seuil fixé à 0,10 %. Le couple et la pression fluctuent encore. Cette valeur ne permet pas de valider la cible ni de choisir le moteur.",
    difficulties: "Trois collisions apparentes provenaient d’une translation appliquée deux fois lors de la copie des vis. À l’inverse, le passage de l’arbre présentait un jeu nul sans intersection de matière. La vérification des cotes a révélé ce que le seul contrôle d’interférences laissait passer.",
    optimization: "Sur la simulation longue, passer de 15 à 25 mm réduit l’amplitude crête à crête de 4,19 Pa. Dans les essais courts, modifier seulement le maillage la fait varier de 8,33 Pa. Le choix de 16 mm réserve une marge mécanique. Son intérêt aérodynamique reste à établir.",
    results: "À 96 L/s et 1 500 tr/min, le cas plan de référence à force moyenne et jeu de 15 mm donne 380,12 Pa et un rendement calculé de 49,80 %. Les 43 traitements ont été vérifiés sous MATLAB. En affinant la maille de 4 à 3 mm, la pression change encore de 2,80 % et le couple de 4,09 %, au-delà du critère de 2 %.",
    conclusion: "La validation reste ouverte. Il faut comparer les jeux de 15, 16 et 25 mm à conditions identiques, contrôler les fuites et mesurer débit, pression, couple et vibrations sur banc. L’analyse des contraintes et des vitesses critiques sous Abaqus est prévue. Le dossier ne vaut pas autorisation de fabrication.",
  }, {
  ...example,
  courses: [course(7, "CSSM.7.3")],
  id: "0e339020-9f2f-47fd-8440-d6ceb16bcfad",
  ...illustratedProject("reducteur-a-engrenages", "cao", "Transmission par engrenages"),
  cad: "Positionner les roues dentées et leurs arbres dans le carter, puis vérifier l’entraxe, le montage des paliers et les interférences.",
  analytical: "Relier les vitesses de rotation aux nombres de dents. Avec le couple et la vitesse d’entrée, établir un premier dimensionnement des arbres et de la denture.",
  simulation: "Si une simulation cinématique est menée, imposer la vitesse d’entrée et relever celle de l’arbre de sortie pour la comparer au rapport théorique.",
  title: "Réducteur à engrenages",
  summary: "Relier la réduction de vitesse au nombre de dents des deux roues.",
  field: "Conception CAO",
  categories: ["cao", "dynamique"],
  tags: ["Engrenages", "Transmission"],
  skills: ["Modélisation paramétrique", "Cinématique"],
  conceptView: {
    src: "/images/projets/reducteur-atelier.webp",
    alt: "Deux roues dentées de diamètres différents sur des arbres parallèles, dans un bâti bleu.",
    caption: "À gauche, le petit pignon entraîne la grande roue. Celle-ci tourne plus lentement et en sens inverse sur le second arbre."
  },
  cover: "/images/projets/reducteur.webp",
  coverAlt: "Illustration en perspective de deux roues dentées montées sur des arbres parallèles.",
  caption: "Train d’engrenages à axes parallèles, géométrie illustrative.",
  problem: "Comment obtenir le rapport de réduction demandé tout en réservant l’espace nécessaire aux arbres, aux paliers et au montage ?",
  objectives: ["Relier le rapport de transmission au nombre de dents.", "Vérifier l’entraxe et la cohérence de l’assemblage.", "Préparer un contrôle des interférences."],
  requirements: "Définir la vitesse d’entrée, le couple demandé en sortie et l’encombrement disponible avant de choisir la denture.",
  assumptions: "L’étude cinématique suppose des axes parallèles et des pièces rigides. La lubrification, l’usure et les pertes restent à caractériser.",
  method: ["Établir une chaîne cinématique et identifier l’arbre menant.", "Choisir un module commun et une paire de nombres de dents compatibles.", "Assembler les deux roues, puis contrôler leurs positions et le montage des arbres."],
  tools: ["CAO paramétrique", "Tableur de dimensionnement"],
  results: "La vue d’ensemble illustre l’architecture retenue pour cet exemple. Le couple transmissible et le rendement restent à calculer.",
  validation: "Comparer le rapport des vitesses au rapport inverse des nombres de dents. Contrôler séparément les conditions de résistance et de contact.",
  conclusion: "Le rapport de réduction fixe une première géométrie. Le dimensionnement des arbres, des dentures et des appuis complète l’étude."
}, {
  ...example,
  courses: [course(8, "CSSM.8.1"), course(6, "CSSM.6.4")],
  id: "6d557687-d3c7-47e2-97c1-88a91d952b80",
  ...illustratedProject("support-mecanique", "cao", "Liaisons de la chape"),
  cad: "Définir l’axe commun des alésages, l’épaisseur des oreilles et les raccordements à la semelle. La vue de principe repère ces éléments.",
  analytical: "Isoler la chape, écrire l’équilibre des forces et estimer une contrainte nominale sur une section identifiée. Préciser comment l’effort se répartit entre les oreilles.",
  simulation: "Décrire la transmission de l’effort par l’axe et les appuis de la semelle. Indiquer les propriétés du matériau, le type d’éléments et le raffinement retenu près des alésages.",
  title: "Support mécanique",
  summary: "Étudier par éléments finis le trajet de l’effort entre l’axe et la semelle.",
  field: "Calcul des structures",
  categories: ["structures", "simulation", "cao"],
  tags: ["Éléments finis", "Statique"],
  skills: ["Maillage", "Conditions aux limites"],
  conceptView: {
    src: "/images/projets/support-atelier.webp",
    alt: "Chape métallique à deux oreilles percées sur une semelle à trous de fixation.",
    caption: "Un même axe traverse les deux oreilles de la chape. Elles transmettent l’effort à la semelle, fixée par les trous d’angle."
  },
  cover: "/images/projets/support.webp",
  coverAlt: "Chape à deux oreilles percées, avec maillage triangulaire et couleurs illustratives.",
  caption: "Maillage et couleurs schématiques. Aucun calcul de contraintes n’a servi à produire cette illustration.",
  problem: "Comment représenter l’introduction d’un effort par un axe et identifier les zones qui nécessitent un maillage plus fin ?",
  objectives: ["Définir un chemin de charge cohérent.", "Choisir les conditions d’appui de la semelle.", "Préparer une étude de convergence du maillage."],
  requirements: "Préciser l’effort transmis par l’axe, les dimensions des alésages, le matériau et les fixations.",
  assumptions: "Une première approche peut retenir un matériau élastique linéaire et des déplacements faibles. Le contact avec l’axe demande une hypothèse explicite.",
  method: ["Simplifier la géométrie tout en conservant les raccordements sollicités.", "Appliquer les conditions aux limites, mailler puis raffiner près de la zone chargée.", "Comparer les déplacements et les réactions sur plusieurs maillages."],
  tools: ["Préprocesseur de maillage", "Solveur éléments finis"],
  results: "L’illustration situe les oreilles, l’alésage et la semelle. Les couleurs servent à expliquer la lecture d’une carte de résultats.",
  validation: "Contrôler l’équilibre entre charge et réactions. Comparer une grandeur de déplacement à une estimation analytique et tester sa stabilité au raffinement.",
  conclusion: "Un dossier de calcul devra préciser les hypothèses de contact et distinguer les concentrations physiques des singularités de modélisation."
}, {
  id: "9e72bd61-c0ac-4e78-a181-551c19c277ff",
  slug: "echangeur-thermique",
  demo: false, featured: true, visibility: "public", status: "published", progress: "en cours", completedOn: null,
  courses: [course(8, "CSSM.8.5")],
  title: "Échangeur thermique",
  summary: "L’eau à 85 °C chauffe l’acétone de 10 à 35,94 °C dans 52 tubes en cuivre. La simulation de la révision B donne une puissance moyenne de 39,47 kW.",
  field: "Thermique",
  categories: ["thermique", "simulation", "cao"],
  tags: ["HX12", "Échangeur de chaleur", "Eau", "Acétone", "CFD", "Faisceau tubulaire", "Calandre", "Transfert thermique", "Révision B", "Shell and tube heat exchanger"],
  skills: ["Bilan énergétique", "Assemblage", "Vérification du maillage"],
  tools: ["SOLIDWORKS 2023", "Flow Simulation"],
  coverDocumentId: "echangeur-thermique-schema",
  files: [
    { id: "echangeur-thermique-schema", title: "Coupe de principe de l’échangeur (PDF)", visibility: "public", publicUrl: "https://akrem23dzd.github.io/mechanical-systems-and-structures-design/cssm/pieces-projets/echangeur-thermique/cao/documents/echangeur-thermique.pdf" },
    { id: "hx12-revb", title: "Télécharger le projet SOLIDWORKS (ZIP, 5,4 Mo)", visibility: "public", publicUrl: "https://akrem23dzd.github.io/mechanical-systems-and-structures-design/cssm/pieces-projets/echangeur-thermique/annexes/documents/HX12-Revision-B.zip" },
    { id: "hx12-rapport", title: "Rapport HX12 en arabe (PDF)", visibility: "public", publicUrl: "https://akrem23dzd.github.io/mechanical-systems-and-structures-design/cssm/pieces-projets/echangeur-thermique/livrables/documents/HX_RevB_AR.pdf" },
    { id: "hx12-convergence", title: "Convergence des neuf objectifs (CSV)", visibility: "public", publicUrl: "https://akrem23dzd.github.io/mechanical-systems-and-structures-design/cssm/pieces-projets/echangeur-thermique/simulation/documents/HX12-Convergence-B.csv" }
  ],
  conceptView: {
    src: "/pieces-projets/echangeur-thermique/simulation/images/HX12_RevB_Flow.png",
    alt: "Simulation HX12. L’acétone entre en haut à gauche, revient par les tubes inférieurs et se réchauffe au contact des parois. L’eau circule en rouge autour du faisceau.",
    caption: "L’acétone entre en bleu en haut à gauche, tourne à droite et revient en turquoise par le bas. Les points rouges suivent l’eau chaude dans la calandre. La couleur indique la température du fluide."
  },
  cover: "/images/projets/echangeur.webp",
  coverAlt: "Coupe de principe du faisceau de tubes et de la calandre.",
  caption: "Cette coupe illustre le principe de circulation. Les dimensions de la révision B figurent dans le modèle SOLIDWORKS et les profils DXF.",
  problem: "Quelle puissance l’eau peut-elle transmettre à l’acétone sans mélange des deux fluides ? Le faisceau sépare les circuits. Ses parois de cuivre conduisent la chaleur de l’eau vers l’acétone.",
  objectives: ["Vérifier la séparation des deux circuits et l’alignement des tubes.", "Calculer la température de sortie de chaque fluide.", "Comparer la chaleur cédée par l’eau à celle reçue par l’acétone."],
  requirements: "L’eau entre dans la calandre à 85 °C avec un débit de 1,8 kg/s. L’acétone entre dans les tubes à 10 °C avec un débit de 0,7 kg/s. La pression absolue imposée à chaque sortie vaut 101 325 Pa.",
  assumptions: "Le calcul suppose un régime permanent et deux liquides sans changement de phase. Les liaisons entre les tubes et les plaques tubulaires sont supposées étanches.",
  method: ["Contraindre les 27 esquisses et remplacer les blocages des deux assemblages par 66 contraintes de positionnement.", "Contrôler les interférences, les jeux et les volumes des deux circuits.", "Affecter les matériaux, recalculer les écoulements et comparer les bilans enthalpiques."],
  cad: "L’acétone emprunte 26 tubes à l’aller et 26 au retour. Chaque tube de diamètre extérieur 22 mm a une paroi de 1 mm. Les quatre chicanes de diamètre 248 mm guident l’eau autour du faisceau. Le jeu radial nominal vaut 0,4 mm aux perçages et 1 mm contre la calandre.",
  analytical: "La variation du débit d’enthalpie donne 39,54 kW cédés par l’eau et 39,40 kW reçus par l’acétone. L’écart entre ces deux puissances, rapporté à leur moyenne de 39,47 kW, vaut 0,36 %.",
  simulation: "Le calcul conjugue la conduction dans les solides et la convection des deux liquides. Le maillage compte 421 807 cellules. Les neuf objectifs ont atteint leur critère de convergence à l’arrêt du calcul, après 274 itérations.",
  results: "L’eau se refroidit de 85 à 79,77 °C. L’acétone passe de 10 à 35,94 °C. Ces températures de sortie sont pondérées par le débit. La température maximale des cellules d’acétone atteint 39,42 °C.",
  validation: "Le contrôle géométrique confirme deux volumes fluides séparés et aucune interférence volumique. Par rapport à la géométrie, le maillage sous-estime le volume d’acétone de 5,08 % et surestime celui de l’eau de 5,22 %.",
  difficulties: "La température du cuivre peut dépasser celle du liquide voisin. Au point le plus chaud des 8 736 relevés dans le cuivre, le milieu de la paroi atteint 83,26 °C et l’acétone située à 1 mm de la face interne atteint 26,20 °C.",
  conclusion: "Le bilan énergétique est cohérent à l’échelle du modèle. Il reste à vérifier l’indépendance au maillage et le risque d’ébullition locale à la paroi. Les jeux et les assemblages demandent une validation avant fabrication."
}, {
  ...proposal,
  coverDocumentId: "etau-schema",
  files: [{ id: "etau-schema", title: "Schéma de principe de l’étau (PDF)", visibility: "public",
    publicUrl: "https://akrem23dzd.github.io/mechanical-systems-and-structures-design/cssm/pieces-projets/etau-mecanique/cao/documents/Etau%20-%20schema%20de%20principe.pdf" }],
  courses: [course(7, "CSSM.7.3"), course(9, "CSSM.9.2")],
  id: "b432f2c8-2899-4e7a-86a3-4cb9ce2e0be8",
  slug: "etau-mecanique",
  title: "Étau mécanique à vis",
  summary: "Étudier la course du mors mobile à partir d’un schéma en coupe du mécanisme vis-écrou.",
  field: "Construction mécanique",
  categories: ["cao", "fabrication"],
  tags: ["Étau", "Serrage", "Vis-écrou"],
  skills: ["Tolérancement", "Dessin d’ensemble"],
  cover: "/images/projets/etau-mecanique.webp",
  coverAlt: "Coupe de principe d’un étau montrant les deux mors, la vis de manœuvre et l’écrou fixe.",
  caption: "En jaune, la vis tourne dans l’écrou fixé au bâti bleu. Elle entraîne le mors mobile vers le mors fixe pour serrer la pièce.",
  sourceReference: sourceTitle + ", sujet 02, § 3.2, p. 4–5.",
  problem: "Comment obtenir l’ouverture et le serrage demandés tout en maintenant les faces des mors parallèles ?",
  objectives: ["Identifier les liaisons du corps, de la vis et du mors mobile.", "Choisir les jeux du guidage.", "Produire les plans nécessaires au montage."],
  requirements: "Définir les dimensions des pièces à serrer, la course utile, l’effort souhaité et la place disponible pour la poignée.",
  method: ["Tracer le schéma des liaisons.", "Modéliser le corps et les organes mobiles.", "Examiner le mécanisme aux deux extrémités de sa course."],
  cad: "Construire les pièces séparément. Rendre l’écrou fixe par rapport au corps et retenir la vis axialement dans le mors mobile tout en permettant sa rotation.",
  analytical: "Relier le déplacement du mors au nombre de tours et à l’avance de la vis par tour. Établir une chaîne de cotes pour le jeu de guidage.",
  assumptions: "Pour l’étude de course, les pièces sont supposées rigides. Une estimation de l’effort à partir du couple demanderait aussi le frottement du filetage et de la butée.",
  tools: ["SolidWorks", "Mise en plan CAO"],
  simulation: "Faire parcourir la course à l’assemblage et rechercher les interférences entre poignée, corps et coulisseau.",
  validation: "Comparer la course mesurée en CAO à l’avance calculée. Vérifier le recouvrement du guidage à pleine ouverture et le jeu aux cotes extrêmes.",
  optimization: "Si l’encombrement est excessif, comparer deux longueurs de guidage à ouverture utile identique.",
  results: "Consigner les positions extrêmes, les jeux minimal et maximal et les cotes qui déterminent le parallélisme des mors.",
  conclusion: "La vérification géométrique établira la course disponible. La tenue sous charge dépendra du choix des matériaux et des dimensions finales.",
  plannedDeliverables: ["Modèles CAO des pièces, assemblage et vue éclatée.", "Dessins de définition cotés et tolérancés.", "Présentation du fonctionnement et des vérifications de montage."]
}, {
  ...proposal,
  courses: [course(9, "CSSM.9.5"), course(8, "CSSM.8.3")],
  id: "41035340-43c7-4ad8-bc49-92355cbda448",
  ...illustratedProject("pince-robotique-parallele", "cao", "Fermeture des doigts"),
  title: "Pince robotique parallèle",
  summary: "Déterminer la course et l’effort nécessaires pour saisir des pièces de différentes largeurs.",
  field: "Robotique",
  categories: ["robotique", "cao", "dynamique"],
  tags: ["Préhension", "Pince", "Actionnement"],
  skills: ["Chaîne cinématique", "Équilibre des contacts"],
  cover: "/images/projets/pince-robotique.webp",
  coverAlt: "Vue de face d’un objet entre deux doigts parallèles guidés en translation, avec deux flèches de fermeture opposées.",
  caption: "Les deux doigts coulissent sur le même guide. Les flèches jaunes indiquent le sens de fermeture des patins autour de la pièce centrale.",
  sourceReference: sourceTitle + ", sujet 06, § 3.6, p. 8.",
  problem: "Quelle course et quel effort par doigt permettent de maintenir des objets de tailles et de masses différentes ?",
  objectives: ["Définir la plage d’ouverture.", "Relier l’actionnement au mouvement des doigts.", "Vérifier les pièces et les axes les plus sollicités."],
  requirements: "Renseigner largeur et masse des objets, direction de la pesanteur, état des surfaces et effort de contact admissible.",
  method: ["Choisir le principe de transmission.", "Établir le bilan des efforts de serrage.", "Simuler la fermeture et examiner les zones chargées."],
  cad: "Assembler le corps, les doigts, les guidages et la transmission. Réserver l’espace du moteur et vérifier la position des patins aux deux ouvertures limites.",
  analytical: "Pour une prise verticale symétrique par friction, comparer le poids aux efforts de frottement disponibles aux deux contacts. Ramener ensuite l’effort requis au moteur par la transmission choisie.",
  assumptions: "L’estimation initiale suppose une prise centrée et quasi statique. La répartition des efforts dépend de la géométrie des contacts et de leur adhérence.",
  tools: ["SolidWorks Motion", "Abaqus/CAE"],
  simulation: "Suivre la distance entre les doigts pendant le cycle. Reporter les efforts de contact retenus sur le doigt et l’axe critiques pour étudier leur déformation.",
  validation: "Comparer la course simulée à la loi de transmission. Vérifier l’équilibre de l’objet. Un prototype permettrait de mesurer la force de maintien.",
  optimization: "Comparer deux formes de doigt à ouverture identique en examinant la masse, la flexion et l’accessibilité de la prise.",
  results: "Présenter la loi d’ouverture, l’effort estimé par doigt et le déplacement des patins dans le cas de charge retenu.",
  conclusion: "La capacité de préhension devra être précisée pour chaque famille d’objets et chaque condition de contact.",
  plannedDeliverables: ["Assemblage CAO et animation ou vidéo du cycle.", "Note de cinématique, calcul de serrage et étude structurale des pièces critiques.", "Prototype imprimé en 3D si une fabrication est réalisée."]
}, {
  ...proposal,
  courses: [course(6, "CSSM.6.4"), course(8, "CSSM.8.1")],
  id: "a664d495-b520-47cb-9557-6ddf0452b343",
  ...illustratedProject("flambement-structure-metallique", "calcul-analytique", "Modes de flambement"),
  title: "Flambement d’un poteau métallique",
  summary: "Comparer la charge critique d’Euler à celle d’un modèle par éléments finis.",
  field: "Stabilité des structures",
  categories: ["structures", "simulation"],
  tags: ["Flambement", "Euler", "Compression"],
  skills: ["Analyse modale de flambement", "Conditions d’appui"],
  cover: "/images/projets/flambement.webp",
  coverAlt: "Trois formes sinusoïdales présentant une, deux et trois demi-ondes entre les extrémités articulées d’un poteau.",
  caption: "De gauche à droite, le poteau articulé aux deux extrémités forme une, deux puis trois demi-ondes. Les amplitudes sont exagérées pour distinguer les modes.",
  sourceReference: sourceTitle + ", sujet 08, § 3.8, p. 10.",
  problem: "Comment la géométrie et les liaisons d’extrémité modifient-elles la charge critique et la forme du premier mode ?",
  objectives: ["Établir un cas de référence biarticulé.", "Extraire les premiers modes de flambement.", "Étudier l’influence d’un changement d’appui."],
  requirements: "Fixer la longueur libre, la section et le module d’Young. Définir l’axe de flexion étudié et les déplacements autorisés à chaque extrémité.",
  method: ["Calculer la charge critique de référence.", "Construire le modèle de poutre.", "Raffiner le maillage puis comparer les appuis."],
  cad: "Définir la ligne moyenne du poteau et orienter la section. Repérer les axes principaux pour identifier le plan de flambement attendu.",
  analytical: "Pour une colonne biarticulée idéale, utiliser Pcr = π²EI/L² avec le moment quadratique associé au plan de flexion étudié.",
  assumptions: "Colonne droite, élancée et prismatique, matériau élastique linéaire et compression centrée.",
  tools: ["Abaqus/CAE", "Calcul analytique"],
  simulation: "Appliquer une charge de référence et effectuer une analyse de flambement linéaire. Multiplier le facteur propre par la charge de référence pour retrouver la charge critique.",
  validation: "Comparer la première charge critique à la solution d’Euler et suivre sa convergence avec le maillage. Vérifier la cohérence des nœuds de la forme modale.",
  optimization: "Comparer plusieurs sections à longueur et quantité de matière fixées, en surveillant le moment quadratique suivant l’axe faible.",
  results: "Regrouper dans un tableau les charges théoriques et numériques, leurs écarts et les formes modales pour chaque condition d’appui.",
  conclusion: "Les imperfections et la plastification peuvent réduire la charge supportée en pratique. Leur influence demanderait une analyse complémentaire.",
  plannedDeliverables: ["Modèle géométrique et note de calcul d’Euler.", "Modèle numérique et figures des modes.", "Tableau comparatif et conclusions sur la sensibilité aux appuis."]
}, {
  ...proposal,
  courses: [course(9, "CSSM.9.1"), course(8, "CSSM.8.1")],
  id: "34e87cd2-f71f-4498-b93d-84aa7afd95f9",
  ...illustratedProject("plaque-composite-stratifiee", "cao", "Orientation des fibres"),
  title: "Plaque composite stratifiée",
  summary: "Étudier l’effet de l’orientation et de l’ordre des plis sur la rigidité de la plaque.",
  field: "Matériaux composites",
  categories: ["materiaux", "structures", "simulation"],
  tags: ["Stratifié", "Anisotropie", "Plis"],
  skills: ["Séquence d’empilement", "Rigidité en flexion"],
  cover: "/images/projets/plaque-composite.webp",
  coverAlt: "Quatre plis d’un stratifié représentés séparément, avec leurs fibres orientées à 0°, +45°, −45° et 90°.",
  caption: "Les traits indiquent la direction des fibres dans chaque pli. De haut en bas, les angles par rapport à l’axe x sont de 0°, +45°, −45° et 90°.",
  sourceReference: sourceTitle + ", sujet 11, § 3.11, p. 12.",
  problem: "À matériau et épaisseur totale identiques, comment distinguer l’effet des orientations de celui de la position des plis dans l’épaisseur ?",
  objectives: ["Définir les propriétés d’un pli dans ses axes matériels.", "Comparer plusieurs empilements.", "Interpréter les déformations globales et les contraintes par pli."],
  requirements: "Fixer géométrie, épaisseur, matériau, direction de chargement et appuis. Décrire les séquences dans le même sens de lecture.",
  method: ["Définir un stratifié de référence.", "Faire varier un seul paramètre d’empilement par comparaison.", "Comparer traction puis flexion avec les mêmes conventions."],
  cad: "Définir la surface moyenne et un repère commun. Renseigner l’épaisseur, l’angle et l’ordre de chaque couche dans la définition du stratifié.",
  analytical: "Utiliser la théorie classique des stratifiés pour distinguer les rigidités de membrane et de flexion. Pour des plis identiques, permuter leur ordre conserve la matrice de membrane mais peut modifier la rigidité en flexion.",
  assumptions: "Plaque mince, adhérence parfaite entre les plis, petites déformations et comportement élastique orthotrope des couches.",
  tools: ["Abaqus/CAE", "Python ou MATLAB"],
  simulation: "Construire un modèle de coque composite. Extraire les déplacements globaux et les contraintes de chaque couche dans ses axes matériels.",
  validation: "Comparer la rigidité numérique à la référence analytique sur un cas simple. Contrôler le repère local, le sens d’empilement et la sensibilité au maillage.",
  optimization: "Selon la sollicitation dominante, comparer les rigidités de plusieurs séquences à masse constante.",
  results: "Présenter les empilements, les rigidités et les profils de contraintes par pli. Relier les écarts aux orientations et à la distance des plis au plan moyen.",
  conclusion: "La comparaison portera sur la réponse élastique. La tenue au délaminage nécessiterait des propriétés et des critères supplémentaires.",
  plannedDeliverables: ["Modèle de plaque et tableau des empilements.", "Résultats par pli et comparaison des rigidités.", "Rapport d’interprétation des effets de l’orientation et de l’ordre des couches."]
}, {
  ...proposal,
  courses: [course(7, "CSSM.7.4"), course(8, "CSSM.8.3")],
  id: "5b7d20bc-5ec6-45e2-9088-dab998ce1828",
  ...illustratedProject("bielle-manivelle", "cao", "Mouvement du piston"),
  title: "Système bielle-manivelle",
  summary: "Comparer le déplacement calculé du piston à la simulation sur un tour de manivelle.",
  field: "Cinématique",
  categories: ["dynamique", "cao", "programmation"],
  tags: ["Piston", "Moteur", "Bielle-manivelle"],
  skills: ["Fermeture géométrique", "Analyse du mouvement"],
  cover: "/images/projets/bielle-manivelle.webp",
  coverAlt: "Schéma d’une manivelle en bleu reliée par une bielle jaune à un piston guidé en translation.",
  caption: "La manivelle bleue tourne autour de O. La bielle jaune relie le maneton A au point B du piston, qui coulisse horizontalement.",
  sourceReference: sourceTitle + ", sujet 05, § 3.5, p. 7–8.",
  problem: "Comment la géométrie du mécanisme et la vitesse de rotation déterminent-elles le déplacement, la vitesse et l’accélération du piston ?",
  objectives: ["Établir la loi de position en fonction de l’angle de manivelle.", "Calculer la vitesse et l’accélération sur un cycle.", "Relier l’accélération à l’effort d’inertie pour une masse alternative donnée."],
  requirements: "Fixer le rayon de manivelle, la longueur de bielle et la vitesse d’entrée. Préciser l’origine du déplacement et le sens de rotation.",
  method: ["Identifier les pivots et la glissière.", "Établir les équations puis les évaluer sur un tour.", "Comparer les courbes au mouvement de l’assemblage."],
  cad: "Construire le bâti, la manivelle, la bielle et le piston. Contraindre les trois pivots et le guidage rectiligne pour conserver un seul mouvement indépendant.",
  analytical: "Écrire la fermeture géométrique du mécanisme plan. Dériver la position par rapport au temps et conserver la même convention de signe pour les trois courbes.",
  assumptions: "Première étude avec pièces rigides, axe du piston passant par le centre de rotation, liaisons idéales et vitesse angulaire constante.",
  tools: ["SolidWorks Motion", "Python", "NumPy"],
  simulation: "Imposer la rotation de la manivelle, enregistrer les trois grandeurs au centre de l’axe du piston et synchroniser l’origine angulaire avec le calcul Python.",
  validation: "Vérifier que la course vaut deux fois le rayon et que la vitesse s’annule aux deux points morts. Comparer ensuite les courbes sur tout le cycle.",
  optimization: "Le sujet porte sur l’analyse du mouvement. Une étude complémentaire peut comparer plusieurs longueurs de bielle à course égale.",
  results: "Les résultats attendus sont les trois courbes sur un tour, les positions des extrema et les écarts entre calcul et simulation.",
  conclusion: "L’estimation des efforts d’inertie dépend des masses renseignées. Les efforts de combustion et les frottements demanderaient un modèle supplémentaire.",
  plannedDeliverables: ["Assemblage CAO et animation d’un tour.", "Équations, script Python et courbes de position, vitesse et accélération.", "Rapport de comparaison cinématique et dynamique."]
}, {
  ...proposal,
  courses: [course(7, "CSSM.7.7"), course(8, "CSSM.8.1")],
  id: "41d92675-7a82-4948-a997-776b980e773b",
  ...illustratedProject("solveur-mef-python", "simulation", "Treillis de référence"),
  title: "Solveur par éléments finis en Python",
  summary: "Calculer les déplacements d’un treillis et vérifier les réactions aux appuis.",
  field: "Calcul scientifique",
  categories: ["programmation", "structures", "simulation"],
  tags: ["Éléments finis", "Treillis", "Python", "MEF"],
  skills: ["Assemblage matriciel", "Validation numérique"],
  cover: "/images/projets/solveur-mef.webp",
  coverAlt: "Treillis plan triangulé à cinq nœuds, articulé à gauche et posé sur un appui mobile à droite, avec une charge verticale.",
  caption: "La flèche jaune représente la charge appliquée au nœud 5. Les barres la transmettent aux appuis situés aux nœuds 1 et 3.",
  sourceReference: sourceTitle + ", sujet 07, § 3.7, p. 8–9.",
  problem: "Comment passer des raideurs élémentaires à des déplacements nodaux et à des réactions d’appui vérifiables ?",
  objectives: ["Traiter un ressort puis une barre en traction.", "Assembler un treillis bidimensionnel.", "Retrouver les réactions d’appui et les efforts axiaux."],
  requirements: "Définir les coordonnées, la connectivité, les sections, les modules d’Young, les charges et les déplacements imposés dans un système d’unités cohérent.",
  method: ["Valider un élément isolé.", "Assembler les contributions selon les degrés de liberté.", "Comparer plusieurs cas de charge à des solutions de référence."],
  cad: "La géométrie du treillis est décrite par un tableau de nœuds et de barres. Un dessin coté et une table de connectivité suffisent pour ce modèle filaire.",
  analytical: "Utiliser l’allongement FL/(EA) d’une barre uniforme en traction comme référence. Pour un treillis isostatique, calculer les réactions par équilibre global.",
  assumptions: "Élasticité linéaire, petites déformations et nœuds articulés. Les éléments de treillis transmettent des efforts axiaux.",
  tools: ["Python", "NumPy", "Matplotlib", "Abaqus/CAE"],
  simulation: "Transformer chaque matrice élémentaire dans le repère global, assembler K, imposer les appuis et résoudre les déplacements libres. Reconstituer les réactions et tracer la déformée.",
  validation: "Comparer déplacements et réactions au cas analytique, puis au même modèle dans Abaqus. Vérifier l’équilibre des charges et des réactions dans les deux directions.",
  optimization: "La priorité est la justesse du solveur. Une extension aux triangles plans à trois nœuds peut être étudiée après validation des barres.",
  results: "Pour chaque cas d’essai, le dossier devra présenter la déformée avec son facteur d’amplification et un tableau des valeurs calculées et de référence.",
  conclusion: "La comparaison doit porter sur des éléments, des appuis et des charges équivalents. Un accord sur la barre seule ne valide pas le treillis complet.",
  plannedDeliverables: ["Code Python documenté et bibliothèque de calcul.", "Jeux d’essais, tracés des déformées et tableaux de comparaison.", "Rapport de formulation et de validation analytique et numérique."]
}, {
  ...proposal,
  courses: [course(8, "CSSM.8.4"), course(8, "CSSM.8.10")],
  id: "eb271f98-e37f-4c5c-b70b-f1ef7acfafba",
  ...illustratedProject("analyse-vibratoire-machine-tournante", "simulation", "Signal et spectre d’amplitude"),
  title: "Vibrations d’une machine tournante",
  summary: "Repérer les fréquences dominantes d’un signal vibratoire à l’aide de la FFT.",
  field: "Vibrations et maintenance",
  categories: ["dynamique", "programmation"],
  tags: ["FFT", "Machine tournante", "Maintenance", "Spectre"],
  skills: ["Traitement du signal", "Analyse fréquentielle"],
  cover: "/images/projets/analyse-vibratoire.webp",
  coverAlt: "Signal synthétique et spectre correspondant montrant deux composantes à 25 et 50 hertz.",
  caption: "En haut, le signal synthétique se répète toutes les 40 ms. En bas, son spectre montre deux pics à 25 et 50 Hz, le premier étant le plus élevé.",
  sourceReference: sourceTitle + ", sujet 12, § 3.12, p. 12–13.",
  problem: "Quelles composantes fréquentielles changent entre deux régimes de fonctionnement, et quelles informations complémentaires permettent de les interpréter ?",
  objectives: ["Générer des signaux de référence et des scénarios de balourd ou de désalignement.", "Extraire les composantes par FFT.", "Préparer une comparaison avec des mesures d’accéléromètre si elles deviennent disponibles."],
  requirements: "Consigner la vitesse de rotation, la fréquence d’échantillonnage et la durée d’acquisition. Pour une mesure réelle, relever aussi la position, l’orientation et les unités du capteur.",
  method: ["Définir les composantes du signal de référence.", "Comparer les signaux temporels et leurs spectres à vitesse connue.", "Étudier l’influence du bruit et de la durée d’observation."],
  cad: "La première phase utilise des signaux synthétiques. Pour une acquisition sur machine, un schéma de l’arbre, des paliers et du capteur précisera la direction de mesure.",
  analytical: "Convertir la vitesse de rotation en fréquence de passage et repérer ses multiples. Relier la résolution fréquentielle à la durée d’observation.",
  assumptions: "Commencer par un régime stationnaire à vitesse connue. Une variation de vitesse pendant l’acquisition modifierait la lecture des raies.",
  tools: ["Python", "NumPy", "SciPy", "Accéléromètre en option"],
  simulation: "Générer des signaux dont les fréquences et amplitudes sont connues. Varier une composante à la fois, ajouter du bruit puis comparer les spectres sur des axes identiques.",
  validation: "Vérifier que la FFT retrouve les composantes injectées avant d’interpréter un signal inconnu. Confronter toute hypothèse de défaut au régime et aux observations de la machine.",
  optimization: "Aucune modification mécanique n’est prévue. Le choix de la fenêtre et de la durée d’acquisition relève du réglage de la méthode de mesure.",
  results: "Le dossier comparera les formes d’onde, les fréquences dominantes et les amplitudes dans chaque scénario. Une raie isolée ne suffit pas à attribuer un défaut précis.",
  conclusion: "Les signaux synthétiques servent à vérifier le traitement. Un diagnostic sur machine demanderait des mesures répétées et un état de référence comparable.",
  plannedDeliverables: ["Script Python de traitement et signaux d’essai.", "Courbes temporelles, spectres et comparaison des états.", "Interface de visualisation et rapport sur les limites du diagnostic."]
}];

},
"lib/projects/methodology.ts":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.dossierStages = void 0;
const dossierStages = exports.dossierStages = [{
  id: "presentation",
  title: "Présentation générale",
  task: "Présenter le système, son contexte d’utilisation et le problème à résoudre. Indiquer le périmètre de l’étude et son état d’avancement.",
  evidence: "Une fiche de présentation avec une vue légendée du système et la question étudiée."
}, {
  id: "methodologie",
  title: "Méthodologie de réalisation",
  task: "Décrire les étapes de travail et leur enchaînement. Préciser les données, les outils et les livrables prévus pour chaque étape.",
  evidence: "Un plan de travail ou un organigramme reliant les données d’entrée aux décisions à prendre."
}, {
  id: "cahier-des-charges",
  title: "Cahier des charges",
  task: "Formuler le besoin, le contexte d’utilisation et les objectifs. Traduire les contraintes de fonctionnement, de géométrie et de fabrication en exigences vérifiables.",
  evidence: "Un tableau reliant chaque exigence à une grandeur, une unité, une valeur cible ou une tolérance et un moyen de contrôle."
}, {
  id: "etude-preliminaire",
  title: "Étude préliminaire",
  task: "Recenser les solutions possibles, les données disponibles et les hypothèses. Délimiter le domaine de validité du modèle retenu.",
  evidence: "Un schéma de principe, un tableau comparatif des solutions ou une liste des hypothèses justifiées."
}, {
  id: "calcul-analytique",
  title: "Calculs analytiques",
  task: "Poser les hypothèses et leur domaine de validité. Établir les équations, préciser les unités et calculer une valeur de référence pour le prédimensionnement ou la comparaison numérique.",
  evidence: "Une note de calcul reliant les données d’entrée au résultat, avec un contrôle des unités et de l’ordre de grandeur."
}, {
  id: "cao",
  title: "Conception et modélisation",
  task: "Décrire la géométrie, les interfaces ou l’architecture du modèle. Justifier les paramètres qui déterminent son fonctionnement.",
  evidence: "Une vue CAO annotée, un plan coté, une nomenclature ou un schéma du modèle de calcul."
}, {
  id: "simulation",
  title: "Simulation numérique",
  task: "Décrire le modèle physique, les propriétés des matériaux ou des fluides, les chargements et les conditions aux limites. Préciser le solveur, la discrétisation et les grandeurs suivies.",
  evidence: "Un schéma des conditions imposées et les paramètres nécessaires pour reproduire le calcul, dont les types d’éléments et le maillage pour une étude par éléments finis."
}, {
  id: "verification-validation",
  title: "Vérification et validation",
  task: "Vérifier les équations, les hypothèses et la stabilité du résultat, par exemple en raffinant le maillage. Confronter les prédictions à une référence analytique, puis aux mesures expérimentales disponibles.",
  evidence: "Une comparaison sur la même grandeur et dans les mêmes conditions. Chiffrer les écarts, discuter les incertitudes et préciser ce qui reste à valider."
}, {
  id: "optimisation",
  title: "Optimisation",
  task: "Lorsque l’étude s’y prête, choisir les variables, le critère à améliorer et les contraintes à respecter. Comparer les variantes dans les mêmes conditions et justifier le choix final.",
  evidence: "Un tableau comparant la solution initiale et la variante retenue, avec le gain obtenu et le contrôle des contraintes."
}, {
  id: "fabrication",
  title: "Fabrication et expérimentation",
  task: "Pour les projets réalisés ou testés, décrire le procédé de fabrication, le montage d’essai, les instruments et les conditions de mesure.",
  evidence: "Une gamme de fabrication, des photos du prototype ou un protocole d’essai accompagné des relevés."
}, {
  id: "resultats",
  title: "Résultats et discussion",
  task: "Présenter les principaux résultats avec leurs unités. Interpréter les tendances, expliquer les écarts et les difficultés rencontrées, puis conclure au regard du cahier des charges.",
  evidence: "Un tableau, une courbe ou une illustration légendée, accompagné d’une conclusion qui précise les limites de l’étude."
}, {
  id: "livrables",
  title: "Rapport final et synthèse",
  task: "Résumer la démarche, les décisions et les résultats essentiels. Distinguer les objectifs atteints des points encore ouverts.",
  evidence: "Le rapport final en PDF, une synthèse illustrée ou le diaporama de soutenance."
}, {
  id: "annexes",
  title: "Annexes et fichiers sources",
  task: "Regrouper les références et les fichiers utiles pour reproduire l’étude. Préciser les versions des logiciels et les étapes de lecture.",
  evidence: "Des fichiers CAO ou STEP, des scripts, des jeux de données ou des feuilles de calcul accompagnés d’une notice."
}];

},
"lib/projects/permissions.ts":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isPublicAttachment = isPublicAttachment;
exports.isPublicProject = isPublicProject;
function isPublicProject(project) {
  return project.visibility === "public" && project.status === "published";
}
function isPublicAttachment(parent, file) {
  return isPublicProject(parent) && file.visibility === "public";
}

},
"lib/projects/search.ts":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.maxQueryLength = void 0;
exports.searchMatcher = searchMatcher;
exports.readProjectSearch = readProjectSearch;
const domains_1 = require("./domains");
exports.maxQueryLength = 160;
function normalize(value) {
    return value.toLocaleLowerCase("fr").normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[\s'’‐‑–—/.,_-]+/g, " ").trim()
        .replace(/\b(cb|hx) +(\d+)\b/g, "$1$2")
        .replace(/\b(cssm|ist)\s*(\d+)\s+(\d+)\b/g, "$1$2.$3")
        .replace(/\bsolid works\b/g, "solidworks");
}
function searchMatcher(query) {
    const normalized = normalize(query);
    if (!normalized)
        return () => !query.trim();
    const terms = normalized.split(" ");
    return (text) => {
        const index = normalize(text);
        return terms.every(term => /^(?:cssm|ist)\d+\.\d+$/.test(term)
            ? index.split(" ").includes(term) : index.includes(term));
    };
}
function readProjectSearch(params) {
    const { q = "", domaine = "" } = params;
    const validQuery = typeof q === "string" && q.length <= exports.maxQueryLength;
    const validDomain = typeof domaine === "string" && (domaine === "" || Object.prototype.hasOwnProperty.call(domains_1.domains, domaine));
    return {
        valid: validQuery && validDomain,
        query: validQuery ? q : "",
        domain: validDomain ? domaine : "",
    };
}

},
"lib/projects/types.ts":function(module,exports,require){
"use strict";

},
"lib/public-profile.ts":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.publicProfile = void 0;
const publicProfile = exports.publicProfile = {
  name: "Zennoun Akram Mouiz",
  arabicName: "زنون أكرم معز",
  homePath: "/zennoun-akram-mouiz/conception-des-systemes-et-structures-mecaniques",
  title: "Étudiant en génie mécanique",
  specialty: "Conception des systèmes et structures mécaniques",
  university: "Université Badji Mokhtar – Annaba",
  faculty: "Faculté de Technologie",
  department: "Département de Génie Mécanique",
  country: "Algérie",
  degree: "Diplôme d’Ingénieur d’État en préparation"
};

},
"lib/site-url.ts":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.parseSiteOrigin = parseSiteOrigin;
exports.publicOrigin = publicOrigin;
exports.tryParseUrl = tryParseUrl;
// URL.canParse is unavailable in some browsers that can still construct a URL.
function tryParseUrl(value) {
  if (!value) return null;
  try {
    return new URL(value);
  } catch {
    return null;
  }
}
function parseSiteOrigin(value, production) {
  if (!value) return;
  const url = tryParseUrl(value);
  // Keep the configured value out of error messages and build logs.
  if (!url || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("SITE_URL doit contenir uniquement une origine HTTP(S).");
  }
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && (!production || loopback))) {
    throw new Error("SITE_URL nécessite HTTPS en production, sauf sur l’adresse de boucle locale.");
  }
  return url.origin;
}
function publicOrigin() {
  return parseSiteOrigin(process.env.SITE_URL, process.env.NODE_ENV === "production");
}

},
"zod/classic/checks.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "endsWith", {
  enumerable: true,
  get: function () {
    return _index._endsWith;
  }
});
Object.defineProperty(exports, "gt", {
  enumerable: true,
  get: function () {
    return _index._gt;
  }
});
Object.defineProperty(exports, "gte", {
  enumerable: true,
  get: function () {
    return _index._gte;
  }
});
Object.defineProperty(exports, "includes", {
  enumerable: true,
  get: function () {
    return _index._includes;
  }
});
Object.defineProperty(exports, "length", {
  enumerable: true,
  get: function () {
    return _index._length;
  }
});
Object.defineProperty(exports, "lowercase", {
  enumerable: true,
  get: function () {
    return _index._lowercase;
  }
});
Object.defineProperty(exports, "lt", {
  enumerable: true,
  get: function () {
    return _index._lt;
  }
});
Object.defineProperty(exports, "lte", {
  enumerable: true,
  get: function () {
    return _index._lte;
  }
});
Object.defineProperty(exports, "maxLength", {
  enumerable: true,
  get: function () {
    return _index._maxLength;
  }
});
Object.defineProperty(exports, "maxSize", {
  enumerable: true,
  get: function () {
    return _index._maxSize;
  }
});
Object.defineProperty(exports, "mime", {
  enumerable: true,
  get: function () {
    return _index._mime;
  }
});
Object.defineProperty(exports, "minLength", {
  enumerable: true,
  get: function () {
    return _index._minLength;
  }
});
Object.defineProperty(exports, "minSize", {
  enumerable: true,
  get: function () {
    return _index._minSize;
  }
});
Object.defineProperty(exports, "multipleOf", {
  enumerable: true,
  get: function () {
    return _index._multipleOf;
  }
});
Object.defineProperty(exports, "negative", {
  enumerable: true,
  get: function () {
    return _index._negative;
  }
});
Object.defineProperty(exports, "nonnegative", {
  enumerable: true,
  get: function () {
    return _index._nonnegative;
  }
});
Object.defineProperty(exports, "nonpositive", {
  enumerable: true,
  get: function () {
    return _index._nonpositive;
  }
});
Object.defineProperty(exports, "normalize", {
  enumerable: true,
  get: function () {
    return _index._normalize;
  }
});
Object.defineProperty(exports, "overwrite", {
  enumerable: true,
  get: function () {
    return _index._overwrite;
  }
});
Object.defineProperty(exports, "positive", {
  enumerable: true,
  get: function () {
    return _index._positive;
  }
});
Object.defineProperty(exports, "properties", {
  enumerable: true,
  get: function () {
    return _index._properties;
  }
});
Object.defineProperty(exports, "property", {
  enumerable: true,
  get: function () {
    return _index._property;
  }
});
Object.defineProperty(exports, "regex", {
  enumerable: true,
  get: function () {
    return _index._regex;
  }
});
Object.defineProperty(exports, "size", {
  enumerable: true,
  get: function () {
    return _index._size;
  }
});
Object.defineProperty(exports, "slugify", {
  enumerable: true,
  get: function () {
    return _index._slugify;
  }
});
Object.defineProperty(exports, "startsWith", {
  enumerable: true,
  get: function () {
    return _index._startsWith;
  }
});
Object.defineProperty(exports, "toLowerCase", {
  enumerable: true,
  get: function () {
    return _index._toLowerCase;
  }
});
Object.defineProperty(exports, "toUpperCase", {
  enumerable: true,
  get: function () {
    return _index._toUpperCase;
  }
});
Object.defineProperty(exports, "trim", {
  enumerable: true,
  get: function () {
    return _index._trim;
  }
});
Object.defineProperty(exports, "uppercase", {
  enumerable: true,
  get: function () {
    return _index._uppercase;
  }
});
var _index = require("../core/index.js");

},
"zod/classic/coerce.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.bigint = bigint;
exports.boolean = boolean;
exports.date = date;
exports.number = number;
exports.string = string;
var core = _interopRequireWildcard(require("../core/index.js"));
var schemas = _interopRequireWildcard(require("./schemas.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function string(params) {
  return core._coercedString(schemas.ZodString, params);
}
function number(params) {
  return core._coercedNumber(schemas.ZodNumber, params);
}
function boolean(params) {
  return core._coercedBoolean(schemas.ZodBoolean, params);
}
function bigint(params) {
  return core._coercedBigint(schemas.ZodBigInt, params);
}
function date(params) {
  return core._coercedDate(schemas.ZodDate, params);
}

},
"zod/classic/compat.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "$brand", {
  enumerable: true,
  get: function () {
    return core.$brand;
  }
});
exports.ZodIssueCode = exports.ZodFirstPartyTypeKind = void 0;
Object.defineProperty(exports, "config", {
  enumerable: true,
  get: function () {
    return core.config;
  }
});
exports.getErrorMap = getErrorMap;
exports.setErrorMap = setErrorMap;
var core = _interopRequireWildcard(require("../core/index.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
// Zod 3 compat layer

/** @deprecated Use `z.output<T>` instead. */

/** @deprecated Use `z.output<T>` instead. */

/** @deprecated Use `z.core.$ZodTypes` instead */

/** @deprecated Use the raw string literal codes instead, e.g. "invalid_type". */
const ZodIssueCode = exports.ZodIssueCode = {
  invalid_type: "invalid_type",
  too_big: "too_big",
  too_small: "too_small",
  invalid_format: "invalid_format",
  not_multiple_of: "not_multiple_of",
  unrecognized_keys: "unrecognized_keys",
  invalid_union: "invalid_union",
  invalid_key: "invalid_key",
  invalid_element: "invalid_element",
  invalid_value: "invalid_value",
  custom: "custom"
};

/** @deprecated Use `z.core.$ZodFlattenedError<z.output<T>>` instead; it takes an inferred type, not a schema. */

/** @deprecated Use `z.core.$ZodFormattedError<z.output<T>>` instead; it takes an inferred type, not a schema. */

/** Use `z.$brand` instead */

/** @deprecated Use `z.config(params)` instead. */
function setErrorMap(map) {
  core.config({
    customError: map
  });
}

/** @deprecated Use `z.config()` instead. */
function getErrorMap() {
  return core.config().customError;
}

/** @deprecated Use z.ZodType (without generics) instead. */

/** @deprecated Use `z.ZodType` */

/** @deprecated Use `z.ZodType` */

/** Included for Zod 3 compatibility */
/** @deprecated Do not use. Stub definition, only included for zod-to-json-schema compatibility. */
let ZodFirstPartyTypeKind = exports.ZodFirstPartyTypeKind = /*#__PURE__*/function (ZodFirstPartyTypeKind) {
  return ZodFirstPartyTypeKind;
}({});

},
"zod/classic/deep-partial.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.deepPartial = deepPartial;
var _visit = require("../core/visit.js");
var schemas = _interopRequireWildcard(require("./schemas.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
/** Distributes `.partial()` through every object in a schema type, preserving the wrappers around them. */
// biome-ignore format: preserve vertical layout for readability.

/** Returns a copy of the schema with every nested object's properties made optional. */
function deepPartial(schema) {
  return (0, _visit.visit)(schema, {
    object: s => s.partial(),
    // Every partialed option now admits `undefined`, which the constructor rejects as a duplicate.
    union: s => {
      const def = s._zod.def;
      return def.discriminator === undefined ? s : schemas.union(def.options);
    }
  });
}

},
"zod/classic/errors.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ZodRealError = exports.ZodError = void 0;
var _index = _interopRequireWildcard(require("../core/index.js"));
var core = _index;
var util = _interopRequireWildcard(require("../core/util.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
/** @deprecated Use `z.core.$ZodIssue` from `@zod/core` instead, especially if you are building a library on top of Zod. */

/** An Error-like class used to store Zod validation issues.  */

/* Prototypes that already carry the lazy helper methods. Seeded with the
 * intrinsics so that `init` on a foreign object — it accepts any object —
 * can never install an accessor onto a prototype we do not own. */
const _installedErrorProtos = /* @__PURE__ */new WeakSet([Object.prototype, Error.prototype]);

/* Helper methods live as non-enumerable lazy getters on the shared
 * prototype instead of own properties on every instance. On first
 * access the getter allocates the per-instance closure and caches it
 * as a non-enumerable own property, so detached usage still works and
 * the allocation only happens for methods actually touched. */
function _lazyMethod(proto, key, make) {
  Object.defineProperty(proto, key, {
    configurable: true,
    enumerable: false,
    get() {
      const value = make(this);
      Object.defineProperty(this, key, {
        value,
        configurable: true,
        writable: true
      });
      return value;
    },
    set(value) {
      Object.defineProperty(this, key, {
        value,
        configurable: true,
        writable: true
      });
    }
  });
}
const initializer = (inst, issues) => {
  _index.$ZodError.init(inst, issues);
  inst.name = "ZodError";
  const proto = Object.getPrototypeOf(inst);
  if (_installedErrorProtos.has(proto)) return;
  _installedErrorProtos.add(proto);
  _lazyMethod(proto, "format", self => mapper => core.formatError(self, mapper));
  _lazyMethod(proto, "flatten", self => mapper => core.flattenError(self, mapper));
  _lazyMethod(proto, "addIssue", self => issue => {
    self.issues.push(issue);
    self.message = JSON.stringify(self.issues, util.jsonStringifyReplacer, 2);
  });
  _lazyMethod(proto, "addIssues", self => issues => {
    self.issues.push(...issues);
    self.message = JSON.stringify(self.issues, util.jsonStringifyReplacer, 2);
  });
  Object.defineProperty(proto, "isEmpty", {
    configurable: true,
    enumerable: false,
    get() {
      return this.issues.length === 0;
    }
  });
};
const ZodError = exports.ZodError = /*@__PURE__*/core.$constructor("ZodError", initializer);
const ZodRealError = exports.ZodRealError = /*@__PURE__*/core.$constructor("ZodError", initializer, undefined, {
  Parent: Error
});

/** @deprecated Use `z.core.$ZodFlattenedError` instead. */

/** @deprecated Use `z.core.$ZodFormattedError` instead. */

/** @deprecated Use `z.core.$ZodErrorMap` instead. */

/** @deprecated Use `z.core.$ZodRawIssue` instead. */

// /** @deprecated Use `z.core.$ZodErrorMapCtx` instead. */
// export type ErrorMapCtx = core.$ZodErrorMapCtx;

},
"zod/classic/external.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _exportNames = {
  globalRegistry: true,
  registry: true,
  config: true,
  memoizer: true,
  $output: true,
  $input: true,
  $brand: true,
  clone: true,
  regexes: true,
  treeifyError: true,
  prettifyError: true,
  formatError: true,
  flattenError: true,
  TimePrecision: true,
  util: true,
  NEVER: true,
  INVALID: true,
  toZod: true,
  compile: true,
  withParser: true,
  ZodCompileAsyncError: true,
  ZodCompileUnsupportedError: true,
  getDiscriminatedOption: true,
  core: true,
  toJSONSchema: true,
  fromJSONSchema: true,
  deepPartial: true,
  input: true,
  output: true,
  locales: true,
  ZodISODateTime: true,
  ZodISODate: true,
  ZodISOTime: true,
  ZodISODuration: true,
  iso: true,
  coerce: true
};
Object.defineProperty(exports, "$brand", {
  enumerable: true,
  get: function () {
    return _core.$brand;
  }
});
Object.defineProperty(exports, "$input", {
  enumerable: true,
  get: function () {
    return _core.$input;
  }
});
Object.defineProperty(exports, "$output", {
  enumerable: true,
  get: function () {
    return _core.$output;
  }
});
Object.defineProperty(exports, "INVALID", {
  enumerable: true,
  get: function () {
    return _core.INVALID;
  }
});
Object.defineProperty(exports, "NEVER", {
  enumerable: true,
  get: function () {
    return _core.NEVER;
  }
});
Object.defineProperty(exports, "TimePrecision", {
  enumerable: true,
  get: function () {
    return _core.TimePrecision;
  }
});
Object.defineProperty(exports, "ZodCompileAsyncError", {
  enumerable: true,
  get: function () {
    return _core.ZodCompileAsyncError;
  }
});
Object.defineProperty(exports, "ZodCompileUnsupportedError", {
  enumerable: true,
  get: function () {
    return _core.ZodCompileUnsupportedError;
  }
});
Object.defineProperty(exports, "ZodISODate", {
  enumerable: true,
  get: function () {
    return _iso.ZodISODate;
  }
});
Object.defineProperty(exports, "ZodISODateTime", {
  enumerable: true,
  get: function () {
    return _iso.ZodISODateTime;
  }
});
Object.defineProperty(exports, "ZodISODuration", {
  enumerable: true,
  get: function () {
    return _iso.ZodISODuration;
  }
});
Object.defineProperty(exports, "ZodISOTime", {
  enumerable: true,
  get: function () {
    return _iso.ZodISOTime;
  }
});
Object.defineProperty(exports, "clone", {
  enumerable: true,
  get: function () {
    return _core.clone;
  }
});
exports.coerce = void 0;
Object.defineProperty(exports, "compile", {
  enumerable: true,
  get: function () {
    return _core.compile;
  }
});
Object.defineProperty(exports, "config", {
  enumerable: true,
  get: function () {
    return _core.config;
  }
});
exports.core = void 0;
Object.defineProperty(exports, "deepPartial", {
  enumerable: true,
  get: function () {
    return _deepPartial.deepPartial;
  }
});
Object.defineProperty(exports, "flattenError", {
  enumerable: true,
  get: function () {
    return _core.flattenError;
  }
});
Object.defineProperty(exports, "formatError", {
  enumerable: true,
  get: function () {
    return _core.formatError;
  }
});
Object.defineProperty(exports, "fromJSONSchema", {
  enumerable: true,
  get: function () {
    return _fromJsonSchema.fromJSONSchema;
  }
});
Object.defineProperty(exports, "getDiscriminatedOption", {
  enumerable: true,
  get: function () {
    return _core.getDiscriminatedOption;
  }
});
Object.defineProperty(exports, "globalRegistry", {
  enumerable: true,
  get: function () {
    return _core.globalRegistry;
  }
});
Object.defineProperty(exports, "input", {
  enumerable: true,
  get: function () {
    return _inOut.input;
  }
});
exports.locales = exports.iso = void 0;
Object.defineProperty(exports, "memoizer", {
  enumerable: true,
  get: function () {
    return _core.memoizer;
  }
});
Object.defineProperty(exports, "output", {
  enumerable: true,
  get: function () {
    return _inOut.output;
  }
});
Object.defineProperty(exports, "prettifyError", {
  enumerable: true,
  get: function () {
    return _core.prettifyError;
  }
});
Object.defineProperty(exports, "regexes", {
  enumerable: true,
  get: function () {
    return _core.regexes;
  }
});
Object.defineProperty(exports, "registry", {
  enumerable: true,
  get: function () {
    return _core.registry;
  }
});
Object.defineProperty(exports, "toJSONSchema", {
  enumerable: true,
  get: function () {
    return _jsonSchemaProcessors.toJSONSchema;
  }
});
Object.defineProperty(exports, "toZod", {
  enumerable: true,
  get: function () {
    return _core.toZod;
  }
});
Object.defineProperty(exports, "treeifyError", {
  enumerable: true,
  get: function () {
    return _core.treeifyError;
  }
});
Object.defineProperty(exports, "util", {
  enumerable: true,
  get: function () {
    return _core.util;
  }
});
Object.defineProperty(exports, "withParser", {
  enumerable: true,
  get: function () {
    return _core.withParser;
  }
});
var _core = _interopRequireWildcard(require("../core/index.js"));
exports.core = _core;
var _schemas = require("./schemas.js");
Object.keys(_schemas).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _schemas[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _schemas[key];
    }
  });
});
var _checks = require("./checks.js");
Object.keys(_checks).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _checks[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _checks[key];
    }
  });
});
var _errors = require("./errors.js");
Object.keys(_errors).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _errors[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _errors[key];
    }
  });
});
var _parse = require("./parse.js");
Object.keys(_parse).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _parse[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _parse[key];
    }
  });
});
var _compat = require("./compat.js");
Object.keys(_compat).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _compat[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _compat[key];
    }
  });
});
var _jsonSchemaProcessors = require("../core/json-schema-processors.js");
var _fromJsonSchema = require("./from-json-schema.js");
var _deepPartial = require("./deep-partial.js");
var _inOut = require("./in-out.js");
var _locales = _interopRequireWildcard(require("../locales/index.js"));
exports.locales = _locales;
var _iso = _interopRequireWildcard(require("./iso.js"));
exports.iso = _iso;
var _coerce = _interopRequireWildcard(require("./coerce.js"));
exports.coerce = _coerce;
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }

},
"zod/classic/from-json-schema.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.fromJSONSchema = fromJSONSchema;
var _registries = require("../core/registries.js");
var _util = require("../core/util.js");
var _checks = _interopRequireWildcard(require("./checks.js"));
var _iso = _interopRequireWildcard(require("./iso.js"));
var _schemas = _interopRequireWildcard(require("./schemas.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
// Local z object to avoid circular dependency with ../index.js
const z = {
  ..._schemas,
  ..._checks,
  iso: _iso
};
// Keys that are recognized and handled by the conversion logic
const RECOGNIZED_KEYS = /*@__PURE__*/new Set([
// Schema identification
"$schema", "$ref", "$defs", "definitions",
// Core schema keywords
"$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor",
// Type
"type", "enum", "const",
// Composition
"anyOf", "oneOf", "allOf", "not",
// Object
"properties", "required", "additionalProperties", "patternProperties", "propertyNames", "minProperties", "maxProperties",
// Array
"items", "prefixItems", "additionalItems", "minItems", "maxItems", "uniqueItems", "contains", "minContains", "maxContains",
// String
"minLength", "maxLength", "pattern", "format",
// Number
"minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "multipleOf",
// Already handled metadata
"description", "default",
// Content
"contentEncoding", "contentMediaType", "contentSchema",
// Unsupported (error-throwing)
"unevaluatedItems", "unevaluatedProperties", "if", "then", "else", "dependentSchemas", "dependentRequired",
// OpenAPI
"nullable", "readOnly"]);
function detectVersion(schema, defaultTarget) {
  const $schema = schema.$schema;
  if ($schema === "https://json-schema.org/draft/2020-12/schema") {
    return "draft-2020-12";
  }
  if ($schema === "http://json-schema.org/draft-07/schema#") {
    return "draft-7";
  }
  if ($schema === "http://json-schema.org/draft-04/schema#") {
    return "draft-4";
  }

  // Use defaultTarget if provided, otherwise default to draft-2020-12
  return defaultTarget !== null && defaultTarget !== void 0 ? defaultTarget : "draft-2020-12";
}

// Positional schemas constrain the elements that are present; only minItems makes them required.
function applyMinItems(items, minItems) {
  return items.map((item, index) => index < minItems ? item : item.optional());
}

// Inverse of the encoding applied to $ref pointer segments in to-json-schema.ts. Per RFC 6901 the `~1` replacement must run before `~0`.
function decodeJSONPointerSegment(segment) {
  return segment.replace(/~1/g, "/").replace(/~0/g, "~");
}
function resolveRef(ref, ctx) {
  if (!ref.startsWith("#")) {
    throw new Error("External $ref is not supported, only local refs (#/...) are allowed");
  }
  const path = ref.slice(1).split("/").filter(Boolean);

  // Handle root reference "#"
  if (path.length === 0) {
    return ctx.rootSchema;
  }
  const defsKey = ctx.version === "draft-2020-12" ? "$defs" : "definitions";
  if (path[0] === defsKey) {
    const key = path[1] === undefined ? undefined : decodeJSONPointerSegment(path[1]);
    if (!key || !ctx.defs[key]) {
      throw new Error(`Reference not found: ${ref}`);
    }
    return ctx.defs[key];
  }
  throw new Error(`Reference not found: ${ref}`);
}

/**
 * Enforces the keywords that constrain an object's own keys — `propertyNames`,
 * `minProperties`, `maxProperties` — before `objectSchema` runs. The guard has
 * to see the raw input: an object parse drops `__proto__` and can add keys from
 * a property `default`, so its output is not the set of names the instance
 * actually carried.
 */
function checkObjectGuards(objectSchema, guards) {
  // An identity transform, not z.any(), so `toJSONSchema` reports the object on both the input and the output side of the pipe.
  const guard = z.transform(value => value).check(payload => {
    const value = payload.value;
    if (typeof value !== "object" || value === null || Array.isArray(value)) return;
    const keys = Object.getOwnPropertyNames(value);
    if (guards.minProperties !== undefined && keys.length < guards.minProperties) {
      payload.issues.push({
        origin: "object",
        code: "too_small",
        minimum: guards.minProperties,
        inclusive: true,
        message: `Too small: expected object to have >=${guards.minProperties} properties`,
        input: value,
        inst: objectSchema,
        continue: true
      });
    }
    if (guards.maxProperties !== undefined && keys.length > guards.maxProperties) {
      payload.issues.push({
        origin: "object",
        code: "too_big",
        maximum: guards.maxProperties,
        inclusive: true,
        message: `Too big: expected object to have <=${guards.maxProperties} properties`,
        input: value,
        inst: objectSchema,
        continue: true
      });
    }
    if (guards.keySchema) {
      for (const key of keys) {
        const result = guards.keySchema.safeParse(key);
        if (result.success) continue;
        payload.issues.push({
          code: "invalid_key",
          origin: "record",
          issues: result.error.issues,
          input: key,
          path: [key],
          continue: true
        });
      }
    }
  });
  return guard.pipe(objectSchema);
}

/**
 * An injective string for JSON data: two values share a key exactly when `uniqueItems` calls them
 * equal, so duplicate detection is a Map lookup rather than a pairwise walk. Strings and keys are
 * length-prefixed so no value can spell another one. `null` means "never equal to anything" — a
 * cycle or a NaN, neither of which JSON can express.
 */
function canonicalKey(value, seen) {
  if (value === null) return "z";
  const type = typeof value;
  if (type !== "object") {
    if (type === "number" && Number.isNaN(value)) return null;
    const raw = String(value);
    return `${type[0]}${raw.length}:${raw}`;
  }
  if (seen.has(value)) return null;
  seen.add(value);
  try {
    if (Array.isArray(value)) {
      const parts = [];
      for (const item of value) {
        const key = canonicalKey(item, seen);
        if (key === null) return null;
        parts.push(key);
      }
      return `a${parts.length}:[${parts.join(",")}]`;
    }
    const keys = Object.keys(value).sort();
    const parts = [];
    for (const k of keys) {
      const key = canonicalKey(value[k], seen);
      if (key === null) return null;
      parts.push(`${k.length}:${k}=${key}`);
    }
    return `o${parts.length}:{${parts.join(",")}}`;
  } finally {
    seen.delete(value);
  }
}

// keywords whose value is a schema or an array of them
const SCHEMA_KEYWORDS = /*@__PURE__*/new Set(["items", "prefixItems", "additionalItems", "additionalProperties", "contains", "propertyNames", "not", "if", "then", "else", "allOf", "anyOf", "oneOf", "unevaluatedItems", "unevaluatedProperties", "contentSchema"]);

// keywords whose value maps names to schemas. draft-7 `dependencies` also allows an array of property names, which holds no schema to walk
const SCHEMA_MAP_KEYWORDS = /*@__PURE__*/new Set(["properties", "patternProperties", "dependentSchemas", "dependencies", "$defs", "definitions"]);

/**
 * True when a subschema holds a `$ref` anywhere a schema can appear. Only those positions are
 * walked: `$ref` under `default` or an `x-` annotation is instance data with an ordinary key, and
 * reading it as a reference would drop a constraint that resolves perfectly well.
 */
function containsRef(value) {
  if (typeof value !== "object" || value === null) return false;
  if (Array.isArray(value)) return value.some(containsRef);
  if (typeof value.$ref === "string") return true;
  return Object.entries(value).some(([key, sub]) => {
    if (SCHEMA_KEYWORDS.has(key)) return containsRef(sub);
    if (!SCHEMA_MAP_KEYWORDS.has(key) || typeof sub !== "object" || sub === null) return false;
    return Object.values(sub).some(containsRef);
  });
}
function plural(n) {
  return n === 1 ? "element" : "elements";
}

/**
 * Enforces `uniqueItems` and the `contains` family before `arraySchema` runs, for the same reason
 * `checkObjectGuards` runs pre-pipe: an item parse can apply a nested `default`, so the parsed
 * array is not the instance the keywords are defined over. A guard issue aborts the pipe, so
 * `minItems`/`maxItems` are not also reported on the same parse — instance correctness is worth
 * more than co-reporting two issues.
 */
function checkArrayGuards(arraySchema, guards) {
  // An identity transform, not z.any(), so `toJSONSchema` reports the array on both the input and the output side of the pipe.
  const guard = z.transform(value => value).check(payload => {
    const items = payload.value;
    if (!Array.isArray(items)) return;
    if (guards.uniqueItems === true) {
      const firstSeen = new Map();
      for (let i = 0; i < items.length; i++) {
        const key = canonicalKey(items[i], new Set());
        if (key === null) continue;
        const first = firstSeen.get(key);
        if (first === undefined) {
          firstSeen.set(key, i);
          continue;
        }
        payload.issues.push({
          code: "custom",
          message: `Array items must be unique: element at index ${i} duplicates the one at index ${first}`,
          input: items,
          path: [i],
          continue: true
        });
      }
    }
    if (guards.containsSchema) {
      var _guards$minContains;
      const minContains = (_guards$minContains = guards.minContains) !== null && _guards$minContains !== void 0 ? _guards$minContains : 1;
      // one past the ceiling already proves the failure, and nothing above it changes the verdict
      const ceiling = guards.maxContains !== undefined ? guards.maxContains + 1 : Number.POSITIVE_INFINITY;
      let matches = 0;
      for (const item of items) {
        if (guards.containsSchema.safeParse(item).success && ++matches >= ceiling) break;
      }
      if (matches < minContains) {
        // the scan ran to the end, so this count is exact
        payload.issues.push({
          code: "custom",
          message: `Array must contain at least ${minContains} matching ${plural(minContains)}; found ${matches}`,
          input: items,
          continue: true
        });
      }
      if (guards.maxContains !== undefined && matches > guards.maxContains) {
        payload.issues.push({
          code: "custom",
          message: `Array must contain at most ${guards.maxContains} matching ${plural(guards.maxContains)}`,
          input: items,
          continue: true
        });
      }
    }
  });
  return guard.pipe(arraySchema);
}
function getTupleRest(restSchema, ctx) {
  if (restSchema === false) {
    return undefined;
  }
  if (restSchema === undefined || restSchema === true) {
    return z.any();
  }
  return convertSchema(restSchema, ctx);
}

// the RFC 3339 full-time keyword, narrower than `z.iso.time()`; local because sharing it via `timeSource` pins that builder into every bundle (+139 B gzipped on a mini `z.boolean()`)
const fullTime = /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
function convertBaseSchema(schema, ctx) {
  // Handle unsupported features
  if (schema.not !== undefined) {
    // Special case: { not: {} } represents never
    if (typeof schema.not === "object" && Object.keys(schema.not).length === 0) {
      return z.never();
    }
    throw new Error("not is not supported in Zod (except { not: {} } for never)");
  }
  if (schema.unevaluatedItems !== undefined) {
    throw new Error("unevaluatedItems is not supported");
  }
  if (schema.unevaluatedProperties !== undefined) {
    throw new Error("unevaluatedProperties is not supported");
  }
  if (schema.if !== undefined || schema.then !== undefined || schema.else !== undefined) {
    throw new Error("Conditional schemas (if/then/else) are not supported");
  }
  if (schema.dependentSchemas !== undefined || schema.dependentRequired !== undefined) {
    throw new Error("dependentSchemas and dependentRequired are not supported");
  }

  // Handle $ref
  if (schema.$ref) {
    const refPath = schema.$ref;
    if (ctx.refs.has(refPath)) {
      return ctx.refs.get(refPath);
    }
    if (ctx.processing.has(refPath)) {
      // Circular reference - use lazy
      return z.lazy(() => {
        if (!ctx.refs.has(refPath)) {
          throw new Error(`Circular reference not resolved: ${refPath}`);
        }
        return ctx.refs.get(refPath);
      });
    }
    ctx.processing.add(refPath);
    const resolved = resolveRef(refPath, ctx);
    const zodSchema = convertSchema(resolved, ctx);
    ctx.refs.set(refPath, zodSchema);
    ctx.processing.delete(refPath);
    return zodSchema;
  }

  // Handle enum
  if (schema.enum !== undefined) {
    const enumValues = schema.enum;

    // Special case: OpenAPI 3.0 null representation { type: "string", nullable: true, enum: [null] }
    if (ctx.version === "openapi-3.0" && schema.nullable === true && enumValues.length === 1 && enumValues[0] === null) {
      return z.null();
    }
    if (enumValues.length === 0) {
      return z.never();
    }
    if (enumValues.length === 1) {
      return z.literal(enumValues[0]);
    }
    // Check if all values are strings
    if (enumValues.every(v => typeof v === "string")) {
      return z.enum(enumValues);
    }
    // Mixed types - use union of literals
    const literalSchemas = enumValues.map(v => z.literal(v));
    if (literalSchemas.length < 2) {
      return literalSchemas[0];
    }
    return z.union([literalSchemas[0], literalSchemas[1], ...literalSchemas.slice(2)]);
  }

  // Handle const
  if (schema.const !== undefined) {
    return z.literal(schema.const);
  }

  // Handle type
  const type = schema.type;
  if (Array.isArray(type)) {
    // Expand type array into anyOf union
    const typeSchemas = type.map(t => {
      const typeSchema = {
        ...schema,
        type: t
      };
      return convertBaseSchema(typeSchema, ctx);
    });
    if (typeSchemas.length === 0) {
      return z.never();
    }
    if (typeSchemas.length === 1) {
      return typeSchemas[0];
    }
    return z.union(typeSchemas);
  }
  if (!type) {
    // No type specified - empty schema (any)
    return z.any();
  }
  let zodSchema;
  switch (type) {
    case "string":
      {
        let stringSchema = z.string();

        // Apply format using .check() with Zod format functions
        if (schema.format) {
          const format = schema.format;
          // Map common formats to Zod check functions
          if (format === "email") {
            stringSchema = stringSchema.check(z.email());
          } else if (format === "uri" || format === "uri-reference") {
            stringSchema = stringSchema.check(z.url());
          } else if (format === "uuid" || format === "guid") {
            stringSchema = stringSchema.check(z.uuid());
          } else if (format === "date-time") {
            stringSchema = stringSchema.check(z.iso.datetime({
              offset: true
            }));
          } else if (format === "date") {
            stringSchema = stringSchema.check(z.iso.date());
          } else if (format === "time") {
            stringSchema = stringSchema.check(z.regex(fullTime));
          } else if (format === "duration") {
            stringSchema = stringSchema.check(z.iso.duration());
          } else if (format === "hostname") {
            stringSchema = stringSchema.check(z.hostname());
          } else if (format === "ipv4") {
            stringSchema = stringSchema.check(z.ipv4());
          } else if (format === "ipv6") {
            stringSchema = stringSchema.check(z.ipv6());
          } else if (format === "mac") {
            stringSchema = stringSchema.check(z.mac());
          } else if (format === "cidr") {
            stringSchema = stringSchema.check(z.cidrv4());
          } else if (format === "cidr-v6") {
            stringSchema = stringSchema.check(z.cidrv6());
          } else if (format === "base64") {
            stringSchema = stringSchema.check(z.base64());
          } else if (format === "base64url") {
            stringSchema = stringSchema.check(z.base64url());
          } else if (format === "e164") {
            stringSchema = stringSchema.check(z.e164());
          } else if (format === "credit_card") {
            stringSchema = stringSchema.check(z.creditCard());
          } else if (format === "iban") {
            stringSchema = stringSchema.check(z.iban());
          } else if (format === "jwt") {
            stringSchema = stringSchema.check(z.jwt());
          } else if (format === "emoji") {
            stringSchema = stringSchema.check(z.emoji());
          } else if (format === "nanoid") {
            stringSchema = stringSchema.check(z.nanoid());
          } else if (format === "cuid") {
            stringSchema = stringSchema.check(z.cuid());
          } else if (format === "cuid2") {
            stringSchema = stringSchema.check(z.cuid2());
          } else if (format === "ulid") {
            stringSchema = stringSchema.check(z.ulid());
          } else if (format === "xid") {
            stringSchema = stringSchema.check(z.xid());
          } else if (format === "ksuid") {
            stringSchema = stringSchema.check(z.ksuid());
          }
          // Note: json-string format is not currently supported by Zod
          // Custom formats are ignored - keep as plain string
        }

        // Apply constraints
        if (typeof schema.minLength === "number") {
          stringSchema = stringSchema.min(schema.minLength);
        }
        if (typeof schema.maxLength === "number") {
          stringSchema = stringSchema.max(schema.maxLength);
        }
        if (schema.pattern) {
          // JSON Schema patterns are not implicitly anchored (match anywhere in string)
          stringSchema = stringSchema.regex(new RegExp(schema.pattern));
        }
        zodSchema = stringSchema;
        break;
      }
    case "number":
    case "integer":
      {
        let numberSchema = type === "integer" ? z.number().int() : z.number();

        // Apply constraints

        // In draft-04, `exclusiveMinimum: true` makes the sibling `minimum` exclusive rather than an independent bound, so the inclusive `.min()` is skipped; emitting it too would be dominated by the exclusive check and report a second, weaker issue.
        if (typeof schema.minimum === "number" && schema.exclusiveMinimum !== true) {
          numberSchema = numberSchema.min(schema.minimum);
        }
        if (typeof schema.maximum === "number" && schema.exclusiveMaximum !== true) {
          numberSchema = numberSchema.max(schema.maximum);
        }
        if (typeof schema.exclusiveMinimum === "number") {
          numberSchema = numberSchema.gt(schema.exclusiveMinimum);
        } else if (schema.exclusiveMinimum === true && typeof schema.minimum === "number") {
          numberSchema = numberSchema.gt(schema.minimum);
        }
        if (typeof schema.exclusiveMaximum === "number") {
          numberSchema = numberSchema.lt(schema.exclusiveMaximum);
        } else if (schema.exclusiveMaximum === true && typeof schema.maximum === "number") {
          numberSchema = numberSchema.lt(schema.maximum);
        }
        if (typeof schema.multipleOf === "number") {
          numberSchema = numberSchema.multipleOf(schema.multipleOf);
        }
        zodSchema = numberSchema;
        break;
      }
    case "boolean":
      {
        zodSchema = z.boolean();
        break;
      }
    case "null":
      {
        zodSchema = z.null();
        break;
      }
    case "object":
      {
        const shape = {};
        const properties = schema.properties || {};
        const requiredSet = new Set(schema.required || []);
        const additionalSchema = typeof schema.additionalProperties === "object" ? convertSchema(schema.additionalProperties, ctx) : undefined;

        // Convert properties - mark optional ones
        for (const [key, propSchema] of Object.entries(properties)) {
          const propZodSchema = convertSchema(propSchema, ctx);
          // If not in required array, make it optional. assignProp so a __proto__ key becomes an own property instead of hitting the inherited setter
          (0, _util.assignProp)(shape, key, requiredSet.has(key) ? propZodSchema : propZodSchema.optional());
        }

        // Handle patternProperties
        if (schema.patternProperties) {
          // patternProperties: keys matching pattern must satisfy corresponding schema. Use loose records so non-matching keys pass through
          const patternProps = schema.patternProperties;
          const patternKeys = Object.keys(patternProps);
          const looseRecords = [];
          for (const pattern of patternKeys) {
            const patternValue = convertSchema(patternProps[pattern], ctx);
            const keySchema = z.string().regex(new RegExp(pattern));
            looseRecords.push(z.looseRecord(keySchema, patternValue));
          }

          // Build intersection: object schema + all pattern property records
          const schemasToIntersect = [];
          if (Object.keys(shape).length > 0) {
            // Use passthrough so patternProperties can validate additional keys
            schemasToIntersect.push(z.object(shape).passthrough());
          }
          schemasToIntersect.push(...looseRecords);
          if (schemasToIntersect.length === 0) {
            zodSchema = z.object({}).passthrough();
          } else if (schemasToIntersect.length === 1) {
            zodSchema = schemasToIntersect[0];
          } else {
            // Chain intersections: (A & B) & C & D ...
            let result = z.intersection(schemasToIntersect[0], schemasToIntersect[1]);
            for (let i = 2; i < schemasToIntersect.length; i++) {
              result = z.intersection(result, schemasToIntersect[i]);
            }
            zodSchema = result;
          }

          // When additionalProperties is false, reject keys that are neither defined in properties nor matched by any patternProperty.
          if (schema.additionalProperties === false) {
            const propertyKeys = Object.keys(shape);
            const patterns = patternKeys.map(p => new RegExp(p));
            const basePatternSchema = zodSchema;
            zodSchema = zodSchema.check(payload => {
              if (!(0, _util.isPlainObject)(payload.value)) return;
              const unrecognized = [];
              for (const key of Object.keys(payload.value)) {
                if (propertyKeys.includes(key)) continue;
                if (patterns.some(regex => regex.test(key))) continue;
                unrecognized.push(key);
              }
              if (unrecognized.length) {
                payload.issues.push({
                  code: "unrecognized_keys",
                  keys: unrecognized,
                  input: payload.value,
                  inst: basePatternSchema
                });
              }
            });
          }
        } else {
          // Handle additionalProperties. In JSON Schema, additionalProperties defaults to true (allow any extra properties). In Zod, objects strip unknown keys by default, so we need to handle this explicitly
          const objectSchema = z.object(shape);
          if (schema.additionalProperties === false) {
            // Strict mode - no extra properties allowed
            zodSchema = objectSchema.strict();
          } else if (additionalSchema) {
            // Extra properties must match the specified schema
            zodSchema = objectSchema.catchall(additionalSchema);
          } else {
            // additionalProperties is true or undefined - allow any extra properties (passthrough)
            zodSchema = objectSchema.passthrough();
          }
        }

        // propertyNames constrains key *names* only, and says nothing about which keys are required or how their values validate. Layering it on top of the result keeps properties/patternProperties/additionalProperties composing underneath. `true` allows every name, so it needs no guard.
        const hasKeyGuard = schema.propertyNames !== undefined && schema.propertyNames !== true;
        const minProperties = typeof schema.minProperties === "number" ? schema.minProperties : undefined;
        const maxProperties = typeof schema.maxProperties === "number" ? schema.maxProperties : undefined;
        if (hasKeyGuard || minProperties !== undefined || maxProperties !== undefined) {
          let keySchema;
          if (hasKeyGuard) {
            // Keys are always strings, so a propertyNames subschema that omits `type` still constrains them — without this it would convert to z.any().
            const keyJSONSchema = typeof schema.propertyNames === "object" && schema.propertyNames.type === undefined ? {
              type: "string",
              ...schema.propertyNames
            } : schema.propertyNames;
            keySchema = convertSchema(keyJSONSchema, ctx);
          }
          zodSchema = checkObjectGuards(zodSchema, {
            keySchema,
            minProperties,
            maxProperties
          });
        }
        break;
      }
    case "array":
      {
        // Check if this is a tuple (prefixItems or items as array)
        const prefixItems = schema.prefixItems;
        const items = schema.items;
        if (prefixItems && Array.isArray(prefixItems)) {
          // Tuple with prefixItems (draft-2020-12)
          const minItems = typeof schema.minItems === "number" ? schema.minItems : 0;
          const tupleItems = prefixItems.map(item => convertSchema(item, ctx));
          const positionalItems = applyMinItems(tupleItems, minItems);
          const rest = !Array.isArray(items) ? getTupleRest(items, ctx) : undefined;
          const tupleSchema = z.tuple(positionalItems);
          zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema;
          // Apply minItems/maxItems constraints to tuples
          if (typeof schema.minItems === "number") {
            zodSchema = zodSchema.check(z.minLength(schema.minItems));
          }
          if (typeof schema.maxItems === "number") {
            zodSchema = zodSchema.check(z.maxLength(schema.maxItems));
          }
        } else if (Array.isArray(items)) {
          // Tuple with items array (draft-7)
          const minItems = typeof schema.minItems === "number" ? schema.minItems : 0;
          const tupleItems = items.map(item => convertSchema(item, ctx));
          const positionalItems = applyMinItems(tupleItems, minItems);
          const rest = getTupleRest(schema.additionalItems, ctx);
          const tupleSchema = z.tuple(positionalItems);
          zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema;
          // Apply minItems/maxItems constraints to tuples
          if (typeof schema.minItems === "number") {
            zodSchema = zodSchema.check(z.minLength(schema.minItems));
          }
          if (typeof schema.maxItems === "number") {
            zodSchema = zodSchema.check(z.maxLength(schema.maxItems));
          }
        } else if (items !== undefined) {
          // Regular array
          const element = convertSchema(items, ctx);
          let arraySchema = z.array(element);

          // Apply constraints
          if (typeof schema.minItems === "number") {
            arraySchema = arraySchema.min(schema.minItems);
          }
          if (typeof schema.maxItems === "number") {
            arraySchema = arraySchema.max(schema.maxItems);
          }
          zodSchema = arraySchema;
        } else {
          // No items specified - array of any
          zodSchema = z.array(z.any());
        }

        // minContains/maxContains only constrain anything when `contains` itself is present
        if (schema.uniqueItems === true || schema.contains !== undefined) {
          zodSchema = checkArrayGuards(zodSchema, {
            uniqueItems: schema.uniqueItems === true,
            containsSchema: schema.contains !== undefined ? convertSchema(schema.contains, ctx) : undefined,
            minContains: typeof schema.minContains === "number" ? schema.minContains : undefined,
            maxContains: typeof schema.maxContains === "number" ? schema.maxContains : undefined
          });
        }
        break;
      }
    default:
      throw new Error(`Unsupported type: ${type}`);
  }
  return zodSchema;
}
function convertSchema(schema, ctx) {
  if (typeof schema === "boolean") {
    return schema ? z.any() : z.never();
  }

  // Convert base schema first (ignoring composition keywords)
  let baseSchema = convertBaseSchema(schema, ctx);
  const hasExplicitType = schema.type || schema.enum !== undefined || schema.const !== undefined;

  // Process composition keywords LAST (they can appear together)

  // Handle anyOf - wrap base schema with union
  if (schema.anyOf && Array.isArray(schema.anyOf)) {
    const options = schema.anyOf.map(s => convertSchema(s, ctx));
    const anyOfUnion = z.union(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, anyOfUnion) : anyOfUnion;
  }

  // Handle oneOf - exclusive union (exactly one must match)
  if (schema.oneOf && Array.isArray(schema.oneOf)) {
    const options = schema.oneOf.map(s => convertSchema(s, ctx));
    const oneOfUnion = z.xor(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, oneOfUnion) : oneOfUnion;
  }

  // Handle allOf - wrap base schema with intersection
  if (schema.allOf && Array.isArray(schema.allOf)) {
    if (schema.allOf.length === 0) {
      baseSchema = hasExplicitType ? baseSchema : z.any();
    } else {
      let result = hasExplicitType ? baseSchema : convertSchema(schema.allOf[0], ctx);
      const startIdx = hasExplicitType ? 0 : 1;
      for (let i = startIdx; i < schema.allOf.length; i++) {
        result = z.intersection(result, convertSchema(schema.allOf[i], ctx));
      }
      baseSchema = result;
    }
  }

  // Handle nullable (OpenAPI 3.0)
  if (schema.nullable === true && ctx.version === "openapi-3.0") {
    baseSchema = z.nullable(baseSchema);
  }

  // Handle readOnly
  if (schema.readOnly === true) {
    baseSchema = z.readonly(baseSchema);
  }

  // Apply `default` so it wraps the fully-composed schema. This ensures `parse(undefined) -> default` works regardless of which branch of `convertBaseSchema` produced the inner schema (enum/const/not/typed/etc.).
  if (schema.default !== undefined) {
    baseSchema = baseSchema.default(schema.default);
  }

  // Collect non-description annotation metadata into the user-supplied registry. Description is handled separately below via `.describe()` to preserve the contract that `schema.description` reads from globalRegistry.
  const extraMeta = {};
  const coreMetadataKeys = ["$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor"];
  for (const key of coreMetadataKeys) {
    if (key in schema) {
      extraMeta[key] = schema[key];
    }
  }
  const contentMetadataKeys = ["contentEncoding", "contentMediaType", "contentSchema"];
  for (const key of contentMetadataKeys) {
    if (key in schema) {
      extraMeta[key] = schema[key];
    }
  }

  // `propertyNames` and `contains` are enforced by a guard, which `toJSONSchema` cannot infer, so the original keyword is carried as metadata to keep the round-trip lossless. Only where it was actually applied: on any other type it is inert, and on a `$ref` the metadata would land on the target every reference shares. A carried subschema is copied verbatim while the root `$defs` stay behind, so one holding a `$ref` is dropped rather than emitted as a dangling reference.
  if (schema.type === "object" && schema.$ref === undefined) {
    if (schema.propertyNames !== undefined && !containsRef(schema.propertyNames)) {
      extraMeta.propertyNames = schema.propertyNames;
    }
    for (const key of ["minProperties", "maxProperties"]) {
      if (schema[key] !== undefined) extraMeta[key] = schema[key];
    }
  }
  if (schema.type === "array" && schema.$ref === undefined) {
    if (schema.contains !== undefined && !containsRef(schema.contains)) {
      extraMeta.contains = schema.contains;
    }
    for (const key of ["uniqueItems", "minContains", "maxContains"]) {
      if (schema[key] !== undefined) extraMeta[key] = schema[key];
    }
  }
  for (const key of Object.keys(schema)) {
    if (!RECOGNIZED_KEYS.has(key)) {
      (0, _util.assignProp)(extraMeta, key, schema[key]);
    }
  }
  if (Object.keys(extraMeta).length > 0) {
    ctx.registry.add(baseSchema, extraMeta);
  }

  // Apply description last. `.describe()` clones the schema and sets `_zod.parent` on the clone, so registry lookups on the returned reference still resolve `extraMeta` via parent inheritance.
  if (schema.description) {
    baseSchema = baseSchema.describe(schema.description);
  }
  return baseSchema;
}

/**
 * Converts a JSON Schema to a Zod schema. This function should be considered semi-experimental. It's behavior is liable to change. */
function fromJSONSchema(schema, params) {
  var _params$registry;
  // Handle boolean schemas
  if (typeof schema === "boolean") {
    return schema ? z.any() : z.never();
  }

  // Normalize input via a JSON round-trip. This guarantees the converter walks a plain, finite, JSON-valid object graph: cyclic inputs fail here, getter/Proxy-based properties are materialized into static values, and class instances collapse to plain objects.
  let normalized;
  try {
    normalized = JSON.parse(JSON.stringify(schema));
  } catch {
    throw new Error("fromJSONSchema input is not valid JSON (possibly cyclic); use $defs/$ref for recursive schemas");
  }
  const version = detectVersion(normalized, params === null || params === void 0 ? void 0 : params.defaultTarget);
  const defs = normalized.$defs || normalized.definitions || {};
  const ctx = {
    version,
    defs,
    refs: new Map(),
    processing: new Set(),
    rootSchema: normalized,
    registry: (_params$registry = params === null || params === void 0 ? void 0 : params.registry) !== null && _params$registry !== void 0 ? _params$registry : _registries.globalRegistry
  };
  return convertSchema(normalized, ctx);
}

},
"zod/classic/in-out.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.input = input;
exports.output = output;
var _util = require("../core/util.js");
var _visit = require("../core/visit.js");
var schemas = _interopRequireWildcard(require("./schemas.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
// Co-located with the functions: a type and a value can only share a name from one module.

/** Appends a pipe's own checks to the side that replaces it, mirroring how `.check()` clones. */
function withChecks(side, checks) {
  var _def$checks;
  if (!(checks !== null && checks !== void 0 && checks.length)) return side;
  const def = side._zod.def;
  return (0, _util.clone)(side, (0, _util.mergeDefs)(def, {
    checks: [...((_def$checks = def.checks) !== null && _def$checks !== void 0 ? _def$checks : []), ...checks]
  }), {
    parent: true
  });
}

/** The out side, carrying the pipe's own checks: those run against the decoded value, which is what `out` produces. */
function outSide(def) {
  return withChecks(def.out, def.checks);
}

/** The in side. `z.preprocess` pipes a transform into a schema, and a bare transform validates nothing, so the schema it feeds is the real input side — the resolution `toJSONSchema` already makes for this case. */
function inSide(def) {
  return def.in._zod.traits.has("$ZodTransform") ? outSide(def) : def.in;
}

/** Returns a copy of the schema with every pipe replaced by its input side. A codec's checks are dropped: they constrain the decoded value the input side never produces. */
function input(schema) {
  return (0, _visit.visit)(schema, {
    pipe: s => inSide(s._zod.def),
    // A default value belongs to the output side, so a rewritten inner type leaves it stranded. `.default()` widens the declared input type with `undefined`, and `optional` is what carries that across.
    default: (s, rewritten) => rewritten ? schemas.optional(s._zod.def.innerType) : s,
    // A catch value is output-side too, but `.catch()` leaves the declared input type alone, so the inner schema stands on its own.
    catch: (s, rewritten) => rewritten ? s._zod.def.innerType : s
  });
}

/** Returns a copy of the schema with every pipe replaced by its output side, carrying over the pipe's own checks. */
function output(schema) {
  return (0, _visit.visit)(schema, {
    pipe: s => outSide(s._zod.def),
    // A prefault value is fed through the schema, which makes it input-side, so a rewritten inner type leaves it stranded.
    prefault: (s, rewritten) => rewritten ? s._zod.def.innerType : s
  });
}

},
"zod/classic/index.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _exportNames = {
  z: true
};
exports.z = exports.default = void 0;
var z = _interopRequireWildcard(require("./external.js"));
exports.z = z;
exports.default = z;
Object.keys(z).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === z[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return z[key];
    }
  });
});
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }

},
"zod/classic/iso.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "ZodISODate", {
  enumerable: true,
  get: function () {
    return _schemas.ZodISODate;
  }
});
Object.defineProperty(exports, "ZodISODateTime", {
  enumerable: true,
  get: function () {
    return _schemas.ZodISODateTime;
  }
});
Object.defineProperty(exports, "ZodISODuration", {
  enumerable: true,
  get: function () {
    return _schemas.ZodISODuration;
  }
});
Object.defineProperty(exports, "ZodISOTime", {
  enumerable: true,
  get: function () {
    return _schemas.ZodISOTime;
  }
});
exports.date = date;
exports.datetime = datetime;
exports.duration = duration;
exports.time = time;
var core = _interopRequireWildcard(require("../core/index.js"));
var _schemas = require("./schemas.js");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function datetime(params) {
  return core._isoDateTime(_schemas.ZodISODateTime, params);
}
function date(params) {
  return core._isoDate(_schemas.ZodISODate, params);
}
function time(params) {
  return core._isoTime(_schemas.ZodISOTime, params);
}
function duration(params) {
  return core._isoDuration(_schemas.ZodISODuration, params);
}

},
"zod/classic/parse.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.safeParseAsync = exports.safeParse = exports.safeEncodeAsync = exports.safeEncode = exports.safeDecodeAsync = exports.safeDecode = exports.parseAsync = exports.parse = exports.encodeAsync = exports.encode = exports.decodeAsync = exports.decode = void 0;
Object.defineProperty(exports, "validate", {
  enumerable: true,
  get: function () {
    return core.validate;
  }
});
Object.defineProperty(exports, "validateAsync", {
  enumerable: true,
  get: function () {
    return core.validateAsync;
  }
});
var core = _interopRequireWildcard(require("../core/index.js"));
var _errors = require("./errors.js");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const parse = exports.parse = /* @__PURE__ */core._parse(_errors.ZodRealError);
const parseAsync = exports.parseAsync = /* @__PURE__ */core._parseAsync(_errors.ZodRealError);
const safeParse = exports.safeParse = /* @__PURE__ */core._safeParse(_errors.ZodRealError);
const safeParseAsync = exports.safeParseAsync = /* @__PURE__ */core._safeParseAsync(_errors.ZodRealError);
// Codec functions
const encode = exports.encode = /* @__PURE__ */core._encode(_errors.ZodRealError);
const decode = exports.decode = /* @__PURE__ */core._decode(_errors.ZodRealError);
const encodeAsync = exports.encodeAsync = /* @__PURE__ */core._encodeAsync(_errors.ZodRealError);
const decodeAsync = exports.decodeAsync = /* @__PURE__ */core._decodeAsync(_errors.ZodRealError);
const safeEncode = exports.safeEncode = /* @__PURE__ */core._safeEncode(_errors.ZodRealError);
const safeDecode = exports.safeDecode = /* @__PURE__ */core._safeDecode(_errors.ZodRealError);
const safeEncodeAsync = exports.safeEncodeAsync = /* @__PURE__ */core._safeEncodeAsync(_errors.ZodRealError);
const safeDecodeAsync = exports.safeDecodeAsync = /* @__PURE__ */core._safeDecodeAsync(_errors.ZodRealError);

},
"zod/classic/schemas.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports._ZodString = exports.ZodXor = exports.ZodXID = exports.ZodVoid = exports.ZodUnknown = exports.ZodUnion = exports.ZodUndefined = exports.ZodUUID = exports.ZodURL = exports.ZodULID = exports.ZodType = exports.ZodTuple = exports.ZodTransform = exports.ZodTemplateLiteral = exports.ZodSymbol = exports.ZodSuccess = exports.ZodStringFormat = exports.ZodString = exports.ZodSet = exports.ZodRecord = exports.ZodReadonly = exports.ZodPromise = exports.ZodPreprocess = exports.ZodPrefault = exports.ZodPipe = exports.ZodOptional = exports.ZodObject = exports.ZodNumberFormat = exports.ZodNumber = exports.ZodNullable = exports.ZodNull = exports.ZodNonOptional = exports.ZodNever = exports.ZodNanoID = exports.ZodNaN = exports.ZodMap = exports.ZodMAC = exports.ZodLiteral = exports.ZodLazy = exports.ZodKSUID = exports.ZodJWT = exports.ZodIntersection = exports.ZodInstanceOf = exports.ZodISOTime = exports.ZodISODuration = exports.ZodISODateTime = exports.ZodISODate = exports.ZodIPv6 = exports.ZodIPv4 = exports.ZodIBAN = exports.ZodGUID = exports.ZodFunction = exports.ZodFile = exports.ZodExactOptional = exports.ZodEnum = exports.ZodEmoji = exports.ZodEmail = exports.ZodE164 = exports.ZodDiscriminatedUnion = exports.ZodDefault = exports.ZodDate = exports.ZodCustomStringFormat = exports.ZodCustom = exports.ZodCreditCard = exports.ZodCodec = exports.ZodCatch = exports.ZodCUID2 = exports.ZodCUID = exports.ZodCIDRv6 = exports.ZodCIDRv4 = exports.ZodBoolean = exports.ZodBigIntFormat = exports.ZodBigInt = exports.ZodBase64URL = exports.ZodBase64 = exports.ZodArray = exports.ZodAny = void 0;
exports._default = _default;
exports.function = exports._function = _function;
exports.any = any;
exports.array = array;
exports.base64 = base64;
exports.base64url = base64url;
exports.bigint = bigint;
exports.boolean = boolean;
exports.catch = _catch;
exports.check = check;
exports.cidrv4 = cidrv4;
exports.cidrv6 = cidrv6;
exports.codec = codec;
exports.creditCard = creditCard;
exports.cuid = cuid;
exports.cuid2 = cuid2;
exports.currencyCode = currencyCode;
exports.custom = custom;
exports.date = date;
exports.describe = void 0;
exports.discriminatedUnion = discriminatedUnion;
exports.e164 = e164;
exports.email = email;
exports.emoji = emoji;
exports.enum = _enum;
exports.exactOptional = exactOptional;
exports.file = file;
exports.float32 = float32;
exports.float64 = float64;
exports.guid = guid;
exports.hash = hash;
exports.hex = hex;
exports.hostname = hostname;
exports.httpUrl = httpUrl;
exports.iban = iban;
exports.instanceof = _instanceof;
exports.int = int;
exports.int32 = int32;
exports.int64 = int64;
exports.intersection = intersection;
exports.invertCodec = invertCodec;
exports.ipv4 = ipv4;
exports.ipv6 = ipv6;
exports.json = json;
exports.jwt = jwt;
exports.keyof = keyof;
exports.ksuid = ksuid;
exports.lazy = lazy;
exports.literal = literal;
exports.looseObject = looseObject;
exports.looseRecord = looseRecord;
exports.mac = mac;
exports.map = map;
exports.meta = void 0;
exports.nan = nan;
exports.nanoid = nanoid;
exports.nativeEnum = nativeEnum;
exports.never = never;
exports.nonoptional = nonoptional;
exports.null = _null;
exports.nullable = nullable;
exports.nullish = nullish;
exports.number = number;
exports.object = object;
exports.optional = optional;
exports.partialRecord = partialRecord;
exports.pipe = pipe;
exports.prefault = prefault;
exports.preprocess = preprocess;
exports.promise = promise;
exports.readonly = readonly;
exports.record = record;
exports.refine = refine;
exports.set = set;
exports.strictObject = strictObject;
exports.string = string;
exports.stringFormat = stringFormat;
exports.stringbool = void 0;
exports.success = success;
exports.superRefine = superRefine;
exports.symbol = symbol;
exports.templateLiteral = templateLiteral;
exports.transform = transform;
exports.tuple = tuple;
exports.uint32 = uint32;
exports.uint64 = uint64;
exports.ulid = ulid;
exports.undefined = _undefined;
exports.union = union;
exports.unknown = unknown;
exports.url = url;
exports.uuid = uuid;
exports.uuidv4 = uuidv4;
exports.uuidv6 = uuidv6;
exports.uuidv7 = uuidv7;
exports.void = _void;
exports.xid = xid;
exports.xor = xor;
var _index = _interopRequireWildcard(require("../core/index.js"));
var core = _index;
var processors = _interopRequireWildcard(require("../core/json-schema-processors.js"));
var regexes = _interopRequireWildcard(require("../core/regexes.js"));
var _toJsonSchema = require("../core/to-json-schema.js");
var _en = _interopRequireDefault(require("../locales/en.js"));
var checks = _interopRequireWildcard(require("./checks.js"));
var parse = _interopRequireWildcard(require("./parse.js"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
// Register English as the default locale on first ZodType construction. Hooked into the `ZodType` `$constructor` (rather than a top-level `config(en())` in `external.ts`) so bundlers honoring `sideEffects: false` can't tree-shake it out — see #5953, #5725. An explicit `z.config(z.locales.xx())` call wins regardless of order, since this only sets the default when none is present.
function _ensureDefaultLocale() {
  if (!core.globalConfig.localeError) core.config((0, _en.default)());
}

// the default memoizer is read by the core container init, which runs before `ZodType.init`, so each container calls this first
function _ensureDefaultMemoizer() {
  if (!core.globalConfig.memoizer) core.config({
    memoizer: core.memoizer()
  });
}

// Methods live on each concrete constructor's prototype and materialize per instance on first access, so a schema only pays for what it is asked for.

///////////////////////////////////////////
///////////////////////////////////////////
////////////                   ////////////
////////////      ZodType      ////////////
////////////                   ////////////
///////////////////////////////////////////
///////////////////////////////////////////

const ZodType = exports.ZodType = /*@__PURE__*/core.$constructor("ZodType", (inst, def) => {
  _ensureDefaultLocale();
  core.$ZodType.init(inst, def);
  inst.def = def;
  inst.type = def.type;
  return inst;
}, {
  check(...chks) {
    var _def$checks;
    const def = this.def;
    return this.clone(_index.util.mergeDefs(def, {
      checks: [...((_def$checks = def.checks) !== null && _def$checks !== void 0 ? _def$checks : []), ...chks.map(ch => typeof ch === "function" ? {
        _zod: {
          check: ch,
          def: {
            check: "custom"
          },
          onattach: []
        }
      } : ch)]
    }), {
      parent: true
    });
  },
  with(...chks) {
    return this.check(...chks);
  },
  clone(def, params) {
    return core.clone(this, def, params);
  },
  brand() {
    return this;
  },
  register(reg, meta) {
    reg.add(this, meta);
    return this;
  },
  refine(check, params) {
    return this.check(refine(check, params));
  },
  superRefine(refinement, params) {
    return this.check(superRefine(refinement, params));
  },
  overwrite(fn) {
    return this.check(checks.overwrite(fn));
  },
  optional() {
    return optional(this);
  },
  exactOptional() {
    return exactOptional(this);
  },
  nullable() {
    return nullable(this);
  },
  nullish() {
    return optional(nullable(this));
  },
  nonoptional(params) {
    return nonoptional(this, params);
  },
  array() {
    return array(this);
  },
  or(arg) {
    return union([this, arg]);
  },
  and(arg) {
    return intersection(this, arg);
  },
  transform(tx) {
    return pipe(this, transform(tx));
  },
  default(d) {
    return _default(this, d);
  },
  prefault(d) {
    return prefault(this, d);
  },
  catch(params) {
    return _catch(this, params);
  },
  pipe(target) {
    return pipe(this, target);
  },
  readonly() {
    return readonly(this);
  },
  describe(description) {
    const cl = this.clone();
    core.globalRegistry.add(cl, {
      description
    });
    return cl;
  },
  meta(...args) {
    // overloaded: meta() returns the registered metadata, meta(data) returns a clone with `data` registered. The mapped type picks up the second overload, so we accept variadic any-args and return `any` to satisfy both at runtime.
    if (args.length === 0) return core.globalRegistry.get(this);
    const cl = this.clone();
    core.globalRegistry.add(cl, args[0]);
    return cl;
  },
  isOptional() {
    return this.safeParse(undefined).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(fn, ...args) {
    return args.length === 0 ? fn(this) : fn(this, ...args);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return _index.util.hide(this, "~standard", {
      ...core.standardProps(this),
      jsonSchema: {
        input: (0, _toJsonSchema.createStandardJSONSchemaMethod)(this, "input"),
        output: (0, _toJsonSchema.createStandardJSONSchemaMethod)(this, "output")
      }
    });
  },
  set "~standard"(value) {
    _index.util.own(this, "~standard", value);
  },
  parse: function _parse(data, params) {
    return parse.parse(this, data, params, {
      callee: _parse
    });
  },
  parseAsync: async function _parseAsync(data, params) {
    return await parse.parseAsync(this, data, params, {
      callee: _parseAsync
    });
  },
  safeParse(data, params) {
    return parse.safeParse(this, data, params);
  },
  async safeParseAsync(data, params) {
    return parse.safeParseAsync(this, data, params);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this === null || this === void 0 ? void 0 : this.safeParseAsync;
  },
  set spa(value) {
    _index.util.own(this, "spa", value);
  },
  validate(data, params) {
    return parse.validate(this, data, params);
  },
  validateAsync(data, params) {
    return parse.validateAsync(this, data, params);
  },
  encode: function _encode(data, params) {
    return parse.encode(this, data, params, {
      callee: _encode
    });
  },
  decode: function _decode(data, params) {
    return parse.decode(this, data, params, {
      callee: _decode
    });
  },
  encodeAsync: async function _encodeAsync(data, params) {
    return await parse.encodeAsync(this, data, params, {
      callee: _encodeAsync
    });
  },
  decodeAsync: async function _decodeAsync(data, params) {
    return await parse.decodeAsync(this, data, params, {
      callee: _decodeAsync
    });
  },
  safeEncode(data, params) {
    return parse.safeEncode(this, data, params);
  },
  safeDecode(data, params) {
    return parse.safeDecode(this, data, params);
  },
  async safeEncodeAsync(data, params) {
    return parse.safeEncodeAsync(this, data, params);
  },
  async safeDecodeAsync(data, params) {
    return parse.safeDecodeAsync(this, data, params);
  },
  toJSONSchema(params) {
    return (0, _toJsonSchema.createToJSONSchemaMethod)(this, {})(params);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    var _core$globalRegistry$;
    return (_core$globalRegistry$ = core.globalRegistry.get(this)) === null || _core$globalRegistry$ === void 0 ? void 0 : _core$globalRegistry$.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
});

// ZodString

/** @internal */
const _ZodString = exports._ZodString = /*@__PURE__*/core.$constructor("_ZodString", (inst, def) => {
  core.$ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.stringProcessor(inst, ctx, json, params);
}, /*@__PURE__*/_index.util.derived({
  format: inst => {
    var _processors$aggregate;
    return (_processors$aggregate = processors.aggregateChecks(inst).format) !== null && _processors$aggregate !== void 0 ? _processors$aggregate : null;
  },
  minLength: inst => {
    var _processors$aggregate2;
    return (_processors$aggregate2 = processors.aggregateChecks(inst).minimum) !== null && _processors$aggregate2 !== void 0 ? _processors$aggregate2 : null;
  },
  maxLength: inst => {
    var _processors$aggregate3;
    return (_processors$aggregate3 = processors.aggregateChecks(inst).maximum) !== null && _processors$aggregate3 !== void 0 ? _processors$aggregate3 : null;
  }
}, {
  regex(...args) {
    return this.check(checks.regex(...args));
  },
  includes(...args) {
    return this.check(checks.includes(...args));
  },
  startsWith(...args) {
    return this.check(checks.startsWith(...args));
  },
  endsWith(...args) {
    return this.check(checks.endsWith(...args));
  },
  min(...args) {
    return this.check(checks.minLength(...args));
  },
  max(...args) {
    return this.check(checks.maxLength(...args));
  },
  length(...args) {
    return this.check(checks.length(...args));
  },
  nonempty(...args) {
    return this.check(checks.minLength(1, ...args));
  },
  lowercase(params) {
    return this.check(checks.lowercase(params));
  },
  uppercase(params) {
    return this.check(checks.uppercase(params));
  },
  trim() {
    return this.check(checks.trim());
  },
  normalize(...args) {
    return this.check(checks.normalize(...args));
  },
  toLowerCase() {
    return this.check(checks.toLowerCase());
  },
  toUpperCase() {
    return this.check(checks.toUpperCase());
  },
  slugify() {
    return this.check(checks.slugify());
  }
}));
const ZodString = exports.ZodString = /*@__PURE__*/core.$constructor("ZodString", (inst, def) => {
  core.$ZodString.init(inst, def);
  _ZodString.init(inst, def);
}, {
  email(params) {
    return this.check(core._email(ZodEmail, params));
  },
  url(params) {
    return this.check(core._url(ZodURL, params));
  },
  jwt(params) {
    return this.check(core._jwt(ZodJWT, params));
  },
  emoji(params) {
    return this.check(core._emoji(ZodEmoji, params));
  },
  guid(params) {
    return this.check(core._guid(ZodGUID, params));
  },
  uuid(params) {
    return this.check(core._uuid(ZodUUID, params));
  },
  uuidv4(params) {
    return this.check(core._uuidv4(ZodUUID, params));
  },
  uuidv6(params) {
    return this.check(core._uuidv6(ZodUUID, params));
  },
  uuidv7(params) {
    return this.check(core._uuidv7(ZodUUID, params));
  },
  nanoid(params) {
    return this.check(core._nanoid(ZodNanoID, params));
  },
  cuid(params) {
    return this.check(core._cuid(ZodCUID, params));
  },
  cuid2(params) {
    return this.check(core._cuid2(ZodCUID2, params));
  },
  ulid(params) {
    return this.check(core._ulid(ZodULID, params));
  },
  base64(params) {
    return this.check(core._base64(ZodBase64, params));
  },
  base64url(params) {
    return this.check(core._base64url(ZodBase64URL, params));
  },
  xid(params) {
    return this.check(core._xid(ZodXID, params));
  },
  ksuid(params) {
    return this.check(core._ksuid(ZodKSUID, params));
  },
  ipv4(params) {
    return this.check(core._ipv4(ZodIPv4, params));
  },
  ipv6(params) {
    return this.check(core._ipv6(ZodIPv6, params));
  },
  cidrv4(params) {
    return this.check(core._cidrv4(ZodCIDRv4, params));
  },
  cidrv6(params) {
    return this.check(core._cidrv6(ZodCIDRv6, params));
  },
  e164(params) {
    return this.check(core._e164(ZodE164, params));
  },
  datetime(params) {
    return this.check(core._isoDateTime(ZodISODateTime, params));
  },
  date(params) {
    return this.check(core._isoDate(ZodISODate, params));
  },
  time(params) {
    return this.check(core._isoTime(ZodISOTime, params));
  },
  duration(params) {
    return this.check(core._isoDuration(ZodISODuration, params));
  }
});
function string(params) {
  return core._string(ZodString, params);
}

// ZodStringFormat

const ZodStringFormat = exports.ZodStringFormat = /*@__PURE__*/core.$constructor("ZodStringFormat", (inst, def) => {
  core.$ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});

//////////////////////////////////////////////
//////////////////////////////////////////////
//////////                          //////////
//////////      ZodISODateTime      //////////
//////////                          //////////
//////////////////////////////////////////////
//////////////////////////////////////////////

const ZodISODateTime = exports.ZodISODateTime = /*@__PURE__*/core.$constructor("ZodISODateTime", (inst, def) => {
  core.$ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});

//////////////////////////////////////////
//////////////////////////////////////////
//////////                      //////////
//////////      ZodISODate      //////////
//////////                      //////////
//////////////////////////////////////////
//////////////////////////////////////////

const ZodISODate = exports.ZodISODate = /*@__PURE__*/core.$constructor("ZodISODate", (inst, def) => {
  core.$ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});

//////////////////////////////////////////
//////////////////////////////////////////
//////////                      //////////
//////////      ZodISOTime      //////////
//////////                      //////////
//////////////////////////////////////////
//////////////////////////////////////////

const ZodISOTime = exports.ZodISOTime = /*@__PURE__*/core.$constructor("ZodISOTime", (inst, def) => {
  core.$ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});

//////////////////////////////////////////////
//////////////////////////////////////////////
//////////                          //////////
//////////      ZodISODuration      //////////
//////////                          //////////
//////////////////////////////////////////////
//////////////////////////////////////////////

const ZodISODuration = exports.ZodISODuration = /*@__PURE__*/core.$constructor("ZodISODuration", (inst, def) => {
  core.$ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});

// ZodEmail

const ZodEmail = exports.ZodEmail = /*@__PURE__*/core.$constructor("ZodEmail", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function email(params) {
  return core._email(ZodEmail, params);
}

// ZodGUID

const ZodGUID = exports.ZodGUID = /*@__PURE__*/core.$constructor("ZodGUID", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function guid(params) {
  return core._guid(ZodGUID, params);
}

// ZodUUID

const ZodUUID = exports.ZodUUID = /*@__PURE__*/core.$constructor("ZodUUID", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function uuid(params) {
  return core._uuid(ZodUUID, params);
}
function uuidv4(params) {
  return core._uuidv4(ZodUUID, params);
}

// ZodUUIDv6

function uuidv6(params) {
  return core._uuidv6(ZodUUID, params);
}

// ZodUUIDv7

function uuidv7(params) {
  return core._uuidv7(ZodUUID, params);
}

// ZodURL

const ZodURL = exports.ZodURL = /*@__PURE__*/core.$constructor("ZodURL", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function url(params) {
  return core._url(ZodURL, params);
}
function httpUrl(params) {
  return core._url(ZodURL, {
    protocol: regexes.httpProtocol,
    hostname: regexes.domain,
    ..._index.util.normalizeParams(params)
  });
}

// ZodEmoji

const ZodEmoji = exports.ZodEmoji = /*@__PURE__*/core.$constructor("ZodEmoji", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function emoji(params) {
  return core._emoji(ZodEmoji, params);
}

// ZodNanoID

const ZodNanoID = exports.ZodNanoID = /*@__PURE__*/core.$constructor("ZodNanoID", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function nanoid(params) {
  return core._nanoid(ZodNanoID, params);
}

// ZodCUID
/**
 * @deprecated CUID v1 is deprecated by its authors due to information leakage
 * (timestamps embedded in the id). Use {@link ZodCUID2} instead.
 * See https://github.com/paralleldrive/cuid.
 */

/**
 * @deprecated CUID v1 is deprecated by its authors due to information leakage
 * (timestamps embedded in the id). Use {@link ZodCUID2} instead.
 * See https://github.com/paralleldrive/cuid.
 */
const ZodCUID = exports.ZodCUID = /*@__PURE__*/core.$constructor("ZodCUID", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});

/**
 * Validates a CUID v1 string.
 *
 * @deprecated CUID v1 is deprecated by its authors due to information leakage
 * (timestamps embedded in the id). Use {@link cuid2 | `z.cuid2()`} instead.
 * See https://github.com/paralleldrive/cuid.
 */
function cuid(params) {
  return core._cuid(ZodCUID, params);
}

// ZodCUID2

const ZodCUID2 = exports.ZodCUID2 = /*@__PURE__*/core.$constructor("ZodCUID2", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cuid2(params) {
  return core._cuid2(ZodCUID2, params);
}

// ZodULID

const ZodULID = exports.ZodULID = /*@__PURE__*/core.$constructor("ZodULID", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ulid(params) {
  return core._ulid(ZodULID, params);
}

// ZodXID

const ZodXID = exports.ZodXID = /*@__PURE__*/core.$constructor("ZodXID", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function xid(params) {
  return core._xid(ZodXID, params);
}

// ZodKSUID

const ZodKSUID = exports.ZodKSUID = /*@__PURE__*/core.$constructor("ZodKSUID", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ksuid(params) {
  return core._ksuid(ZodKSUID, params);
}

// ZodIP
// export interface ZodIP extends ZodStringFormat<"ip"> {
//   _zod: core.$ZodIPInternals;
// }
// export const ZodIP: core.$constructor<ZodIP> = /*@__PURE__*/ core.$constructor("ZodIP", (inst, def) => {
//   // ZodStringFormat.init(inst, def);
//   core.$ZodIP.init(inst, def);
//   ZodStringFormat.init(inst, def);
// });

// export function ip(params?: string | core.$ZodIPParams): ZodIP {
//   return core._ip(ZodIP, params);
// }

// ZodIPv4

const ZodIPv4 = exports.ZodIPv4 = /*@__PURE__*/core.$constructor("ZodIPv4", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ipv4(params) {
  return core._ipv4(ZodIPv4, params);
}

// ZodMAC

const ZodMAC = exports.ZodMAC = /*@__PURE__*/core.$constructor("ZodMAC", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodMAC.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function mac(params) {
  return core._mac(ZodMAC, params);
}

// ZodIPv6

const ZodIPv6 = exports.ZodIPv6 = /*@__PURE__*/core.$constructor("ZodIPv6", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ipv6(params) {
  return core._ipv6(ZodIPv6, params);
}

// ZodCIDRv4

const ZodCIDRv4 = exports.ZodCIDRv4 = /*@__PURE__*/core.$constructor("ZodCIDRv4", (inst, def) => {
  core.$ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cidrv4(params) {
  return core._cidrv4(ZodCIDRv4, params);
}

// ZodCIDRv6

const ZodCIDRv6 = exports.ZodCIDRv6 = /*@__PURE__*/core.$constructor("ZodCIDRv6", (inst, def) => {
  core.$ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cidrv6(params) {
  return core._cidrv6(ZodCIDRv6, params);
}

// ZodBase64

const ZodBase64 = exports.ZodBase64 = /*@__PURE__*/core.$constructor("ZodBase64", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function base64(params) {
  return core._base64(ZodBase64, params);
}

// ZodBase64URL

const ZodBase64URL = exports.ZodBase64URL = /*@__PURE__*/core.$constructor("ZodBase64URL", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function base64url(params) {
  return core._base64url(ZodBase64URL, params);
}

// ZodE164

const ZodE164 = exports.ZodE164 = /*@__PURE__*/core.$constructor("ZodE164", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function e164(params) {
  return core._e164(ZodE164, params);
}

// ZodCreditCard

const ZodCreditCard = exports.ZodCreditCard = /*@__PURE__*/core.$constructor("ZodCreditCard", (inst, def) => {
  core.$ZodCreditCard.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function creditCard(params) {
  return core._creditCard(ZodCreditCard, params);
}

// ZodIBAN

const ZodIBAN = exports.ZodIBAN = /*@__PURE__*/core.$constructor("ZodIBAN", (inst, def) => {
  core.$ZodIBAN.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function iban(params) {
  return core._iban(ZodIBAN, params);
}

// ZodJWT

const ZodJWT = exports.ZodJWT = /*@__PURE__*/core.$constructor("ZodJWT", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function jwt(params) {
  return core._jwt(ZodJWT, params);
}

// ZodCustomStringFormat

const ZodCustomStringFormat = exports.ZodCustomStringFormat = /*@__PURE__*/core.$constructor("ZodCustomStringFormat", (inst, def) => {
  // ZodStringFormat.init(inst, def);
  core.$ZodCustomStringFormat.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function stringFormat(format, fnOrRegex, _params = {}) {
  return core._stringFormat(ZodCustomStringFormat, format, fnOrRegex, _params);
}
function hostname(_params) {
  return core._stringFormat(ZodCustomStringFormat, "hostname", regexes.hostname, _params);
}
function hex(_params) {
  return core._stringFormat(ZodCustomStringFormat, "hex", regexes.hex, _params);
}
function currencyCode(_params) {
  return core._stringFormat(ZodCustomStringFormat, "currency_code", regexes.currencyCode, _params);
}
function hash(alg, params) {
  var _params$enc;
  const enc = (_params$enc = params === null || params === void 0 ? void 0 : params.enc) !== null && _params$enc !== void 0 ? _params$enc : "hex";
  const format = `${alg}_${enc}`;
  const regex = core.regexes[format];
  if (!regex) throw new Error(`Unrecognized hash format: ${format}`);
  return core._stringFormat(ZodCustomStringFormat, format, regex, params);
}

// ZodNumber

const ZodNumber = exports.ZodNumber = /*@__PURE__*/core.$constructor("ZodNumber", (inst, def) => {
  core.$ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.numberProcessor(inst, ctx, json, params);
  inst.isFinite = true;
}, /*@__PURE__*/_index.util.derived({
  minValue: inst => {
    const {
      minimum,
      exclusiveMinimum
    } = processors.aggregateChecks(inst);
    return Math.max(minimum !== null && minimum !== void 0 ? minimum : Number.NEGATIVE_INFINITY, exclusiveMinimum !== null && exclusiveMinimum !== void 0 ? exclusiveMinimum : Number.NEGATIVE_INFINITY);
  },
  maxValue: inst => {
    const {
      maximum,
      exclusiveMaximum
    } = processors.aggregateChecks(inst);
    return Math.min(maximum !== null && maximum !== void 0 ? maximum : Number.POSITIVE_INFINITY, exclusiveMaximum !== null && exclusiveMaximum !== void 0 ? exclusiveMaximum : Number.POSITIVE_INFINITY);
  },
  isInt: inst => {
    const {
      isInt,
      multipleOf
    } = processors.aggregateChecks(inst);
    return !!isInt || !!(multipleOf !== null && multipleOf !== void 0 && multipleOf.some(Number.isSafeInteger));
  },
  format: inst => {
    var _processors$aggregate4;
    return (_processors$aggregate4 = processors.aggregateChecks(inst).format) !== null && _processors$aggregate4 !== void 0 ? _processors$aggregate4 : null;
  }
}, {
  gt(value, params) {
    return this.check(checks.gt(value, params));
  },
  gte(value, params) {
    return this.check(checks.gte(value, params));
  },
  min(value, params) {
    return this.check(checks.gte(value, params));
  },
  lt(value, params) {
    return this.check(checks.lt(value, params));
  },
  lte(value, params) {
    return this.check(checks.lte(value, params));
  },
  max(value, params) {
    return this.check(checks.lte(value, params));
  },
  int(params) {
    return this.check(int(params));
  },
  safe(params) {
    return this.check(int(params));
  },
  positive(params) {
    return this.check(checks.gt(0, params));
  },
  nonnegative(params) {
    return this.check(checks.gte(0, params));
  },
  negative(params) {
    return this.check(checks.lt(0, params));
  },
  nonpositive(params) {
    return this.check(checks.lte(0, params));
  },
  multipleOf(value, params) {
    return this.check(checks.multipleOf(value, params));
  },
  step(value, params) {
    return this.check(checks.multipleOf(value, params));
  },
  finite() {
    return this;
  }
}));
function number(params) {
  return core._number(ZodNumber, params);
}

// ZodNumberFormat

const ZodNumberFormat = exports.ZodNumberFormat = /*@__PURE__*/core.$constructor("ZodNumberFormat", (inst, def) => {
  core.$ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});

// int

function int(params) {
  return core._int(ZodNumberFormat, params);
}

// float32

function float32(params) {
  return core._float32(ZodNumberFormat, params);
}

// float64

function float64(params) {
  return core._float64(ZodNumberFormat, params);
}

// int32

function int32(params) {
  return core._int32(ZodNumberFormat, params);
}

// uint32

function uint32(params) {
  return core._uint32(ZodNumberFormat, params);
}

// boolean

const ZodBoolean = exports.ZodBoolean = /*@__PURE__*/core.$constructor("ZodBoolean", (inst, def) => {
  core.$ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.booleanProcessor(inst, ctx, json, params);
});
function boolean(params) {
  return core._boolean(ZodBoolean, params);
}

// bigint

const ZodBigInt = exports.ZodBigInt = /*@__PURE__*/core.$constructor("ZodBigInt", (inst, def) => {
  core.$ZodBigInt.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.bigintProcessor(inst, ctx, json, params);
}, /*@__PURE__*/_index.util.derived({
  minValue: inst => {
    var _processors$aggregate5;
    return (_processors$aggregate5 = processors.aggregateChecks(inst).minimum) !== null && _processors$aggregate5 !== void 0 ? _processors$aggregate5 : null;
  },
  maxValue: inst => {
    var _processors$aggregate6;
    return (_processors$aggregate6 = processors.aggregateChecks(inst).maximum) !== null && _processors$aggregate6 !== void 0 ? _processors$aggregate6 : null;
  },
  format: inst => {
    var _processors$aggregate7;
    return (_processors$aggregate7 = processors.aggregateChecks(inst).format) !== null && _processors$aggregate7 !== void 0 ? _processors$aggregate7 : null;
  }
}, {
  gte(value, params) {
    return this.check(checks.gte(value, params));
  },
  min(value, params) {
    return this.check(checks.gte(value, params));
  },
  gt(value, params) {
    return this.check(checks.gt(value, params));
  },
  lt(value, params) {
    return this.check(checks.lt(value, params));
  },
  lte(value, params) {
    return this.check(checks.lte(value, params));
  },
  max(value, params) {
    return this.check(checks.lte(value, params));
  },
  positive(params) {
    return this.check(checks.gt(BigInt(0), params));
  },
  negative(params) {
    return this.check(checks.lt(BigInt(0), params));
  },
  nonpositive(params) {
    return this.check(checks.lte(BigInt(0), params));
  },
  nonnegative(params) {
    return this.check(checks.gte(BigInt(0), params));
  },
  multipleOf(value, params) {
    return this.check(checks.multipleOf(value, params));
  }
}));
function bigint(params) {
  return core._bigint(ZodBigInt, params);
}
// bigint formats

// ZodBigIntFormat

const ZodBigIntFormat = exports.ZodBigIntFormat = /*@__PURE__*/core.$constructor("ZodBigIntFormat", (inst, def) => {
  core.$ZodBigIntFormat.init(inst, def);
  ZodBigInt.init(inst, def);
});

// int64

function int64(params) {
  return core._int64(ZodBigIntFormat, params);
}

// uint64

function uint64(params) {
  return core._uint64(ZodBigIntFormat, params);
}

// symbol

const ZodSymbol = exports.ZodSymbol = /*@__PURE__*/core.$constructor("ZodSymbol", (inst, def) => {
  core.$ZodSymbol.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.symbolProcessor(inst, ctx, json, params);
});
function symbol(params) {
  return core._symbol(ZodSymbol, params);
}

// ZodUndefined

const ZodUndefined = exports.ZodUndefined = /*@__PURE__*/core.$constructor("ZodUndefined", (inst, def) => {
  core.$ZodUndefined.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.undefinedProcessor(inst, ctx, json, params);
});
function _undefined(params) {
  return core._undefined(ZodUndefined, params);
}
// ZodNull

const ZodNull = exports.ZodNull = /*@__PURE__*/core.$constructor("ZodNull", (inst, def) => {
  core.$ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.nullProcessor(inst, ctx, json, params);
});
function _null(params) {
  return core._null(ZodNull, params);
}
// ZodAny

const ZodAny = exports.ZodAny = /*@__PURE__*/core.$constructor("ZodAny", (inst, def) => {
  core.$ZodAny.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.anyProcessor(inst, ctx, json, params);
});
function any() {
  return core._any(ZodAny);
}

// ZodUnknown

const ZodUnknown = exports.ZodUnknown = /*@__PURE__*/core.$constructor("ZodUnknown", (inst, def) => {
  core.$ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return core._unknown(ZodUnknown);
}

// ZodNever

const ZodNever = exports.ZodNever = /*@__PURE__*/core.$constructor("ZodNever", (inst, def) => {
  core.$ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return core._never(ZodNever, params);
}

// ZodVoid

const ZodVoid = exports.ZodVoid = /*@__PURE__*/core.$constructor("ZodVoid", (inst, def) => {
  core.$ZodVoid.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.voidProcessor(inst, ctx, json, params);
});
function _void(params) {
  return core._void(ZodVoid, params);
}
// ZodDate

const ZodDate = exports.ZodDate = /*@__PURE__*/core.$constructor("ZodDate", (inst, def) => {
  core.$ZodDate.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.dateProcessor(inst, ctx, json, params);
  inst.min = (value, params) => inst.check(checks.gte(value, params));
  inst.max = (value, params) => inst.check(checks.lte(value, params));
}, /*@__PURE__*/_index.util.derived({
  minDate: inst => {
    const {
      minimum
    } = processors.aggregateChecks(inst);
    return minimum ? new Date(minimum) : null;
  },
  maxDate: inst => {
    const {
      maximum
    } = processors.aggregateChecks(inst);
    return maximum ? new Date(maximum) : null;
  }
}, {}));
function date(params) {
  return core._date(ZodDate, params);
}

// ZodArray

const ZodArray = exports.ZodArray = /*@__PURE__*/core.$constructor("ZodArray", (inst, def) => {
  _ensureDefaultMemoizer();
  core.$ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
}, {
  min(n, params) {
    return this.check(checks.minLength(n, params));
  },
  nonempty(params) {
    return this.check(checks.minLength(1, params));
  },
  max(n, params) {
    return this.check(checks.maxLength(n, params));
  },
  length(n, params) {
    return this.check(checks.length(n, params));
  },
  unwrap() {
    return this.element;
  }
});
function array(element, params) {
  return core._array(ZodArray, element, params);
}

// .keyof
function keyof(schema) {
  const shape = schema._zod.def.shape;
  return _enum(Object.keys(shape));
}

// ZodObject

const ZodObject = exports.ZodObject = /*@__PURE__*/core.$constructor("ZodObject", (inst, def) => {
  _ensureDefaultMemoizer();
  core.$ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.objectProcessor(inst, ctx, json, params);
  _index.util.installLazyProp(inst, "shape", self => self._zod.def.shape, false);
}, {
  keyof() {
    return _enum(Object.keys(this._zod.def.shape));
  },
  catchall(catchall) {
    // `mergeDefs` rather than a spread: spreading reads `shape`, and resolving it can mint a whole fresh subtree
    return this.clone(_index.util.mergeDefs(this._zod.def, {
      catchall: catchall
    }));
  },
  passthrough() {
    return this.clone(_index.util.mergeDefs(this._zod.def, {
      catchall: unknown()
    }));
  },
  loose() {
    return this.clone(_index.util.mergeDefs(this._zod.def, {
      catchall: unknown()
    }));
  },
  strict() {
    return this.clone(_index.util.mergeDefs(this._zod.def, {
      catchall: never()
    }));
  },
  strip() {
    return this.clone(_index.util.mergeDefs(this._zod.def, {
      catchall: undefined
    }));
  },
  extend(incoming) {
    return _index.util.extend(this, incoming);
  },
  safeExtend(incoming) {
    return _index.util.safeExtend(this, incoming);
  },
  merge(other) {
    return _index.util.merge(this, other);
  },
  pick(mask) {
    return _index.util.pick(this, mask);
  },
  omit(mask) {
    return _index.util.omit(this, mask);
  },
  partial(...args) {
    return _index.util.partial(ZodOptional, this, args[0]);
  },
  exactPartial(...args) {
    return _index.util.partial(ZodExactOptional, this, args[0], "exactPartial");
  },
  required(...args) {
    return _index.util.required(ZodNonOptional, this, args[0]);
  }
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape !== null && shape !== void 0 ? shape : {},
    ..._index.util.normalizeParams(params)
  };
  return new ZodObject(def);
}

// strictObject

function strictObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: never(),
    ..._index.util.normalizeParams(params)
  });
}

// looseObject

function looseObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: unknown(),
    ..._index.util.normalizeParams(params)
  });
}

// ZodUnion

const ZodUnion = exports.ZodUnion = /*@__PURE__*/core.$constructor("ZodUnion", (inst, def) => {
  core.$ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options: options,
    ..._index.util.normalizeParams(params)
  });
}

// ZodXor

const ZodXor = exports.ZodXor = /*@__PURE__*/core.$constructor("ZodXor", (inst, def) => {
  ZodUnion.init(inst, def);
  core.$ZodXor.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});

/** Creates an exclusive union (XOR) where exactly one option must match.
 * Unlike regular unions that succeed when any option matches, xor fails if
 * zero or more than one option matches the input. */
function xor(options, params) {
  return new ZodXor({
    type: "union",
    options: options,
    inclusive: false,
    ..._index.util.normalizeParams(params)
  });
}

// ZodDiscriminatedUnion

const ZodDiscriminatedUnion = exports.ZodDiscriminatedUnion = /*@__PURE__*/core.$constructor("ZodDiscriminatedUnion", (inst, def) => {
  ZodUnion.init(inst, def);
  core.$ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  // const [options, params] = args;
  return new ZodDiscriminatedUnion({
    type: "union",
    options: options,
    discriminator,
    ..._index.util.normalizeParams(params)
  });
}

// ZodIntersection

const ZodIntersection = exports.ZodIntersection = /*@__PURE__*/core.$constructor("ZodIntersection", (inst, def) => {
  core.$ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left: left,
    right: right
  });
}

// ZodTuple

const ZodTuple = exports.ZodTuple = /*@__PURE__*/core.$constructor("ZodTuple", (inst, def) => {
  _ensureDefaultMemoizer();
  core.$ZodTuple.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.tupleProcessor(inst, ctx, json, params);
}, {
  rest(rest) {
    return this.clone({
      ...this._zod.def,
      rest: rest
    });
  },
  partial() {
    var _def$checks2;
    const def = this._zod.def;
    // a refinement was authored against the full arity; partialing would run it on a shorter array
    if ((_def$checks2 = def.checks) !== null && _def$checks2 !== void 0 && _def$checks2.length) throw new Error(".partial() cannot be used on tuple schemas containing refinements");
    return this.clone({
      ...def,
      items: def.items.map(item => new ZodOptional({
        type: "optional",
        innerType: item
      }))
    });
  }
});
function tuple(items, _paramsOrRest, _params) {
  const hasRest = _paramsOrRest instanceof core.$ZodType;
  const params = hasRest ? _params : _paramsOrRest;
  const rest = hasRest ? _paramsOrRest : null;
  return new ZodTuple({
    type: "tuple",
    items: items,
    rest,
    ..._index.util.normalizeParams(params)
  });
}

// ZodRecord

const ZodRecord = exports.ZodRecord = /*@__PURE__*/core.$constructor("ZodRecord", (inst, def) => {
  _ensureDefaultMemoizer();
  core.$ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  // v3-compat: z.record(valueType, params?) — defaults keyType to z.string()
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string(),
      valueType: keyType,
      ..._index.util.normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType: valueType,
    ..._index.util.normalizeParams(params)
  });
}
// type alksjf = core.output<core.$ZodRecordKey>;
function partialRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType: valueType,
    ..._index.util.normalizeParams(params),
    partial: true
  });
}
function looseRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType: valueType,
    mode: "loose",
    ..._index.util.normalizeParams(params)
  });
}

// ZodMap

const ZodMap = exports.ZodMap = /*@__PURE__*/core.$constructor("ZodMap", (inst, def) => {
  _ensureDefaultMemoizer();
  core.$ZodMap.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.mapProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
  inst.min = (...args) => inst.check(core._minSize(...args));
  inst.nonempty = params => inst.check(core._minSize(1, params));
  inst.max = (...args) => inst.check(core._maxSize(...args));
  inst.size = (...args) => inst.check(core._size(...args));
});
function map(keyType, valueType, params) {
  return new ZodMap({
    type: "map",
    keyType: keyType,
    valueType: valueType,
    ..._index.util.normalizeParams(params)
  });
}

// ZodSet

const ZodSet = exports.ZodSet = /*@__PURE__*/core.$constructor("ZodSet", (inst, def) => {
  _ensureDefaultMemoizer();
  core.$ZodSet.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.setProcessor(inst, ctx, json, params);
  inst.min = (...args) => inst.check(core._minSize(...args));
  inst.nonempty = params => inst.check(core._minSize(1, params));
  inst.max = (...args) => inst.check(core._maxSize(...args));
  inst.size = (...args) => inst.check(core._size(...args));
});
function set(valueType, params) {
  return new ZodSet({
    type: "set",
    valueType: valueType,
    ..._index.util.normalizeParams(params)
  });
}

// ZodEnum

const ZodEnum = exports.ZodEnum = /*@__PURE__*/core.$constructor("ZodEnum", (inst, def) => {
  core.$ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  // reuse the parsed value set so a numeric TS enum's reverse-mapping keys stay out
  inst.options = [...inst._zod.values];
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ..._index.util.normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = {
      ...def.entries
    };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ..._index.util.normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map(v => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ..._index.util.normalizeParams(params)
  });
}
/** @deprecated This API has been merged into `z.enum()`. Use `z.enum()` instead.
 *
 * ```ts
 * enum Colors { red, green, blue }
 * z.enum(Colors);
 * ```
 */
function nativeEnum(entries, params) {
  return new ZodEnum({
    type: "enum",
    entries,
    ..._index.util.normalizeParams(params)
  });
}

// ZodLiteral

const ZodLiteral = exports.ZodLiteral = /*@__PURE__*/core.$constructor("ZodLiteral", (inst, def) => {
  core.$ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.literalProcessor(inst, ctx, json, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ..._index.util.normalizeParams(params)
  });
}

// ZodFile

const ZodFile = exports.ZodFile = /*@__PURE__*/core.$constructor("ZodFile", (inst, def) => {
  core.$ZodFile.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.fileProcessor(inst, ctx, json, params);
  inst.min = (size, params) => inst.check(core._minSize(size, params));
  inst.max = (size, params) => inst.check(core._maxSize(size, params));
  inst.mime = (types, params) => inst.check(core._mime(Array.isArray(types) ? types : [types], params));
});
function file(params) {
  return core._file(ZodFile, params);
}

// ZodTransform

const ZodTransform = exports.ZodTransform = /*@__PURE__*/core.$constructor("ZodTransform", (inst, def) => {
  _ensureDefaultMemoizer();
  core.$ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new core.$ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = issue => {
      if (typeof issue === "string") {
        payload.issues.push(_index.util.issue(issue, payload.value, def));
      } else {
        var _issue$code, _issue$inst;
        // for Zod 3 backwards compatibility
        const _issue = issue;
        if (_issue.fatal) _issue.continue = false;
        (_issue$code = _issue.code) !== null && _issue$code !== void 0 ? _issue$code : _issue.code = "custom";
        if (!("input" in _issue)) _issue.input = payload.value;
        (_issue$inst = _issue.inst) !== null && _issue$inst !== void 0 ? _issue$inst : _issue.inst = inst;
        // _issue.continue ??= true;
        payload.issues.push(_index.util.issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then(output => {
        payload.value = output;
        return payload;
      });
    }
    payload.value = output;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}

// ZodOptional

const ZodOptional = exports.ZodOptional = /*@__PURE__*/core.$constructor("ZodOptional", (inst, def) => {
  core.$ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType: innerType
  });
}

// ZodExactOptional

const ZodExactOptional = exports.ZodExactOptional = /*@__PURE__*/core.$constructor("ZodExactOptional", (inst, def) => {
  core.$ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType: innerType
  });
}

// ZodNullable

const ZodNullable = exports.ZodNullable = /*@__PURE__*/core.$constructor("ZodNullable", (inst, def) => {
  core.$ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType: innerType
  });
}

// nullish
function nullish(innerType) {
  return optional(nullable(innerType));
}

// ZodDefault

const ZodDefault = exports.ZodDefault = /*@__PURE__*/core.$constructor("ZodDefault", (inst, def) => {
  core.$ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType: innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : _index.util.shallowClone(defaultValue);
    }
  });
}

// ZodPrefault

const ZodPrefault = exports.ZodPrefault = /*@__PURE__*/core.$constructor("ZodPrefault", (inst, def) => {
  core.$ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType: innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : _index.util.shallowClone(defaultValue);
    }
  });
}

// ZodNonOptional

const ZodNonOptional = exports.ZodNonOptional = /*@__PURE__*/core.$constructor("ZodNonOptional", (inst, def) => {
  core.$ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType: innerType,
    ..._index.util.normalizeParams(params)
  });
}

// ZodSuccess

const ZodSuccess = exports.ZodSuccess = /*@__PURE__*/core.$constructor("ZodSuccess", (inst, def) => {
  core.$ZodSuccess.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.successProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function success(innerType) {
  return new ZodSuccess({
    type: "success",
    innerType: innerType
  });
}

// ZodCatch

const ZodCatch = exports.ZodCatch = /*@__PURE__*/core.$constructor("ZodCatch", (inst, def) => {
  core.$ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType: innerType,
    catchValue: typeof catchValue === "function" ? catchValue : core.util.constantCatch(catchValue)
  });
}
// ZodNaN

const ZodNaN = exports.ZodNaN = /*@__PURE__*/core.$constructor("ZodNaN", (inst, def) => {
  core.$ZodNaN.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.nanProcessor(inst, ctx, json, params);
});
function nan(params) {
  return core._nan(ZodNaN, params);
}

// ZodPipe

const ZodPipe = exports.ZodPipe = /*@__PURE__*/core.$constructor("ZodPipe", (inst, def) => {
  core.$ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out: out
    // ...util.normalizeParams(params),
  });
}

// ZodCodec

const ZodCodec = exports.ZodCodec = /*@__PURE__*/core.$constructor("ZodCodec", (inst, def) => {
  ZodPipe.init(inst, def);
  core.$ZodCodec.init(inst, def);
});
function codec(in_, out, params) {
  return new ZodCodec({
    type: "pipe",
    in: in_,
    out: out,
    transform: params.decode,
    reverseTransform: params.encode
  });
}
function invertCodec(codec) {
  const def = codec._zod.def;
  return new ZodCodec({
    type: "pipe",
    in: def.out,
    out: def.in,
    transform: def.reverseTransform,
    reverseTransform: def.transform
  });
}

// ZodPreprocess

const ZodPreprocess = exports.ZodPreprocess = /*@__PURE__*/core.$constructor("ZodPreprocess", (inst, def) => {
  ZodPipe.init(inst, def);
  core.$ZodPreprocess.init(inst, def);
});

// ZodReadonly

const ZodReadonly = exports.ZodReadonly = /*@__PURE__*/core.$constructor("ZodReadonly", (inst, def) => {
  core.$ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType: innerType
  });
}

// ZodTemplateLiteral

const ZodTemplateLiteral = exports.ZodTemplateLiteral = /*@__PURE__*/core.$constructor("ZodTemplateLiteral", (inst, def) => {
  core.$ZodTemplateLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.templateLiteralProcessor(inst, ctx, json, params);
});
function templateLiteral(parts, params) {
  return new ZodTemplateLiteral({
    type: "template_literal",
    parts,
    ..._index.util.normalizeParams(params)
  });
}

// ZodLazy

const ZodLazy = exports.ZodLazy = /*@__PURE__*/core.$constructor("ZodLazy", (inst, def) => {
  core.$ZodLazy.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.lazyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
  return new ZodLazy({
    type: "lazy",
    getter: getter
  });
}

// ZodPromise

const ZodPromise = exports.ZodPromise = /*@__PURE__*/core.$constructor("ZodPromise", (inst, def) => {
  core.$ZodPromise.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.promiseProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function promise(innerType) {
  return new ZodPromise({
    type: "promise",
    innerType: innerType
  });
}

// ZodFunction

const ZodFunction = exports.ZodFunction = /*@__PURE__*/core.$constructor("ZodFunction", (inst, def) => {
  core.$ZodFunction.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.functionProcessor(inst, ctx, json, params);
});
function _function(params) {
  var _params$input, _params$output;
  return new ZodFunction({
    type: "function",
    input: Array.isArray(params === null || params === void 0 ? void 0 : params.input) ? tuple(params === null || params === void 0 ? void 0 : params.input) : (_params$input = params === null || params === void 0 ? void 0 : params.input) !== null && _params$input !== void 0 ? _params$input : array(unknown()),
    output: (_params$output = params === null || params === void 0 ? void 0 : params.output) !== null && _params$output !== void 0 ? _params$output : unknown()
  });
}
// ZodCustom

const ZodCustom = exports.ZodCustom = /*@__PURE__*/core.$constructor("ZodCustom", (inst, def) => {
  core.$ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => processors.customProcessor(inst, ctx, json, params);
});

// custom checks
function check(fn) {
  const ch = new core.$ZodCheck({
    check: "custom"
    // ...util.normalizeParams(params),
  });
  ch._zod.check = fn;
  return ch;
}
function custom(fn, _params) {
  return core._custom(ZodCustom, fn !== null && fn !== void 0 ? fn : () => true, _params);
}
function refine(fn, _params = {}) {
  return core._refine(ZodCustom, fn, _params);
}

// superRefine
function superRefine(fn, params) {
  return core._superRefine(fn, params);
}

// Re-export describe and meta from core
const describe = exports.describe = core.describe;
const meta = exports.meta = core.meta;

// ZodInstanceOf

const ZodInstanceOf = exports.ZodInstanceOf = /*@__PURE__*/core.$constructor("ZodInstanceOf", (inst, def) => {
  ZodCustom.init(inst, def);
}, {
  properties(shape, params) {
    // asserts in place, so the narrowed output type is truthful without a wrapper
    return this.check(core._properties(shape, params));
  }
});
function _instanceof(cls, params = {}) {
  const inst = new ZodInstanceOf({
    type: "custom",
    check: "custom",
    fn: data => data instanceof cls,
    abort: true,
    ..._index.util.normalizeParams(params)
  });
  inst._zod.bag.Class = cls;
  // Override check to emit invalid_type instead of custom
  inst._zod.check = payload => {
    if (!(payload.value instanceof cls)) {
      var _inst$_zod$def$path;
      payload.issues.push({
        code: "invalid_type",
        expected: cls.name,
        input: payload.value,
        inst,
        path: [...((_inst$_zod$def$path = inst._zod.def.path) !== null && _inst$_zod$def$path !== void 0 ? _inst$_zod$def$path : [])]
      });
    }
  };
  return inst;
}
// stringbool
const stringbool = (...args) => core._stringbool({
  Codec: ZodCodec,
  Boolean: ZodBoolean,
  String: ZodString
}, ...args);

// json
exports.stringbool = stringbool;
function json(params) {
  const jsonSchema = lazy(() => {
    return union([string(params), number(), boolean(), _null(), array(jsonSchema), record(string(), jsonSchema)]);
  });
  return jsonSchema;
}

// preprocess

function preprocess(fn, schema) {
  return new ZodPreprocess({
    type: "pipe",
    in: transform(fn),
    out: schema
  });
}

},
"zod/core/api.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TimePrecision = void 0;
exports._any = _any;
exports._array = _array;
exports._base64 = _base64;
exports._base64url = _base64url;
exports._bigint = _bigint;
exports._boolean = _boolean;
exports._catch = _catch;
exports._check = _check;
exports._cidrv4 = _cidrv4;
exports._cidrv6 = _cidrv6;
exports._coercedBigint = _coercedBigint;
exports._coercedBoolean = _coercedBoolean;
exports._coercedDate = _coercedDate;
exports._coercedNumber = _coercedNumber;
exports._coercedString = _coercedString;
exports._creditCard = _creditCard;
exports._cuid = _cuid;
exports._cuid2 = _cuid2;
exports._custom = _custom;
exports._date = _date;
exports._default = _default;
exports._discriminatedUnion = _discriminatedUnion;
exports._e164 = _e164;
exports._email = _email;
exports._emoji = _emoji;
exports._endsWith = _endsWith;
exports._enum = _enum;
exports._file = _file;
exports._float32 = _float32;
exports._float64 = _float64;
exports._gt = _gt;
exports._min = exports._gte = _gte;
exports._guid = _guid;
exports._iban = _iban;
exports._includes = _includes;
exports._int = _int;
exports._int32 = _int32;
exports._int64 = _int64;
exports._intersection = _intersection;
exports._ipv4 = _ipv4;
exports._ipv6 = _ipv6;
exports._isoDate = _isoDate;
exports._isoDateTime = _isoDateTime;
exports._isoDuration = _isoDuration;
exports._isoTime = _isoTime;
exports._jwt = _jwt;
exports._ksuid = _ksuid;
exports._lazy = _lazy;
exports._length = _length;
exports._literal = _literal;
exports._lowercase = _lowercase;
exports._lt = _lt;
exports._max = exports._lte = _lte;
exports._mac = _mac;
exports._map = _map;
exports._maxLength = _maxLength;
exports._maxSize = _maxSize;
exports._mime = _mime;
exports._minLength = _minLength;
exports._minSize = _minSize;
exports._multipleOf = _multipleOf;
exports._nan = _nan;
exports._nanoid = _nanoid;
exports._nativeEnum = _nativeEnum;
exports._negative = _negative;
exports._never = _never;
exports._nonnegative = _nonnegative;
exports._nonoptional = _nonoptional;
exports._nonpositive = _nonpositive;
exports._normalize = _normalize;
exports._null = _null;
exports._nullable = _nullable;
exports._number = _number;
exports._optional = _optional;
exports._overwrite = _overwrite;
exports._pipe = _pipe;
exports._positive = _positive;
exports._promise = _promise;
exports._properties = _properties;
exports._property = _property;
exports._readonly = _readonly;
exports._record = _record;
exports._refine = _refine;
exports._regex = _regex;
exports._set = _set;
exports._size = _size;
exports._slugify = _slugify;
exports._startsWith = _startsWith;
exports._string = _string;
exports._stringFormat = _stringFormat;
exports._stringbool = _stringbool;
exports._success = _success;
exports._superRefine = _superRefine;
exports._symbol = _symbol;
exports._templateLiteral = _templateLiteral;
exports._toLowerCase = _toLowerCase;
exports._toUpperCase = _toUpperCase;
exports._transform = _transform;
exports._trim = _trim;
exports._tuple = _tuple;
exports._uint32 = _uint32;
exports._uint64 = _uint64;
exports._ulid = _ulid;
exports._undefined = _undefined;
exports._union = _union;
exports._unknown = _unknown;
exports._uppercase = _uppercase;
exports._url = _url;
exports._uuid = _uuid;
exports._uuidv4 = _uuidv4;
exports._uuidv6 = _uuidv6;
exports._uuidv7 = _uuidv7;
exports._void = _void;
exports._xid = _xid;
exports._xor = _xor;
exports.describe = describe;
exports.meta = meta;
var checks = _interopRequireWildcard(require("./checks.js"));
var registries = _interopRequireWildcard(require("./registries.js"));
var schemas = _interopRequireWildcard(require("./schemas.js"));
var util = _interopRequireWildcard(require("./util.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
// strips types that are not exposed in the public factory
// incl. `error`, `check`

// strips types that are not exposed in the public factory
// incl. `type`, `checks`, `error`, `check`, `format`

// String

function snapshotChecks(def) {
  if (def.checks) def.checks = [...def.checks];
  return def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class, params) {
  return new Class(snapshotChecks({
    type: "string",
    ...util.normalizeParams(params)
  }));
}

// @__NO_SIDE_EFFECTS__
function _coercedString(Class, params) {
  return new Class(snapshotChecks({
    type: "string",
    coerce: true,
    ...util.normalizeParams(params)
  }));
}

// custom format

// Email

// @__NO_SIDE_EFFECTS__
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// GUID

// @__NO_SIDE_EFFECTS__
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// UUID

// @__NO_SIDE_EFFECTS__
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// UUIDv4

// @__NO_SIDE_EFFECTS__
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...util.normalizeParams(params)
  });
}

// UUIDv6

// @__NO_SIDE_EFFECTS__
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...util.normalizeParams(params)
  });
}

// UUIDv7

// @__NO_SIDE_EFFECTS__
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...util.normalizeParams(params)
  });
}

// URL

// @__NO_SIDE_EFFECTS__
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// Emoji

// @__NO_SIDE_EFFECTS__
function _emoji(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// NanoID

// @__NO_SIDE_EFFECTS__
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// CUID
/**
 * @deprecated CUID v1 is deprecated by its authors due to information leakage
 * (timestamps embedded in the id). Use {@link _cuid2} instead.
 * See https://github.com/paralleldrive/cuid.
 */

/**
 * @deprecated CUID v1 is deprecated by its authors due to information leakage
 * (timestamps embedded in the id). Use {@link _cuid2} instead.
 * See https://github.com/paralleldrive/cuid.
 */

/**
 * @deprecated CUID v1 is deprecated by its authors due to information leakage
 * (timestamps embedded in the id). Use {@link _cuid2} instead.
 * See https://github.com/paralleldrive/cuid.
 */
// @__NO_SIDE_EFFECTS__
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// CUID2

// @__NO_SIDE_EFFECTS__
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// ULID

// @__NO_SIDE_EFFECTS__
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// XID

// @__NO_SIDE_EFFECTS__
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// KSUID

// @__NO_SIDE_EFFECTS__
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// IPv4

// @__NO_SIDE_EFFECTS__
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// IPv6

// @__NO_SIDE_EFFECTS__
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// MAC

// @__NO_SIDE_EFFECTS__
function _mac(Class, params) {
  return new Class({
    type: "string",
    format: "mac",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// CIDRv4

// @__NO_SIDE_EFFECTS__
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// CIDRv6

// @__NO_SIDE_EFFECTS__
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// Base64

// @__NO_SIDE_EFFECTS__
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// base64url

// @__NO_SIDE_EFFECTS__
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// E164

// @__NO_SIDE_EFFECTS__
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// CreditCard

// @__NO_SIDE_EFFECTS__
function _creditCard(Class, params) {
  return new Class({
    type: "string",
    format: "credit_card",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// IBAN

// @__NO_SIDE_EFFECTS__
function _iban(Class, params) {
  return new Class({
    type: "string",
    format: "iban",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}

// JWT

// @__NO_SIDE_EFFECTS__
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...util.normalizeParams(params)
  });
}
const TimePrecision = exports.TimePrecision = {
  Any: null,
  Minute: -1,
  Second: 0,
  Millisecond: 3,
  Microsecond: 6
};
// ISODateTime

// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...util.normalizeParams(params)
  });
}

// ISODate

// @__NO_SIDE_EFFECTS__
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...util.normalizeParams(params)
  });
}

// ISOTime

// @__NO_SIDE_EFFECTS__
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...util.normalizeParams(params)
  });
}

// ISODuration

// @__NO_SIDE_EFFECTS__
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...util.normalizeParams(params)
  });
}

// Number

// @__NO_SIDE_EFFECTS__
function _number(Class, params) {
  return new Class(snapshotChecks({
    type: "number",
    checks: [],
    ...util.normalizeParams(params)
  }));
}

// @__NO_SIDE_EFFECTS__
function _coercedNumber(Class, params) {
  return new Class(snapshotChecks({
    type: "number",
    coerce: true,
    checks: [],
    ...util.normalizeParams(params)
  }));
}

// @__NO_SIDE_EFFECTS__
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...util.normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _float32(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "float32",
    ...util.normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _float64(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "float64",
    ...util.normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _int32(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "int32",
    ...util.normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uint32(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "uint32",
    ...util.normalizeParams(params)
  });
}

// Boolean

// @__NO_SIDE_EFFECTS__
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...util.normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _coercedBoolean(Class, params) {
  return new Class({
    type: "boolean",
    coerce: true,
    ...util.normalizeParams(params)
  });
}

// BigInt

// @__NO_SIDE_EFFECTS__
function _bigint(Class, params) {
  return new Class({
    type: "bigint",
    ...util.normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _coercedBigint(Class, params) {
  return new Class({
    type: "bigint",
    coerce: true,
    ...util.normalizeParams(params)
  });
}

// @__NO_SIDE_EFFECTS__
function _int64(Class, params) {
  return new Class({
    type: "bigint",
    check: "bigint_format",
    abort: false,
    format: "int64",
    ...util.normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uint64(Class, params) {
  return new Class({
    type: "bigint",
    check: "bigint_format",
    abort: false,
    format: "uint64",
    ...util.normalizeParams(params)
  });
}

// Symbol

// @__NO_SIDE_EFFECTS__
function _symbol(Class, params) {
  return new Class({
    type: "symbol",
    ...util.normalizeParams(params)
  });
}

// Undefined

// @__NO_SIDE_EFFECTS__
function _undefined(Class, params) {
  return new Class({
    type: "undefined",
    ...util.normalizeParams(params)
  });
}

// Null

// @__NO_SIDE_EFFECTS__
function _null(Class, params) {
  return new Class({
    type: "null",
    ...util.normalizeParams(params)
  });
}

// Any

// @__NO_SIDE_EFFECTS__
function _any(Class) {
  return new Class({
    type: "any"
  });
}

// Unknown

// @__NO_SIDE_EFFECTS__
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}

// Never

// @__NO_SIDE_EFFECTS__
function _never(Class, params) {
  return new Class({
    type: "never",
    ...util.normalizeParams(params)
  });
}

// Void

// @__NO_SIDE_EFFECTS__
function _void(Class, params) {
  return new Class({
    type: "void",
    ...util.normalizeParams(params)
  });
}

// Date

// @__NO_SIDE_EFFECTS__
function _date(Class, params) {
  return new Class({
    type: "date",
    ...util.normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _coercedDate(Class, params) {
  return new Class({
    type: "date",
    coerce: true,
    ...util.normalizeParams(params)
  });
}

// NaN

// @__NO_SIDE_EFFECTS__
function _nan(Class, params) {
  return new Class({
    type: "nan",
    ...util.normalizeParams(params)
  });
}

// export type $ZodCheckParams = CheckParams<checks.$ZodCheck, "abort" | "when">;

// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
  return new checks.$ZodCheckLessThan({
    check: "less_than",
    ...util.normalizeParams(params),
    value,
    inclusive: false
  });
}

// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
  return new checks.$ZodCheckLessThan({
    check: "less_than",
    ...util.normalizeParams(params),
    value,
    inclusive: true
  });
}
// ZodCheckGreaterThan

// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
  return new checks.$ZodCheckGreaterThan({
    check: "greater_than",
    ...util.normalizeParams(params),
    value,
    inclusive: false
  });
}

// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
  return new checks.$ZodCheckGreaterThan({
    check: "greater_than",
    ...util.normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _positive(params) {
  return _gt(0, params);
}

// negative
// @__NO_SIDE_EFFECTS__
function _negative(params) {
  return _lt(0, params);
}

// nonpositive
// @__NO_SIDE_EFFECTS__
function _nonpositive(params) {
  return _lte(0, params);
}

// nonnegative
// @__NO_SIDE_EFFECTS__
function _nonnegative(params) {
  return _gte(0, params);
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
  return new checks.$ZodCheckMultipleOf({
    check: "multiple_of",
    ...util.normalizeParams(params),
    value
  });
}
// @__NO_SIDE_EFFECTS__
function _maxSize(maximum, params) {
  return new checks.$ZodCheckMaxSize({
    check: "max_size",
    ...util.normalizeParams(params),
    maximum
  });
}
// @__NO_SIDE_EFFECTS__
function _minSize(minimum, params) {
  return new checks.$ZodCheckMinSize({
    check: "min_size",
    ...util.normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _size(size, params) {
  return new checks.$ZodCheckSizeEquals({
    check: "size_equals",
    ...util.normalizeParams(params),
    size
  });
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
  const ch = new checks.$ZodCheckMaxLength({
    check: "max_length",
    ...util.normalizeParams(params),
    maximum
  });
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
  return new checks.$ZodCheckMinLength({
    check: "min_length",
    ...util.normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
  return new checks.$ZodCheckLengthEquals({
    check: "length_equals",
    ...util.normalizeParams(params),
    length
  });
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
  return new checks.$ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...util.normalizeParams(params),
    pattern
  });
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
  return new checks.$ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...util.normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
  return new checks.$ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...util.normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
  return new checks.$ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...util.normalizeParams(params),
    includes
  });
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
  return new checks.$ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...util.normalizeParams(params),
    prefix
  });
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
  return new checks.$ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...util.normalizeParams(params),
    suffix
  });
}
// @__NO_SIDE_EFFECTS__
function _property(property, schema, params) {
  return new checks.$ZodCheckProperty({
    check: "property",
    property,
    schema,
    ...util.normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _properties(shape, params) {
  return new checks.$ZodCheckProperties({
    check: "properties",
    shape,
    ...util.normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _mime(types, params) {
  return new checks.$ZodCheckMimeType({
    check: "mime_type",
    mime: types,
    ...util.normalizeParams(params)
  });
}

// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
  return new checks.$ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
// normalize
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
  return _overwrite(input => input.normalize(form));
}

// trim
// @__NO_SIDE_EFFECTS__
function _trim() {
  return _overwrite(input => input.trim());
}
// toLowerCase
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
  return _overwrite(input => input.toLowerCase());
}
// toUpperCase
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
  return _overwrite(input => input.toUpperCase());
}
// slugify
// @__NO_SIDE_EFFECTS__
function _slugify() {
  return _overwrite(input => util.slugify(input));
}

///////  collections   ///////

// Array

// @__NO_SIDE_EFFECTS__
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    // get element() {
    //   return element;
    // },
    ...util.normalizeParams(params)
  });
}

// ZodUnion

// @__NO_SIDE_EFFECTS__
function _union(Class, options, params) {
  return new Class({
    type: "union",
    options,
    ...util.normalizeParams(params)
  });
}

// ZodXor

function _xor(Class, options, params) {
  return new Class({
    type: "union",
    options,
    inclusive: false,
    ...util.normalizeParams(params)
  });
}

// ZodDiscriminatedUnion

// The bound stops at `propValues`; it deliberately does not check that the option carries the discriminator. Any such check has to name the option's `input`, and constraining `input` in argument position forces TypeScript to resolve it while checking the call — circular for an option whose input references the union, which collapses the whole union to `any`. `$ZodDiscriminatedUnion` validates the discriminator lazily instead, when it builds its lookup map.
//
// Validating eagerly through `propValues` is not available: reading it runs the option's shape getters, and for a recursive option that getter references the union whose initializer is still running, so it throws `ReferenceError: Cannot access '...' before initialization`.
//
// `Object.keys` on the shape is recursion-safe by contrast — it lists the keys without invoking them — so an eager check is reachable. It was tried and reverted: a key list derived from the shape cannot be kept in agreement with `shape` itself, which resolves lazily over the object the caller passed and then freezes to a copy, and it charged every object schema construction time and memory for a check only this one type reads.
//
// `_Disc` is unused and retained only so `$ZodTypeDiscriminable<"kind">` keeps compiling for external callers.

// @__NO_SIDE_EFFECTS__
function _discriminatedUnion(Class, discriminator, options, params) {
  return new Class({
    type: "union",
    options: options,
    discriminator,
    ...util.normalizeParams(params)
  });
}

// ZodIntersection

// @__NO_SIDE_EFFECTS__
function _intersection(Class, left, right) {
  return new Class({
    type: "intersection",
    left,
    right
  });
}

// ZodTuple

// @__NO_SIDE_EFFECTS__

// @__NO_SIDE_EFFECTS__

// export function _tuple(
//   Class: util.SchemaClass<schemas.$ZodTuple>,
//   items: [],
//   params?: string | $ZodTupleParams
// ): schemas.$ZodTuple<[], null>;
// @__NO_SIDE_EFFECTS__
function _tuple(Class, items, _paramsOrRest, _params) {
  const hasRest = _paramsOrRest instanceof schemas.$ZodType;
  const params = hasRest ? _params : _paramsOrRest;
  const rest = hasRest ? _paramsOrRest : null;
  return new Class({
    type: "tuple",
    items,
    rest,
    ...util.normalizeParams(params)
  });
}

// ZodRecord

// @__NO_SIDE_EFFECTS__
function _record(Class, keyType, valueType, params) {
  return new Class({
    type: "record",
    keyType,
    valueType,
    ...util.normalizeParams(params)
  });
}

// ZodMap

// @__NO_SIDE_EFFECTS__
function _map(Class, keyType, valueType, params) {
  return new Class({
    type: "map",
    keyType,
    valueType,
    ...util.normalizeParams(params)
  });
}

// ZodSet

// @__NO_SIDE_EFFECTS__
function _set(Class, valueType, params) {
  return new Class({
    type: "set",
    valueType,
    ...util.normalizeParams(params)
  });
}

// ZodEnum

// @__NO_SIDE_EFFECTS__

// @__NO_SIDE_EFFECTS__

// @__NO_SIDE_EFFECTS__
function _enum(Class, values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map(v => [v, v])) : values;
  // if (Array.isArray(values)) {
  //   for (const value of values) {
  //     entries[value] = value;
  //   }
  // } else {
  //   Object.assign(entries, values);
  // }
  // const entries: util.EnumLike = {};
  // for (const val of values) {
  //   entries[val] = val;
  // }

  return new Class({
    type: "enum",
    entries,
    ...util.normalizeParams(params)
  });
}

// @__NO_SIDE_EFFECTS__
/** @deprecated This API has been merged into `z.enum()`. Use `z.enum()` instead.
 *
 * ```ts
 * enum Colors { red, green, blue }
 * z.enum(Colors);
 * ```
 */
function _nativeEnum(Class, entries, params) {
  return new Class({
    type: "enum",
    entries,
    ...util.normalizeParams(params)
  });
}

// ZodLiteral

// @__NO_SIDE_EFFECTS__
function _literal(Class, value, params) {
  return new Class({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...util.normalizeParams(params)
  });
}

// ZodFile

// @__NO_SIDE_EFFECTS__
function _file(Class, params) {
  return new Class({
    type: "file",
    ...util.normalizeParams(params)
  });
}

// ZodTransform

// @__NO_SIDE_EFFECTS__
function _transform(Class, fn) {
  return new Class({
    type: "transform",
    transform: fn
  });
}

// ZodOptional

// @__NO_SIDE_EFFECTS__
function _optional(Class, innerType) {
  return new Class({
    type: "optional",
    innerType
  });
}

// ZodNullable

// @__NO_SIDE_EFFECTS__
function _nullable(Class, innerType) {
  return new Class({
    type: "nullable",
    innerType
  });
}

// ZodDefault

// @__NO_SIDE_EFFECTS__
function _default(Class, innerType, defaultValue) {
  return new Class({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : util.shallowClone(defaultValue);
    }
  });
}

// ZodNonOptional

// @__NO_SIDE_EFFECTS__
function _nonoptional(Class, innerType, params) {
  return new Class({
    type: "nonoptional",
    innerType,
    ...util.normalizeParams(params)
  });
}

// ZodSuccess

// @__NO_SIDE_EFFECTS__
function _success(Class, innerType) {
  return new Class({
    type: "success",
    innerType
  });
}

// ZodCatch

// @__NO_SIDE_EFFECTS__
function _catch(Class, innerType, catchValue) {
  return new Class({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : util.constantCatch(catchValue)
  });
}

// ZodPipe

// @__NO_SIDE_EFFECTS__
function _pipe(Class, in_, out) {
  return new Class({
    type: "pipe",
    in: in_,
    out
  });
}

// ZodReadonly

// @__NO_SIDE_EFFECTS__
function _readonly(Class, innerType) {
  return new Class({
    type: "readonly",
    innerType
  });
}

// ZodTemplateLiteral

// @__NO_SIDE_EFFECTS__
function _templateLiteral(Class, parts, params) {
  return new Class({
    type: "template_literal",
    parts,
    ...util.normalizeParams(params)
  });
}

// ZodLazy

// @__NO_SIDE_EFFECTS__
function _lazy(Class, getter) {
  return new Class({
    type: "lazy",
    getter
  });
}

// ZodPromise

// @__NO_SIDE_EFFECTS__
function _promise(Class, innerType) {
  return new Class({
    type: "promise",
    innerType
  });
}

// ZodCustom

// @__NO_SIDE_EFFECTS__
function _custom(Class, fn, _params) {
  var _norm$abort;
  const norm = util.normalizeParams(_params);
  (_norm$abort = norm.abort) !== null && _norm$abort !== void 0 ? _norm$abort : norm.abort = true; // default to abort:false
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn: fn,
    ...norm
  });
  return schema;
}

// same as _custom but defaults to abort:false
// @__NO_SIDE_EFFECTS__
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn: fn,
    ...util.normalizeParams(_params)
  });
  return schema;
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
  const ch = _check(payload => {
    payload.addIssue = issue => {
      if (typeof issue === "string") {
        payload.issues.push(util.issue(issue, payload.value, ch._zod.def));
      } else {
        var _issue$code, _issue$inst, _issue$continue;
        // for Zod 3 backwards compatibility
        const _issue = issue;
        if (_issue.fatal) _issue.continue = false;
        (_issue$code = _issue.code) !== null && _issue$code !== void 0 ? _issue$code : _issue.code = "custom";
        if (!("input" in _issue)) _issue.input = payload.value;
        (_issue$inst = _issue.inst) !== null && _issue$inst !== void 0 ? _issue$inst : _issue.inst = ch;
        (_issue$continue = _issue.continue) !== null && _issue$continue !== void 0 ? _issue$continue : _issue.continue = !ch._zod.def.abort; // abort is always undefined, so this is always true...
        payload.issues.push(util.issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}

// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
  const ch = new checks.$ZodCheck({
    check: "custom",
    ...util.normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}

// @__NO_SIDE_EFFECTS__
function describe(description) {
  const ch = new checks.$ZodCheck({
    check: "describe"
  });
  ch._zod.onattach = [inst => {
    var _registries$globalReg;
    const existing = (_registries$globalReg = registries.globalRegistry.get(inst)) !== null && _registries$globalReg !== void 0 ? _registries$globalReg : {};
    registries.globalRegistry.add(inst, {
      ...existing,
      description
    });
  }];
  ch._zod.check = () => {}; // no-op check
  return ch;
}

// @__NO_SIDE_EFFECTS__
function meta(metadata) {
  const ch = new checks.$ZodCheck({
    check: "meta"
  });
  ch._zod.onattach = [inst => {
    var _registries$globalReg2;
    const existing = (_registries$globalReg2 = registries.globalRegistry.get(inst)) !== null && _registries$globalReg2 !== void 0 ? _registries$globalReg2 : {};
    registries.globalRegistry.add(inst, {
      ...existing,
      ...metadata
    });
  }];
  ch._zod.check = () => {}; // no-op check
  return ch;
}

// export type $ZodCustomParams = CheckTypeParams<schemas.$ZodCustom, "fn">

/////////    STRINGBOOL   /////////

// stringbool

// @__NO_SIDE_EFFECTS__
function _stringbool(Classes, _params) {
  var _params$truthy, _params$falsy, _Classes$Codec, _Classes$Boolean, _Classes$String, _params$case;
  const params = util.normalizeParams(_params);
  let truthyArray = (_params$truthy = params.truthy) !== null && _params$truthy !== void 0 ? _params$truthy : ["true", "1", "yes", "on", "y", "enabled"];
  let falsyArray = (_params$falsy = params.falsy) !== null && _params$falsy !== void 0 ? _params$falsy : ["false", "0", "no", "off", "n", "disabled"];
  if (params.case !== "sensitive") {
    truthyArray = truthyArray.map(v => typeof v === "string" ? v.toLowerCase() : v);
    falsyArray = falsyArray.map(v => typeof v === "string" ? v.toLowerCase() : v);
  }
  const truthySet = new Set(truthyArray);
  const falsySet = new Set(falsyArray);
  const _Codec = (_Classes$Codec = Classes.Codec) !== null && _Classes$Codec !== void 0 ? _Classes$Codec : schemas.$ZodCodec;
  const _Boolean = (_Classes$Boolean = Classes.Boolean) !== null && _Classes$Boolean !== void 0 ? _Classes$Boolean : schemas.$ZodBoolean;
  const _String = (_Classes$String = Classes.String) !== null && _Classes$String !== void 0 ? _Classes$String : schemas.$ZodString;
  const stringSchema = new _String({
    type: "string",
    error: params.error
  });
  const booleanSchema = new _Boolean({
    type: "boolean",
    error: params.error
  });
  const codec = new _Codec({
    type: "pipe",
    in: stringSchema,
    out: booleanSchema,
    transform: (input, payload) => {
      let data = input;
      if (params.case !== "sensitive") data = data.toLowerCase();
      if (truthySet.has(data)) {
        return true;
      } else if (falsySet.has(data)) {
        return false;
      } else {
        payload.issues.push({
          code: "invalid_value",
          expected: "stringbool",
          values: [...truthySet, ...falsySet],
          input: payload.value,
          inst: codec,
          continue: false
        });
        return {};
      }
    },
    reverseTransform: (input, _payload) => {
      if (input === true) {
        return truthyArray[0] || "true";
      } else {
        return falsyArray[0] || "false";
      }
    },
    error: params.error
  });
  codec._zod.bag.truthy = truthyArray;
  codec._zod.bag.falsy = falsyArray;
  codec._zod.bag.case = (_params$case = params.case) !== null && _params$case !== void 0 ? _params$case : "insensitive";
  return codec;
}

// @__NO_SIDE_EFFECTS__
function _stringFormat(Class, format, fnOrRegex, _params = {}) {
  const params = util.normalizeParams(_params);
  const def = {
    check: "string_format",
    type: "string",
    format,
    fn: typeof fnOrRegex === "function" ? fnOrRegex : val => fnOrRegex.test(val),
    ...params
  };
  if (fnOrRegex instanceof RegExp) {
    def.pattern = fnOrRegex;
  }
  const inst = new Class(def);
  return inst;
}

},
"zod/core/checks.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.$ZodCheckUpperCase = exports.$ZodCheckStringFormat = exports.$ZodCheckStartsWith = exports.$ZodCheckSizeEquals = exports.$ZodCheckRegex = exports.$ZodCheckProperty = exports.$ZodCheckProperties = exports.$ZodCheckOverwrite = exports.$ZodCheckNumberFormat = exports.$ZodCheckMultipleOf = exports.$ZodCheckMinSize = exports.$ZodCheckMinLength = exports.$ZodCheckMimeType = exports.$ZodCheckMaxSize = exports.$ZodCheckMaxLength = exports.$ZodCheckLowerCase = exports.$ZodCheckLessThan = exports.$ZodCheckLengthEquals = exports.$ZodCheckIncludes = exports.$ZodCheckGreaterThan = exports.$ZodCheckEndsWith = exports.$ZodCheckBigIntFormat = exports.$ZodCheck = void 0;
var core = _interopRequireWildcard(require("./core.js"));
var regexes = _interopRequireWildcard(require("./regexes.js"));
var util = _interopRequireWildcard(require("./util.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
// import { $ZodType } from "./schemas.js";

//////////////////////////////   CHECKS   ///////////////////////////////////////

const $ZodCheck = exports.$ZodCheck = /*@__PURE__*/core.$constructor("$ZodCheck", (inst, def) => {
  var _inst$_zod, _inst$_zod2, _inst$_zod2$onattach;
  (_inst$_zod = inst._zod) !== null && _inst$_zod !== void 0 ? _inst$_zod : inst._zod = {};
  inst._zod.def = def;
  (_inst$_zod2$onattach = (_inst$_zod2 = inst._zod).onattach) !== null && _inst$_zod2$onattach !== void 0 ? _inst$_zod2$onattach : _inst$_zod2.onattach = [];
});

/** Default `when` for size-based checks: run only on non-nullish values with a `size`. */
const _whenHasSize = payload => {
  const val = payload.value;
  return !util.nullish(val) && val.size !== undefined;
};

/** Default `when` for length-based checks: run only on non-nullish values with a `length`. */
const _whenHasLength = payload => {
  const val = payload.value;
  return !util.nullish(val) && val.length !== undefined;
};

///////////////////////////////////////
/////      $ZodCheckLessThan      /////
///////////////////////////////////////

const numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
const $ZodCheckLessThan = exports.$ZodCheckLessThan = /*@__PURE__*/core.$constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = payload => {
    var _numericOriginMap;
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin: (_numericOriginMap = numericOriginMap[typeof payload.value]) !== null && _numericOriginMap !== void 0 ? _numericOriginMap : origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});

/////////////////////////////////////
/////    $ZodCheckGreaterThan    /////
/////////////////////////////////////

const $ZodCheckGreaterThan = exports.$ZodCheckGreaterThan = /*@__PURE__*/core.$constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = payload => {
    var _numericOriginMap2;
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin: (_numericOriginMap2 = numericOriginMap[typeof payload.value]) !== null && _numericOriginMap2 !== void 0 ? _numericOriginMap2 : origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});

/////////////////////////////////////
/////    $ZodCheckMultipleOf    /////
/////////////////////////////////////
// https://stackoverflow.com/questions/3966484/why-does-modulus-operator-return-fractional-number-in-javascript/31711034#31711034

const $ZodCheckMultipleOf = exports.$ZodCheckMultipleOf = /*@__PURE__*/core.$constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = payload => {
    if (typeof payload.value !== typeof def.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ?
    // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
    def.value !== BigInt(0) && payload.value % def.value === BigInt(0) : util.floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple) return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});

/////////////////////////////////////
/////    $ZodCheckFinite    /////
/////////////////////////////////////
// interface $ZodCheckFiniteDef extends $ZodCheckDef {
//   check: "finite";
// }

// export interface $ZodCheckFinite extends $ZodCheckInternals<number> {
//   _def: $ZodCheckFiniteDef;
//   _issc:
//     | errors.$ZodIssueTooBig<"number", number>
//     | errors.$ZodIssueTooSmall<"number", number>;
// }

// export const $ZodCheckFinite: core.$constructor<$ZodCheckFinite> =
//   core.$constructor("$ZodCheckFinite", (inst, def) => {
//     $ZodCheck.init(inst, def);

//     inst._zod.onattach = (inst) => {
//       inst["_bag"].finite = true;
//     };

//     inst._zod.check = (payload) => {
//       if (Number.isFinite(payload.value)) return;
//       payload.issues.push({
//         origin: "number",
//         ...(payload.value === Number.POSITIVE_INFINITY
//           ? {
//               code: "too_big",
//               maximum: Number.POSITIVE_INFINITY,
//             }
//           : {
//               code: "too_small",
//               minimum: Number.NEGATIVE_INFINITY,
//             }),
//         // code: payload.value === Number.POSITIVE_INFINITY ? "too_big" : "too_big",
//         // maximum: Number.POSITIVE_INFINITY,
//         inclusive: false,
//         input: payload.value,
//         inst,
//       });
//     };
//   });

///////////////////////////////////////
/////    $ZodCheckNumberFormat    /////
///////////////////////////////////////

const $ZodCheckNumberFormat = exports.$ZodCheckNumberFormat = /*@__PURE__*/core.$constructor("$ZodCheckNumberFormat", (inst, def) => {
  var _def$format;
  $ZodCheck.init(inst, def); // no format checks
  def.format = def.format || "float64";
  const isInt = (_def$format = def.format) === null || _def$format === void 0 ? void 0 : _def$format.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = util.NUMBER_FORMAT_RANGES[def.format];
  inst._zod.check = payload => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        // invalid_format issue
        // payload.issues.push({
        //   expected: def.format,
        //   format: def.format,
        //   code: "invalid_format",
        //   input,
        //   inst,
        // });
        // invalid_type issue
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;

        // not_multiple_of issue
        // payload.issues.push({
        //   code: "not_multiple_of",
        //   origin: "number",
        //   input,
        //   inst,
        //   divisor: 1,
        // });
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          // too_big
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          // too_small
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});

/////////////////////////////////////
/////    $ZodCheckBigIntFormat    /////
/////////////////////////////////////

const $ZodCheckBigIntFormat = exports.$ZodCheckBigIntFormat = /*@__PURE__*/core.$constructor("$ZodCheckBigIntFormat", (inst, def) => {
  $ZodCheck.init(inst, def); // no format checks

  const [minimum, maximum] = util.BIGINT_FORMAT_RANGES[def.format];
  inst._zod.check = payload => {
    const input = payload.value;
    if (input < minimum) {
      payload.issues.push({
        origin: "bigint",
        input,
        code: "too_small",
        minimum: minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "bigint",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});

//////////////////////////////////
/////    $ZodCheckMaxSize    /////
//////////////////////////////////

const $ZodCheckMaxSize = exports.$ZodCheckMaxSize = /*@__PURE__*/core.$constructor("$ZodCheckMaxSize", (inst, def) => {
  var _inst$_zod$def, _inst$_zod$def$when;
  $ZodCheck.init(inst, def);
  (_inst$_zod$def$when = (_inst$_zod$def = inst._zod.def).when) !== null && _inst$_zod$def$when !== void 0 ? _inst$_zod$def$when : _inst$_zod$def.when = _whenHasSize;
  inst._zod.check = payload => {
    const input = payload.value;
    const size = input.size;
    if (size <= def.maximum) return;
    payload.issues.push({
      origin: util.getSizableOrigin(input),
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});

//////////////////////////////////
/////    $ZodCheckMinSize    /////
//////////////////////////////////

const $ZodCheckMinSize = exports.$ZodCheckMinSize = /*@__PURE__*/core.$constructor("$ZodCheckMinSize", (inst, def) => {
  var _inst$_zod$def2, _inst$_zod$def2$when;
  $ZodCheck.init(inst, def);
  (_inst$_zod$def2$when = (_inst$_zod$def2 = inst._zod.def).when) !== null && _inst$_zod$def2$when !== void 0 ? _inst$_zod$def2$when : _inst$_zod$def2.when = _whenHasSize;
  inst._zod.check = payload => {
    const input = payload.value;
    const size = input.size;
    if (size >= def.minimum) return;
    payload.issues.push({
      origin: util.getSizableOrigin(input),
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});

/////////////////////////////////////
/////    $ZodCheckSizeEquals    /////
/////////////////////////////////////

const $ZodCheckSizeEquals = exports.$ZodCheckSizeEquals = /*@__PURE__*/core.$constructor("$ZodCheckSizeEquals", (inst, def) => {
  var _inst$_zod$def3, _inst$_zod$def3$when;
  $ZodCheck.init(inst, def);
  (_inst$_zod$def3$when = (_inst$_zod$def3 = inst._zod.def).when) !== null && _inst$_zod$def3$when !== void 0 ? _inst$_zod$def3$when : _inst$_zod$def3.when = _whenHasSize;
  inst._zod.check = payload => {
    const input = payload.value;
    const size = input.size;
    if (size === def.size) return;
    const tooBig = size > def.size;
    payload.issues.push({
      origin: util.getSizableOrigin(input),
      ...(tooBig ? {
        code: "too_big",
        maximum: def.size
      } : {
        code: "too_small",
        minimum: def.size
      }),
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});

//////////////////////////////////
/////    $ZodCheckMaxLength    /////
//////////////////////////////////

const $ZodCheckMaxLength = exports.$ZodCheckMaxLength = /*@__PURE__*/core.$constructor("$ZodCheckMaxLength", (inst, def) => {
  var _inst$_zod$def4, _inst$_zod$def4$when;
  $ZodCheck.init(inst, def);
  (_inst$_zod$def4$when = (_inst$_zod$def4 = inst._zod.def).when) !== null && _inst$_zod$def4$when !== void 0 ? _inst$_zod$def4$when : _inst$_zod$def4.when = _whenHasLength;
  inst._zod.check = payload => {
    const input = payload.value;
    const units = input.length;
    // Strings are measured in Unicode code points, not UTF-16 units. A code point is at most two units, so a string that already fits in units fits in code points; only an overflow has to be counted.
    const length = typeof input === "string" && units > def.maximum ? util.codePointLength(input) : units;
    if (length <= def.maximum) return;
    const origin = util.getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});

//////////////////////////////////
/////    $ZodCheckMinLength    /////
//////////////////////////////////

const $ZodCheckMinLength = exports.$ZodCheckMinLength = /*@__PURE__*/core.$constructor("$ZodCheckMinLength", (inst, def) => {
  var _inst$_zod$def5, _inst$_zod$def5$when;
  $ZodCheck.init(inst, def);
  (_inst$_zod$def5$when = (_inst$_zod$def5 = inst._zod.def).when) !== null && _inst$_zod$def5$when !== void 0 ? _inst$_zod$def5$when : _inst$_zod$def5.when = _whenHasLength;
  inst._zod.check = payload => {
    const input = payload.value;
    const units = input.length;
    // A code point is one or two UTF-16 units, so fewer units than the floor can never reach it and twice the floor always clears it. Only in between is the exact count in doubt.
    const length = typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? util.codePointLength(input) : units;
    if (length >= def.minimum) return;
    const origin = util.getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});

/////////////////////////////////////
/////    $ZodCheckLengthEquals    /////
/////////////////////////////////////

const $ZodCheckLengthEquals = exports.$ZodCheckLengthEquals = /*@__PURE__*/core.$constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _inst$_zod$def6, _inst$_zod$def6$when;
  $ZodCheck.init(inst, def);
  (_inst$_zod$def6$when = (_inst$_zod$def6 = inst._zod.def).when) !== null && _inst$_zod$def6$when !== void 0 ? _inst$_zod$def6$when : _inst$_zod$def6.when = _whenHasLength;
  inst._zod.check = payload => {
    const input = payload.value;
    const units = input.length;
    // A code point is one or two UTF-16 units, so outside `[length, length * 2]` units the target is missed either way — and missed in the same direction in both measures.
    const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? util.codePointLength(input) : units;
    if (length === def.length) return;
    const origin = util.getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...(tooBig ? {
        code: "too_big",
        maximum: def.length
      } : {
        code: "too_small",
        minimum: def.length
      }),
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});

/////////////////////////////////////////////
/////    $ZodCheckStringFormatRegex    /////
/////////////////////////////////////////////

const $ZodCheckStringFormat = exports.$ZodCheckStringFormat = /*@__PURE__*/core.$constructor("$ZodCheckStringFormat", (inst, def) => {
  var _inst$_zod3, _inst$_zod3$check, _inst$_zod4, _inst$_zod4$check;
  $ZodCheck.init(inst, def);
  if (def.pattern) (_inst$_zod3$check = (_inst$_zod3 = inst._zod).check) !== null && _inst$_zod3$check !== void 0 ? _inst$_zod3$check : _inst$_zod3.check = payload => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value)) return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: def.format,
      input: payload.value,
      ...(def.pattern ? {
        pattern: def.pattern.toString()
      } : {}),
      inst,
      continue: !def.abort
    });
  };else (_inst$_zod4$check = (_inst$_zod4 = inst._zod).check) !== null && _inst$_zod4$check !== void 0 ? _inst$_zod4$check : _inst$_zod4.check = () => {};
});

////////////////////////////////
/////    $ZodCheckRegex    /////
////////////////////////////////

const $ZodCheckRegex = exports.$ZodCheckRegex = /*@__PURE__*/core.$constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = payload => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value)) return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});

///////////////////////////////////
/////    $ZodCheckJSONString    /////
///////////////////////////////////
// interface $ZodCheckJSONStringDef extends $ZodCheckStringFormatDef<"json_string"> {
//   // check: "string_format";
//   // format: "json_string";
//   // error?: errors.$ZodErrorMap<errors.$ZodIssueInvalidStringFormat> | undefined;
// }

// export interface $ZodCheckJSONString extends $ZodCheckStringFormat {
//   _def: $ZodCheckJSONStringDef;
// }

// export const $ZodCheckJSONString: core.$constructor<$ZodCheckJSONString> = /*@__PURE__*/ core.$constructor(
//   "$ZodCheckJSONString",
//   (inst, def) => {
//     $ZodCheck.init(inst, def);

//     inst._zod.check = (payload) => {
//       try {
//         JSON.parse(payload.value);
//         return;
//       } catch (_) {
//         payload.issues.push({
//           origin: "string",
//           code: "invalid_format",
//           format: def.format,
//           input: payload.value,
//           inst,
//           continue: !def.abort,
//         });
//       }
//     };
//   }
// );

//////////////////////////////////////
/////    $ZodCheckLowerCase    /////
//////////////////////////////////////

const $ZodCheckLowerCase = exports.$ZodCheckLowerCase = /*@__PURE__*/core.$constructor("$ZodCheckLowerCase", (inst, def) => {
  var _def$pattern;
  (_def$pattern = def.pattern) !== null && _def$pattern !== void 0 ? _def$pattern : def.pattern = regexes.lowercase;
  $ZodCheckStringFormat.init(inst, def);
});

//////////////////////////////////////
/////    $ZodCheckUpperCase    /////
//////////////////////////////////////

const $ZodCheckUpperCase = exports.$ZodCheckUpperCase = /*@__PURE__*/core.$constructor("$ZodCheckUpperCase", (inst, def) => {
  var _def$pattern2;
  (_def$pattern2 = def.pattern) !== null && _def$pattern2 !== void 0 ? _def$pattern2 : def.pattern = regexes.uppercase;
  $ZodCheckStringFormat.init(inst, def);
});

///////////////////////////////////
/////    $ZodCheckIncludes    /////
///////////////////////////////////

const $ZodCheckIncludes = exports.$ZodCheckIncludes = /*@__PURE__*/core.$constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = util.escapeRegex(def.includes);
  // `String.prototype.includes(sub, position)` matches `sub` at `position`
  // OR LATER, so the pattern must allow at least `position` leading chars
  // (`{N,}`), not exactly `position` chars (`{N}`).
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.check = payload => {
    if (payload.value.includes(def.includes, def.position)) return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});

/////////////////////////////////////
/////    $ZodCheckStartsWith    /////
/////////////////////////////////////

const $ZodCheckStartsWith = exports.$ZodCheckStartsWith = /*@__PURE__*/core.$constructor("$ZodCheckStartsWith", (inst, def) => {
  var _def$pattern3;
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${util.escapeRegex(def.prefix)}.*`);
  (_def$pattern3 = def.pattern) !== null && _def$pattern3 !== void 0 ? _def$pattern3 : def.pattern = pattern;
  inst._zod.check = payload => {
    if (payload.value.startsWith(def.prefix)) return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});

//////////////////////////////////
/////   $ZodCheckEndsWith    /////
//////////////////////////////////

const $ZodCheckEndsWith = exports.$ZodCheckEndsWith = /*@__PURE__*/core.$constructor("$ZodCheckEndsWith", (inst, def) => {
  var _def$pattern4;
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${util.escapeRegex(def.suffix)}$`);
  (_def$pattern4 = def.pattern) !== null && _def$pattern4 !== void 0 ? _def$pattern4 : def.pattern = pattern;
  inst._zod.check = payload => {
    if (payload.value.endsWith(def.suffix)) return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});

///////////////////////////////////
/////    $ZodCheckProperty    /////
///////////////////////////////////
function handleCheckPropertyResult(result, payload, property) {
  if (result.issues.length) {
    payload.issues.push(...util.prefixIssues(property, result.issues));
  }
}
const $ZodCheckProperty = exports.$ZodCheckProperty = /*@__PURE__*/core.$constructor("$ZodCheckProperty", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = payload => {
    const result = def.schema._zod.run({
      value: payload.value[def.property],
      issues: []
    }, {});
    if (result instanceof Promise) {
      return result.then(result => handleCheckPropertyResult(result, payload, def.property));
    }
    handleCheckPropertyResult(result, payload, def.property);
    return;
  };
});

/////////////////////////////////////
/////    $ZodCheckProperties    /////
/////////////////////////////////////

// typed over the input side, since each child's result is discarded; a literal widens to its primitive so spreading over a `string` property still type-checks (#6520)

const $ZodCheckProperties = exports.$ZodCheckProperties = /*@__PURE__*/core.$constructor("$ZodCheckProperties", (inst, def) => {
  $ZodCheck.init(inst, def);
  util.hide(inst, Symbol.iterator, function* () {
    yield inst;
  });

  // key and schema snapshotted together: reading one live and the other cached lets a later mutation of the caller's shape object pair a stale key with a missing schema
  let entries;
  inst._zod.check = payload => {
    // the base schema already typed the value, so only a nullish one is rejected here: the properties read on a primitive too, matching z.property() on a string's length
    if (payload.value == null) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input: payload.value,
        inst
      });
      return undefined;
    }
    entries !== null && entries !== void 0 ? entries : entries = Reflect.ownKeys(def.shape).map(key => [key, def.shape[key]]);
    const input = payload.value;
    let proms;
    for (const [key, schema] of entries) {
      const result = schema._zod.run({
        value: input[key],
        issues: []
      }, {});
      if (result instanceof Promise) {
        proms !== null && proms !== void 0 ? proms : proms = [];
        proms.push(result.then(result => handleCheckPropertyResult(result, payload, key)));
      } else {
        handleCheckPropertyResult(result, payload, key);
      }
    }
    if (proms) return Promise.all(proms).then(() => undefined);
    return undefined;
  };
});

///////////////////////////////////
/////    $ZodCheckMimeType    /////
///////////////////////////////////

const $ZodCheckMimeType = exports.$ZodCheckMimeType = /*@__PURE__*/core.$constructor("$ZodCheckMimeType", (inst, def) => {
  $ZodCheck.init(inst, def);
  const mimeSet = new Set(def.mime);
  inst._zod.check = payload => {
    if (mimeSet.has(payload.value.type)) return;
    payload.issues.push({
      code: "invalid_value",
      values: def.mime,
      input: payload.value.type,
      inst,
      continue: !def.abort
    });
  };
});

///////////////////////////////////
/////    $ZodCheckFileName    /////
///////////////////////////////////
// interface $ZodCheckFileNameDef extends $ZodCheckDef {
//   check: "file_name";
//   fileName: string;
//   error?: errors.$ZodErrorMap<errors.$ZodIssueInvalidType> | undefined;
// }
// export interface $ZodCheckFileName<T extends File = File>
//   extends $ZodCheckInternals<T> {
//   _def: $ZodCheckFileNameDef;
// }

// export const $ZodCheckFileName: core.$constructor<$ZodCheckFileName> =
//   core.$constructor("$ZodCheckFileName", (inst, def) => {
//     $ZodCheck.init(inst, def);

//     inst._zod.check = (payload) => {
//       if (def.fileName === payload.value.name) return;
//       payload.issues.push({
//         origin: "file",
//         code: "invalid_value",
//         options: [def.fileName],
//         input: payload.value,
//         path: ["name"],
//         inst,
//       });
//     };
//   });

///////////////////////////////////
/////    $ZodCheckOverwrite    /////
///////////////////////////////////

const $ZodCheckOverwrite = exports.$ZodCheckOverwrite = /*@__PURE__*/core.$constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = payload => {
    payload.value = def.tx(payload.value);
  };
});

// ///////////////////////////////
// /////    $ZodCheckTrim    /////
// ///////////////////////////////
// export interface $ZodCheckTrimDef extends $ZodCheckDef {
//   check: "trim";
//   error?: errors.$ZodErrorMap<never> | undefined;
// }
// export interface $ZodCheckTrim extends $ZodCheckInternals<string> {
//   _def: $ZodCheckTrimDef;
// }

// export const $ZodCheckTrim: core.$constructor<$ZodCheckTrim> =
//   core.$constructor("$ZodCheckTrim", (inst, def) => {
//     $ZodCheck.init(inst, def);

//     inst._zod.check = (payload) => {
//       payload.value = payload.value.trim();
//     };
//   });

// //////////////////////////////////////
// /////    $ZodCheckNormalize    /////
// //////////////////////////////////////
// interface $ZodCheckNormalizeDef extends $ZodCheckDef {
//   check: "normalize";
//   error?: errors.$ZodErrorMap<never> | undefined;
// }

// export interface $ZodCheckNormalize extends $ZodCheckInternals<string> {
//   _def: $ZodCheckNormalizeDef;
// }

// export const $ZodCheckNormalize: core.$constructor<$ZodCheckNormalize> =
//   core.$constructor("$ZodCheckNormalize", (inst, def) => {
//     $ZodCheck.init(inst, def);

//     inst._zod.check = (payload) => {
//       payload.value = payload.value.normalize();
//     };
//   });

// union of string format schema types

},
"zod/core/compile.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ZodCompileUnsupportedError = exports.ZodCompileAsyncError = exports.INVALID = void 0;
exports.compile = compile;
exports.compileFn = compileFn;
exports.withParser = withParser;
var _core = require("./core.js");
var _doc = require("./doc.js");
var _memoizer = require("./memoizer.js");
var regexes = _interopRequireWildcard(require("./regexes.js"));
var _schemas = require("./schemas.js");
var util = _interopRequireWildcard(require("./util.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
/** @internal Sentinel the compiled fast path returns when validation fails. */
const INVALID = exports.INVALID = Symbol.for("zod.compile.invalid");
/** @internal */

// Set on the parse ctx when a compiled wrapper falls back to the runtime, so nested compiled wrappers skip their fast paths for the rest of that parse.
const FALLBACK_FLAG = Symbol.for("zod.compile.fallback");
/** Raised when the schema contains async refinements or transforms. Surfaces only under `compile(schema, { strict: true })`. */
class ZodCompileAsyncError extends Error {
  constructor(message = "z.compile does not support async refinements, transforms, or checks") {
    super(message);
    this.name = "ZodCompileAsyncError";
  }
}

/**
 * Raised when the schema contains a feature whose semantics the fast path
 * can't fully model. Both the shim in `zod/compile` and the default
 * `compile()` fall back to the runtime parser for that schema; only
 * `compile(schema, { strict: true })` lets it surface.
 */
exports.ZodCompileAsyncError = ZodCompileAsyncError;
class ZodCompileUnsupportedError extends Error {
  constructor(feature, islandable = true) {
    super(`z.compile does not support ${feature}; this schema must use the runtime parser`);
    /** Whether a container may absorb this refusal by running the child through the runtime (see `compileChild`). False when running only that node on the runtime is not equivalent to running the whole parse there — a runtime island gets no parse context, so a node that *consumes* issues rather than propagating them would finalize them against the wrong error map and still succeed. */
    this.islandable = void 0;
    this.name = "ZodCompileUnsupportedError";
    this.islandable = islandable;
  }
}

// Union of all check types we support in AOT compilation
exports.ZodCompileUnsupportedError = ZodCompileUnsupportedError;
/**
 * Build the validator `validate` calls: the same codegen as the parser with the output construction
 * dropped. A schema the flag cannot express reuses the parser, which still answers correctly — it
 * just builds a value nothing reads.
 */
function compileValidator(schema, parser) {
  try {
    return compileFn(schema, {
      assertOnly: true
    });
  } catch {
    return parser;
  }
}
/**
 * AOT-compile a Zod schema. Returns a clone whose `_zod.run` calls a generated
 * fast path first and falls back to the original runtime parser on failure.
 *
 * - Forward direction only. Backward (encode), async, and `skipChecks` paths
 *   bypass the fast path and use the runtime directly.
 * - Never throws. A schema the fast path can't model is returned unchanged and
 *   keeps using the runtime parser. Pass `{ strict: true }` to get the refusal
 *   as a thrown `ZodCompileUnsupportedError` / `ZodCompileAsyncError` instead.
 * - The original schema is unchanged. The clone shares children by reference.
 */
function compile(schema, options) {
  try {
    const parser = compileFn(schema);
    const clone = withParser(schema, parser);
    // withParser leaves the parser as its own validator; the generated assert-only variant is better when we have one
    clone._zod.bag.validator = compileValidator(schema, parser);
    return clone;
  } catch (err) {
    if (options !== null && options !== void 0 && options.strict) throw err;
    // a schema we can't compile still has to work, so hand it back untouched on the runtime parser — the same silent fallback global mode already does
    return schema;
  }
}

/**
 * Install an already-generated parser as a schema's fast path. Returns a clone; the original is
 * unchanged.
 *
 * The parser takes the input and returns the parsed value, or `INVALID` to hand the parse to the
 * runtime. It must be synchronous and forward-direction, and it must build fresh output rather than
 * return its input — Zod cannot check either, and a wrong *success* is returned to the caller as-is.
 *
 * `compile()` is the ordinary entry point. This is for a build-time or native compiler that produces
 * a parser where `new Function` is unavailable.
 */
function withParser(schema, parser) {
  var _liveRun$__originalRu;
  // generated code never receives the parse context, so only the runtime can close a reference cycle; compileFn refuses these too
  if ((0, _memoizer.isRecursiveSchema)(schema)) {
    throw new ZodCompileUnsupportedError("a schema whose subtree contains a reference cycle");
  }
  const clone = util.clone(schema);

  // Capture the source-of-truth runtime eagerly. If schema._zod.run is itself a shim installed by global-mode (`__originalRun` set), unwrap past it. Otherwise capturing the live property lazily would let a later self- replacement of schema._zod.run feed our wrapper back into itself.
  const liveRun = schema._zod.run;
  const originalRun = (_liveRun$__originalRu = liveRun.__originalRun) !== null && _liveRun$__originalRu !== void 0 ? _liveRun$__originalRu : liveRun;

  // Delegate to the *original* schema's run on bypass/fallback, not the clone's. The original closed over its own `inst` at construction time, and issue payloads use that reference to derive things like the class name for `z.instanceof(Test)`; calling the clone's freshly-initialized run would push issues with `inst === clone` and diverge from the original schema's error messages.
  const wrapped = (payload, ctx) => {
    if (ctx !== null && ctx !== void 0 && ctx.async || (ctx === null || ctx === void 0 ? void 0 : ctx.direction) === "backward" || ctx !== null && ctx !== void 0 && ctx.skipChecks || ctx !== null && ctx !== void 0 && ctx[FALLBACK_FLAG]) {
      return originalRun(payload, ctx);
    }

    // A memoized back-edge: only the runtime can close a reference cycle, and a transform on one must raise $ZodCyclicError from its own parse.
    if (ctx && (0, _memoizer.isBackEdge)(ctx, payload.value)) {
      return originalRun(payload, ctx);
    }
    const out = parser(payload.value);
    if (out !== INVALID) {
      payload.value = out;
      return payload;
    }
    // Mark this parse as runtime-driven: under global mode every nested schema carries its own compiled wrapper, and without the flag the parent's runtime fallback re-enters each child's fast path, running user callbacks a third time on invalid input.
    if (ctx) ctx[FALLBACK_FLAG] = true;
    return originalRun(payload, ctx);
  };
  // Let later compiles of (or through) this run unwrap to the true runtime — both the global shim and repeated z.compile calls rely on this. The bag also carries the parser and the validator, so the standalone validate can skip the payload and wrapper on the happy path.
  wrapped.__originalRun = originalRun;
  clone._zod.bag.fallbackRun = originalRun;
  // a supplied parser answers `validate` too: one implementation means parse and validate cannot disagree, and its undefined `definite` keeps the runtime re-parse on every rejection
  clone._zod.bag.validator = parser;
  clone._zod.run = wrapped;

  // The fast parse/safeParse closures fall back through the source schema's methods. If the source is shim- or wrapper-managed, those methods route into a compiled run and would execute user callbacks a third time on invalid input — the plain method → wrapper path is exactly 2x, so skip.
  if (!liveRun.__originalRun) installCompiledUserMethods(clone, schema, parser);
  return clone;
}
function installCompiledUserMethods(target, source, parser) {
  const targetAny = target;
  const sourceAny = source;
  if (typeof sourceAny.safeParse === "function") {
    const originalSafeParse = sourceAny.safeParse;
    targetAny.safeParse = (data, params) => {
      const out = parser(data);
      if (out !== INVALID) {
        return {
          success: true,
          data: out
        };
      }
      return originalSafeParse(data, params);
    };
  }
  if (typeof sourceAny.parse === "function") {
    const originalParse = sourceAny.parse;
    targetAny.parse = (data, params) => {
      const out = parser(data);
      if (out !== INVALID) {
        return out;
      }
      return originalParse(data, params);
    };
  }
}

/**
 * @internal Generate the standalone compiled function: a parser by default, a validator under
 * `assertOnly`. Returns the parsed value, `true` where nothing reads the output, or `INVALID`. Consumers use `compile()`.
 */
function compileFn(schema, options) {
  // Cycle-breaking is keyed on the parse context, which generated code never receives. `shape` can be a getter that throws (z.pick() with an unrecognized mask key), so treat "can't tell" as recursive.
  let recursive = true;
  try {
    recursive = (0, _memoizer.isRecursiveSchema)(schema);
  } catch {}
  if (recursive) {
    throw new ZodCompileUnsupportedError("a schema whose subtree contains a reference cycle");
  }
  const ctx = {
    constants: new Map(),
    constantCounter: 0,
    varCounter: 0,
    definite: true
  };
  const doc = new _doc.Doc(["input"]);
  const outputAccessor = generateCheck(doc, ctx, schema, "input", !(options !== null && options !== void 0 && options.assertOnly));
  // In assert mode a root that built nothing has already returned INVALID on every failure, so reaching the end means valid.
  doc.write(outputAccessor === null ? `return true;` : `return ${outputAccessor};`);

  // Build the function with hoisted constants Always include INVALID as the first constant
  const constantNames = ["INVALID", ...ctx.constants.keys()];
  const constantValues = [INVALID, ...ctx.constants.values()];
  const code = doc.content.join("\n");
  const fullCode = options !== null && options !== void 0 && options.debug ? constantNames.length > 0 ? `// Constants: ${constantNames.join(", ")}\n${code}` : code : "";
  const F = Function;
  const factoryCode = `return (input) => {\n${code}\n}`;
  let fn;
  try {
    const factory = new F(...constantNames, factoryCode);
    fn = factory(...constantValues);
  } catch (err) {
    // Malformed generated code (or a CSP environment rejecting `new Function`) surfaces as a typed error so the global shim falls back to the runtime instead of crashing with a raw SyntaxError/EvalError.
    throw new ZodCompileUnsupportedError(`this schema (generated code failed to evaluate: ${err.message})`);
  }
  if (options !== null && options !== void 0 && options.debug) {
    fn.code = fullCode;
  }
  fn.definite = ctx.definite;
  return fn;
}
function addConstant(ctx, value) {
  // Check if we already have this constant
  for (const [name, v] of ctx.constants) {
    if (v === value) return name;
  }
  const name = `c${ctx.constantCounter++}`;
  ctx.constants.set(name, value);
  return name;
}

/** Hoists a user-supplied callback. Anything the schema's author wrote can throw, and generated code can reject an earlier sibling before ever reaching it, so this clears `definite` — a rejection is then no longer proof that the interpreter would have rejected rather than thrown. */
function addUserConstant(ctx, fn) {
  ctx.definite = false;
  return addConstant(ctx, fn);
}
function newVar(ctx) {
  return `v${ctx.varCounter++}`;
}

// Runs a child schema as a black box: its value, or INVALID for a failure or an async run.
function runtimeRun(schema, value) {
  const result = schema._zod.run({
    value,
    issues: []
  }, {});
  if (result && typeof result.then === "function") return INVALID;
  const r = result;
  return r.issues.length === 0 ? r.value : INVALID;
}

// Try to compile `schema` against `accessor`. If `generateCheck` throws
// `ZodCompileUnsupportedError`, the doc + ctx state is rolled back and a
// runtime island is emitted instead — the child schema is invoked through
// `runtimeRun` at parse time and treated as a black box. Anything else thrown
// propagates (e.g. `ZodCompileAsyncError`).

// `null` means the node built no value because nothing reads it. The overloads keep that case out of the 20-odd callers that always want one, so only a caller passing needsValue has to handle it.
function compileChild(doc, ctx, schema, accessor, needsValue = true) {
  const contentLen = doc.content.length;
  const constantCount = ctx.constants.size;
  const constantCounter = ctx.constantCounter;
  const varCounter = ctx.varCounter;
  try {
    return generateCheck(doc, ctx, schema, accessor, needsValue);
  } catch (err) {
    if (!(err instanceof ZodCompileUnsupportedError) || !err.islandable) throw err;
    doc.content.length = contentLen;
    if (ctx.constants.size > constantCount) {
      const trailing = Array.from(ctx.constants.keys()).slice(constantCount);
      for (const k of trailing) ctx.constants.delete(k);
    }
    ctx.constantCounter = constantCounter;
    ctx.varCounter = varCounter;
    return emitRuntimeIsland(doc, ctx, schema, accessor);
  }
}
function emitRuntimeIsland(doc, ctx, schema, accessor) {
  // an islanded child answers INVALID for an async run too, which the interpreter throws for
  ctx.definite = false;
  const schemaConst = addConstant(ctx, schema);
  const runConst = addConstant(ctx, runtimeRun);
  const outVar = newVar(ctx);
  doc.write(`const ${outVar} = ${runConst}(${schemaConst}, ${accessor});`);
  doc.write(`if (${outVar} === INVALID) return INVALID;`);
  return outVar;
}

// Check classes whose `when` is auto-defaulted at init (checks.ts `when ??=`).
const WHEN_DEFAULTED_CHECKS = new Set(["max_size", "min_size", "size_equals", "max_length", "min_length", "length_equals"]);
function generateChecks(doc, ctx, schema, accessor) {
  const schemaChecks = schema._zod.def.checks;
  if (!schemaChecks || schemaChecks.length === 0) return accessor;

  // Track current accessor - may change if overwrite checks are encountered
  let currentAccessor = accessor;
  for (const check of schemaChecks) {
    const def = check._zod.def;
    // A custom `when` skips a check the fast path always runs; the one auto-defaulted on size/length classes matches its bail-on-first-failure.
    if (def.when && !WHEN_DEFAULTED_CHECKS.has(def.check)) {
      throw new ZodCompileUnsupportedError(`check with a custom "when" condition`);
    }
    switch (def.check) {
      case "greater_than":
        generateGreaterThanCheck(doc, ctx, def, currentAccessor);
        break;
      case "less_than":
        generateLessThanCheck(doc, ctx, def, currentAccessor);
        break;
      case "multiple_of":
        generateMultipleOfCheck(doc, ctx, def, currentAccessor);
        break;
      case "number_format":
        generateNumberFormatCheck(doc, def, currentAccessor);
        break;
      case "min_length":
        {
          const min = numericOperand(def.minimum, "min_length");
          const len = codePointLengthVar(doc, ctx, currentAccessor, `${currentAccessor}.length >= ${min} && ${currentAccessor}.length < ${def.minimum * 2}`);
          doc.write(`if (${len} < ${min}) return INVALID;`);
          break;
        }
      case "max_length":
        {
          const max = numericOperand(def.maximum, "max_length");
          const len = codePointLengthVar(doc, ctx, currentAccessor, `${currentAccessor}.length > ${max}`);
          doc.write(`if (${len} > ${max}) return INVALID;`);
          break;
        }
      case "length_equals":
        {
          const exact = numericOperand(def.length, "length_equals");
          const len = codePointLengthVar(doc, ctx, currentAccessor, `${currentAccessor}.length >= ${exact} && ${currentAccessor}.length <= ${def.length * 2}`);
          doc.write(`if (${len} !== ${exact}) return INVALID;`);
          break;
        }
      case "min_size":
        doc.write(`if (${currentAccessor}.size < ${numericOperand(def.minimum, "min_size")}) return INVALID;`);
        break;
      case "max_size":
        doc.write(`if (${currentAccessor}.size > ${numericOperand(def.maximum, "max_size")}) return INVALID;`);
        break;
      case "size_equals":
        doc.write(`if (${currentAccessor}.size !== ${numericOperand(def.size, "size_equals")}) return INVALID;`);
        break;
      case "string_format":
        currentAccessor = generateStringFormatCheck(doc, ctx, def, currentAccessor);
        break;
      case "custom":
        currentAccessor = generateCustomRefineCheck(doc, ctx, check, currentAccessor);
        break;
      case "bigint_format":
        generateBigIntFormatCheck(doc, def, currentAccessor);
        break;
      case "mime_type":
        generateMimeTypeCheck(doc, ctx, def, currentAccessor);
        break;
      case "property":
        generatePropertyCheck(doc, ctx, def, currentAccessor);
        break;
      case "properties":
        generatePropertiesChecks(doc, ctx, def, currentAccessor);
        break;
      case "overwrite":
        {
          // Overwrite transforms the value - create new variable for transformed result
          const newAccessor = newVar(ctx);
          generateOverwriteCheck(doc, ctx, check, currentAccessor, newAccessor);
          currentAccessor = newAccessor;
          break;
        }
      default:
        {
          void def;
          throw new ZodCompileUnsupportedError(`check type ${def.check}`);
        }
    }
  }
  return currentAccessor;
}

// Emit the length operand for a length check, mirroring `$ZodCheckMinLength` and friends: strings measure in code points, everything else in `.length`. `inDoubt` is the caller's cheap UTF-16 bound test — outside it the unit count already settles the comparison, so the scan is skipped.
function codePointLengthVar(doc, ctx, accessor, inDoubt) {
  const cpLen = addConstant(ctx, util.codePointLength);
  const v = newVar(ctx);
  doc.write(`const ${v} = typeof ${accessor} === "string" && ${inDoubt} ? ${cpLen}(${accessor}) : ${accessor}.length;`);
  return v;
}

// Emit a source operand for a gt/lt bound. Numbers inline; Dates hoist as a constant (relational operators compare via valueOf). NaN and Invalid Date bounds can't compile to a comparison that matches runtime semantics.
/**
 * A count bound reaches generated source verbatim, so a non-number would be
 * emitted as code rather than as a value — `min('0) {} evil(); if (0')` writes an
 * arbitrary statement into the function body. TypeScript types these as `number`
 * and fromJSONSchema guards them, so this is a backstop rather than a live hole,
 * but generated source is the one place a wrong type stops being a type error.
 */
function numericOperand(value, label) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new ZodCompileUnsupportedError(`${label} bound of type ${typeof value}`);
  }
  return `${value}`;
}
function comparisonOperand(ctx, value) {
  if (typeof value === "bigint") return `${value}n`;
  if (typeof value === "number") {
    if (Number.isNaN(value)) throw new ZodCompileUnsupportedError("comparison check with NaN bound");
    return `${value}`;
  }
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      throw new ZodCompileUnsupportedError("comparison check with Invalid Date bound");
    }
    return addConstant(ctx, value);
  }
  throw new ZodCompileUnsupportedError(`comparison check bound of type ${typeof value}`);
}
function generateGreaterThanCheck(doc, ctx, def, accessor) {
  const op = def.inclusive ? "<" : "<=";
  doc.write(`if (${accessor} ${op} ${comparisonOperand(ctx, def.value)}) return INVALID;`);
}
function generateLessThanCheck(doc, ctx, def, accessor) {
  const op = def.inclusive ? ">" : ">=";
  doc.write(`if (${accessor} ${op} ${comparisonOperand(ctx, def.value)}) return INVALID;`);
}
function generateMultipleOfCheck(doc, ctx, def, accessor) {
  if (typeof def.value === "bigint") {
    // a zero divisor has no compiled form: `x % 0n` throws
    if (def.value === BigInt(0)) throw new ZodCompileUnsupportedError("multiple_of check with a zero divisor");
    doc.write(`if (${accessor} % ${def.value}n !== 0n) return INVALID;`);
  } else {
    // Float `%` has well-known precision issues for sub-integer steps
    // (`1.5 % 0.1`, `2.5e-7 % 1e-7`). Defer to util.floatSafeRemainder so the
    // exact tolerance logic stays in one place — single function call is fine
    // since `multipleOf` runs at most once per number.
    const remainder = addConstant(ctx, util.floatSafeRemainder);
    doc.write(`if (${remainder}(${accessor}, ${numericOperand(def.value, "multiple_of")}) !== 0) return INVALID;`);
  }
}
function generateNumberFormatCheck(doc, def, accessor) {
  const format = def.format;
  switch (format) {
    case "safeint":
      doc.write(`if (!Number.isSafeInteger(${accessor})) return INVALID;`);
      break;
    case "int32":
      doc.write(`if (!Number.isInteger(${accessor}) || ${accessor} < -2147483648 || ${accessor} > 2147483647) return INVALID;`);
      break;
    case "uint32":
      doc.write(`if (!Number.isInteger(${accessor}) || ${accessor} < 0 || ${accessor} > 4294967295) return INVALID;`);
      break;
    case "float32":
      // Float32 range per util.NUMBER_FORMAT_RANGES
      doc.write(`if (!Number.isFinite(${accessor}) || ${accessor} < -3.4028234663852886e38 || ${accessor} > 3.4028234663852886e38) return INVALID;`);
      break;
    case "float64":
      doc.write(`if (!Number.isFinite(${accessor})) return INVALID;`);
      break;
    default:
      {
        void format;
        throw new ZodCompileUnsupportedError(`number format ${format}`);
      }
  }
}
function generateBigIntFormatCheck(doc, def, accessor) {
  const format = def.format;
  if (!format) return; // undefined format means no range check
  switch (format) {
    case "int64":
      doc.write(`if (${accessor} < -9223372036854775808n || ${accessor} > 9223372036854775807n) return INVALID;`);
      break;
    case "uint64":
      doc.write(`if (${accessor} < 0n || ${accessor} > 18446744073709551615n) return INVALID;`);
      break;
    default:
      {
        void format;
        throw new ZodCompileUnsupportedError(`bigint format ${format}`);
      }
  }
}
function generateMimeTypeCheck(doc, ctx, def, accessor) {
  const mimeTypes = def.mime;
  if (mimeTypes && mimeTypes.length > 0) {
    const mimeSet = addConstant(ctx, new Set(mimeTypes));
    doc.write(`if (!${mimeSet}.has(${accessor}.type)) return INVALID;`);
  }
}

// asserts each named property in place; children compile assert-only because z.properties never rebuilds its input
function generatePropertiesChecks(doc, ctx, def, accessor) {
  // a custom `when` gates the assertion at runtime; inside a union a wrongly-run branch is absorbed as a branch failure rather than falling back, so refuse at codegen
  if (def.when) {
    throw new ZodCompileUnsupportedError(`check with a custom "when" condition`);
  }
  // matches the runtime gate: the base schema already typed the value, so only a nullish one is rejected
  doc.write(`if (${accessor} == null) return INVALID;`);
  const shape = def.shape;
  for (const key of Reflect.ownKeys(shape)) {
    // a symbol has no source literal, so it is hoisted as a constant
    const keyExpr = typeof key === "symbol" ? addConstant(ctx, key) : util.esc(key);
    // cache the property read so a getter runs exactly once, matching the runtime
    const inputVar = newVar(ctx);
    doc.write(`const ${inputVar} = ${accessor}[${keyExpr}];`);
    compileChild(doc, ctx, shape[key], inputVar, false);
  }
}
function generatePropertyCheck(doc, ctx, def, accessor) {
  const propAccessor = `${accessor}[${JSON.stringify(def.property)}]`;
  generateCheck(doc, ctx, def.schema, propAccessor);
}
function generateOverwriteCheck(doc, ctx, check, currentAccessor, newAccessor) {
  const tx = check._zod.def.tx;
  if (!tx) {
    throw new ZodCompileUnsupportedError("overwrite check without a transform function");
  }

  // Check for async transform
  if (isAsyncFunction(tx)) {
    throw new ZodCompileAsyncError("z.compile: async overwrite transforms are not supported");
  }

  // Hoist the transform function as a constant and apply it
  const txConst = addConstant(ctx, tx);
  doc.write(`const ${newAccessor} = ${txConst}(${currentAccessor});`);
}
/** A predicate that hands back a thenable is an async check reached synchronously, and the interpreter throws `$ZodAsyncError` for it. Returning INVALID instead would be a bail-out, and a union reads a bail-out as a rejected branch and answers with a later one — so the throw has to survive into generated code. */
function throwAsync() {
  throw new _core.$ZodAsyncError();
}

/** Shared `addIssue` for the spoofed payloads a refine, check or transform receives. Allocating one per call — a fresh closure plus a `this`-bound method on a fresh literal — pinned every payload-allocating schema at ~2.7M ops/sec against 135M for a plain object literal. It captures nothing per call; it only reaches `this.issues`. */
function pushIssue(issue) {
  this.issues.push(issue);
}
function generateCustomRefineCheck(doc, ctx, check, accessor) {
  const def = check._zod.def;
  if (def.fn) {
    // Simple predicate function (from .refine())
    if (isAsyncFunction(def.fn)) {
      throw new ZodCompileAsyncError("z.compile: async .refine() predicates are not supported");
    }
    const fnConst = addUserConstant(ctx, def.fn);
    const throwAsyncConst = addConstant(ctx, throwAsync);
    const resVar = newVar(ctx);
    doc.write(`const ${resVar} = ${fnConst}(${accessor});`);
    // A thenable is truthy, so it would otherwise read as a pass. It is not a rejection either: the interpreter throws, and INVALID inside a union would just hand the parse to the next branch.
    doc.write(`if (${resVar} instanceof Promise) ${throwAsyncConst}();`);
    doc.write(`if (!${resVar}) return INVALID;`);
    // A `.refine()` predicate only answers yes or no; it cannot rewrite the value.
    return accessor;
  }
  if (check._zod.check) {
    if (isAsyncFunction(check._zod.check)) {
      throw new ZodCompileAsyncError("z.compile: async .superRefine() / check functions are not supported");
    }
    // SuperRefine or other check function - need to spoof context Create a helper that runs the check and returns true if no issues
    const checkFn = check._zod.check;
    // `$RefinementCtx` extends the parse payload, so a check may rewrite
    // `ctx.value` as well as push issues — `.superRefine((v, ctx) => { ctx.value =
    // v.trim() })` is a value transform. Returning only a boolean discarded that
    // write and emitted the untrimmed input. Hand the value back and thread it on.
    const helperFn = value => {
      const fakePayload = {
        value,
        issues: [],
        addIssue: pushIssue
      };
      const result = checkFn(fakePayload);
      // Throw rather than return INVALID: the interpreter throws here, and a union would read INVALID as a rejected branch.
      if (result instanceof Promise) throwAsync();
      return fakePayload.issues.length === 0 ? fakePayload.value : INVALID;
    };
    const helperConst = addUserConstant(ctx, helperFn);
    const outVar = newVar(ctx);
    doc.write(`const ${outVar} = ${helperConst}(${accessor});`);
    doc.write(`if (${outVar} === INVALID) return INVALID;`);
    return outVar;
  }
  throw new ZodCompileUnsupportedError("custom check without a predicate or check function");
}
/**
 * Built-in formats that validate with nothing but `def.pattern`, so compiling
 * the regex reproduces the runtime exactly. Deliberately an allowlist: a format
 * missing from it loses its fast path, while a format wrongly added to it
 * silently accepts input the runtime rejects. Formats that layer extra
 * validation over a shape-only pattern (`credit_card`, `base64`, `ipv6`, …) are
 * handled above by hoisting the runtime validator itself.
 */
const PATTERN_IS_COMPLETE = new Set(["cidrv4", "cuid", "cuid2", "date", "datetime", "duration", "e164", "email", "emoji", "ends_with", "guid", "includes", "ipv4", "ksuid", "lowercase", "mac", "nanoid", "regex", "starts_with", "time", "ulid", "uppercase", "uuid", "xid"]);

// Returns the accessor holding the (possibly normalized) value after the check — url/normalize formats produce a new value like overwrite does. Never assigns to the incoming accessor: it may be a `const` or a property expression on user input.

function generateStringFormatCheck(doc, ctx, def, accessor, needsValue = true) {
  // Some string formats do runtime validation beyond their advertised pattern. For cheap pure utility checks, hoist the runtime function and call it so the fast path stays correct without cloning the utility logic into codegen.
  const fmt = def.format;
  if (fmt === "base64") {
    const validator = addConstant(ctx, _schemas.isValidBase64);
    doc.write(`if (!${validator}(${accessor})) return INVALID;`);
    return accessor;
  }
  if (fmt === "base64url") {
    const validator = addConstant(ctx, _schemas.isValidBase64URL);
    doc.write(`if (!${validator}(${accessor})) return INVALID;`);
    return accessor;
  }
  if (fmt === "jwt") {
    var _alg;
    const validator = addConstant(ctx, _schemas.isValidJWT);
    const alg = addConstant(ctx, (_alg = def.alg) !== null && _alg !== void 0 ? _alg : null);
    doc.write(`if (!${validator}(${accessor}, ${alg})) return INVALID;`);
    return accessor;
  }
  if (fmt === "ipv6") {
    const validator = addConstant(ctx, _schemas.isValidIPv6);
    doc.write(`if (!${validator}(${accessor})) return INVALID;`);
    return accessor;
  }
  if (fmt === "cidrv6") {
    const validator = addConstant(ctx, _schemas.isValidCIDRv6);
    doc.write(`if (!${validator}(${accessor})) return INVALID;`);
    return accessor;
  }
  if (fmt === "credit_card") {
    const validator = addConstant(ctx, _schemas.isValidCreditCard);
    doc.write(`if (!${validator}(${accessor})) return INVALID;`);
    return accessor;
  }
  if (fmt === "iban") {
    const validator = addConstant(ctx, _schemas.isValidIBAN);
    doc.write(`if (!${validator}(${accessor})) return INVALID;`);
    return accessor;
  }
  const formatDef = def;
  if (fmt === "url" || fmt === "httpurl" || formatDef.normalize || formatDef.hostname !== undefined || formatDef.protocol !== undefined) {
    // Same three predicates the runtime calls, in the same order, so there is no second URL implementation to drift. Which options exist is known now, so the calls the runtime makes conditionally are emitted conditionally instead.
    const parseConst = addConstant(ctx, _schemas.validateURL);
    const defConst = addConstant(ctx, def);
    const trimVar = newVar(ctx);
    const urlVar = newVar(ctx);
    doc.write(`const ${trimVar} = ${accessor}.trim();`);
    doc.write(`const ${urlVar} = ${parseConst}(${trimVar}, ${defConst});`);
    doc.write(`if (typeof ${urlVar} === "number") return INVALID;`);
    if (formatDef.hostname !== undefined) {
      const hostnameConst = addConstant(ctx, _schemas.urlHostnameOk);
      doc.write(`if (!${hostnameConst}(${urlVar}, ${defConst}.hostname)) return INVALID;`);
    }
    if (formatDef.protocol !== undefined) {
      const protocolConst = addConstant(ctx, _schemas.urlProtocolOk);
      doc.write(`if (!${protocolConst}(${urlVar}, ${defConst}.protocol)) return INVALID;`);
    }
    if (!needsValue) return null;
    const outputVar = newVar(ctx);
    const outputExpr = formatDef.normalize ? `${urlVar}.href` : `${addConstant(ctx, _schemas.stripTabAndNewline)}(${trimVar})`;
    doc.write(`const ${outputVar} = ${outputExpr};`);
    return outputVar;
  }

  // A custom string format carries the predicate the runtime actually calls. Hoist and call it instead of testing `def.pattern`: the two only coincide when the format was built from a RegExp, and relying on that coupling is how supplemental validation gets dropped.
  const customFn = def.fn;
  if (customFn) {
    if (isAsyncFunction(customFn)) throw new ZodCompileUnsupportedError(`async string format ${fmt}`);
    const fnConst = addConstant(ctx, customFn);
    doc.write(`if (!${fnConst}(${accessor})) return INVALID;`);
    return accessor;
  }

  // Formats whose `pattern` IS the whole check. An allowlist rather than `if (def.pattern)`, because credit_card, base64 and ipv6 carry a shape-only pattern and validate the rest separately.
  if (PATTERN_IS_COMPLETE.has(fmt) && def.pattern) {
    const patternConst = addConstant(ctx, def.pattern);
    doc.write(`${patternConst}.lastIndex = 0;`);
    doc.write(`if (!${patternConst}.test(${accessor})) return INVALID;`);
    return accessor;
  }
  const format = def.format;
  switch (format) {
    case "regex":
      // A regex check with a pattern returned above. Reaching here means there is no pattern to test, and accepting unconditionally would pass every input, so hand the schema back to the runtime.
      throw new ZodCompileUnsupportedError("regex format without a pattern");
    case "lowercase":
      doc.write(`if (${accessor} !== ${accessor}.toLowerCase()) return INVALID;`);
      break;
    case "uppercase":
      doc.write(`if (${accessor} !== ${accessor}.toUpperCase()) return INVALID;`);
      break;
    case "includes":
      doc.write(`if (!${accessor}.includes(${util.esc(def.includes)})) return INVALID;`);
      break;
    case "starts_with":
      {
        const prefix = def.prefix;
        doc.write(`if (${accessor}.slice(0, ${prefix.length}) !== ${util.esc(prefix)}) return INVALID;`);
        break;
      }
    case "ends_with":
      {
        const suffix = def.suffix;
        doc.write(`if (${accessor}.slice(-${suffix.length}) !== ${util.esc(suffix)}) return INVALID;`);
        break;
      }
    default:
      {
        void format;
        throw new ZodCompileUnsupportedError(`string format ${format}`);
      }
  }
  return accessor;
}

// Union of all schema types we support in AOT compilation

function generateCheck(doc, ctx, schema, accessor, needsValue = true) {
  var _def$checks;
  const def = schema._zod.def;
  const type = def.type;

  // A coercing schema would compile to the bare type test and reject what it should convert; inside a union that reads as a rejected branch, so refuse at codegen.
  if (def.coerce) {
    throw new ZodCompileUnsupportedError(`coercion (z.coerce.${type}())`);
  }

  // A node builds its output when its caller reads one, or when it carries checks of its own, since a check reads what was built. One polarity for the whole walk: this is what the node does, and it is what its children are told they need.
  const buildsValue = needsValue || !!((_def$checks = def.checks) !== null && _def$checks !== void 0 && _def$checks.length);
  let typeAccessor;
  switch (type) {
    case "string":
      typeAccessor = generateStringCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "number":
      typeAccessor = generateNumberCheck(doc, schema, accessor);
      break;
    case "boolean":
      typeAccessor = generateBooleanCheck(doc, accessor);
      break;
    case "bigint":
      typeAccessor = generateBigIntCheck(doc, schema, accessor);
      break;
    case "symbol":
      typeAccessor = generateSymbolCheck(doc, accessor);
      break;
    case "undefined":
      typeAccessor = generateUndefinedCheck(doc, accessor);
      break;
    case "null":
      typeAccessor = generateNullCheck(doc, accessor);
      break;
    case "any":
    case "unknown":
      // No check needed - pass through
      typeAccessor = accessor;
      break;
    case "never":
      doc.write("return INVALID;");
      typeAccessor = accessor;
      break;
    case "void":
      typeAccessor = generateVoidCheck(doc, accessor);
      break;
    case "nan":
      typeAccessor = generateNaNCheck(doc, accessor);
      break;
    case "date":
      typeAccessor = generateDateCheck(doc, accessor);
      break;
    case "object":
      typeAccessor = generateObjectCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "optional":
      typeAccessor = generateOptionalCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "nullable":
      typeAccessor = generateNullableCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "array":
      typeAccessor = generateArrayCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "literal":
      typeAccessor = generateLiteralCheck(doc, ctx, schema, accessor);
      break;
    case "enum":
      typeAccessor = generateEnumCheck(doc, ctx, schema, accessor);
      break;
    case "readonly":
      {
        const innerOut = generateWrapperCheck(doc, ctx, schema, accessor);
        // Runtime freezes the parsed value (schemas.ts handleReadonlyResult).
        const frozenVar = newVar(ctx);
        doc.write(`const ${frozenVar} = Object.freeze(${innerOut});`);
        typeAccessor = frozenVar;
        break;
      }
    case "success":
      // Runtime output is `issues.length === 0`. The fast path only reaches
      // here when the inner check passed (failure returns INVALID and the
      // runtime fallback reproduces the inner issues), so the output is
      // always `true`.
      generateWrapperCheck(doc, ctx, schema, accessor);
      typeAccessor = "true";
      break;
    case "default":
    case "prefault":
      typeAccessor = generateDefaultCheck(doc, ctx, schema, accessor);
      break;
    case "nonoptional":
      typeAccessor = generateNonOptionalCheck(doc, ctx, schema, accessor);
      break;
    case "tuple":
      typeAccessor = generateTupleCheck(doc, ctx, schema, accessor);
      break;
    case "union":
      typeAccessor = generateUnionCheck(doc, ctx, schema, accessor);
      break;
    case "intersection":
      typeAccessor = generateIntersectionCheck(doc, ctx, schema, accessor);
      break;
    case "record":
      typeAccessor = generateRecordCheck(doc, ctx, schema, accessor);
      break;
    case "map":
      typeAccessor = generateMapCheck(doc, ctx, schema, accessor);
      break;
    case "set":
      typeAccessor = generateSetCheck(doc, ctx, schema, accessor);
      break;
    case "file":
      typeAccessor = generateFileCheck(doc, accessor);
      break;
    case "template_literal":
      typeAccessor = generateTemplateLiteralCheck(doc, ctx, schema, accessor);
      break;
    case "lazy":
      typeAccessor = generateLazyCheck(doc, ctx, schema, accessor);
      break;
    case "pipe":
      typeAccessor = generatePipeCheck(doc, ctx, schema, accessor);
      break;
    case "custom":
      typeAccessor = generateCustomCheck(doc, ctx, schema, accessor);
      break;
    case "transform":
      typeAccessor = generateTransformCheck(doc, ctx, schema, accessor);
      break;
    case "catch":
      typeAccessor = generateCatchCheck(doc, ctx, schema, accessor);
      break;
    default:
      {
        void type;
        throw new ZodCompileUnsupportedError(`schema type ${type}`);
      }
  }

  // a node that built nothing has no checks to run: not building requires an empty check list
  if (typeAccessor === null) return null;

  // Generate checks after the type-specific validation (may transform value)
  return generateChecks(doc, ctx, schema, typeAccessor);
}
function generateStringCheck(doc, ctx, schema, accessor, needsValue = true) {
  doc.write(`if (typeof ${accessor} !== "string") return INVALID;`);

  // z.email() carries its format on the def, z.string().email() in def.checks; both route here so the format table has no second copy to drift from.
  const def = schema._zod.def;
  if (def.format === undefined) return accessor;
  return generateStringFormatCheck(doc, ctx, def, accessor, needsValue);
}
function generateNumberCheck(doc, schema, accessor) {
  // Runtime z.number() rejects NaN and ±Infinity. Number.isFinite covers both.
  doc.write(`if (typeof ${accessor} !== "number" || !Number.isFinite(${accessor})) return INVALID;`);

  // Mini factories like z.int(), z.int32(), z.uint32(), z.float32() bake a number_format check into the schema def itself (not into def.checks). Apply the same constraint here.
  const def = schema._zod.def;
  if (def.check === "number_format" && def.format) {
    generateNumberFormatCheck(doc, {
      format: def.format
    }, accessor);
  }
  return accessor;
}
function generateBooleanCheck(doc, accessor) {
  doc.write(`if (typeof ${accessor} !== "boolean") return INVALID;`);
  return accessor;
}
function generateBigIntCheck(doc, schema, accessor) {
  doc.write(`if (typeof ${accessor} !== "bigint") return INVALID;`);

  // Handle bigint format (int64, uint64) directly on the schema def
  const def = schema._zod.def;
  if (def.format) {
    switch (def.format) {
      case "int64":
        doc.write(`if (${accessor} < -9223372036854775808n || ${accessor} > 9223372036854775807n) return INVALID;`);
        break;
      case "uint64":
        doc.write(`if (${accessor} < 0n || ${accessor} > 18446744073709551615n) return INVALID;`);
        break;
    }
  }
  return accessor;
}
function generateSymbolCheck(doc, accessor) {
  doc.write(`if (typeof ${accessor} !== "symbol") return INVALID;`);
  return accessor;
}
function generateUndefinedCheck(doc, accessor) {
  doc.write(`if (${accessor} !== undefined) return INVALID;`);
  return accessor;
}
function generateNullCheck(doc, accessor) {
  doc.write(`if (${accessor} !== null) return INVALID;`);
  return accessor;
}
function generateVoidCheck(doc, accessor) {
  doc.write(`if (${accessor} !== undefined) return INVALID;`);
  return accessor;
}
function generateNaNCheck(doc, accessor) {
  doc.write(`if (typeof ${accessor} !== "number" || !Number.isNaN(${accessor})) return INVALID;`);
  return accessor;
}
function generateDateCheck(doc, accessor) {
  doc.write(`if (!(${accessor} instanceof Date) || Number.isNaN(${accessor}.getTime())) return INVALID;`);
  return accessor;
}
function generateObjectCheck(doc, ctx, schema, accessor, buildsValue = true) {
  const def = schema._zod.def;

  // Check that input is a non-null, non-array object
  doc.write(`if (typeof ${accessor} !== "object" || ${accessor} === null || Array.isArray(${accessor})) return INVALID;`);
  const shape = def.shape;
  const keys = Object.keys(shape);
  const symbolKeys = Object.getOwnPropertySymbols(shape);
  // a symbol has no source literal, so it is hoisted as a constant; `keys` stays string-only where the emitted code uses `for...in`
  const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
  const keyExpr = k => typeof k === "symbol" ? addConstant(ctx, k) : util.esc(k);
  const propKey = k => typeof k === "symbol" ? `[${keyExpr(k)}]` : util.esc(k);
  const propShape = shape;

  // `__proto__` as an own shape key can't be expressed in an output object literal (the literal form sets the prototype instead of an own property).
  if (keys.includes("__proto__")) {
    throw new ZodCompileUnsupportedError('object shape key "__proto__"');
  }

  // Map from key to output accessor for that property
  const propOutputs = new Map();

  // Validate each property and collect output accessors
  for (const key of allKeys) {
    const propSchema = propShape[key];
    const kx = keyExpr(key);
    // Always cache the property read: the runtime reads input[key] exactly once, so a getter must not be re-read by checks or output assembly.
    const inputVar = newVar(ctx);
    doc.write(`const ${inputVar} = ${accessor}[${kx}];`);
    if (propSchema._zod.optin !== undefined) {
      // Any optin rung means the key may be omitted. The runtime runs the property anyway and ignores issues only when the key is genuinely absent, which is what makes exactOptional compositional.
      const outputVar = newVar(ctx);
      doc.write(`let ${outputVar} = (() => {`);
      doc.indented(d => {
        const outputAccessor = compileChild(d, ctx, propSchema, inputVar);
        d.write(`return ${outputAccessor};`);
      });
      doc.write(`})();`);
      if (propSchema._zod.optout === "optional") {
        doc.write(`if (${outputVar} === INVALID) {`);
        doc.indented(d => {
          d.write(`if (${kx} in ${accessor}) return INVALID;`);
          d.write(`${outputVar} = undefined;`);
        });
        doc.write(`}`);
      } else {
        doc.write(`if (${outputVar} === INVALID) return INVALID;`);
      }
      propOutputs.set(key, outputVar);
    } else {
      if (requiresPresenceCheck(propSchema)) {
        doc.write(`if (!(${kx} in ${accessor})) return INVALID;`);
      }

      // Generate check and get output accessor
      const outputAccessor = compileChild(doc, ctx, propSchema, inputVar, buildsValue);
      if (outputAccessor !== null) propOutputs.set(key, outputAccessor);
    }
  }

  // Handle catchall
  const catchall = def.catchall;
  let unknownKeysMode = "none";
  if (catchall) {
    var _catchall$_zod$def$ch;
    const catchallType = catchall._zod.def.type;
    if (catchallType === "never") {
      // Strict: one `for...in`, as the runtime does, so inherited enumerable keys count. An undeclared `__proto__` is reported here and excluded only from the output (#6221); an own-key count would wrongly reject a class instance.
      const condition = keys.map(k => `k !== ${util.esc(k)}`).join(" && ") || "true";
      doc.write(`for (const k in ${accessor}) {`);
      doc.indented(d => {
        d.write(`if (${condition}) return INVALID;`);
      });
      doc.write(`}`);
    } else if ((catchallType === "unknown" || catchallType === "any") && !((_catchall$_zod$def$ch = catchall._zod.def.checks) !== null && _catchall$_zod$def$ch !== void 0 && _catchall$_zod$def$ch.length)) {
      unknownKeysMode = "passthrough";
    } else {
      unknownKeysMode = "schema";
    }
  }
  // else: strip mode (no catchall) - unknown keys ignored, only include known keys

  // defaulted required outputs keep their keys even when undefined
  const outputVar = newVar(ctx);
  const hasConditionalKeys = allKeys.some(k => mayOmitUndefined(propShape[k]) || dropsWhenAbsent(propShape[k]));

  // Assert mode: every declared key is validated above, so the output literal and the unknown-key copy are pure waste. A `never` catchall already emitted its rejection loop; a schema catchall still has to validate the values it would otherwise have stored.
  if (!buildsValue) {
    if (unknownKeysMode === "schema") {
      const knownSet = keys.length > 0 ? addConstant(ctx, new Set(keys)) : null;
      doc.write(`for (const k in ${accessor}) {`);
      doc.indented(d => {
        d.write(`if (k === "__proto__") continue;`);
        if (knownSet) d.write(`if (${knownSet}.has(k)) continue;`);
        const valVar = newVar(ctx);
        d.write(`const ${valVar} = ${accessor}[k];`);
        compileChild(d, ctx, catchall, valVar, false);
      });
      doc.write(`}`);
    }
    return null;
  }
  if (!hasConditionalKeys) {
    const propLiterals = allKeys.map(k => `${propKey(k)}: ${propOutputs.get(k)}`).join(", ");
    doc.write(`const ${outputVar} = { ${propLiterals} };`);
  } else {
    doc.write(`const ${outputVar} = {};`);
    for (const k of allKeys) {
      const kx = keyExpr(k);
      const out = propOutputs.get(k);
      if (dropsWhenAbsent(propShape[k])) {
        doc.write(`if (${kx} in ${accessor}) ${outputVar}[${kx}] = ${out};`);
      } else if (mayOmitUndefined(propShape[k])) {
        doc.write(`if (${out} !== undefined || ${kx} in ${accessor}) ${outputVar}[${kx}] = ${out};`);
      } else {
        doc.write(`${outputVar}[${kx}] = ${out};`);
      }
    }
  }
  if (unknownKeysMode !== "none") {
    // Unknown keys are written directly into the output after shape keys — for...in (like the runtime) so inherited enumerables participate.
    const knownSet = keys.length > 0 ? addConstant(ctx, new Set(keys)) : null;
    doc.write(`for (const k in ${accessor}) {`);
    doc.indented(d => {
      // Skip __proto__: assigning obj["__proto__"] on a plain {} replaces the prototype via the setter rather than adding an own property. Mirrors the runtime catchall fix (#5898).
      d.write(`if (k === "__proto__") continue;`);
      if (knownSet) d.write(`if (${knownSet}.has(k)) continue;`);
      if (unknownKeysMode === "passthrough") {
        d.write(`${outputVar}[k] = ${accessor}[k];`);
      } else {
        const valVar = newVar(ctx);
        d.write(`const ${valVar} = ${accessor}[k];`);
        const catchallOut = compileChild(d, ctx, catchall, valVar);
        d.write(`${outputVar}[k] = ${catchallOut};`);
      }
    });
    doc.write(`}`);
  }
  return outputVar;
}
function generateOptionalCheck(doc, ctx, schema, accessor, buildsValue = true) {
  const def = schema._zod.def;
  if (isExactOptional(schema)) {
    return generateCheck(doc, ctx, def.innerType, accessor, buildsValue);
  }

  // Same question $ZodOptional asks: only the top rung of the optin ladder substitutes a value for an absent input, so only it is worth running on `undefined`. Every other rung leaves the value intact, which is the skip branch below.
  if (def.innerType._zod.optin === "defaulted") {
    const outputVar = newVar(ctx);
    const branchVar = newVar(ctx);
    doc.write(`let ${outputVar};`);
    doc.write(`if (${accessor} === undefined) {`);
    doc.indented(d => {
      d.write(`const ${branchVar} = (() => {`);
      d.indented(d2 => {
        const innerOutput = generateCheck(d2, ctx, def.innerType, accessor);
        d2.write(`return ${innerOutput};`);
      });
      d.write(`})();`);
      d.write(`if (${branchVar} !== INVALID) ${outputVar} = ${branchVar};`);
    });
    doc.write(`} else {`);
    doc.indented(d => {
      const innerOutput = generateCheck(d, ctx, def.innerType, accessor);
      d.write(`${outputVar} = ${innerOutput};`);
    });
    doc.write(`}`);
    return outputVar;
  }
  const outputVar = buildsValue ? newVar(ctx) : null;
  if (outputVar) doc.write(`let ${outputVar};`);
  doc.write(`if (${accessor} !== undefined) {`);
  doc.indented(d => {
    const innerOutput = generateCheck(d, ctx, def.innerType, accessor, buildsValue);
    if (outputVar && innerOutput !== null) d.write(`${outputVar} = ${innerOutput};`);
  });
  doc.write(`}`);
  return outputVar;
}
function isExactOptional(schema) {
  var _traits;
  return ((_traits = schema._zod.traits) === null || _traits === void 0 ? void 0 : _traits.has("$ZodExactOptional")) === true;
}

// A value-level fast path reads an absent key as `undefined`, so z.undefined(), z.any() and unions containing undefined would accept a missing property the runtime rejects.
function requiresPresenceCheck(schema) {
  return schema._zod.optin === undefined && fastPathAcceptsAbsence(schema);
}
function fastPathAcceptsAbsence(schema) {
  var _def$values, _values;
  // An island is handed `input[key]` and cannot tell absent from explicitly undefined, so report absence-accepting and let the object emit the presence guard (#6405).
  if (schema._zod.def.coerce) return true;
  const def = schema._zod.def;
  switch (def.type) {
    case "any":
    case "unknown":
    case "undefined":
    case "void":
    case "default":
    case "prefault":
    case "transform":
    case "custom":
    case "lazy":
      return true;
    case "string":
    case "number":
    case "boolean":
    case "bigint":
    case "symbol":
    case "null":
    case "never":
    case "nan":
    case "date":
    case "object":
    case "array":
    case "tuple":
    case "record":
    case "map":
    case "set":
    case "file":
    case "template_literal":
      return false;
    case "nonoptional":
      // Normally rejects an absent key, but not when something inside supplies a value for it: `.default(v).optional().nonoptional()` accepts absence and yields v. Defer to the inner — over-reporting here only costs a presence check, and a fast path that wrongly rejects still falls back to the runtime.
      return def.innerType ? fastPathAcceptsAbsence(def.innerType) : false;
    case "literal":
      return !!((_def$values = def.values) !== null && _def$values !== void 0 && _def$values.includes(undefined));
    case "enum":
      return !!((_values = schema._zod.values) !== null && _values !== void 0 && _values.has(undefined));
    case "optional":
    case "nullable":
    case "readonly":
    case "success":
      return def.innerType ? fastPathAcceptsAbsence(def.innerType) : true;
    case "catch":
      // catch always produces a value (inner may fail → catchValue substitutes), so it accepts an absent key regardless of inner.
      return true;
    case "union":
      return def.options ? def.options.some(fastPathAcceptsAbsence) : true;
    case "intersection":
      if (!def.left || !def.right) return true;
      return fastPathAcceptsAbsence(def.left) && fastPathAcceptsAbsence(def.right);
    case "pipe":
      return def.in ? fastPathAcceptsAbsence(def.in) : true;
    default:
      return true;
  }
}

/** The middle rung permits absence without supplying anything in its place, so an absent key contributes nothing — mirrors the leading gate in `handlePropertyResult`. */
function dropsWhenAbsent(schema) {
  return schema._zod.optin === "optional" && schema._zod.optout === "optional";
}
function mayOmitUndefined(schema) {
  return (schema._zod.optin !== "defaulted" || schema._zod.optout === "optional") && mayOutputUndefined(schema);
}

// whether a schema's success-path output can be undefined
function mayOutputUndefined(schema) {
  var _def$values2, _values2;
  const def = schema._zod.def;
  switch (def.type) {
    case "string":
    case "number":
    case "boolean":
    case "bigint":
    case "symbol":
    case "null":
    case "nan":
    case "date":
    case "object":
    case "array":
    case "tuple":
    case "record":
    case "map":
    case "set":
    case "file":
    case "template_literal":
    case "never":
    case "success":
      return false;
    case "literal":
      return !!((_def$values2 = def.values) !== null && _def$values2 !== void 0 && _def$values2.includes(undefined));
    case "enum":
      return !!((_values2 = schema._zod.values) !== null && _values2 !== void 0 && _values2.has(undefined));
    case "optional":
      return true;
    case "nullable":
    case "readonly":
    case "nonoptional":
      return def.innerType ? mayOutputUndefined(def.innerType) : true;
    case "union":
      return def.options ? def.options.some(mayOutputUndefined) : true;
    case "intersection":
      return !def.left || !def.right || mayOutputUndefined(def.left) || mayOutputUndefined(def.right);
    case "pipe":
      return def.out ? mayOutputUndefined(def.out) : true;
    default:
      // any/unknown/undefined/void/default/prefault/transform/custom/lazy/catch
      return true;
  }
}
function generateNullableCheck(doc, ctx, schema, accessor, buildsValue = true) {
  const def = schema._zod.def;
  const outputVar = buildsValue ? newVar(ctx) : null;
  if (outputVar) doc.write(`let ${outputVar} = null;`);
  doc.write(`if (${accessor} !== null) {`);
  doc.indented(d => {
    const innerOutput = generateCheck(d, ctx, def.innerType, accessor, buildsValue);
    if (outputVar && innerOutput !== null) d.write(`${outputVar} = ${innerOutput};`);
  });
  doc.write(`}`);
  return outputVar;
}
function generateSizeGate(doc, schema, size) {
  for (const [max, check] of util.sizeCaps(schema._zod.def.checks)) {
    doc.write(`if (${size} > ${numericOperand(max, check._zod.def.check)}) return INVALID;`);
  }
}
function generateArrayCheck(doc, ctx, schema, accessor, buildsValue = true) {
  const def = schema._zod.def;
  doc.write(`if (!Array.isArray(${accessor})) return INVALID;`);
  generateSizeGate(doc, schema, `${accessor}.length`);

  // Build a new array with validated/transformed elements.
  const outputVar = buildsValue ? newVar(ctx) : null;
  const iVar = newVar(ctx);
  const elemVar = newVar(ctx);
  if (outputVar) doc.write(`const ${outputVar} = new Array(${accessor}.length);`);
  doc.write(`for (let ${iVar} = 0; ${iVar} < ${accessor}.length; ${iVar}++) {`);
  doc.indented(d => {
    d.write(`const ${elemVar} = ${accessor}[${iVar}];`);
    const elemOutput = compileChild(d, ctx, def.element, elemVar, buildsValue);
    if (outputVar && elemOutput !== null) d.write(`${outputVar}[${iVar}] = ${elemOutput};`);
  });
  doc.write(`}`);
  return outputVar;
}
function generateLiteralCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  const values = def.values;

  // Anything but a single value goes through Set.has: multi-value so every value participates, empty so nothing does — values[0] would be undefined and compile to an `!== undefined` check that accepts it. Single-value stays inlined for speed.
  if (values.length !== 1) {
    const literalSet = addConstant(ctx, new Set(values));
    doc.write(`if (!${literalSet}.has(${accessor})) return INVALID;`);
    return accessor;
  }
  const value = values[0];
  // `$ZodLiteral` matches with `values.has`, i.e. SameValueZero, so NaN matches itself. `x !== NaN` is true for every input, which would reject everything — hand it to the same Set form the multi-value path uses.
  if (typeof value === "number" && Number.isNaN(value)) {
    const literalSet = addConstant(ctx, new Set(values));
    doc.write(`if (!${literalSet}.has(${accessor})) return INVALID;`);
    return accessor;
  }
  if (typeof value === "string") {
    doc.write(`if (${accessor} !== ${util.esc(value)}) return INVALID;`);
  } else if (typeof value === "number" || typeof value === "boolean") {
    doc.write(`if (${accessor} !== ${value}) return INVALID;`);
  } else if (value === null) {
    doc.write(`if (${accessor} !== null) return INVALID;`);
  } else if (value === undefined) {
    doc.write(`if (${accessor} !== undefined) return INVALID;`);
  } else if (typeof value === "bigint") {
    doc.write(`if (${accessor} !== ${value}n) return INVALID;`);
  } else {
    throw new ZodCompileUnsupportedError(`literal type ${typeof value}`);
  }
  return accessor;
}
function generateEnumCheck(doc, ctx, schema, accessor) {
  const values = schema._zod.values;
  // z.partialRecord and friends clear `_zod.values`, leaving no set to test membership against. Throw rather than emit INVALID so a union falls back whole instead of counting a false rejection.
  if (!values) {
    throw new ZodCompileUnsupportedError("enum schema without enumerated values");
  }
  const enumSet = addConstant(ctx, values);
  doc.write(`if (!${enumSet}.has(${accessor})) return INVALID;`);
  return accessor;
}
function generateWrapperCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  return generateCheck(doc, ctx, def.innerType, accessor);
}
function generateDefaultCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;

  // `defaultValue` is an accessor on schemas built through the classic/mini
  // factories and a plain data property on ones rebuilt programmatically
  // (deepPartial and friends). Read it off the def either way — taking only
  // `descriptor.get` silently dropped the default for the second kind, so
  // `.default(v)` compiled to `undefined` instead of `v`.
  const descriptor = Object.getOwnPropertyDescriptor(schema._zod.def, "defaultValue");
  const defaultGetter = descriptor ? () => schema._zod.def.defaultValue : undefined;

  // prefault differs from default: undefined-input is first replaced with the prefault value, then run through the inner schema.
  if (schema._zod.def.type === "prefault") {
    if (!defaultGetter) {
      return generateCheck(doc, ctx, def.innerType, accessor);
    }
    const defaultFn = addConstant(ctx, defaultGetter);
    const inputVar = newVar(ctx);
    doc.write(`let ${inputVar} = ${accessor};`);
    doc.write(`if (${accessor} === undefined) ${inputVar} = ${defaultFn}();`);
    return generateCheck(doc, ctx, def.innerType, inputVar);
  }
  const outputVar = newVar(ctx);

  // Default allows undefined (replaces with default value), otherwise validates inner type
  if (defaultGetter) {
    const defaultFn = addConstant(ctx, defaultGetter);
    const cloneFn = addConstant(ctx, util.shallowClone);
    doc.write(`let ${outputVar};`);
    doc.write(`if (${accessor} === undefined) {`);
    doc.indented(d => {
      // Shallow-clone the default so callers can mutate the result without affecting subsequent parses (#5855 — also covers Map/Set).
      d.write(`${outputVar} = ${cloneFn}(${defaultFn}());`);
    });
    doc.write(`} else {`);
    doc.indented(d => {
      const innerOutput = generateCheck(d, ctx, def.innerType, accessor);
      d.write(`${outputVar} = ${innerOutput} === undefined ? ${cloneFn}(${defaultFn}()) : ${innerOutput};`);
    });
    doc.write(`}`);
  } else {
    doc.write(`let ${outputVar};`);
    doc.write(`if (${accessor} !== undefined) {`);
    doc.indented(d => {
      const innerOutput = generateCheck(d, ctx, def.innerType, accessor);
      d.write(`${outputVar} = ${innerOutput};`);
    });
    doc.write(`}`);
  }
  return outputVar;
}
function generateNonOptionalCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  // The runtime inspects what the inner produced, not what it was given: a catch can turn a defined input into undefined, a default an absent one into a value.
  const innerOutput = generateCheck(doc, ctx, def.innerType, accessor);
  const outputVar = newVar(ctx);
  doc.write(`const ${outputVar} = ${innerOutput};`);
  doc.write(`if (${outputVar} === undefined) return INVALID;`);
  return outputVar;
}
function generateTupleCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  const items = def.items;
  const rest = def.rest;
  doc.write(`if (!Array.isArray(${accessor})) return INVALID;`);

  // Mirror the runtime's getTupleOptStart: find the first index where every subsequent slot accepts `undefined` (i.e. is optional on input). Anything shorter than this is too_small; trailing absent slots are legal.
  const optinStart = getTupleOptStart(items, "optin");
  const optoutStart = getTupleOptStart(items, "optout");

  // Length bounds
  if (rest) {
    // With rest: minimum length is the last required input slot
    doc.write(`if (${accessor}.length < ${optinStart}) return INVALID;`);
  } else {
    // No rest: input must be in [optinStart, items.length]
    doc.write(`if (${accessor}.length < ${optinStart} || ${accessor}.length > ${items.length}) return INVALID;`);
  }

  // Build the output in assignment order so absent optional-output tail slots can truncate while default/prefault slots still fill missing positions.
  const outputVar = newVar(ctx);
  doc.write(`const ${outputVar} = [];`);

  // Validate and collect each fixed item
  for (let i = 0; i < items.length; i++) {
    const itemSchema = items[i];
    if (i >= optoutStart) {
      doc.write(`if (${outputVar}.length === ${i}) {`);
      doc.indented(d => {
        d.write(`if (${i} < ${accessor}.length) {`);
        d.indented(d2 => {
          const elemVar = newVar(ctx);
          d2.write(`const ${elemVar} = ${accessor}[${i}];`);
          const elemOutput = compileChild(d2, ctx, itemSchema, elemVar);
          d2.write(`${outputVar}[${i}] = ${elemOutput};`);
        });
        d.write(`} else {`);
        d.indented(d2 => {
          // Middle rung: absence supplies nothing in its place, so truncate rather than running the item on `undefined` and keeping what it invents. Mirrors the leading gate in `handleTupleResults`.
          if (dropsWhenAbsent(itemSchema)) {
            d2.write(`${outputVar}.length = ${i};`);
            return;
          }
          const elemVar = newVar(ctx);
          const branchVar = newVar(ctx);
          d2.write(`const ${elemVar} = undefined;`);
          d2.write(`const ${branchVar} = (() => {`);
          d2.indented(d3 => {
            const elemOutput = compileChild(d3, ctx, itemSchema, elemVar);
            d3.write(`return ${elemOutput};`);
          });
          d2.write(`})();`);
          d2.write(`if (${branchVar} === INVALID || ${branchVar} === undefined) ${outputVar}.length = ${i};`);
          d2.write(`else ${outputVar}[${i}] = ${branchVar};`);
        });
        d.write(`}`);
      });
      doc.write(`}`);
    } else {
      const elemVar = newVar(ctx);
      doc.write(`const ${elemVar} = ${accessor}[${i}];`);
      const elemOutput = compileChild(doc, ctx, itemSchema, elemVar);
      doc.write(`${outputVar}[${i}] = ${elemOutput};`);
    }
  }

  // Validate and collect rest elements if present
  if (rest) {
    const iVar = newVar(ctx);
    const elemVar = newVar(ctx);
    doc.write(`for (let ${iVar} = ${items.length}; ${iVar} < ${accessor}.length; ${iVar}++) {`);
    doc.indented(d => {
      d.write(`const ${elemVar} = ${accessor}[${iVar}];`);
      const elemOutput = compileChild(d, ctx, rest, elemVar);
      d.write(`${outputVar}[${iVar}] = ${elemOutput};`);
    });
    doc.write(`}`);
  }
  return outputVar;
}
function getTupleOptStart(items, key) {
  for (let i = items.length - 1; i >= 0; i--) {
    // Mirrors the runtime: optin is a three-rung ladder so any rung above `undefined` permits an absent slot; optout stays two-valued.
    const omittable = key === "optin" ? items[i]._zod.optin !== undefined : items[i]._zod.optout === "optional";
    if (!omittable) return i + 1;
  }
  return 0;
}
function generateUnionCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  const options = def.options;
  if (def.discriminator) {
    return generateDiscriminatedUnionCheck(doc, ctx, def, accessor);
  }

  // z.xor requires *exactly one* option to match. Match-counting in the fast path is only sound if every branch is exactly as strict as the runtime — any falsely-rejecting branch silently turns a multi-match rejection into an accept. Force the runtime for this rare combinator.
  if (def.inclusive === false) {
    throw new ZodCompileUnsupportedError("exclusive unions (z.xor)");
  }
  if (options.length === 0) {
    doc.write("return INVALID;");
    return accessor;
  }
  if (options.length === 1) {
    return generateCheck(doc, ctx, options[0], accessor);
  }

  // Check if all options are bare literals - use Set optimization. A literal option carrying checks (e.g. .refine) must take the general path or the Set would accept values its checks reject.
  const allLiterals = options.every(opt => {
    var _opt$_zod$def$checks;
    return opt._zod.def.type === "literal" && !((_opt$_zod$def$checks = opt._zod.def.checks) !== null && _opt$_zod$def$checks !== void 0 && _opt$_zod$def$checks.length);
  });
  if (allLiterals) {
    const values = new Set(options.flatMap(opt => opt._zod.def.values));
    const valuesConst = addConstant(ctx, values);
    doc.write(`if (!${valuesConst}.has(${accessor})) return INVALID;`);
    return accessor;
  }

  // General case: try each option until one succeeds Use IIFEs that return the output or INVALID
  const outputVar = newVar(ctx);
  doc.write(`let ${outputVar};`);
  for (let i = 0; i < options.length; i++) {
    const opt = options[i];
    if (i === 0) {
      doc.write(`${outputVar} = (() => {`);
    } else {
      doc.write(`if (${outputVar} === INVALID) ${outputVar} = (() => {`);
    }
    doc.indented(d => {
      // Generate check inside IIFE - returns INVALID on failure
      const branchOutput = generateCheck(d, ctx, opt, accessor);
      d.write(`return ${branchOutput};`);
    });
    doc.write(`})();`);
  }
  doc.write(`if (${outputVar} === INVALID) return INVALID;`);
  return outputVar;
}
function generateDiscriminatedUnionCheck(doc, ctx, def, accessor) {
  if (def.unionFallback) {
    throw new ZodCompileUnsupportedError("discriminated union with unionFallback");
  }
  if (def.options.length === 0) {
    doc.write("return INVALID;");
    return accessor;
  }
  const discVar = newVar(ctx);
  const outputVar = newVar(ctx);
  doc.write(`const ${discVar} = ${accessor}?.[${util.esc(def.discriminator)}];`);
  doc.write(`let ${outputVar};`);
  let firstBranch = true;
  const claimed = new Set();
  for (const option of def.options) {
    var _option$_zod$propValu;
    const values = (_option$_zod$propValu = option._zod.propValues) === null || _option$_zod$propValu === void 0 ? void 0 : _option$_zod$propValu[def.discriminator];
    if (!values || values.size === 0) {
      throw new ZodCompileUnsupportedError("discriminated union option without static discriminator values");
    }

    // let the interpreter handle collisions instead of compiling first-match dispatch
    for (const value of values) {
      if (claimed.has(value)) {
        throw new ZodCompileUnsupportedError(`duplicate discriminator value ${String(value)}`);
      }
      claimed.add(value);
    }
    const conditions = Array.from(values, value => literalEquality(ctx, discVar, value));
    const prefix = firstBranch ? "if" : "else if";
    doc.write(`${prefix} (${conditions.join(" || ")}) {`);
    doc.indented(d => {
      const branchOutput = generateCheck(d, ctx, option, accessor);
      d.write(`${outputVar} = ${branchOutput};`);
    });
    doc.write(`}`);
    firstBranch = false;
  }
  doc.write(`else { return INVALID; }`);
  return outputVar;
}
function literalEquality(ctx, accessor, value) {
  if (typeof value === "string") return `${accessor} === ${util.esc(value)}`;
  if (typeof value === "number") {
    if (Number.isNaN(value)) return `Number.isNaN(${accessor})`;
    return `${accessor} === ${value}`;
  }
  if (typeof value === "boolean") return `${accessor} === ${value}`;
  if (value === null) return `${accessor} === null`;
  if (value === undefined) return `${accessor} === undefined`;
  if (typeof value === "bigint") return `${accessor} === ${value}n`;
  if (typeof value === "symbol") {
    const symbolConst = addConstant(ctx, value);
    return `${accessor} === ${symbolConst}`;
  }
  throw new ZodCompileUnsupportedError(`literal discriminator value ${String(value)}`);
}
function generateIntersectionCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  // An unmergeable merge, and a child failing before the merge is even reached, both return INVALID for a case the interpreter answers with a throw.
  ctx.definite = false;
  const leftOutput = compileChild(doc, ctx, def.left, accessor);
  const rightOutput = compileChild(doc, ctx, def.right, accessor);

  // Hoist the runtime merge helper so recursive object/array merge semantics stay in one place. If the merge is invalid, return INVALID and let the runtime fallback construct canonical errors.
  const mergeConst = addConstant(ctx, _schemas.mergeValues);
  const mergedVar = newVar(ctx);
  doc.write(`const ${mergedVar} = ${mergeConst}(${leftOutput}, ${rightOutput});`);
  doc.write(`if (!${mergedVar}.valid) return INVALID;`);
  return `${mergedVar}.data`;
}
function generateRecordCheck(doc, ctx, schema, accessor) {
  var _keyDef$checks$length, _keyDef$checks;
  const def = schema._zod.def;

  // Use util.isPlainObject (rejects Date, Map, Set, class instances, etc.) to match runtime behavior. Hoisted call instead of inline so this stays a single source of truth with the runtime parser.
  const isPlainObjectConst = addConstant(ctx, util.isPlainObject);
  doc.write(`if (!${isPlainObjectConst}(${accessor})) return INVALID;`);
  const outputVar = newVar(ctx);
  const kVar = newVar(ctx);
  const valVar = newVar(ctx);
  doc.write(`const ${outputVar} = {};`);

  // Exhaustive record. The runtime gates this on `values && !def.partial`, since z.partialRecord keeps its value set but makes every key optional; a loose record passes unrecognized keys through, which the per-key scan cannot express.
  const recordDef = def;
  const keyValues = recordDef.partial ? undefined : def.keyType._zod.values;
  if (keyValues) {
    const inputKeys = [];
    for (const key of keyValues) {
      if (!(typeof key === "string" || typeof key === "number" || typeof key === "symbol")) {
        throw new ZodCompileUnsupportedError(`record key value ${String(key)}`);
      }
      const inputKey = typeof key === "number" ? key.toString() : key;
      if (inputKey === "__proto__") {
        // `out["__proto__"] = v` would hit the prototype setter on the output.
        throw new ZodCompileUnsupportedError('record key "__proto__"');
      }
      inputKeys.push(inputKey);
      const keyConst = addConstant(ctx, key);
      const outKey = generateCheck(doc, ctx, def.keyType, keyConst);
      // Read the property once. Passing the raw expression let compileChild validate one read while the output write performed a second, so a getter could hand back a value nothing had checked.
      const valueVar = newVar(ctx);
      doc.write(`const ${valueVar} = ${accessor}[${literalPropertyKey(ctx, inputKey)}];`);
      const valOutput = compileChild(doc, ctx, def.valueType, valueVar);
      doc.write(`${outputVar}[${outKey}] = ${valOutput};`);
    }

    // `mode: "loose"` changes only what happens to unrecognized keys, so it belongs here rather than the per-present-key scan. Passing them through matches the runtime, which skips `__proto__`.
    const knownKeysConst = addConstant(ctx, new Set(inputKeys));
    doc.write(`for (const ${kVar} in ${accessor}) {`);
    doc.indented(d => {
      d.write(`if (${knownKeysConst}.has(${kVar})) continue;`);
      if (recordDef.mode === "loose") {
        d.write(`if (${kVar} !== "__proto__") ${outputVar}[${kVar}] = ${accessor}[${kVar}];`);
      } else {
        d.write(`return INVALID;`);
      }
    });
    doc.write(`}`);
    return outputVar;
  }

  // The bare-string shortcut below only tests `typeof key === "string"`, so it
  // is correct exclusively for a `z.string()` carrying nothing else. A string
  // *format* lives on the def rather than in `checks` — `z.record(z.email(), …)`
  // reads as a plain string here — and coercion rewrites the key, so both have
  // to take the general path or the shortcut accepts keys the runtime rejects.
  const keyDef = def.keyType._zod.def;
  const keyIsBareString = keyDef.type === "string" && keyDef.format === undefined && !keyDef.coerce && ((_keyDef$checks$length = (_keyDef$checks = keyDef.checks) === null || _keyDef$checks === void 0 ? void 0 : _keyDef$checks.length) !== null && _keyDef$checks$length !== void 0 ? _keyDef$checks$length : 0) === 0;
  if (!keyIsBareString) {
    // A key schema with no value set is a constraint every key must satisfy
    // (`z.email()`, `z.string().min(3)`, `z.number()`, a template literal).
    // The runtime runs it against each own enumerable key and writes the value
    // under the key it produced, so compile it once and call it per key.
    const isLoose = def.mode === "loose";
    // the key compiles in its own context, so carry its verdict out: a key schema that can answer INVALID undecidably makes this validator undecidable too
    const keyFn = compileFn(def.keyType);
    if (keyFn.definite === false) ctx.definite = false;
    const keyFast = addConstant(ctx, keyFn);
    const numericConst = addConstant(ctx, regexes.number);
    const outKeyVar = newVar(ctx);

    // the body runs once per string key and once per symbol key, since a key schema can accept symbols
    emitOwnKeys(doc, ctx, accessor, kVar, d => {
      d.write(`let ${outKeyVar} = ${keyFast}(${kVar});`);
      // Numeric-string retry, mirroring the runtime: a key the schema rejects as a string is tried again as a number, so z.record(z.number(), …) matches the numeric keys JavaScript stringified on the way in.
      d.write(`if (${outKeyVar} === INVALID && typeof ${kVar} === "string" && ${numericConst}.test(${kVar})) ${outKeyVar} = ${keyFast}(Number(${kVar}));`);
      if (isLoose) {
        // A loose record keeps a key its schema rejects, copying the value across unvalidated rather than failing the parse.
        d.write(`if (${outKeyVar} === INVALID) { ${outputVar}[${kVar}] = ${accessor}[${kVar}]; continue; }`);
      } else {
        d.write(`if (${outKeyVar} === INVALID) return INVALID;`);
      }
      // The guard above tested the input key, but the schema can normalize an ordinary key into __proto__; re-check the one actually written under.
      d.write(`if (${outKeyVar} === "__proto__") continue;`);
      // Read once: the raw expression would be evaluated again by the output write below, so an accessor could return an unvalidated second value.
      const valueVar = newVar(ctx);
      d.write(`const ${valueVar} = ${accessor}[${kVar}];`);
      const valOutput = compileChild(d, ctx, def.valueType, valueVar);
      d.write(`${outputVar}[${outKeyVar}] = ${valOutput};`);
    });
    return outputVar;
  }

  // Plain z.string() keys: every own enumerable string key's value is validated, and an own enumerable symbol key fails the string key schema, as it does in the runtime's Reflect.ownKeys walk.
  emitOwnKeys(doc, ctx, accessor, kVar, d => {
    d.write(`const ${valVar} = ${accessor}[${kVar}];`);
    const valOutput = compileChild(d, ctx, def.valueType, valVar);
    d.write(`${outputVar}[${kVar}] = ${valOutput};`);
  }, `return INVALID;`);
  return outputVar;
}

// Walks the own enumerable keys of a plain object in Reflect.ownKeys order — strings from getOwnPropertyNames, then symbols — instead of Reflect.ownKeys, whose accumulator made that walk 3–6x the cost of the loop it fed. Both snapshots are taken before any value is read and every key is rechecked with propertyIsEnumerable when visited, exactly the runtime's walk, so a getter that adds, deletes, hides or reveals a key mid-walk sees the runtime's verdict; for-in and Object.keys were no faster and each lost a case (for-in enumerates the prototype chain after the own keys, Object.keys drops a key that is non-enumerable at snapshot time). `body` is written once for the string loop and once for the symbol loop unless `onSymbol` replaces the latter.
function emitOwnKeys(doc, ctx, accessor, kVar, body, onSymbol) {
  const propIsEnumerableConst = addConstant(ctx, Object.prototype.propertyIsEnumerable);
  const symsVar = newVar(ctx);
  const keysVar = newVar(ctx);
  const iVar = newVar(ctx);
  doc.write(`const ${symsVar} = Object.getOwnPropertySymbols(${accessor});`);
  doc.write(`const ${keysVar} = Object.getOwnPropertyNames(${accessor});`);
  doc.write(`for (let ${iVar} = 0; ${iVar} < ${keysVar}.length; ${iVar}++) {`);
  doc.indented(d => {
    d.write(`const ${kVar} = ${keysVar}[${iVar}];`);
    d.write(`if (${kVar} === "__proto__" || !${propIsEnumerableConst}.call(${accessor}, ${kVar})) continue;`);
    body(d);
  });
  doc.write(`}`);
  doc.write(`for (let ${iVar} = 0; ${iVar} < ${symsVar}.length; ${iVar}++) {`);
  doc.indented(d => {
    d.write(`const ${kVar} = ${symsVar}[${iVar}];`);
    d.write(`if (!${propIsEnumerableConst}.call(${accessor}, ${kVar})) continue;`);
    if (onSymbol) d.write(onSymbol);else body(d);
  });
  doc.write(`}`);
}
function literalPropertyKey(ctx, key) {
  if (typeof key === "string") return util.esc(key);
  return addConstant(ctx, key);
}
function generateMapCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  doc.write(`if (!(${accessor} instanceof Map)) return INVALID;`);
  generateSizeGate(doc, schema, `${accessor}.size`);
  const outputVar = newVar(ctx);
  const kVar = newVar(ctx);
  const valVar = newVar(ctx);
  doc.write(`const ${outputVar} = new Map();`);
  doc.write(`for (const [${kVar}, ${valVar}] of ${accessor}) {`);
  doc.indented(d => {
    const keyOutput = generateCheck(d, ctx, def.keyType, kVar);
    const valOutput = generateCheck(d, ctx, def.valueType, valVar);
    d.write(`${outputVar}.set(${keyOutput}, ${valOutput});`);
  });
  doc.write(`}`);
  return outputVar;
}
function generateSetCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  doc.write(`if (!(${accessor} instanceof Set)) return INVALID;`);
  generateSizeGate(doc, schema, `${accessor}.size`);
  const outputVar = newVar(ctx);
  const valVar = newVar(ctx);
  doc.write(`const ${outputVar} = new Set();`);
  doc.write(`for (const ${valVar} of ${accessor}) {`);
  doc.indented(d => {
    const valOutput = generateCheck(d, ctx, def.valueType, valVar);
    d.write(`${outputVar}.add(${valOutput});`);
  });
  doc.write(`}`);
  return outputVar;
}
function generateFileCheck(doc, accessor) {
  // Runtime $ZodFile is a bare `instanceof File`, including the implicit global lookup. The previous duck-typed fallback accepted arbitrary {name, size} objects in File-less environments — behavior the runtime never had.
  doc.write(`if (!(${accessor} instanceof File)) return INVALID;`);
  return accessor;
}
function generateTemplateLiteralCheck(doc, ctx, schema, accessor) {
  doc.write(`if (typeof ${accessor} !== "string") return INVALID;`);

  // Template literal schemas have a pre-computed pattern in _zod.pattern
  const pattern = schema._zod.pattern;
  if (pattern) {
    const patternConst = addConstant(ctx, pattern);
    doc.write(`${patternConst}.lastIndex = 0;`);
    doc.write(`if (!${patternConst}.test(${accessor})) return INVALID;`);
  }
  return accessor;
}
function generateLazyCheck(doc, ctx, schema, accessor) {
  // For lazy schemas, we use a cached parser that falls back to runtime Zod parsing This handles recursive schemas correctly by avoiding infinite compilation loops
  const def = schema._zod.def;
  const getterConst = addUserConstant(ctx, def.getter);
  const cacheConst = addConstant(ctx, {
    parser: null
  });
  doc.write(`if (!${cacheConst}.parser) {`);
  doc.indented(d => {
    d.write(`const inner = ${getterConst}();`);
    d.write(`${cacheConst}.parser = function(input) {`);
    d.indented(d2 => {
      // Use runtime Zod parsing - this correctly handles recursive schemas Pass an empty ctx like runtimeRun does — runtime parsers read ctx.skipChecks/ctx.direction unconditionally and crash on undefined.
      d2.write(`const result = inner._zod.run({ value: input, issues: [] }, {});`);
      d2.write(`return result.issues.length === 0 ? result.value : INVALID;`);
    });
    d.write(`};`);
  });
  doc.write(`}`);
  const outputVar = newVar(ctx);
  doc.write(`const ${outputVar} = ${cacheConst}.parser(${accessor});`);
  doc.write(`if (${outputVar} === INVALID) return INVALID;`);
  return outputVar;
}
function generatePipeCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;

  // Validate input type first
  const inputOutput = generateCheck(doc, ctx, def.in, accessor);
  if (def.transform) {
    // Apply transform and validate output. The transform may read its second `payload` argument (codec transforms like z.stringbool() push issues there) so wrap the call in a helper that spoofs a payload. Pushed issues signal INVALID and the wrapper falls back to the runtime, and a plain function handing back a promise answers INVALID too — union parity, but not a decidable rejection at the top level.
    if (isAsyncFunction(def.transform)) {
      throw new ZodCompileAsyncError("z.compile: async transforms in pipes are not supported");
    }
    const transformFn = def.transform;
    const helperFn = value => {
      // `addIssue` has to be here: a transform reporting through it is reporting, not failing. Without it the call threw a TypeError that the old catch swallowed into a fallback, so every ctx.addIssue transform quietly lost its fast path and the real error was never visible.
      const fakePayload = {
        value,
        issues: [],
        addIssue: pushIssue
      };
      // A throw is deliberately not caught. The interpreter lets one propagate out of the whole parse; swallowing it into INVALID turned a thrown error into a merely-rejected union branch, so a later branch answered instead.
      const result = transformFn(value, fakePayload);
      if (result instanceof Promise) return INVALID;
      return fakePayload.issues.length === 0 ? result : INVALID;
    };
    const helperConst = addUserConstant(ctx, helperFn);
    const transformedVar = newVar(ctx);
    doc.write(`const ${transformedVar} = ${helperConst}(${inputOutput});`);
    doc.write(`if (${transformedVar} === INVALID) return INVALID;`);
    return generateCheck(doc, ctx, def.out, transformedVar);
  } else {
    // No transform - validate output type on same value
    return generateCheck(doc, ctx, def.out, inputOutput);
  }
}
function isAsyncFunction(fn) {
  return typeof fn === "function" && (fn.constructor.name === "AsyncFunction" || fn[Symbol.toStringTag] === "AsyncFunction");
}
function generateCustomCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  if (def.fn) {
    // Check for async function
    if (isAsyncFunction(def.fn)) {
      throw new ZodCompileAsyncError("z.compile: async custom predicates are not supported");
    }
    // Custom schema with a predicate function (e.g. z.instanceof). `isAsyncFunction` above is syntactic, so a plain function returning a promise reaches here, and a promise is truthy — it would read as a pass where the interpreter throws.
    const fnConst = addUserConstant(ctx, def.fn);
    const throwAsyncConst = addConstant(ctx, throwAsync);
    const resVar = newVar(ctx);
    doc.write(`const ${resVar} = ${fnConst}(${accessor});`);
    doc.write(`if (${resVar} instanceof Promise) ${throwAsyncConst}();`);
    doc.write(`if (!${resVar}) return INVALID;`);
  } else {
    throw new ZodCompileUnsupportedError("custom schema without a predicate function");
  }
  return accessor;
}

// Runtime helper for a compiled `catch`: runs the inner schema once and returns its value when it succeeded. Anything else — a failure the catch would handle, or an async inner — returns INVALID so the interpreter takes over.
function runtimeCatch(innerSchema, catchValue, value) {
  const result = innerSchema._zod.run({
    value,
    issues: []
  }, {});
  if (result && typeof result.then === "function") return INVALID;
  const r = result;
  if (r.issues.length === 0) return r.value;
  // Only reached for a catch value that ignores the parse context — codegen refuses the rest — so there are no issues to finalize and nothing here needs the caller's error map.
  return catchValue();
}
function generateCatchCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;

  // An untagged catchValue is a user callback, and one reading `ctx.error` needs the caller's per-parse error map. Catch *succeeds*, so a wrong message there is unobservable — refuse at codegen, and not islandable either, since `runtimeRun` has no context to hand it.
  if (!def.catchValue[util.CONSTANT_CATCH]) {
    throw new ZodCompileUnsupportedError("catch with a callback (only a constant catch value compiles)", false);
  }
  const outputVar = newVar(ctx);
  doc.write(`let ${outputVar} = (() => {`);
  doc.indented(d => {
    const innerOut = compileChild(d, ctx, def.innerType, accessor);
    d.write(`return ${innerOut};`);
  });
  doc.write(`})();`);
  const innerConst = addConstant(ctx, def.innerType);
  const catchConst = addUserConstant(ctx, def.catchValue);
  const catchHelperConst = addConstant(ctx, runtimeCatch);
  doc.write(`if (${outputVar} === INVALID) {`);
  doc.indented(d => {
    d.write(`${outputVar} = ${catchHelperConst}(${innerConst}, ${catchConst}, ${accessor});`);
    d.write(`if (${outputVar} === INVALID) return INVALID;`);
  });
  doc.write(`}`);
  return outputVar;
}
function generateTransformCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  if (def.transform) {
    // Check for async transform
    if (isAsyncFunction(def.transform)) {
      throw new ZodCompileAsyncError("z.compile: async transforms are not supported");
    }

    // Create a helper that runs the transform and returns the result or INVALID on error
    const transformFn = def.transform;
    const helperFn = value => {
      const fakePayload = {
        value,
        issues: [],
        addIssue: pushIssue
      };
      // As in the pipe helper: a throw propagates, because the interpreter lets it out of the whole parse rather than treating it as a failed branch.
      const result = transformFn(value, fakePayload);
      if (result instanceof Promise) return INVALID;
      return fakePayload.issues.length === 0 ? result : INVALID;
    };
    const helperConst = addUserConstant(ctx, helperFn);
    const outputVar = newVar(ctx);
    doc.write(`const ${outputVar} = ${helperConst}(${accessor});`);
    doc.write(`if (${outputVar} === INVALID) return INVALID;`);
    return outputVar;
  }
  return accessor;
}

},
"zod/core/core.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.$brand = exports.$ZodEncodeError = exports.$ZodAsyncError = void 0;
exports.$constructor = $constructor;
exports.NEVER = void 0;
exports.config = config;
exports.globalConfig = void 0;
var _util = require("./util.js");
var _ref, _ref$__zod_globalConf;
//////////////////////////////   CONSTRUCTORS   ///////////////////////////////////////

/** A special constant with type `never` */
const NEVER = exports.NEVER = /*@__PURE__*/Object.freeze({
  status: "aborted"
});

/* Shared descriptor for installing `_zod`; defineProperty reads it
 * synchronously, so reusing one object avoids a per-instance allocation. */
const _zodDesc = {
  value: undefined,
  enumerable: false
};

// null where suppressing the capture would be unrecoverable: `parse()` puts the frames back with `captureStackTrace`, so without it the throw would lose its stack. also latched to null once `stackTraceLimit` proves unassignable, which a realm can do at any point by hardening Error
let _E = "captureStackTrace" in Error ? Error : null;

// v8 captures a stack trace inside the Error constructor, which dominates a failed parse; costs only the frames, and parse() restores those. the constructor must RUN: Object.create is cheaper and passes instanceof, but Error.isError and util.types.isNativeError check an internal slot
function newError(Definition) {
  const E = _E;
  if (E) {
    const saved = E.stackTraceLimit;
    if (typeof saved === "number") {
      try {
        E.stackTraceLimit = 0;
      } catch {
        _E = null;
        return new Definition();
      }
      try {
        return new Definition();
      } finally {
        E.stackTraceLimit = saved;
      }
    }
  }
  return new Definition();
}
/*@__NO_SIDE_EFFECTS__*/function $constructor(name, initializer, /** This trait's members, installed once on every prototype that composes it. They cannot be declared in the initializer above: that runs per instance, and the prototype is shared. */
proto, params) {
  var _params$Parent;
  // Prototype for this constructor's `_zod` internals. Lazily-derived fields (`values`, `pattern`, `optin`, …) install here once rather than as an accessor on every instance.
  const zodProto = {};

  // Assigning the fields in the constructor body is what gives instances in-object slots; building the object literally and reparenting it costs a second allocation and a generic property copy.
  function Internals(def) {
    this.def = def;
    this.constr = _;
    this.traits = new Set();
  }
  Internals.prototype = zodProto;
  const protoMembers = proto;
  // One trait's members land on every prototype whose chain composes it, so the answer is per prototype rather than per trait.
  const initialized = protoMembers && new WeakSet();
  function init(inst, def) {
    if (!inst._zod) {
      _zodDesc.value = new Internals(def);
      try {
        Object.defineProperty(inst, "_zod", _zodDesc);
      } finally {
        // Cleared even on throw, so the shared descriptor never leaks one instance's internals into the next.
        _zodDesc.value = undefined;
      }
    } else if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    if (initialized) {
      // `super(def)` from a user subclass gives `this` a prototype the subclass owns, and installing there would overwrite whatever the subclass declared. `constr` built the instance, so its prototype is the one below the subclass's that should carry the members. A receiver whose chain never reaches that prototype installs on its own, which for a plain object handed straight to `init` means `Object.prototype` — unchanged from before.
      const own = Object.getPrototypeOf(inst);
      const ctorProto = inst._zod.constr.prototype;
      let up = own;
      while (up && up !== ctorProto) up = Object.getPrototypeOf(up);
      const target = up !== null && up !== void 0 ? up : own;
      if (!initialized.has(target)) {
        initialized.add(target);
        (0, _util.members)(target, protoMembers);
      }
    }

    // support prototype modifications; for-in avoids the array allocation of Object.keys on the (usually empty) prototype
    const proto = _.prototype;
    for (const k in proto) {
      if (!Object.prototype.hasOwnProperty.call(proto, k)) continue;
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }

  // doesn't work if Parent has a constructor with arguments
  const Parent = (_params$Parent = params === null || params === void 0 ? void 0 : params.Parent) !== null && _params$Parent !== void 0 ? _params$Parent : Object;
  class Definition extends Parent {}
  Object.defineProperty(Definition, "name", {
    value: name
  });
  function _(def) {
    var _zod_globalConfig;
    const inst = params !== null && params !== void 0 && params.Parent ? newError(Definition) : this;
    init(inst, def);
    const deferred = inst._zod.deferred;
    if (deferred) {
      for (const fn of deferred) {
        fn();
      }
      // Released: initializers run once, and the list would otherwise be retained for the schema's lifetime.
      inst._zod.deferred = undefined;
    }

    // Global post-processor hook. Internal: installed by `import "zod/compile"` to enable AOT compilation for every constructed schema. Runs last, once the instance is fully built, because it hands the instance to compile(). The post-processor is expected to be reentrancy-guarded by its own implementation.
    const pp = (_zod_globalConfig = globalThis.__zod_globalConfig) === null || _zod_globalConfig === void 0 ? void 0 : _zod_globalConfig.postProcessor;
    if (pp) pp(inst);
    return inst;
  }
  Object.defineProperty(_, "init", {
    value: init
  });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: inst => {
      var _inst$_zod;
      if (params !== null && params !== void 0 && params.Parent && inst instanceof params.Parent) return true;
      return inst === null || inst === void 0 || (_inst$_zod = inst._zod) === null || _inst$_zod === void 0 || (_inst$_zod = _inst$_zod.traits) === null || _inst$_zod === void 0 ? void 0 : _inst$_zod.has(name);
    }
  });
  Object.defineProperty(_, "name", {
    value: name
  });
  return _;
}

//////////////////////////////   UTILITIES   ///////////////////////////////////////
const $brand = exports.$brand = /*@__PURE__*/Symbol("zod_brand");
class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}
exports.$ZodAsyncError = $ZodAsyncError;
class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}

////////////////////////////  TYPE HELPERS  ///////////////////////////////////

// export type input<T extends schemas.$ZodType> = T["_zod"]["input"];
// export type output<T extends schemas.$ZodType> = T["_zod"]["output"];
// export type input<T extends schemas.$ZodType> = T["_zod"]["input"];
// export type output<T extends schemas.$ZodType> = T["_zod"]["output"];

//////////////////////////////   CONFIG   ///////////////////////////////////////
exports.$ZodEncodeError = $ZodEncodeError;
(_ref$__zod_globalConf = (_ref = globalThis).__zod_globalConfig) !== null && _ref$__zod_globalConf !== void 0 ? _ref$__zod_globalConf : _ref.__zod_globalConfig = {};
const globalConfig = exports.globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig) Object.assign(globalConfig, newConfig);
  return globalConfig;
}

},
"zod/core/doc.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Doc = void 0;
class Doc {
  constructor(args = [], closed = {}) {
    this.args = void 0;
    /** Bindings the compiled function closes over, by name. */
    this.closed = void 0;
    this.content = [];
    this.indent = 0;
    this.args = args;
    this.closed = closed;
  }

  // the compiler catches a child's throw and keeps writing into this doc, so the indent has to unwind with it
  indented(fn) {
    this.indent += 1;
    try {
      fn(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, {
        execution: "sync"
      });
      arg(this, {
        execution: "async"
      });
      return;
    }
    const content = arg;
    const lines = content.split("\n").filter(x => x);
    const minIndent = Math.min(...lines.map(x => x.length - x.trimStart().length));
    const dedented = lines.map(x => x.slice(minIndent)).map(x => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    var _this$content;
    const F = Function;
    const content = (_this$content = this === null || this === void 0 ? void 0 : this.content) !== null && _this$content !== void 0 ? _this$content : [``];
    const factory = new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${content.join("\n")}\n};`);
    return factory(...Object.values(this.closed));
  }
}
exports.Doc = Doc;

},
"zod/core/errors.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.$ZodRealError = exports.$ZodError = void 0;
exports.flattenError = flattenError;
exports.formatError = formatError;
exports.prettifyError = prettifyError;
exports.toDotPath = toDotPath;
exports.treeifyError = treeifyError;
var _core = require("./core.js");
var util = _interopRequireWildcard(require("./util.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
///////////////////////////
////     base type     ////
///////////////////////////

////////////////////////////////
////     issue subtypes     ////
////////////////////////////////

// class names for instanceof

////////////////////////////////////////////
////     first-party string formats     ////
////////////////////////////////////////////

////////////////////////
////     utils     /////
////////////////////////

////////////////////////    ERROR CLASS   ////////////////////////

// const ZOD_ERROR: symbol = Symbol.for("{{zod.error}}");

/* Computing the message eagerly is expensive (pretty-printed JSON of all
 * issues), so defer it until first read. The accessor functions and
 * descriptors are shared across instances to keep error construction
 * cheap; the computed message is cached on the internals object. The
 * setter preserves plain assignment semantics for consumers that
 * overwrite `message`. */
function _getMessage() {
  var _internals$message;
  const internals = this._zod;
  (_internals$message = internals.message) !== null && _internals$message !== void 0 ? _internals$message : internals.message = JSON.stringify(internals.def, util.jsonStringifyReplacer, 2);
  return internals.message;
}
function _setMessage(value) {
  this._zod.message = value;
}
const _messageDesc = {
  get: _getMessage,
  set: _setMessage,
  enumerable: true,
  configurable: true
};
const _issuesDesc = {
  value: undefined,
  enumerable: false
};

/* Prototypes that already carry the lazy `toString`. Seeded with the
 * intrinsics so that `init` on a foreign object — it accepts any object —
 * can never install an accessor onto a prototype we do not own. */
const _installedToString = /* @__PURE__ */new WeakSet([Object.prototype, Error.prototype]);
const initializer = (inst, def) => {
  inst.name = "$ZodError";
  // `_zod` is already non-enumerable: $constructor's init defined it with this same descriptor
  _issuesDesc.value = def;
  Object.defineProperty(inst, "issues", _issuesDesc);
  // Clear the shared slot; a retained `value` pins the last error's issues.
  _issuesDesc.value = undefined;
  Object.defineProperty(inst, "message", _messageDesc);

  /* `toString` lives as a non-enumerable lazy getter on the shared
   * prototype; on first access it caches a per-instance closure so
   * detached usage still works. */
  const proto = Object.getPrototypeOf(inst);
  if (!_installedToString.has(proto)) {
    _installedToString.add(proto);
    Object.defineProperty(proto, "toString", {
      configurable: true,
      enumerable: false,
      get() {
        const value = () => this.message;
        Object.defineProperty(this, "toString", {
          value,
          configurable: true,
          writable: true
        });
        return value;
      },
      set(value) {
        Object.defineProperty(this, "toString", {
          value,
          configurable: true,
          writable: true
        });
      }
    });
  }
};
const $ZodError = exports.$ZodError = (0, _core.$constructor)("$ZodError", initializer);
const $ZodRealError = exports.$ZodRealError = (0, _core.$constructor)("$ZodError", initializer, undefined, {
  Parent: Error
});

///////////////////    ERROR UTILITIES   ////////////////////////

// flatten

/** Get-or-create `obj[key]` as an own data property. A path segment naming an inherited member
 * ("toString", "constructor") would otherwise read through to the prototype, and assigning
 * "__proto__" would hit the setter instead of creating a key. */
function node(obj, key, make) {
  if (!Object.prototype.hasOwnProperty.call(obj, key)) {
    if (key === "__proto__") {
      Object.defineProperty(obj, key, {
        value: make(),
        writable: true,
        enumerable: true,
        configurable: true
      });
    } else {
      obj[key] = make();
    }
  }
  return obj[key];
}
function flattenError(error, mapper = issue => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return {
    formErrors,
    fieldErrors
  };
}
function formatError(error, mapper = issue => issue.message) {
  const fieldErrors = {
    _errors: []
  };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map(issues => processError({
          issues
        }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({
          issues: issue.issues
        }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({
          issues: issue.issues
        }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;

            // `_errors` is reserved by this legacy format, so merge a matching path segment into the current node instead of treating its array as a child.
            if (el === "_errors") {
              if (terminal) curr._errors.push(mapper(issue));
              i++;
              continue;
            }

            // A path element may collide with an inherited property name such as
            // "__proto__" or "constructor". Truthiness checks read the prototype
            // (so no node is created, then ._errors.push throws), and bracket
            // assignment of "__proto__" hits the setter instead of creating an
            // own key. Guard the read with hasOwnProperty and create the node
            // with defineProperty so any path element becomes a real own key.
            if (!Object.prototype.hasOwnProperty.call(curr, el)) {
              Object.defineProperty(curr, el, {
                value: {
                  _errors: []
                },
                enumerable: true,
                writable: true,
                configurable: true
              });
            }
            const node = curr[el];
            if (terminal) {
              node._errors.push(mapper(issue));
            }
            curr = node;
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}
function treeifyError(error, mapper = issue => issue.message) {
  const result = {
    errors: []
  };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        // regular union error
        issue.errors.map(issues => processError({
          issues
        }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({
          issues: issue.issues
        }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({
          issues: issue.issues
        }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          result.errors.push(mapper(issue));
          continue;
        }
        let curr = result;
        let i = 0;
        while (i < fullpath.length) {
          const el = fullpath[i];
          const terminal = i === fullpath.length - 1;
          if (typeof el === "string") {
            var _curr, _curr$properties;
            (_curr$properties = (_curr = curr).properties) !== null && _curr$properties !== void 0 ? _curr$properties : _curr.properties = {};
            // el may collide with an inherited property name ("__proto__",
            // "constructor", ...); ??= reads the prototype so the node is never
            // created and curr.errors.push throws. Guard with hasOwnProperty and
            // create the node with defineProperty so "__proto__" becomes a real
            // own key rather than invoking the prototype setter.
            if (!Object.prototype.hasOwnProperty.call(curr.properties, el)) {
              Object.defineProperty(curr.properties, el, {
                value: {
                  errors: []
                },
                enumerable: true,
                writable: true,
                configurable: true
              });
            }
            curr = curr.properties[el];
          } else {
            var _curr2, _curr2$items, _curr$items, _curr$items$el;
            (_curr2$items = (_curr2 = curr).items) !== null && _curr2$items !== void 0 ? _curr2$items : _curr2.items = [];
            (_curr$items$el = (_curr$items = curr.items)[el]) !== null && _curr$items$el !== void 0 ? _curr$items$el : _curr$items[el] = {
              errors: []
            };
            curr = curr.items[el];
          }
          if (terminal) {
            curr.errors.push(mapper(issue));
          }
          i++;
        }
      }
    }
  };
  processError(error);
  return result;
}

/** Format a ZodError as a human-readable string in the following form.
 *
 * From
 *
 * ```ts
 * ZodError {
 *   issues: [
 *     {
 *       expected: 'string',
 *       code: 'invalid_type',
 *       path: [ 'username' ],
 *       message: 'Invalid input: expected string'
 *     },
 *     {
 *       expected: 'number',
 *       code: 'invalid_type',
 *       path: [ 'favoriteNumbers', 1 ],
 *       message: 'Invalid input: expected number'
 *     }
 *   ];
 * }
 * ```
 *
 * to
 *
 * ```
 * username
 *   ✖ Expected number, received string at "username
 * favoriteNumbers[0]
 *   ✖ Invalid input: expected number
 * ```
 */
function toDotPath(_path) {
  const segs = [];
  const path = _path.map(seg => typeof seg === "object" ? seg.key : seg);
  for (const seg of path) {
    if (typeof seg === "number") segs.push(`[${seg}]`);else if (typeof seg === "symbol") segs.push(`[${JSON.stringify(String(seg))}]`);else if (/[^\w$]/.test(seg)) segs.push(`[${JSON.stringify(seg)}]`);else {
      if (segs.length) segs.push(".");
      segs.push(seg);
    }
  }
  return segs.join("");
}
function prettifyError(error) {
  const lines = [];
  // sort by path length
  const issues = [...error.issues].sort((a, b) => {
    var _a$path, _b$path;
    return ((_a$path = a.path) !== null && _a$path !== void 0 ? _a$path : []).length - ((_b$path = b.path) !== null && _b$path !== void 0 ? _b$path : []).length;
  });

  // Process each issue
  for (const issue of issues) {
    var _issue$path;
    lines.push(`✖ ${issue.message}`);
    if ((_issue$path = issue.path) !== null && _issue$path !== void 0 && _issue$path.length) lines.push(`  → at ${toDotPath(issue.path)}`);
  }

  // Convert Map to formatted string
  return lines.join("\n");
}

},
"zod/core/index.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _exportNames = {
  toZod: true,
  util: true,
  regexes: true,
  locales: true,
  toJSONSchema: true,
  JSONSchemaGenerator: true,
  JSONSchema: true
};
exports.JSONSchema = void 0;
Object.defineProperty(exports, "JSONSchemaGenerator", {
  enumerable: true,
  get: function () {
    return _jsonSchemaGenerator.JSONSchemaGenerator;
  }
});
exports.regexes = exports.locales = void 0;
Object.defineProperty(exports, "toJSONSchema", {
  enumerable: true,
  get: function () {
    return _jsonSchemaProcessors.toJSONSchema;
  }
});
Object.defineProperty(exports, "toZod", {
  enumerable: true,
  get: function () {
    return _util.toZod;
  }
});
exports.util = void 0;
var _core = require("./core.js");
Object.keys(_core).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _core[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _core[key];
    }
  });
});
var _parse = require("./parse.js");
Object.keys(_parse).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _parse[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _parse[key];
    }
  });
});
var _errors = require("./errors.js");
Object.keys(_errors).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _errors[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _errors[key];
    }
  });
});
var _schemas = require("./schemas.js");
Object.keys(_schemas).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _schemas[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _schemas[key];
    }
  });
});
var _memoizer = require("./memoizer.js");
Object.keys(_memoizer).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _memoizer[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _memoizer[key];
    }
  });
});
var _checks = require("./checks.js");
Object.keys(_checks).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _checks[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _checks[key];
    }
  });
});
var _versions = require("./versions.js");
Object.keys(_versions).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _versions[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _versions[key];
    }
  });
});
var _util = _interopRequireWildcard(require("./util.js"));
exports.util = _util;
var _regexes = _interopRequireWildcard(require("./regexes.js"));
exports.regexes = _regexes;
var _locales = _interopRequireWildcard(require("../locales/index.js"));
exports.locales = _locales;
var _registries = require("./registries.js");
Object.keys(_registries).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _registries[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _registries[key];
    }
  });
});
var _doc = require("./doc.js");
Object.keys(_doc).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _doc[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _doc[key];
    }
  });
});
var _compile = require("./compile.js");
Object.keys(_compile).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _compile[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _compile[key];
    }
  });
});
var _api = require("./api.js");
Object.keys(_api).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _api[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _api[key];
    }
  });
});
var _toJsonSchema = require("./to-json-schema.js");
Object.keys(_toJsonSchema).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _toJsonSchema[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _toJsonSchema[key];
    }
  });
});
var _jsonSchemaProcessors = require("./json-schema-processors.js");
var _jsonSchemaGenerator = require("./json-schema-generator.js");
var _JSONSchema = _interopRequireWildcard(require("./json-schema.js"));
exports.JSONSchema = _JSONSchema;
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }

},
"zod/core/json-schema-generator.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JSONSchemaGenerator = void 0;
var _jsonSchemaProcessors = require("./json-schema-processors.js");
var _toJsonSchema = require("./to-json-schema.js");
/**
 * Parameters for the emit method of JSONSchemaGenerator.
 * @deprecated Use toJSONSchema function instead
 */

/**
 * Parameters for JSONSchemaGenerator constructor.
 * @deprecated Use toJSONSchema function instead
 */

/**
 * Legacy class-based interface for JSON Schema generation.
 * This class wraps the new functional implementation to provide backward compatibility.
 *
 * @deprecated Use the `toJSONSchema` function instead for new code.
 *
 * @example
 * ```typescript
 * // Legacy usage (still supported)
 * const gen = new JSONSchemaGenerator({ target: "draft-07" });
 * gen.process(schema);
 * const result = gen.emit(schema);
 *
 * // Preferred modern usage
 * const result = toJSONSchema(schema, { target: "draft-07" });
 * ```
 */
class JSONSchemaGenerator {
  /** @deprecated Access via ctx instead */
  get metadataRegistry() {
    return this.ctx.metadataRegistry;
  }
  /** @deprecated Access via ctx instead */
  get target() {
    return this.ctx.target;
  }
  // annotated so the .d.cts emits an indexed access rather than an inline `import()` of an ESM path
  /** @deprecated Access via ctx instead */
  get unrepresentable() {
    return this.ctx.unrepresentable;
  }
  /** @deprecated Access via ctx instead */
  get override() {
    return this.ctx.override;
  }
  /** @deprecated Access via ctx instead */
  get io() {
    return this.ctx.io;
  }
  /** @deprecated Access via ctx instead */
  get counter() {
    return this.ctx.counter;
  }
  set counter(value) {
    this.ctx.counter = value;
  }
  /** @deprecated Access via ctx instead */
  get seen() {
    return this.ctx.seen;
  }
  constructor(params) {
    var _params$target;
    this.ctx = void 0;
    // Normalize target for internal context
    let normalizedTarget = (_params$target = params === null || params === void 0 ? void 0 : params.target) !== null && _params$target !== void 0 ? _params$target : "draft-2020-12";
    if (normalizedTarget === "draft-4") normalizedTarget = "draft-04";
    if (normalizedTarget === "draft-7") normalizedTarget = "draft-07";
    this.ctx = (0, _toJsonSchema.initializeContext)({
      processors: _jsonSchemaProcessors.allProcessors,
      target: normalizedTarget,
      ...((params === null || params === void 0 ? void 0 : params.metadata) && {
        metadata: params.metadata
      }),
      ...((params === null || params === void 0 ? void 0 : params.unrepresentable) && {
        unrepresentable: params.unrepresentable
      }),
      ...((params === null || params === void 0 ? void 0 : params.override) && {
        override: params.override
      }),
      ...((params === null || params === void 0 ? void 0 : params.io) && {
        io: params.io
      })
    });
  }

  /**
   * Process a schema to prepare it for JSON Schema generation.
   * This must be called before emit().
   */
  process(schema, _params = {
    path: [],
    schemaPath: []
  }) {
    return (0, _toJsonSchema.processSchema)(schema, this.ctx, _params);
  }

  /**
   * Emit the final JSON Schema after processing.
   * Must call process() first.
   */
  emit(schema, _params) {
    // Apply emit params to the context
    if (_params) {
      if (_params.cycles) this.ctx.cycles = _params.cycles;
      if (_params.reused) this.ctx.reused = _params.reused;
      if (_params.external) this.ctx.external = _params.external;
    }

    // extractDefs/finalize skip their whole-map passes when they have already run for this `external`, but they also branch on `cycles`, `reused`, `seen.count` and the metadata registry — any of which can change between emits, including with no params at all. Drop the guards so the passes re-run. The registry conversion calls extractDefs/finalize directly and never routes through here, so it keeps skipping them.
    this.ctx.sharedDefsExtractedFor = undefined;
    this.ctx.sharedEmitDoneFor = undefined;
    (0, _toJsonSchema.extractDefs)(this.ctx, schema);
    const result = (0, _toJsonSchema.finalize)(this.ctx, schema);

    // Strip ~standard property to match old implementation's return type
    const {
      "~standard": _,
      ...plainResult
    } = result;
    return plainResult;
  }
}
exports.JSONSchemaGenerator = JSONSchemaGenerator;

},
"zod/core/json-schema-processors.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.aggregateChecks = aggregateChecks;
exports.templateLiteralProcessor = exports.symbolProcessor = exports.successProcessor = exports.stringProcessor = exports.setProcessor = exports.recordProcessor = exports.readonlyProcessor = exports.promiseProcessor = exports.prefaultProcessor = exports.pipeProcessor = exports.optionalProcessor = exports.objectProcessor = exports.numberProcessor = exports.nullableProcessor = exports.nullProcessor = exports.nonoptionalProcessor = exports.neverProcessor = exports.nanProcessor = exports.mapProcessor = exports.literalProcessor = exports.lazyProcessor = exports.intersectionProcessor = exports.functionProcessor = exports.fileProcessor = exports.enumProcessor = exports.defaultProcessor = exports.dateProcessor = exports.customProcessor = exports.catchProcessor = exports.booleanProcessor = exports.bigintProcessor = exports.arrayProcessor = exports.anyProcessor = exports.allProcessors = void 0;
exports.toJSONSchema = toJSONSchema;
exports.voidProcessor = exports.unknownProcessor = exports.unionProcessor = exports.undefinedProcessor = exports.tupleProcessor = exports.transformProcessor = void 0;
var regexes = _interopRequireWildcard(require("./regexes.js"));
var _schemas = require("./schemas.js");
var _toJsonSchema = require("./to-json-schema.js");
var _util = require("./util.js");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
// ==================== CHECK AGGREGATION ====================

// constraint metadata comes from folding `def.checks` here, not from trusting `_zod.bag`: the bag is written by each check's own `onattach` in chain order, which has repeatedly produced order-dependent and lossy values (#6550). runtime checks are a conjunction, so every merge below is the conjunction's — tightest bound wins, patterns union, divisors collect, mime lists intersect

const narrowMin = (agg, key, value) => {
  if (agg[key] === undefined || value > agg[key]) agg[key] = value;
};
const narrowMax = (agg, key, value) => {
  if (agg[key] === undefined || value < agg[key]) agg[key] = value;
};
const narrowBoth = (agg, value) => {
  narrowMin(agg, "minimum", value);
  narrowMax(agg, "maximum", value);
};
const addDivisor = (agg, value) => {
  var _agg$multipleOf;
  (_agg$multipleOf = agg.multipleOf) !== null && _agg$multipleOf !== void 0 ? _agg$multipleOf : agg.multipleOf = [];
  if (!agg.multipleOf.includes(value)) agg.multipleOf.push(value);
};
const addPattern = (agg, pattern) => {
  var _agg$patterns;
  (_agg$patterns = agg.patterns) !== null && _agg$patterns !== void 0 ? _agg$patterns : agg.patterns = new Set();
  agg.patterns.add(pattern);
};
const intersectMime = (agg, mime) => {
  agg.mime = agg.mime ? agg.mime.filter(m => mime.includes(m)) : [...mime];
};
// last-wins, matching the bag's historical write order; the flag keeps an integer format from being lost to a later float one
const setFormat = (agg, format) => {
  agg.format = format;
  if (format.includes("int")) agg.isInt = true;
};
const minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
const maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
const formatContributor = ranges => (agg, def) => {
  setFormat(agg, def.format);
  const [minimum, maximum] = ranges[def.format];
  narrowMin(agg, "minimum", minimum);
  narrowMax(agg, "maximum", maximum);
};
const contributors = {
  greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
  less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
  multiple_of: (agg, def) => addDivisor(agg, def.value),
  number_format: formatContributor(_util.NUMBER_FORMAT_RANGES),
  bigint_format: formatContributor(_util.BIGINT_FORMAT_RANGES),
  min_length: minContributor,
  max_length: maxContributor,
  length_equals: (agg, def) => narrowBoth(agg, def.length),
  min_size: minContributor,
  max_size: maxContributor,
  size_equals: (agg, def) => narrowBoth(agg, def.size),
  string_format: (agg, def) => {
    setFormat(agg, def.format);
    if (def.pattern) addPattern(agg, def.pattern);
    if (def.format === "base64" || def.format === "base64url") agg.contentEncoding = def.format;
    if (def.local || def.precision === -1) agg.laxFormat = true;
  },
  mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
  var _def$checks, _def$checks2;
  const agg = {};
  const def = schema._zod.def;
  // a format schema is its own first check, same rule as $ZodType init
  const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...((_def$checks = def.checks) !== null && _def$checks !== void 0 ? _def$checks : [])] : (_def$checks2 = def.checks) !== null && _def$checks2 !== void 0 ? _def$checks2 : [];
  for (const ch of list) {
    var _contributors$ch$_zod;
    (_contributors$ch$_zod = contributors[ch._zod.def.check]) === null || _contributors$ch$_zod === void 0 || _contributors$ch$_zod.call(contributors, agg, ch._zod.def);
  }

  // reconcile with the bag so third-party onattach contributions still land; first-party residue is never tighter than the fold, so merging it back is idempotent for one and additive for the other
  const bag = schema._zod.bag;
  if (bag.minimum !== undefined) narrowMin(agg, "minimum", bag.minimum);
  if (bag.exclusiveMinimum !== undefined) narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
  if (bag.maximum !== undefined) narrowMax(agg, "maximum", bag.maximum);
  if (bag.exclusiveMaximum !== undefined) narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
  if (bag.multipleOf !== undefined) addDivisor(agg, bag.multipleOf);
  if (bag.format !== undefined) {
    var _agg$format;
    (_agg$format = agg.format) !== null && _agg$format !== void 0 ? _agg$format : agg.format = bag.format;
    if (bag.format.includes("int")) agg.isInt = true;
  }
  if (bag.mime) intersectMime(agg, bag.mime);
  for (const pattern of (_bag$patterns = bag.patterns) !== null && _bag$patterns !== void 0 ? _bag$patterns : []) {
    var _bag$patterns;
    addPattern(agg, pattern);
  }
  return agg;
}
const formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: "" // do not set
};

// ==================== SIMPLE TYPE PROCESSORS ====================

// the runtime patterns are lax so parse paths never overflow the regex stack; the emitted schema swaps in the exact block forms, which zod itself never executes
const exactPatterns = new Map([[_schemas.base64Charset, regexes.base64], [_schemas.base64urlCharset, regexes.base64url]]);
const exactPattern = p => {
  var _exactPatterns$get;
  return (_exactPatterns$get = exactPatterns.get(p)) !== null && _exactPatterns$get !== void 0 ? _exactPatterns$get : p;
};
const stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const {
    minimum,
    maximum,
    format,
    patterns,
    contentEncoding,
    laxFormat
  } = aggregateChecks(schema);
  if (typeof minimum === "number") json.minLength = minimum;
  if (typeof maximum === "number") json.maxLength = maximum;
  // custom pattern overrides format
  if (format) {
    var _formatMap;
    json.format = (_formatMap = formatMap[format]) !== null && _formatMap !== void 0 ? _formatMap : format;
    if (json.format === "") delete json.format; // empty format is not valid

    // `z.iso.time()` is never full-time, and `laxFormat` carries the datetime shapes that also accept what their keyword forbids
    if (format === "time" || laxFormat) {
      delete json.format;
    }
  }
  if (contentEncoding) json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const patternList = [...patterns].map(exactPattern);
    if (patternList.length === 1) json.pattern = patternList[0].source;else if (patternList.length > 1) {
      json.allOf = [...patternList.map(regex => ({
        ...(ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? {
          type: "string"
        } : {}),
        pattern: regex.source
      }))];
    }
  }
};
exports.stringProcessor = stringProcessor;
const numberProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const {
    minimum,
    maximum,
    multipleOf,
    exclusiveMaximum,
    exclusiveMinimum,
    isInt
  } = aggregateChecks(schema);
  json.type = isInt ? "integer" : "number";

  // when both minimum and exclusiveMinimum exist, pick the more restrictive one
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum !== null && minimum !== void 0 ? minimum : Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum !== null && maximum !== void 0 ? maximum : Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (multipleOf) {
    var _json$allOf;
    // JSON Schema requires a divisor strictly greater than zero, and a non-finite one does not survive JSON at all. A negative divisor accepts exactly what its absolute value accepts, so it still maps; zero, NaN and Infinity have no keyword form.
    const divisors = new Set();
    for (const divisor of multipleOf) {
      if (Number.isFinite(divisor) && divisor !== 0) divisors.add(Math.abs(divisor));else (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
    }
    // chained divisors are a conjunction the keyword cannot carry alone, so extras ride an allOf, same as stacked patterns
    const [first, ...rest] = divisors;
    if (first !== undefined) json.multipleOf = first;
    if (rest.length) json.allOf = [...((_json$allOf = json.allOf) !== null && _json$allOf !== void 0 ? _json$allOf : []), ...rest.map(m => ({
      multipleOf: m
    }))];
  }
};
exports.numberProcessor = numberProcessor;
const booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
exports.booleanProcessor = booleanProcessor;
const bigintProcessor = (schema, ctx, json, params) => {
  (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "BigInt cannot be represented in JSON Schema");
};
exports.bigintProcessor = bigintProcessor;
const symbolProcessor = (schema, ctx, json, params) => {
  (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "Symbols cannot be represented in JSON Schema");
};
exports.symbolProcessor = symbolProcessor;
const nullProcessor = (_schema, ctx, json, _params) => {
  if (ctx.target === "openapi-3.0") {
    json.type = "string";
    json.nullable = true;
    json.enum = [null];
  } else {
    json.type = "null";
  }
};
exports.nullProcessor = nullProcessor;
const undefinedProcessor = (schema, ctx, json, params) => {
  (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "Undefined cannot be represented in JSON Schema");
};
exports.undefinedProcessor = undefinedProcessor;
const voidProcessor = (schema, ctx, json, params) => {
  (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "Void cannot be represented in JSON Schema");
};
exports.voidProcessor = voidProcessor;
const neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
exports.neverProcessor = neverProcessor;
const anyProcessor = (_schema, _ctx, _json, _params) => {
  // empty schema accepts anything
};
exports.anyProcessor = anyProcessor;
const unknownProcessor = (_schema, _ctx, _json, _params) => {
  // empty schema accepts anything
};
exports.unknownProcessor = unknownProcessor;
const dateProcessor = (schema, ctx, json, params) => {
  (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "Date cannot be represented in JSON Schema");
};
exports.dateProcessor = dateProcessor;
const enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = (0, _util.getEnumValues)(def.entries);

  // an empty enum accepts nothing, same as z.never()
  if (values.length === 0) {
    json.not = {};
    return;
  }

  // Number enums can have both string and number values
  if (values.every(v => typeof v === "number")) json.type = "number";
  if (values.every(v => typeof v === "string")) json.type = "string";
  json.enum = values;
};
exports.enumProcessor = enumProcessor;
const literalProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;

  // a literal with no values accepts nothing, same as z.never()
  if (def.values.length === 0) {
    json.not = {};
    return;
  }
  const vals = [];
  for (const val of def.values) {
    if (val === undefined) {
      // a custom schema replaces the whole literal, so there is nothing left to accumulate
      if ((0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "Literal `undefined` cannot be represented in JSON Schema")) return;
      // otherwise do not add to vals
    } else if (typeof val === "bigint") {
      if ((0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "BigInt literals cannot be represented in JSON Schema")) return;
      vals.push(Number(val));
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {
    // do nothing (an undefined literal was stripped)
  } else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every(v => typeof v === "number")) json.type = "number";
    if (vals.every(v => typeof v === "string")) json.type = "string";
    if (vals.every(v => typeof v === "boolean")) json.type = "boolean";
    if (vals.every(v => v === null)) json.type = "null";
    json.enum = vals;
  }
};
exports.literalProcessor = literalProcessor;
const nanProcessor = (schema, ctx, json, params) => {
  (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "NaN cannot be represented in JSON Schema");
};
exports.nanProcessor = nanProcessor;
const templateLiteralProcessor = (schema, _ctx, json, _params) => {
  const _json = json;
  const pattern = schema._zod.pattern;
  if (!pattern) throw new Error("Pattern not found in template literal");
  _json.type = "string";
  _json.pattern = pattern.source;
};
exports.templateLiteralProcessor = templateLiteralProcessor;
const fileProcessor = (schema, _ctx, json, _params) => {
  const _json = json;
  _json.type = "string";
  _json.format = "binary";
  _json.contentEncoding = "binary";
  const {
    minimum,
    maximum,
    mime
  } = aggregateChecks(schema);
  if (minimum !== undefined) _json.minLength = minimum;
  if (maximum !== undefined) _json.maxLength = maximum;
  if (!mime) return;
  // an empty intersection means the mime checks share no value, so nothing passes at runtime; `anyOf` must be non-empty, so the false schema is `not: {}`
  if (mime.length === 0) _json.not = {};else if (mime.length === 1) _json.contentMediaType = mime[0];
  // only contentMediaType differs, so the shared props stay at the root
  else _json.anyOf = mime.map(m => ({
    contentMediaType: m
  }));
};
exports.fileProcessor = fileProcessor;
const successProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
exports.successProcessor = successProcessor;
const customProcessor = (schema, ctx, json, params) => {
  (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
exports.customProcessor = customProcessor;
const functionProcessor = (schema, ctx, json, params) => {
  (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "Function types cannot be represented in JSON Schema");
};
exports.functionProcessor = functionProcessor;
const transformProcessor = (schema, ctx, json, params) => {
  (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
exports.transformProcessor = transformProcessor;
const mapProcessor = (schema, ctx, json, params) => {
  (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "Map cannot be represented in JSON Schema");
};
exports.mapProcessor = mapProcessor;
const setProcessor = (schema, ctx, json, params) => {
  (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "Set cannot be represented in JSON Schema");
};

// ==================== COMPOSITE TYPE PROCESSORS ====================
exports.setProcessor = setProcessor;
const arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const {
    minimum,
    maximum
  } = aggregateChecks(schema);
  if (typeof minimum === "number") json.minItems = minimum;
  if (typeof maximum === "number") json.maxItems = maximum;
  json.type = "array";
  json.items = (0, _toJsonSchema.processSchema)(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};

// Transform and catch set `optin = "optional"` at runtime so the parser lets them observe an
// absent key, but their declared input type stays required. An input JSON Schema describes the
// declared type, so resolve past them to the schema that actually carries the optionality.
// Used by both `objectProcessor` (for `required`) and `tupleProcessor` (for `minItems`); see
// wiki/optionality.md, "The JSON Schema emitter reads the *static* value".
exports.arrayProcessor = arrayProcessor;
function inputOptin(schema) {
  const def = schema._zod.def;
  if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) {
    return inputOptin(def.out);
  }
  if (def.type === "catch") {
    return inputOptin(def.innerType);
  }
  return schema._zod.optin;
}
const objectProcessor = (schema, ctx, _json, params) => {
  var _def$catchall;
  const json = _json;
  const def = schema._zod.def;
  const shape = def.shape;

  // dropping it while still emitting `additionalProperties: false` would emit a schema that rejects data this one requires
  const symbolKeys = Object.getOwnPropertySymbols(shape);
  if (symbolKeys.length && (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) {
    return;
  }
  json.type = "object";
  json.properties = {};
  for (const key in shape) {
    // assignProp so a __proto__ key becomes an own property instead of hitting the inherited setter on the plain {} we build into
    (0, _util.assignProp)(json.properties, key, (0, _toJsonSchema.processSchema)(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    }));
  }

  // required keys
  const requiredKeys = [];
  for (const key of Object.keys(shape)) {
    const field = def.shape[key];
    if (ctx.io === "input" ? inputOptin(field) === undefined : field._zod.optout === undefined) {
      requiredKeys.push(key);
    }
  }
  if (requiredKeys.length > 0) {
    json.required = requiredKeys;
  }

  // catchall
  if (((_def$catchall = def.catchall) === null || _def$catchall === void 0 ? void 0 : _def$catchall._zod.def.type) === "never") {
    // strict
    json.additionalProperties = false;
  } else if (!def.catchall) {
    // regular
    if (ctx.io === "output") json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = (0, _toJsonSchema.processSchema)(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
exports.objectProcessor = objectProcessor;
const unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  // Exclusive unions (inclusive === false) use oneOf (exactly one match) instead of anyOf (one or more matches). This includes both z.xor() and discriminated unions
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => (0, _toJsonSchema.processSchema)(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
exports.unionProcessor = unionProcessor;
const intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = (0, _toJsonSchema.processSchema)(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = (0, _toJsonSchema.processSchema)(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = val => "allOf" in val && Object.keys(val).length === 1;
  const allOf = [...(isSimpleIntersection(a) ? a.allOf : [a]), ...(isSimpleIntersection(b) ? b.allOf : [b])];
  json.allOf = allOf;
  // Recorded innermost first, so a nested intersection has already folded by the time this one is considered. The array is the handle rather than the schema, because a wrapper that inherits this schema shares the same array; `finalize` folds every object holding it. See `foldIntersection`.
  ctx.intersections.push(allOf);
};
exports.intersectionProcessor = intersectionProcessor;
const tupleProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "array";
  const prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items";
  const restPath = ctx.target === "draft-2020-12" ? "items" : ctx.target === "openapi-3.0" ? "items" : "additionalItems";
  const prefixItems = def.items.map((x, i) => (0, _toJsonSchema.processSchema)(x, ctx, {
    ...params,
    path: [...params.path, prefixPath, i]
  }));
  const rest = def.rest ? (0, _toJsonSchema.processSchema)(def.rest, ctx, {
    ...params,
    path: [...params.path, restPath, ...(ctx.target === "openapi-3.0" ? [def.items.length] : [])]
  }) : null;
  let minItems = def.items.length;
  while (minItems > 0) {
    const item = def.items[minItems - 1];
    const optional = ctx.io === "input" ? inputOptin(item) !== undefined : item._zod.optout === "optional";
    if (!optional) break;
    minItems--;
  }
  const maxItems = def.items.length;
  const isClosed = !def.rest;
  if (ctx.target === "draft-2020-12") {
    json.prefixItems = prefixItems;
    if (isClosed) {
      json.items = false;
    } else if (rest) {
      json.items = rest;
    }
    if (minItems > 0) json.minItems = minItems;
    if (isClosed) json.maxItems = maxItems;
  } else if (ctx.target === "openapi-3.0") {
    json.items = {
      anyOf: prefixItems
    };
    if (rest) {
      json.items.anyOf.push(rest);
    }
    if (minItems > 0) json.minItems = minItems;
    if (isClosed) json.maxItems = maxItems;
  } else {
    json.items = prefixItems;
    if (isClosed) {
      json.additionalItems = false;
    } else if (rest) {
      json.additionalItems = rest;
    }
    if (minItems > 0) json.minItems = minItems;
    if (isClosed) json.maxItems = maxItems;
  }

  // explicit user-defined length checks take precedence
  const {
    minimum,
    maximum
  } = aggregateChecks(schema);
  if (typeof minimum === "number") json.minItems = minimum;
  if (typeof maximum === "number") json.maxItems = maximum;
};

/** JSON object keys are always strings, so a numeric record key schema is re-expressed over the
 * numeric-string form the record parser matches. Deferred to `finalize`, after the flatten: a key
 * behind a wrapper only carries its own `type` before then, and a union key only has its branches.
 *
 * A numeric bound cannot apply to a property name, so `minimum` and its siblings are dropped rather
 * than carried over: keeping them beside `type: "string"` reproduces the match-nothing schema this
 * exists to fix. A key that carries one therefore emits wider than the record parses — `z.record(z.number().min(5), V)`
 * accepts `"3"` — which is the deliberate trade, since throwing on it would reject an ordinary schema
 * outright. */
exports.tupleProcessor = tupleProcessor;
function stringifyKeyNames(bySchema, json, visited) {
  var _json$enum;
  // an extracted key that rewrites cannot go on sharing its definition — the string form a key position needs is not the number form every other reference wants — so it inlines. One that does not rewrite keeps the `$ref`.
  if (json.$ref) {
    var _bySchema$get;
    // a recursive key holds its own reference inside its definition, so a node already on the path is left alone rather than resolved again
    if (visited.has(json)) return json;
    visited.add(json);
    const def = (_bySchema$get = bySchema.get(json)) === null || _bySchema$get === void 0 ? void 0 : _bySchema$get.def;
    if (!def) return json;
    const inlined = stringifyKeyNames(bySchema, def, visited);
    return inlined === def ? json : inlined;
  }
  for (const keyword of ["anyOf", "oneOf"]) {
    const branches = json[keyword];
    if (!Array.isArray(branches)) continue;
    const mapped = branches.map(branch => stringifyKeyNames(bySchema, branch, visited));
    // rebuilding regardless would detach a key that had nothing to re-express, dropping its `$ref` and leaking the internal `id`
    if (mapped.some((branch, i) => branch !== branches[i])) json = {
      ...json,
      [keyword]: mapped
    };
  }

  // a member that already admits a string leaves the key unconstrained, so the node's own type re-expresses only when every member is numeric
  const types = Array.isArray(json.type) ? json.type : [json.type];
  const numericType = !types.includes("string") && types.some(t => t === "number" || t === "integer");
  // a heterogeneous key carries no type at all, so its numeric members are caught here instead
  const values = (_json$enum = json.enum) !== null && _json$enum !== void 0 ? _json$enum : json.const !== undefined ? [json.const] : undefined;
  if (!numericType && !(values !== null && values !== void 0 && values.some(v => typeof v === "number"))) return json;
  const {
    minimum,
    maximum,
    exclusiveMinimum,
    exclusiveMaximum,
    multipleOf,
    format,
    id,
    ...rest
  } = json;
  if (rest.enum) rest.enum = rest.enum.map(v => typeof v === "number" ? String(v) : v);else if (typeof rest.const === "number") rest.const = String(rest.const);
  // a heterogeneous key keeps its absent type: the stringified members already say what a key may be
  if (!numericType) return rest;
  rest.type = "string";
  if (!values) rest.pattern = (types.includes("number") ? regexes.number : regexes.integer).source;
  return rest;
}

/** Every record of one conversion, so the carriers are found in a single pass rather than once per record. */
const pendingRecords = new WeakMap();
function rewriteKeyNames(ctx) {
  // an extracted key is resolved by the object `extractToDef` left in its place, so the map is built once rather than searched per reference. `_zod.toJSONSchema` can hand the same object to two schemas, so the first entry carrying a body wins, as a search would have found it.
  const bySchema = new Map();
  for (const entry of ctx.seen.values()) {
    if (entry.def && !bySchema.has(entry.schema)) bySchema.set(entry.schema, entry);
  }
  const rewrites = new Map();
  for (const record of (_pendingRecords$get = pendingRecords.get(ctx)) !== null && _pendingRecords$get !== void 0 ? _pendingRecords$get : []) {
    var _pendingRecords$get, _ref, _seen$def;
    const seen = ctx.seen.get(record);
    const names = (_ref = (_seen$def = seen === null || seen === void 0 ? void 0 : seen.def) !== null && _seen$def !== void 0 ? _seen$def : seen === null || seen === void 0 ? void 0 : seen.schema) === null || _ref === void 0 ? void 0 : _ref.propertyNames;
    if (!names || names === true || rewrites.has(names)) continue;
    const rewritten = stringifyKeyNames(bySchema, names, new Set());
    if (rewritten !== names) rewrites.set(names, rewritten);
  }
  if (!rewrites.size) return;

  // the flatten has already copied each record's own properties onto every wrapper by reference, and an extracted body is another such copy, so every carrier holding a rewritten key is updated together
  for (const entry of ctx.seen.values()) {
    for (const carrier of [entry.schema, entry.def]) {
      const rewritten = carrier && rewrites.get(carrier.propertyNames);
      if (rewritten) carrier.propertyNames = rewritten;
    }
  }
}
const recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";

  // For looseRecord with regex patterns, use patternProperties. This correctly represents "only validate keys matching the pattern" semantics and composes well with allOf (intersections)
  const keyType = def.keyType;
  const patterns = aggregateChecks(keyType).patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    // Use patternProperties for looseRecord with regex patterns
    const valueSchema = (0, _toJsonSchema.processSchema)(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      (0, _util.assignProp)(json.patternProperties, exactPattern(pattern).source, valueSchema);
    }
  } else {
    // Default behavior: use propertyNames + additionalProperties
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = (0, _toJsonSchema.processSchema)(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
      let pending = pendingRecords.get(ctx);
      if (!pending) {
        pending = [];
        pendingRecords.set(ctx, pending);
        ctx.deferred.push(() => rewriteKeyNames(ctx));
      }
      pending.push(schema);
    }
    json.additionalProperties = (0, _toJsonSchema.processSchema)(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }

  // Add required for keys with discrete values (enum, literal, etc.)
  const keyValues = keyType._zod.values;
  // Every key shares one value schema, so an optional-in value makes the whole key set omittable on input. Output keeps them: the exhaustive branch assigns every key, even one whose value came back undefined.
  const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== undefined;
  if (keyValues && !def.partial && !omittableOnInput) {
    const validKeyValues = [...keyValues].filter(v => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues.map(String);
    }
  }
};
exports.recordProcessor = recordProcessor;
const nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = (0, _toJsonSchema.processSchema)(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, {
      type: "null"
    }];
  }
};
exports.nullableProcessor = nullableProcessor;
const nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  (0, _toJsonSchema.processSchema)(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};

/** Round-trips a default value through JSON so the emitted schema is guaranteed to be valid JSON.
 * A BigInt has no reliable encoding, so it goes through `unrepresentable` like any other
 * unrepresentable value. Returns a sentinel when the caller must not write a default of its own. */
exports.nonoptionalProcessor = nonoptionalProcessor;
const UNREPRESENTABLE_DEFAULT = Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
  let unrepresentable = false;
  const serialized = JSON.stringify(value, (_, val) => {
    if (typeof val !== "bigint") return val;
    unrepresentable = true;
    return null;
  });
  if (!unrepresentable) return JSON.parse(serialized);
  (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
  return UNREPRESENTABLE_DEFAULT;
}
const defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  (0, _toJsonSchema.processSchema)(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT) json.default = value;
};
exports.defaultProcessor = defaultProcessor;
const prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  (0, _toJsonSchema.processSchema)(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io !== "input") return;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT) json._prefault = value;
};
exports.prefaultProcessor = prefaultProcessor;
const catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  (0, _toJsonSchema.processSchema)(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    (0, _toJsonSchema.handleUnrepresentable)(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  json.default = catchValue;
};
exports.catchProcessor = catchProcessor;
const pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  (0, _toJsonSchema.processSchema)(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
exports.pipeProcessor = pipeProcessor;
const readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  (0, _toJsonSchema.processSchema)(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
exports.readonlyProcessor = readonlyProcessor;
const promiseProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  (0, _toJsonSchema.processSchema)(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
exports.promiseProcessor = promiseProcessor;
const optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  (0, _toJsonSchema.processSchema)(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
exports.optionalProcessor = optionalProcessor;
const lazyProcessor = (schema, ctx, _json, params) => {
  const innerType = schema._zod.innerType;
  (0, _toJsonSchema.processSchema)(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};

// ==================== ALL PROCESSORS ====================
exports.lazyProcessor = lazyProcessor;
const allProcessors = exports.allProcessors = {
  string: stringProcessor,
  number: numberProcessor,
  boolean: booleanProcessor,
  bigint: bigintProcessor,
  symbol: symbolProcessor,
  null: nullProcessor,
  undefined: undefinedProcessor,
  void: voidProcessor,
  never: neverProcessor,
  any: anyProcessor,
  unknown: unknownProcessor,
  date: dateProcessor,
  enum: enumProcessor,
  literal: literalProcessor,
  nan: nanProcessor,
  template_literal: templateLiteralProcessor,
  file: fileProcessor,
  success: successProcessor,
  custom: customProcessor,
  function: functionProcessor,
  transform: transformProcessor,
  map: mapProcessor,
  set: setProcessor,
  array: arrayProcessor,
  object: objectProcessor,
  union: unionProcessor,
  intersection: intersectionProcessor,
  tuple: tupleProcessor,
  record: recordProcessor,
  nullable: nullableProcessor,
  nonoptional: nonoptionalProcessor,
  default: defaultProcessor,
  prefault: prefaultProcessor,
  catch: catchProcessor,
  pipe: pipeProcessor,
  readonly: readonlyProcessor,
  promise: promiseProcessor,
  optional: optionalProcessor,
  lazy: lazyProcessor
};

// ==================== TOP-LEVEL toJSONSchema ====================

function toJSONSchema(input, params) {
  if ("_idmap" in input) {
    // Registry case
    const registry = input;
    const ctx = (0, _toJsonSchema.initializeContext)({
      ...params,
      processors: allProcessors
    });
    const defs = {};

    // First pass: process all schemas to build the seen map
    for (const entry of registry._idmap.entries()) {
      const [_, schema] = entry;
      (0, _toJsonSchema.processSchema)(schema, ctx);
    }
    const schemas = {};
    const external = {
      registry,
      uri: params === null || params === void 0 ? void 0 : params.uri,
      defs
    };

    // Update the context with external configuration
    ctx.external = external;

    // Second pass: emit each schema
    for (const entry of registry._idmap.entries()) {
      const [key, schema] = entry;
      (0, _toJsonSchema.extractDefs)(ctx, schema);
      (0, _util.assignProp)(schemas, key, (0, _toJsonSchema.finalize)(ctx, schema));
    }
    if (Object.keys(defs).length > 0) {
      const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
      schemas.__shared = {
        [defsSegment]: defs
      };
    }
    return {
      schemas
    };
  }

  // Single schema case
  const ctx = (0, _toJsonSchema.initializeContext)({
    ...params,
    processors: allProcessors
  });
  (0, _toJsonSchema.processSchema)(input, ctx);
  (0, _toJsonSchema.extractDefs)(ctx, input);
  return (0, _toJsonSchema.finalize)(ctx, input);
}

},
"zod/core/json-schema.js":function(module,exports,require){
"use strict";

},
"zod/core/memoizer.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.$ZodCyclicError = void 0;
exports.isBackEdge = isBackEdge;
exports.isRecursiveSchema = isRecursiveSchema;
exports.memoizer = memoizer;
var util = _interopRequireWildcard(require("./util.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
class $ZodCyclicError extends Error {
  constructor() {
    super(`Cannot parse a reference cycle that closes through a transform`);
    this.name = "ZodCyclicError";
  }
}
exports.$ZodCyclicError = $ZodCyclicError;
/** Keyed off the context object every schema in one parse call already shares. */
const STATE = "~memo";
const NO_ISSUES = [];

// a value a cycle can close through
function isRef(value) {
  return value !== null && typeof value === "object";
}

// Receivers prefix paths in place, so the cache and every hand-out need their own copies.
function cloneIssues(issues) {
  return issues.map(iss => iss.path ? {
    ...iss,
    path: iss.path.slice()
  } : {
    ...iss
  });
}
const recursive = /*@__PURE__*/new WeakMap();

/** What the walk established, in order of certainty: ordered so the strongest answer among children wins. */
const NONE = 0;
const ASSUMED = 1;
const PROVEN = 2;
/** Whether this schema's subtree contains a cycle, so one parse can re-enter it. */
function isRecursive(inst, stack, resolve) {
  const cached = recursive.get(inst);
  if (cached !== undefined) return cached ? PROVEN : NONE;
  // Relative to the walk in progress, so not cached.
  if (stack.has(inst)) return PROVEN;
  stack.add(inst);
  let result = NONE;
  const check = child => {
    if (result !== PROVEN && child !== null && child !== void 0 && child._zod) {
      const answer = isRecursive(child, stack, resolve);
      if (answer > result) result = answer;
    }
  };

  // `Reflect.ownKeys` rather than `Object.keys`, so a cycle through a declared symbol key is still seen
  const shape = (sh, spread) => {
    let answer = NONE;
    for (const key of Reflect.ownKeys(sh)) {
      var _desc$value;
      const desc = Object.getOwnPropertyDescriptor(sh, key);
      // an object resolves its shape by spread, so a key it does not enumerate is never parsed; `z.properties` reads every own key and so keeps them all
      if (spread && !desc.enumerable) continue;
      // resolving runs user code, and a factory mints a fresh subtree per read, so an edge the walk can't follow counts as a cycle
      const child = desc.get ? ASSUMED : (_desc$value = desc.value) !== null && _desc$value !== void 0 && _desc$value._zod ? isRecursive(desc.value, stack, resolve) : NONE;
      if (child > answer) answer = child;
    }
    return answer;
  };
  const merge = answer => {
    if (answer > result) result = answer;
  };
  const def = inst._zod.def;
  const kind = def.type;
  switch (kind) {
    case "object":
      {
        const raw = util.rawShape(def);
        // a def with no raw shape answers `shape` from an accessor of its own, and running that can mint a whole fresh subtree
        merge(raw ? shape(raw, true) : ASSUMED);
        check(def.catchall);
        break;
      }
    case "array":
      check(def.element);
      break;
    case "tuple":
      for (const el of def.items) check(el);
      check(def.rest);
      break;
    case "record":
    case "map":
      check(def.keyType);
      check(def.valueType);
      break;
    case "set":
      check(def.valueType);
      break;
    case "union":
      for (const el of def.options) check(el);
      break;
    case "intersection":
      check(def.left);
      check(def.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      check(def.innerType);
      break;
    case "pipe":
      check(def.in);
      check(def.out);
      break;
    case "function":
      check(def.input);
      check(def.output);
      break;
    // `$ZodLazy` caches its inner on the def, so a resolved edge is followed exactly
    case "lazy":
      {
        var _def$_cachedInner;
        const inner = (_def$_cachedInner = def._cachedInner) !== null && _def$_cachedInner !== void 0 ? _def$_cachedInner : resolve ? inst._zod.innerType : undefined;
        // walked with resolution off: one hop sees past the deferral, and a lazy that yields only another unresolved lazy is generative, so it stops there
        merge(inner ? isRecursive(inner, stack, false) : ASSUMED);
        break;
      }
    // a leaf by choice: `parts` are regex fragments, not data positions
    case "template_literal":
    // leaves
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default:
      {
        // a new built-in kind becomes a compile error here
        kind;
        // a user-defined kind can still hold children, and only its author knows where, so fall back to scanning the def — skipping accessors, since reading one can run user code
        for (const key in def) {
          const desc = Object.getOwnPropertyDescriptor(def, key);
          if (!desc || desc.get) continue;
          const value = desc.value;
          if (!value || typeof value !== "object") continue;
          if (value._zod) check(value);else if (Array.isArray(value)) for (const el of value) check(el);
        }
      }
  }
  stack.delete(inst);
  return settle(inst, result);
}

/** An assumed answer must not outlive the resolution that settles it, so only a certain one is cached. */
function settle(inst, answer) {
  if (answer !== ASSUMED) recursive.set(inst, answer === PROVEN);
  return answer;
}

/**
 * Whether one parse can re-enter this schema, i.e. its subtree contains a cycle.
 * Exported for `z.compile`, which refuses to compile such a schema: cycle
 * breaking is driven from here off state keyed on the parse context, and a
 * generated fast path has no context to key on.
 */
function isRecursiveSchema(inst) {
  // z.compile never parses, so nothing would ever resolve a lazy for it; it runs once and already treats a throw here as recursive
  return isRecursive(inst, new Set(), true) !== NONE;
}
function bucketFor(state, inst) {
  let bucket = state.buckets.get(inst);
  if (!bucket) {
    bucket = new WeakMap();
    state.buckets.set(inst, bucket);
  }
  return bucket;
}

// Set immediately before delegating to core and cleared immediately after, so `alloc` registers only for a visit this module is driving.
let handoff;

// Allocated but unfinished entries. `alloc` and the matching pop both happen in the synchronous part of a parse, so they nest even when children are async, and one stack serves every schema.
const open = [];
const memo = {
  alloc(_inst, payload, empty) {
    const bucket = handoff;
    if (!bucket) return empty;
    handoff = undefined;
    const entry = {
      value: empty,
      issues: null
    };
    bucket.set(payload.value, entry);
    open.push(entry);
    return empty;
  },
  guard(inst) {
    var _inst$_zod, _inst$_zod$deferred;
    (_inst$_zod$deferred = (_inst$_zod = inst._zod).deferred) !== null && _inst$_zod$deferred !== void 0 ? _inst$_zod$deferred : _inst$_zod.deferred = [];
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        // The value is a placeholder a back-edge is still waiting on, so the cycle closes through this transform. Its output can't exist in time to bind.
        if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value)) throw new $ZodCyclicError();
        return base(payload, ctx);
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base) inst._zod.run = wrapped;
    });
  },
  attach(inst) {
    var _inst$_zod2, _inst$_zod2$deferred;
    let isRecursiveInst;
    let rechecked = false;
    // a recursive schema is re-entered many times per parse and its bucket never changes
    let lastCtx;
    let lastBucket;

    // Wraps `parse` in a deferred so it sees the container's final parse. Core's own deferred copies `parse` into `run` when there are no checks, and it ran first, so `run` is patched to match; with checks, `run` reads `parse` dynamically.
    (_inst$_zod2$deferred = (_inst$_zod2 = inst._zod).deferred) !== null && _inst$_zod2$deferred !== void 0 ? _inst$_zod2$deferred : _inst$_zod2.deferred = [];
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (isRecursiveInst === undefined) {
          const walked = isRecursive(inst, new Set(), false);
          if (walked === NONE) {
            // Nothing here can ever fire, so take it back out.
            inst._zod.parse = base;
            if (inst._zod.run === wrapped) inst._zod.run = base;
            return base(payload, ctx);
          }
          // this parse resolves the deferred edges on its own path, so ask once more before latching
          if (walked === PROVEN || rechecked) isRecursiveInst = true;else rechecked = true;
        }
        const input = payload.value;
        if (!isRef(input)) return base(payload, ctx);
        let state = ctx[STATE];
        if (!state) {
          state = {
            buckets: new WeakMap(),
            backEdges: undefined
          };
          ctx[STATE] = state;
        }
        let bucket;
        if (lastCtx === ctx) {
          bucket = lastBucket;
        } else {
          bucket = bucketFor(state, inst);
          lastCtx = ctx;
          lastBucket = bucket;
        }
        const hit = bucket.get(input);
        if (hit) {
          payload.value = hit.value;
          if (hit.issues) {
            if (hit.issues.length) payload.issues.push(...cloneIssues(hit.issues));
          } else {
            var _state, _state$backEdges;
            // Still being parsed: its own checks cover it, so skip them here.
            payload.memo = true;
            (_state$backEdges = (_state = state).backEdges) !== null && _state$backEdges !== void 0 ? _state$backEdges : _state.backEdges = new WeakSet();
            state.backEdges.add(hit.value);
          }
          return payload;
        }
        handoff = bucket;
        const depth = open.length;
        const result = base(payload, ctx);
        handoff = undefined;
        // A container that rejected its input outright allocated nothing.
        const entry = open.length > depth ? open.pop() : undefined;

        // Both paths written out so the sync one allocates no closure. It runs once per node, and capturing here cost more than everything else combined.
        if (result instanceof Promise) {
          return result.then(r => {
            if (entry) entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
            return r;
          });
        }
        if (entry) entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
        return result;
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base) inst._zod.run = wrapped;
    });
  }
};

/** The memoizer that gives containers cycle support. `zod` installs it by default; `zod/mini` opts in with `config({ memoizer: memoizer() })`. */
function memoizer() {
  return memo;
}

/** Whether this value is a node a back-edge resolved to before it finished. */
function isBackEdge(ctx, value) {
  var _STATE;
  const backEdges = (_STATE = ctx[STATE]) === null || _STATE === void 0 ? void 0 : _STATE.backEdges;
  return backEdges !== undefined && isRef(value) && backEdges.has(value);
}

},
"zod/core/parse.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.validateAsync = exports.validate = exports.safeParseAsync = exports.safeParse = exports.safeEncodeAsync = exports.safeEncode = exports.safeDecodeAsync = exports.safeDecode = exports.parseAsync = exports.parse = exports.encodeAsync = exports.encode = exports.decodeAsync = exports.decode = exports._safeParseAsync = exports._safeParse = exports._safeEncodeAsync = exports._safeEncode = exports._safeDecodeAsync = exports._safeDecode = exports._parseAsync = exports._parse = exports._encodeAsync = exports._encode = exports._decodeAsync = exports._decode = void 0;
var core = _interopRequireWildcard(require("./core.js"));
var errors = _interopRequireWildcard(require("./errors.js"));
var util = _interopRequireWildcard(require("./util.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
// Always both keys, so the `_params` read site in `_parse` sees one object shape rather than two.
function finalizeParams(callee, params) {
  var _params$callee;
  return {
    callee: (_params$callee = params === null || params === void 0 ? void 0 : params.callee) !== null && _params$callee !== void 0 ? _params$callee : callee,
    Err: params === null || params === void 0 ? void 0 : params.Err
  };
}

///////////        METHODS       ///////////

const _parse = _Err => {
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? {
      ..._ctx,
      async: false
    } : {
      async: false
    };
    const result = schema._zod.run({
      value,
      issues: []
    }, ctx);
    if (result instanceof Promise) {
      throw new core.$ZodAsyncError();
    }
    if (result.issues.length) {
      var _params$Err, _params$callee2;
      const e = new ((_params$Err = _params === null || _params === void 0 ? void 0 : _params.Err) !== null && _params$Err !== void 0 ? _params$Err : _Err)(result.issues.map(iss => util.finalizeIssue(iss, ctx, core.config())));
      util.captureStackTrace(e, (_params$callee2 = _params === null || _params === void 0 ? void 0 : _params.callee) !== null && _params$callee2 !== void 0 ? _params$callee2 : fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
exports._parse = _parse;
const parse = exports.parse = /* @__PURE__*/_parse(errors.$ZodRealError);
const _parseAsync = _Err => {
  const fn = async (schema, value, _ctx, params) => {
    const ctx = _ctx ? {
      ..._ctx,
      async: true
    } : {
      async: true
    };
    let result = schema._zod.run({
      value,
      issues: []
    }, ctx);
    if (result instanceof Promise) result = await result;
    if (result.issues.length) {
      var _params$Err2, _params$callee3;
      const e = new ((_params$Err2 = params === null || params === void 0 ? void 0 : params.Err) !== null && _params$Err2 !== void 0 ? _params$Err2 : _Err)(result.issues.map(iss => util.finalizeIssue(iss, ctx, core.config())));
      util.captureStackTrace(e, (_params$callee3 = params === null || params === void 0 ? void 0 : params.callee) !== null && _params$callee3 !== void 0 ? _params$callee3 : fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
exports._parseAsync = _parseAsync;
const parseAsync = exports.parseAsync = /* @__PURE__*/_parseAsync(errors.$ZodRealError);
const _safeParse = _Err => (schema, value, _ctx) => {
  const ctx = _ctx ? {
    ..._ctx,
    async: false
  } : {
    async: false
  };
  const result = schema._zod.run({
    value,
    issues: []
  }, ctx);
  if (result instanceof Promise) {
    throw new core.$ZodAsyncError();
  }
  return result.issues.length ? failure(_Err, result.issues, ctx) : {
    success: true,
    data: result.value
  };
};
exports._safeParse = _safeParse;
const safeParse = exports.safeParse = /* @__PURE__*/_safeParse(errors.$ZodRealError);

// the error is built on the first read of `error`: finalizing the issues and constructing the instance is most of a failing parse, and a caller that only branches on `success` never pays it. a getter in the literal keeps this small; the alternative, one shared accessor descriptor plus a hidden state slot, reads ~15% faster but costs ~75 B gzipped in every bundle
function failure(Err, issues, ctx) {
  let error;
  return {
    success: false,
    get error() {
      if (!error) {
        error = new Err(issues.map(iss => util.finalizeIssue(iss, ctx, core.config())));
        // finalizeIssue drops `input`, so the built error holds nothing; keeping the raw issues past this point pins the parsed value for the life of the result
        issues = undefined;
        ctx = undefined;
      }
      return error;
    },
    set error(e) {
      error = e;
      // a replacement makes the getter's branch unreachable, so the captures have to go here too
      issues = undefined;
      ctx = undefined;
    }
  };
}
const _safeParseAsync = _Err => async (schema, value, _ctx) => {
  const ctx = _ctx ? {
    ..._ctx,
    async: true
  } : {
    async: true
  };
  let result = schema._zod.run({
    value,
    issues: []
  }, ctx);
  if (result instanceof Promise) result = await result;
  return result.issues.length ? failure(_Err, result.issues, ctx) : {
    success: true,
    data: result.value
  };
};
exports._safeParseAsync = _safeParseAsync;
const safeParseAsync = exports.safeParseAsync = /* @__PURE__*/_safeParseAsync(errors.$ZodRealError);

// registry mirrors of the compiler's sentinels, so this module never imports the compiler
const COMPILE_INVALID = /* @__PURE__ */Symbol.for("zod.compile.invalid");
const COMPILE_FALLBACK = /* @__PURE__ */Symbol.for("zod.compile.fallback");
// Deliberately tiny, because v8 will not inline a body carrying the fallback's object literals and throw. Everything that is not the compiled happy path lives in validateFallback, and that split is worth ~35% on a compiled schema.
const validate = (schema, value, _ctx) => {
  const validator = schema._zod.bag.validator;
  if (validator !== undefined) {
    if (validator(value) !== COMPILE_INVALID) return true;
    // a definite sentinel means the runtime would reject, so skip the re-parse; a ctx can still change the answer
    if (validator.definite === true && _ctx === undefined) return false;
  }
  return validateFallback(schema, value, _ctx);
};
exports.validate = validate;
function validateFallback(schema, value, _ctx) {
  const ctx = _ctx ? {
    ..._ctx,
    async: false,
    abortEarly: true
  } : {
    async: false,
    abortEarly: true
  };
  const fallbackRun = schema._zod.bag.fallbackRun;
  let result;
  if (fallbackRun) {
    // skip nested fast paths on the fallback, so user callbacks keep the at-most-twice bound
    ctx[COMPILE_FALLBACK] = true;
    result = fallbackRun({
      value,
      issues: []
    }, ctx);
  } else {
    result = schema._zod.run({
      value,
      issues: []
    }, ctx);
  }
  if (result instanceof Promise) {
    throw new core.$ZodAsyncError();
  }
  return result.issues.length === 0;
}
// no fast path: the compiler keeps async parses on the runtime, because a promise-returning callback that is not declared async compiles to a throw
const validateAsync = async (schema, value, _ctx) => {
  const ctx = _ctx ? {
    ..._ctx,
    async: true,
    abortEarly: true
  } : {
    async: true,
    abortEarly: true
  };
  let result = schema._zod.run({
    value,
    issues: []
  }, ctx);
  if (result instanceof Promise) result = await result;
  return result.issues.length === 0;
};

// Codec functions
exports.validateAsync = validateAsync;
const _encode = _Err => {
  const parse = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? {
      ..._ctx,
      direction: "backward"
    } : {
      direction: "backward"
    };
    return parse(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
exports._encode = _encode;
const encode = exports.encode = /* @__PURE__*/_encode(errors.$ZodRealError);
const _decode = _Err => {
  const parse = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    return parse(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
exports._decode = _decode;
const decode = exports.decode = /* @__PURE__*/_decode(errors.$ZodRealError);
const _encodeAsync = _Err => {
  const parseAsync = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    const ctx = _ctx ? {
      ..._ctx,
      direction: "backward"
    } : {
      direction: "backward"
    };
    return await parseAsync(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
exports._encodeAsync = _encodeAsync;
const encodeAsync = exports.encodeAsync = /* @__PURE__*/_encodeAsync(errors.$ZodRealError);
const _decodeAsync = _Err => {
  const parseAsync = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    return await parseAsync(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
exports._decodeAsync = _decodeAsync;
const decodeAsync = exports.decodeAsync = /* @__PURE__*/_decodeAsync(errors.$ZodRealError);
const _safeEncode = _Err => (schema, value, _ctx) => {
  const ctx = _ctx ? {
    ..._ctx,
    direction: "backward"
  } : {
    direction: "backward"
  };
  return _safeParse(_Err)(schema, value, ctx);
};
exports._safeEncode = _safeEncode;
const safeEncode = exports.safeEncode = /* @__PURE__*/_safeEncode(errors.$ZodRealError);
const _safeDecode = _Err => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
exports._safeDecode = _safeDecode;
const safeDecode = exports.safeDecode = /* @__PURE__*/_safeDecode(errors.$ZodRealError);
const _safeEncodeAsync = _Err => async (schema, value, _ctx) => {
  const ctx = _ctx ? {
    ..._ctx,
    direction: "backward"
  } : {
    direction: "backward"
  };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
exports._safeEncodeAsync = _safeEncodeAsync;
const safeEncodeAsync = exports.safeEncodeAsync = /* @__PURE__*/_safeEncodeAsync(errors.$ZodRealError);
const _safeDecodeAsync = _Err => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
exports._safeDecodeAsync = _safeDecodeAsync;
const safeDecodeAsync = exports.safeDecodeAsync = /* @__PURE__*/_safeDecodeAsync(errors.$ZodRealError);

},
"zod/core/regexes.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.date = exports.currencyCode = exports.cuid2 = exports.cuid = exports.creditCard = exports.cidrv6 = exports.cidrv4 = exports.browserEmail = exports.boolean = exports.bigint = exports.base64url = exports.base64 = exports.anyString = void 0;
exports.datetime = datetime;
exports.email = exports.e164 = exports.duration = exports.domain = void 0;
exports.emoji = emoji;
exports.nanoid = exports.md5_hex = exports.md5_base64url = exports.md5_base64 = exports.mac = exports.lowercase = exports.ksuid = exports.ipv6 = exports.ipv4 = exports.integer = exports.idnEmail = exports.iban = exports.httpProtocol = exports.html5Email = exports.hostname = exports.hex = exports.guid = exports.extendedDuration = void 0;
exports.nanoidOfLength = nanoidOfLength;
exports.string = exports.sha512_hex = exports.sha512_base64url = exports.sha512_base64 = exports.sha384_hex = exports.sha384_base64url = exports.sha384_base64 = exports.sha256_hex = exports.sha256_base64url = exports.sha256_base64 = exports.sha1_hex = exports.sha1_base64url = exports.sha1_base64 = exports.rfc5322Email = exports.number = exports.null = void 0;
exports.time = time;
exports.xid = exports.uuid7 = exports.uuid6 = exports.uuid4 = exports.uuid = exports.uppercase = exports.unicodeEmail = exports.undefined = exports.ulid = void 0;
var util = _interopRequireWildcard(require("./util.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
/**
 * @deprecated CUID v1 is deprecated by its authors due to information leakage
 * (timestamps embedded in the id). Use {@link cuid2} instead.
 * See https://github.com/paralleldrive/cuid.
 */
const cuid = exports.cuid = /^[cC][0-9a-z]{6,}$/;
const cuid2 = exports.cuid2 = /^[0-9a-z]+$/;
const ulid = exports.ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
const xid = exports.xid = /^[0-9a-vA-V]{20}$/;
const ksuid = exports.ksuid = /^[A-Za-z0-9]{27}$/;
const nanoid = exports.nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
  return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}

/** ISO 8601-1 duration regex. Does not support the 8601-2 extensions like negative durations or fractional/negative components. */
const duration = exports.duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;

/** Implements ISO 8601-2 extensions like explicit +- prefixes, mixing weeks with other units, and fractional/negative components. */
const extendedDuration = exports.extendedDuration = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;

/** A regex for any UUID-like identifier: 8-4-4-4-12 hex pattern */
const guid = exports.guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;

/** Returns a regex for validating an RFC 9562/4122 UUID.
 *
 * @param version Optionally specify a version 1-8. If no version is specified, all versions are supported. */
const uuid = version => {
  if (!version) return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
exports.uuid = uuid;
const uuid4 = exports.uuid4 = /*@__PURE__*/uuid(4);
const uuid6 = exports.uuid6 = /*@__PURE__*/uuid(6);
const uuid7 = exports.uuid7 = /*@__PURE__*/uuid(7);

/** Practical email validation */
const email = exports.email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;

/** Equivalent to the HTML5 input[type=email] validation implemented by browsers. Source: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/email */
const html5Email = exports.html5Email = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

/** The classic emailregex.com regex for RFC 5322-compliant emails */
const rfc5322Email = exports.rfc5322Email = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

/** A loose regex that allows Unicode characters, enforces length limits, and that's about it. */
const unicodeEmail = exports.unicodeEmail = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u;
const idnEmail = exports.idnEmail = unicodeEmail;
const browserEmail = exports.browserEmail = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
// from https://thekevinscott.com/emojis-in-javascript/#writing-a-regular-expression

// Single character class, not an alternation: the two properties overlap (U+1F9B0-U+1F9B3), so `(A|B)+` backtracks exponentially on a failed match. The leading lookahead then demands one anchor — a pictograph, a regional indicator, or the enclosing keycap — because `\p{Emoji_Component}` on its own covers ASCII digits, `#`, `*`, ZWJ, variation selectors and skin tone modifiers, none of which is an emoji without a base.
const _emoji = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
const ipv4 = exports.ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
const ipv6 = exports.ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
const mac = delimiter => {
  const escapedDelim = util.escapeRegex(delimiter !== null && delimiter !== void 0 ? delimiter : ":");
  return new RegExp(`^(?:[0-9A-F]{2}${escapedDelim}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${escapedDelim}){5}[0-9a-f]{2}$`);
};
exports.mac = mac;
const cidrv4 = exports.cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
const cidrv6 = exports.cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;

// https://stackoverflow.com/questions/7860392/determine-if-string-is-in-base64-using-javascript
const base64 = exports.base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
const base64url = exports.base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;

// based on https://stackoverflow.com/questions/106179/regular-expression-to-match-dns-hostname-or-ip-address
// export const hostname: RegExp = /^([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+$/;
const hostname = exports.hostname = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/;
const domain = exports.domain = /^(?=.{1,253}$)([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/;
const httpProtocol = exports.httpProtocol = /^https?$/;

// https://blog.stevenlevithan.com/archives/validate-phone-number#r4-3 (regex sans spaces) E.164: leading digit must be 1-9; total digits (excluding '+') between 7-15
const e164 = exports.e164 = /^\+[1-9]\d{6,14}$/;

// Credit card shape: 12–19 digits, optionally separated by single spaces or single hyphens. ISO/IEC 7812 caps the PAN at 19 digits; 12 is the shortest issued length (Maestro).
const creditCard = exports.creditCard = /^\d(?:[ -]?\d){11,18}$/;

// ISO 4217 alpha codes from the SIX list, regenerated by scripts/update-iso-4217.ts
const currencyCode = exports.currencyCode = /^(?:AED|AFN|ALL|AMD|AOA|ARS|AUD|AWG|AZN|BAM|BBD|BDT|BHD|BIF|BMD|BND|BOB|BOV|BRL|BSD|BTN|BWP|BYN|BZD|CAD|CDF|CHE|CHF|CHW|CLF|CLP|CNY|COP|COU|CRC|CUP|CVE|CZK|DJF|DKK|DOP|DZD|EGP|ERN|ETB|EUR|FJD|FKP|GBP|GEL|GHS|GIP|GMD|GNF|GTQ|GYD|HKD|HNL|HTG|HUF|IDR|ILS|INR|IQD|IRR|ISK|JMD|JOD|JPY|KES|KGS|KHR|KMF|KPW|KRW|KWD|KYD|KZT|LAK|LBP|LKR|LRD|LSL|LYD|MAD|MDL|MGA|MKD|MMK|MNT|MOP|MRU|MUR|MVR|MWK|MXN|MXV|MYR|MZN|NAD|NGN|NIO|NOK|NPR|NZD|OMR|PAB|PEN|PGK|PHP|PKR|PLN|PYG|QAR|RON|RSD|RUB|RWF|SAR|SBD|SCR|SDG|SEK|SGD|SHP|SLE|SOS|SRD|SSP|STN|SVC|SYP|SZL|THB|TJS|TMT|TND|TOP|TRY|TTD|TWD|TZS|UAH|UGX|USD|USN|UYI|UYU|UYW|UZS|VED|VES|VND|VUV|WST|XAD|XAF|XAG|XAU|XBA|XBB|XBC|XBD|XCD|XCG|XDR|XOF|XPD|XPF|XPT|XSU|XTS|XUA|XXX|YER|ZAR|ZMW|ZWG)$/;

// iban electronic format: 2-letter country, check digits 02-98 (the only values `98 - remainder` can produce), 11-30 bban characters
const iban = exports.iban = /^[A-Z]{2}(?!00|01|99)\d{2}[A-Z0-9]{11,30}$/;
const dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;

/** Anchors a pattern source. The interpolation lives here rather than at the call site because
 * esbuild will not drop a `@__PURE__` call whose own argument interpolates a variable, but it
 * will drop `anchor(dateSource)`. Keeping it inline pinned `date` into every bundle. */
function anchor(source) {
  return new RegExp(`^${source}$`);
}
const date = exports.date = /*@__PURE__*/anchor(dateSource);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}

// Adapted from https://stackoverflow.com/a/3143231
function datetime(args) {
  const opts = ["Z"];
  // if (args.offset) opts.push(`([+-]\\d{2}:\\d{2})`);
  if (args.offset) opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);

  // RFC 3339 mandates seconds wherever the time carries a `Z` or an offset, so only the unqualified form `local` adds may omit them
  const qualified = `${timeSource({
    precision: args.precision,
    seconds: true
  })}(?:${opts.join("|")})`;
  const timeRegex = args.local ? `${qualified}|${timeSource({
    precision: args.precision
  })}` : qualified;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}

// the unbounded form of `string()` as a literal, so every plain string shares one instance instead of building its own
const anyString = exports.anyString = /^[\s\S]{0,}$/;
const string = params => {
  var _params$minimum, _params$maximum;
  const regex = params ? `[\\s\\S]{${(_params$minimum = params === null || params === void 0 ? void 0 : params.minimum) !== null && _params$minimum !== void 0 ? _params$minimum : 0},${(_params$maximum = params === null || params === void 0 ? void 0 : params.maximum) !== null && _params$maximum !== void 0 ? _params$maximum : ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
exports.string = string;
const bigint = exports.bigint = /^-?\d+n?$/;
const integer = exports.integer = /^-?\d+$/;
const number = exports.number = /^-?\d+(?:\.\d+)?$/;
const boolean = exports.boolean = /^(?:true|false)$/i;
const _null = exports.null = /^null$/i;
const _undefined = exports.undefined = /^undefined$/i;
// regex for string with no uppercase letters
const lowercase = exports.lowercase = /^[^A-Z]*$/;
// regex for string with no lowercase letters
const uppercase = exports.uppercase = /^[^a-z]*$/;

// regex for hexadecimal strings (any length)
const hex = exports.hex = /^[0-9a-fA-F]*$/;

// Hash regexes for different algorithms and encodings

// Helper function to create base64 regex with exact length and padding
function fixedBase64(bodyLength, padding) {
  return new RegExp(`^[A-Za-z0-9+/]{${bodyLength}}${padding}$`);
}

// Helper function to create base64url regex with exact length (no padding)
function fixedBase64url(length) {
  return new RegExp(`^[A-Za-z0-9_-]{${length}}$`);
}

// MD5 (16 bytes): base64 = 24 chars total (22 + "==")
const md5_hex = exports.md5_hex = /^[0-9a-fA-F]{32}$/;
const md5_base64 = exports.md5_base64 = /*@__PURE__*/fixedBase64(22, "==");
const md5_base64url = exports.md5_base64url = /*@__PURE__*/fixedBase64url(22);

// SHA1 (20 bytes): base64 = 28 chars total (27 + "=")
const sha1_hex = exports.sha1_hex = /^[0-9a-fA-F]{40}$/;
const sha1_base64 = exports.sha1_base64 = /*@__PURE__*/fixedBase64(27, "=");
const sha1_base64url = exports.sha1_base64url = /*@__PURE__*/fixedBase64url(27);

// SHA256 (32 bytes): base64 = 44 chars total (43 + "=")
const sha256_hex = exports.sha256_hex = /^[0-9a-fA-F]{64}$/;
const sha256_base64 = exports.sha256_base64 = /*@__PURE__*/fixedBase64(43, "=");
const sha256_base64url = exports.sha256_base64url = /*@__PURE__*/fixedBase64url(43);

// SHA384 (48 bytes): base64 = 64 chars total (no padding)
const sha384_hex = exports.sha384_hex = /^[0-9a-fA-F]{96}$/;
const sha384_base64 = exports.sha384_base64 = /*@__PURE__*/fixedBase64(64, "");
const sha384_base64url = exports.sha384_base64url = /*@__PURE__*/fixedBase64url(64);

// SHA512 (64 bytes): base64 = 88 chars total (86 + "==")
const sha512_hex = exports.sha512_hex = /^[0-9a-fA-F]{128}$/;
const sha512_base64 = exports.sha512_base64 = /*@__PURE__*/fixedBase64(86, "==");
const sha512_base64url = exports.sha512_base64url = /*@__PURE__*/fixedBase64url(86);

},
"zod/core/registries.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.globalRegistry = exports.$output = exports.$input = exports.$ZodRegistry = void 0;
exports.registry = registry;
var _ref, _ref$__zod_globalRegi;
const $output = exports.$output = /*@__PURE__*/Symbol("ZodOutput");
const $input = exports.$input = /*@__PURE__*/Symbol("ZodInput");
class $ZodRegistry {
  constructor() {
    this._meta = void 0;
    this._schema = void 0;
    this._map = new WeakMap();
    this._idmap = new Map();
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap();
    this._idmap = new Map();
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    // return this._map.get(schema) as any;

    // inherit metadata
    const p = schema._zod.parent;
    if (p) {
      var _this$get;
      const pm = {
        ...((_this$get = this.get(p)) !== null && _this$get !== void 0 ? _this$get : {})
      };
      delete pm.id; // do not inherit id
      const f = {
        ...pm,
        ...this._map.get(schema)
      };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
exports.$ZodRegistry = $ZodRegistry;
// registries
function registry() {
  return new $ZodRegistry();
}
(_ref$__zod_globalRegi = (_ref = globalThis).__zod_globalRegistry) !== null && _ref$__zod_globalRegi !== void 0 ? _ref$__zod_globalRegi : _ref.__zod_globalRegistry = registry();
const globalRegistry = exports.globalRegistry = globalThis.__zod_globalRegistry;

},
"zod/core/schemas.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.base64urlCharset = exports.base64Charset = exports.URL_UNPARSEABLE = exports.URL_BAD_FORMAT = exports.$ZodXor = exports.$ZodXID = exports.$ZodVoid = exports.$ZodUnknown = exports.$ZodUnion = exports.$ZodUndefined = exports.$ZodUUID = exports.$ZodURL = exports.$ZodULID = exports.$ZodType = exports.$ZodTuple = exports.$ZodTransform = exports.$ZodTemplateLiteral = exports.$ZodSymbol = exports.$ZodSuccess = exports.$ZodStringFormat = exports.$ZodString = exports.$ZodSet = exports.$ZodRecord = exports.$ZodReadonly = exports.$ZodPromise = exports.$ZodPreprocess = exports.$ZodPrefault = exports.$ZodPipe = exports.$ZodOptional = exports.$ZodObjectJIT = exports.$ZodObject = exports.$ZodNumberFormat = exports.$ZodNumber = exports.$ZodNullable = exports.$ZodNull = exports.$ZodNonOptional = exports.$ZodNever = exports.$ZodNanoID = exports.$ZodNaN = exports.$ZodMap = exports.$ZodMAC = exports.$ZodLiteral = exports.$ZodLazy = exports.$ZodKSUID = exports.$ZodJWT = exports.$ZodIntersection = exports.$ZodISOTime = exports.$ZodISODuration = exports.$ZodISODateTime = exports.$ZodISODate = exports.$ZodIPv6 = exports.$ZodIPv4 = exports.$ZodIBAN = exports.$ZodGUID = exports.$ZodFunction = exports.$ZodFile = exports.$ZodExactOptional = exports.$ZodEnum = exports.$ZodEmoji = exports.$ZodEmail = exports.$ZodE164 = exports.$ZodDiscriminatedUnion = exports.$ZodDefault = exports.$ZodDate = exports.$ZodCustomStringFormat = exports.$ZodCustom = exports.$ZodCreditCard = exports.$ZodCodec = exports.$ZodCatch = exports.$ZodCUID2 = exports.$ZodCUID = exports.$ZodCIDRv6 = exports.$ZodCIDRv4 = exports.$ZodBoolean = exports.$ZodBigIntFormat = exports.$ZodBigInt = exports.$ZodBase64URL = exports.$ZodBase64 = exports.$ZodArray = exports.$ZodAny = void 0;
exports.canParseURL = canParseURL;
Object.defineProperty(exports, "clone", {
  enumerable: true,
  get: function () {
    return util.clone;
  }
});
exports.getDiscriminatedOption = getDiscriminatedOption;
exports.isValidBase64 = isValidBase64;
exports.isValidBase64URL = isValidBase64URL;
exports.isValidCIDRv6 = isValidCIDRv6;
exports.isValidCreditCard = isValidCreditCard;
exports.isValidIBAN = isValidIBAN;
exports.isValidIPv6 = isValidIPv6;
exports.isValidJWT = isValidJWT;
exports.mergeValues = mergeValues;
exports.parseURLObject = parseURLObject;
exports.standardProps = standardProps;
exports.stripTabAndNewline = stripTabAndNewline;
exports.urlHostnameOk = urlHostnameOk;
exports.urlProtocolOk = urlProtocolOk;
exports.validateURL = validateURL;
var checks = _interopRequireWildcard(require("./checks.js"));
var core = _interopRequireWildcard(require("./core.js"));
var _doc = require("./doc.js");
var _parse = require("./parse.js");
var regexes = _interopRequireWildcard(require("./regexes.js"));
var util = _interopRequireWildcard(require("./util.js"));
var _versions = require("./versions.js");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
/////////////////////////////   PARSE   //////////////////////////////

/** @internal */

/** Gives a container cycle support: `attach` wraps its parse, and `alloc` registers the object it builds into before any child is parsed so a reference back to the same input resolves to it. */

/////////////////////////////   SCHEMAS   //////////////////////////////

/** @internal */

const $ZodType = exports.$ZodType = /*@__PURE__*/core.$constructor("$ZodType", (inst, def) => {
  inst !== null && inst !== void 0 ? inst : inst = {};
  inst._zod.def = def; // set _def property
  inst._zod.bag = inst._zod.bag || {}; // initialize _bag object
  inst._zod.version = _versions.version;
  const defChecks = inst._zod.def.checks;
  // if inst is itself a checks.$ZodCheck, run it as a check
  const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...(defChecks !== null && defChecks !== void 0 ? defChecks : [])] : defChecks !== null && defChecks !== void 0 && defChecks.length ? [...defChecks] : [];
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    var _inst$_zod, _inst$_zod$deferred, _inst$_zod$deferred2;
    // deferred initializer inst._zod.parse is not yet defined
    (_inst$_zod$deferred = (_inst$_zod = inst._zod).deferred) !== null && _inst$_zod$deferred !== void 0 ? _inst$_zod$deferred : _inst$_zod.deferred = [];
    (_inst$_zod$deferred2 = inst._zod.deferred) === null || _inst$_zod$deferred2 === void 0 || _inst$_zod$deferred2.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      if (payload.memo) return payload;
      let isAborted = util.aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (util.explicitlyAborted(payload)) continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun) continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && (ctx === null || ctx === void 0 ? void 0 : ctx.async) === false) {
          throw new core.$ZodAsyncError();
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult !== null && asyncResult !== void 0 ? asyncResult : Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen) return;
            util.attachSchema(payload.issues, currLen, inst);
            if (!isAborted) isAborted = util.aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen) continue;
          util.attachSchema(payload.issues, currLen, inst);
          if (!isAborted) isAborted = util.aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      // abort if the canary is aborted
      if (util.aborted(canary)) {
        canary.aborted = true;
        return canary;
      }

      // run checks first, then
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false) throw new core.$ZodAsyncError();
        return checkResult.then(checkResult => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        // run canary initial pass (no checks)
        const canary = inst._zod.parse({
          value: payload.value,
          issues: []
        }, {
          ...ctx,
          skipChecks: true
        });
        if (canary instanceof Promise) {
          return canary.then(canary => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }

      // forward
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false) throw new core.$ZodAsyncError();
        return result.then(result => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return util.hide(this, "~standard", standardProps(this));
  },
  set "~standard"(value) {
    util.own(this, "~standard", value);
  }
});

/** The Standard Schema surface for `inst`. Shared so wrappers can extend it without forcing it. */
// a Standard Schema result only reports issues, so a failure finalizes them straight off the raw payload: no ZodError, and no lazy result to read through
const toStandardResult = (r, ctx) => r.issues.length ? {
  issues: r.issues.map(iss => util.finalizeIssue(iss, ctx, core.config()))
} : {
  value: r.value
};
async function validateAsync(inst, value) {
  const ctx = {
    async: true
  };
  return toStandardResult(await inst._zod.run({
    value,
    issues: []
  }, ctx), ctx);
}
function standardProps(inst) {
  return {
    validate: value => {
      const ctx = {
        async: false
      };
      try {
        const r = inst._zod.run({
          value,
          issues: []
        }, ctx);
        if (!(r instanceof Promise)) return toStandardResult(r, ctx);
      } catch (_) {}
      // async function so a synchronously throwing check rejects instead of escaping validate
      return validateAsync(inst, value);
    },
    vendor: "zod",
    version: 1
  };
}
//////////////////////////////////////////
//////////////////////////////////////////
//////////                      //////////
//////////      $ZodString      //////////
//////////                      //////////
//////////////////////////////////////////
//////////////////////////////////////////

const $ZodString = exports.$ZodString = /*@__PURE__*/core.$constructor("$ZodString", (inst, def) => {
  var _pattern;
  $ZodType.init(inst, def);
  // a format's own pattern, else unbounded; a template literal derives the check-aware form itself
  inst._zod.pattern = (_pattern = def.pattern) !== null && _pattern !== void 0 ? _pattern : regexes.anyString;
  inst._zod.parse = (payload, _) => {
    if (def.coerce) try {
      payload.value = String(payload.value);
    } catch (_) {}
    if (typeof payload.value === "string") return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});

//////////////////////////////   ZodStringFormat   //////////////////////////////

const $ZodStringFormat = exports.$ZodStringFormat = /*@__PURE__*/core.$constructor("$ZodStringFormat", (inst, def) => {
  // check initialization must come first
  checks.$ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});

//////////////////////////////   ZodGUID   //////////////////////////////

const $ZodGUID = exports.$ZodGUID = /*@__PURE__*/core.$constructor("$ZodGUID", (inst, def) => {
  var _def$pattern;
  (_def$pattern = def.pattern) !== null && _def$pattern !== void 0 ? _def$pattern : def.pattern = regexes.guid;
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodUUID   //////////////////////////////

const $ZodUUID = exports.$ZodUUID = /*@__PURE__*/core.$constructor("$ZodUUID", (inst, def) => {
  var _def$pattern3;
  if (def.version) {
    var _def$pattern2;
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined) throw new Error(`Invalid UUID version: "${def.version}"`);
    (_def$pattern2 = def.pattern) !== null && _def$pattern2 !== void 0 ? _def$pattern2 : def.pattern = regexes.uuid(v);
  } else (_def$pattern3 = def.pattern) !== null && _def$pattern3 !== void 0 ? _def$pattern3 : def.pattern = regexes.uuid();
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodEmail   //////////////////////////////

const $ZodEmail = exports.$ZodEmail = /*@__PURE__*/core.$constructor("$ZodEmail", (inst, def) => {
  var _def$pattern4;
  (_def$pattern4 = def.pattern) !== null && _def$pattern4 !== void 0 ? _def$pattern4 : def.pattern = regexes.email;
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodURL   //////////////////////////////

/** The `://` guard rejected the input before the URL constructor saw it. */
const URL_BAD_FORMAT = exports.URL_BAD_FORMAT = 1;
/** The URL parser rejected the input. */
const URL_UNPARSEABLE = exports.URL_UNPARSEABLE = 2;
function canParseURL(input) {
  try {
    if (typeof URL !== "undefined" && typeof URL.canParse === "function") return URL.canParse(input);
    new URL(input);
    return true;
  } catch {
    return false;
  }
}
function validateURL(trimmed, def) {
  if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) {
    return canParseURL(trimmed) || URL_UNPARSEABLE;
  }
  return parseURLObject(trimmed, def);
}

/** Parses a URL while preserving the non-normalizing HTTP guard. */
function parseURLObject(trimmed, def) {
  var _def$protocol;
  // When normalize is off, require :// for http/https URLs. This prevents strings like "http:example.com" or "https:/path" from being silently accepted
  if (!def.normalize && ((_def$protocol = def.protocol) === null || _def$protocol === void 0 ? void 0 : _def$protocol.source) === regexes.httpProtocol.source && !/^https?:\/\//i.test(trimmed)) {
    return URL_BAD_FORMAT;
  }
  try {
    if (typeof URL !== "undefined") {
      var _URLStatic$parse;
      const URLStatic = URL;
      if (typeof URLStatic.parse === "function") return (_URLStatic$parse = URLStatic.parse(trimmed)) !== null && _URLStatic$parse !== void 0 ? _URLStatic$parse : URL_UNPARSEABLE;
    }
    // @ts-ignore
    return new URL(trimmed);
  } catch {
    return URL_UNPARSEABLE;
  }
}
const asciiTabOrNewline = /[\t\n\r]/g;

/** The URL parser deletes every ASCII tab, LF and CR from its input before it parses, so `new URL("https://exa\nmple.com")` reports on `example.com`. Applying the same deletion to the returned value closes the half of that divergence which can move the host; the parser's other rewrite, stripping C0 controls at the edges, cannot. */
function stripTabAndNewline(value) {
  return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url, hostname) {
  hostname.lastIndex = 0;
  return hostname.test(url.hostname);
}
function urlProtocolOk(url, protocol) {
  protocol.lastIndex = 0;
  return protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol);
}
const $ZodURL = exports.$ZodURL = /*@__PURE__*/core.$constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = payload => {
    try {
      // Trim whitespace from input
      const trimmed = payload.value.trim();
      const url = validateURL(trimmed, def);
      if (url === URL_BAD_FORMAT) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url === URL_UNPARSEABLE) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url === true) {
        payload.value = stripTabAndNewline(trimmed);
        return;
      }
      if (def.hostname && !urlHostnameOk(url, def.hostname)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid hostname",
          pattern: def.hostname.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      if (def.protocol && !urlProtocolOk(url, def.protocol)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid protocol",
          pattern: def.protocol.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }

      // Set the output value based on normalize flag
      payload.value = def.normalize ? url.href : stripTabAndNewline(trimmed);
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});

//////////////////////////////   ZodEmoji   //////////////////////////////

const $ZodEmoji = exports.$ZodEmoji = /*@__PURE__*/core.$constructor("$ZodEmoji", (inst, def) => {
  var _def$pattern5;
  (_def$pattern5 = def.pattern) !== null && _def$pattern5 !== void 0 ? _def$pattern5 : def.pattern = regexes.emoji();
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodNanoID   //////////////////////////////

const $ZodNanoID = exports.$ZodNanoID = /*@__PURE__*/core.$constructor("$ZodNanoID", (inst, def) => {
  var _def$pattern6;
  if (def.length !== undefined && (!Number.isInteger(def.length) || def.length < 1)) throw new Error(`Invalid nanoid length: ${def.length}`);
  (_def$pattern6 = def.pattern) !== null && _def$pattern6 !== void 0 ? _def$pattern6 : def.pattern = def.length === undefined ? regexes.nanoid : regexes.nanoidOfLength(def.length);
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodCUID   //////////////////////////////

/**
 * @deprecated CUID v1 is deprecated by its authors due to information leakage
 * (timestamps embedded in the id). Use {@link $ZodCUID2} instead.
 * See https://github.com/paralleldrive/cuid.
 */

/**
 * @deprecated CUID v1 is deprecated by its authors due to information leakage
 * (timestamps embedded in the id). Use {@link $ZodCUID2} instead.
 * See https://github.com/paralleldrive/cuid.
 */

/**
 * @deprecated CUID v1 is deprecated by its authors due to information leakage
 * (timestamps embedded in the id). Use {@link $ZodCUID2} instead.
 * See https://github.com/paralleldrive/cuid.
 */

/**
 * @deprecated CUID v1 is deprecated by its authors due to information leakage
 * (timestamps embedded in the id). Use {@link $ZodCUID2} instead.
 * See https://github.com/paralleldrive/cuid.
 */
const $ZodCUID = exports.$ZodCUID = /*@__PURE__*/core.$constructor("$ZodCUID", (inst, def) => {
  var _def$pattern7;
  (_def$pattern7 = def.pattern) !== null && _def$pattern7 !== void 0 ? _def$pattern7 : def.pattern = regexes.cuid;
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodCUID2   //////////////////////////////

const $ZodCUID2 = exports.$ZodCUID2 = /*@__PURE__*/core.$constructor("$ZodCUID2", (inst, def) => {
  var _def$pattern8;
  (_def$pattern8 = def.pattern) !== null && _def$pattern8 !== void 0 ? _def$pattern8 : def.pattern = regexes.cuid2;
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodULID   //////////////////////////////

const $ZodULID = exports.$ZodULID = /*@__PURE__*/core.$constructor("$ZodULID", (inst, def) => {
  var _def$pattern9;
  (_def$pattern9 = def.pattern) !== null && _def$pattern9 !== void 0 ? _def$pattern9 : def.pattern = regexes.ulid;
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodXID   //////////////////////////////

const $ZodXID = exports.$ZodXID = /*@__PURE__*/core.$constructor("$ZodXID", (inst, def) => {
  var _def$pattern0;
  (_def$pattern0 = def.pattern) !== null && _def$pattern0 !== void 0 ? _def$pattern0 : def.pattern = regexes.xid;
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodKSUID   //////////////////////////////

const $ZodKSUID = exports.$ZodKSUID = /*@__PURE__*/core.$constructor("$ZodKSUID", (inst, def) => {
  var _def$pattern1;
  (_def$pattern1 = def.pattern) !== null && _def$pattern1 !== void 0 ? _def$pattern1 : def.pattern = regexes.ksuid;
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodISODateTime   //////////////////////////////

const $ZodISODateTime = exports.$ZodISODateTime = /*@__PURE__*/core.$constructor("$ZodISODateTime", (inst, def) => {
  var _def$pattern10;
  (_def$pattern10 = def.pattern) !== null && _def$pattern10 !== void 0 ? _def$pattern10 : def.pattern = regexes.datetime(def);
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodISODate   //////////////////////////////

const $ZodISODate = exports.$ZodISODate = /*@__PURE__*/core.$constructor("$ZodISODate", (inst, def) => {
  var _def$pattern11;
  (_def$pattern11 = def.pattern) !== null && _def$pattern11 !== void 0 ? _def$pattern11 : def.pattern = regexes.date;
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodISOTime   //////////////////////////////

const $ZodISOTime = exports.$ZodISOTime = /*@__PURE__*/core.$constructor("$ZodISOTime", (inst, def) => {
  var _def$pattern12;
  (_def$pattern12 = def.pattern) !== null && _def$pattern12 !== void 0 ? _def$pattern12 : def.pattern = regexes.time(def);
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodISODuration   //////////////////////////////

const $ZodISODuration = exports.$ZodISODuration = /*@__PURE__*/core.$constructor("$ZodISODuration", (inst, def) => {
  var _def$pattern13;
  (_def$pattern13 = def.pattern) !== null && _def$pattern13 !== void 0 ? _def$pattern13 : def.pattern = regexes.duration;
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodIPv4   //////////////////////////////

const $ZodIPv4 = exports.$ZodIPv4 = /*@__PURE__*/core.$constructor("$ZodIPv4", (inst, def) => {
  var _def$pattern14;
  (_def$pattern14 = def.pattern) !== null && _def$pattern14 !== void 0 ? _def$pattern14 : def.pattern = regexes.ipv4;
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodIPv6   //////////////////////////////

/** An IPv6 address is written with hex digits, colons and dots, and nothing else. The guard is what makes the check below an IPv6 check: `new URL("http://[...]")` parses an authority, not an address, so `@` and `\` re-delimit it and `"::@1\\"` validates against the host `0.0.0.1`. The URL parser also deletes ASCII tab, LF and CR rather than failing, which is how `"::1\n"` validated as `::1`. */
const ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
  if (!ipv6Alphabet.test(value)) return false;
  return canParseURL(`http://[${value}]`);
}
const $ZodIPv6 = exports.$ZodIPv6 = /*@__PURE__*/core.$constructor("$ZodIPv6", (inst, def) => {
  var _def$pattern15;
  (_def$pattern15 = def.pattern) !== null && _def$pattern15 !== void 0 ? _def$pattern15 : def.pattern = regexes.ipv6;
  $ZodStringFormat.init(inst, def);
  inst._zod.check = payload => {
    if (!isValidIPv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});

//////////////////////////////   ZodMAC   //////////////////////////////

const $ZodMAC = exports.$ZodMAC = /*@__PURE__*/core.$constructor("$ZodMAC", (inst, def) => {
  var _def$pattern16;
  (_def$pattern16 = def.pattern) !== null && _def$pattern16 !== void 0 ? _def$pattern16 : def.pattern = regexes.mac(def.delimiter);
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodCIDRv4   //////////////////////////////

const $ZodCIDRv4 = exports.$ZodCIDRv4 = /*@__PURE__*/core.$constructor("$ZodCIDRv4", (inst, def) => {
  var _def$pattern17;
  (_def$pattern17 = def.pattern) !== null && _def$pattern17 !== void 0 ? _def$pattern17 : def.pattern = regexes.cidrv4;
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodCIDRv6   //////////////////////////////

function isValidCIDRv6(value) {
  const parts = value.split("/");
  if (parts.length !== 2) return false;
  const [address, prefix] = parts;
  if (!prefix) return false;
  const prefixNum = Number(prefix);
  if (`${prefixNum}` !== prefix) return false;
  if (prefixNum < 0 || prefixNum > 128) return false;
  return isValidIPv6(address);
}
const $ZodCIDRv6 = exports.$ZodCIDRv6 = /*@__PURE__*/core.$constructor("$ZodCIDRv6", (inst, def) => {
  var _def$pattern18;
  (_def$pattern18 = def.pattern) !== null && _def$pattern18 !== void 0 ? _def$pattern18 : def.pattern = regexes.cidrv6; // not used for validation
  $ZodStringFormat.init(inst, def);
  inst._zod.check = payload => {
    if (!isValidCIDRv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});

//////////////////////////////   ZodBase64   //////////////////////////////
function isValidBase64(data) {
  if (data === "") return true;
  // atob ignores whitespace, so reject it up front.
  if (/\s/.test(data)) return false;
  if (data.length % 4 !== 0) return false;
  try {
    // @ts-ignore
    atob(data);
    return true;
  } catch {
    return false;
  }
}
// lax on purpose: the quantified regexes.base64 overflows the regex stack on multi-MB input and its leading ^$| alternation leaks through template-literal composition; isValidBase64 enforces length and padding
const base64Charset = exports.base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
const $ZodBase64 = exports.$ZodBase64 = /*@__PURE__*/core.$constructor("$ZodBase64", (inst, def) => {
  var _def$pattern19;
  (_def$pattern19 = def.pattern) !== null && _def$pattern19 !== void 0 ? _def$pattern19 : def.pattern = base64Charset;
  $ZodStringFormat.init(inst, def);
  inst._zod.check = payload => {
    if (isValidBase64(payload.value)) return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});

//////////////////////////////   ZodBase64URL   //////////////////////////////
// lax on purpose: the quantified regexes.base64url overflows the regex stack on multi-MB input; isValidBase64 enforces length on the padded string
const base64urlCharset = exports.base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
  if (!base64urlCharset.test(data)) return false;
  const base64 = data.replace(/[-_]/g, c => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
const $ZodBase64URL = exports.$ZodBase64URL = /*@__PURE__*/core.$constructor("$ZodBase64URL", (inst, def) => {
  var _def$pattern20;
  (_def$pattern20 = def.pattern) !== null && _def$pattern20 !== void 0 ? _def$pattern20 : def.pattern = base64urlCharset;
  $ZodStringFormat.init(inst, def);
  inst._zod.check = payload => {
    if (isValidBase64URL(payload.value)) return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});

//////////////////////////////   ZodE164   //////////////////////////////

const $ZodE164 = exports.$ZodE164 = /*@__PURE__*/core.$constructor("$ZodE164", (inst, def) => {
  var _def$pattern21;
  (_def$pattern21 = def.pattern) !== null && _def$pattern21 !== void 0 ? _def$pattern21 : def.pattern = regexes.e164;
  $ZodStringFormat.init(inst, def);
});

//////////////////////////////   ZodCreditCard   //////////////////////////////

const CC_SANITIZE = /[- ]/g;

/** Luhn checksum on a digit-only string. Adapted from valibot (MIT). */
function isLuhnAlgo(digits) {
  let length = digits.length;
  let bit = 1;
  let sum = 0;
  while (length) {
    const value = digits.charCodeAt(--length) - 48;
    bit ^= 1;
    sum += bit ? [0, 2, 4, 6, 8, 1, 3, 5, 7, 9][value] : value;
  }
  return sum % 10 === 0;
}
function isValidCreditCard(input) {
  if (!regexes.creditCard.test(input)) return false;
  return isLuhnAlgo(input.replace(CC_SANITIZE, ""));
}
const $ZodCreditCard = exports.$ZodCreditCard = /*@__PURE__*/core.$constructor("$ZodCreditCard", (inst, def) => {
  var _def$pattern22;
  // Shape only — the Luhn check below is not expressible as a pattern, so consumers of `pattern` (JSON Schema, template literals) get the length and separator rules alone.
  (_def$pattern22 = def.pattern) !== null && _def$pattern22 !== void 0 ? _def$pattern22 : def.pattern = regexes.creditCard;
  $ZodStringFormat.init(inst, def);
  inst._zod.check = payload => {
    if (isValidCreditCard(payload.value)) return;
    payload.issues.push({
      code: "invalid_format",
      format: "credit_card",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});

//////////////////////////////   ZodIBAN   //////////////////////////////

// iso 7064 mod 97-10 checksum without BigInt
function isIso7064Mod97(iban) {
  let remainder = 0;
  const len = iban.length;
  for (let i = 4; i < len; i++) {
    const code = iban.charCodeAt(i);
    remainder = (code >= 65 ? remainder * 100 + (code - 55) : remainder * 10 + (code - 48)) % 97;
  }
  for (let i = 0; i < 4; i++) {
    const code = iban.charCodeAt(i);
    remainder = (code >= 65 ? remainder * 100 + (code - 55) : remainder * 10 + (code - 48)) % 97;
  }
  return remainder === 1;
}
function isValidIBAN(input) {
  if (!regexes.iban.test(input)) return false;
  return isIso7064Mod97(input);
}
const $ZodIBAN = exports.$ZodIBAN = /*@__PURE__*/core.$constructor("$ZodIBAN", (inst, def) => {
  var _def$pattern23;
  // shape only — checksum is not expressible as a pattern
  (_def$pattern23 = def.pattern) !== null && _def$pattern23 !== void 0 ? _def$pattern23 : def.pattern = regexes.iban;
  $ZodStringFormat.init(inst, def);
  inst._zod.check = payload => {
    if (isValidIBAN(payload.value)) return;
    payload.issues.push({
      code: "invalid_format",
      format: "iban",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});

//////////////////////////////   ZodJWT   //////////////////////////////

function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3) return false;
    const [header] = tokensParts;
    if (!header) return false;
    // @ts-ignore
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && (parsedHeader === null || parsedHeader === void 0 ? void 0 : parsedHeader.typ) !== "JWT") return false;
    if (!parsedHeader.alg) return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm)) return false;
    return true;
  } catch {
    return false;
  }
}
const $ZodJWT = exports.$ZodJWT = /*@__PURE__*/core.$constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = payload => {
    if (isValidJWT(payload.value, def.alg)) return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});

//////////////////////////////   ZodCustomStringFormat   //////////////////////////////

const $ZodCustomStringFormat = exports.$ZodCustomStringFormat = /*@__PURE__*/core.$constructor("$ZodCustomStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = payload => {
    if (def.fn(payload.value)) return;
    payload.issues.push({
      code: "invalid_format",
      format: def.format,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});

/////////////////////////////////////////
/////////////////////////////////////////
//////////                     //////////
//////////      ZodNumber      //////////
//////////                     //////////
/////////////////////////////////////////
/////////////////////////////////////////

const $ZodNumber = exports.$ZodNumber = /*@__PURE__*/core.$constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = regexes.number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce) try {
      payload.value = Number(payload.value);
    } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...(received ? {
        received
      } : {})
    });
    return payload;
  };
});

///////////////////////////////////////////////
//////////      ZodNumberFormat      //////////
///////////////////////////////////////////////

const $ZodNumberFormat = exports.$ZodNumberFormat = /*@__PURE__*/core.$constructor("$ZodNumberFormat", (inst, def) => {
  checks.$ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def); // no format checks
});

///////////////////////////////////////////
///////////////////////////////////////////
//////////                      ///////////
//////////      $ZodBoolean      //////////
//////////                      ///////////
///////////////////////////////////////////
///////////////////////////////////////////

const $ZodBoolean = exports.$ZodBoolean = /*@__PURE__*/core.$constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = regexes.boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce) try {
      payload.value = Boolean(payload.value);
    } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean") return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});

//////////////////////////////////////////
//////////////////////////////////////////
//////////                      //////////
//////////      $ZodBigInt      //////////
//////////                      //////////
//////////////////////////////////////////
//////////////////////////////////////////

const $ZodBigInt = exports.$ZodBigInt = /*@__PURE__*/core.$constructor("$ZodBigInt", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = regexes.bigint;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce) try {
      payload.value = BigInt(payload.value);
    } catch (_) {}
    if (typeof payload.value === "bigint") return payload;
    payload.issues.push({
      expected: "bigint",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});

///////////////////////////////////////////////
//////////      ZodBigIntFormat      //////////
///////////////////////////////////////////////

const $ZodBigIntFormat = exports.$ZodBigIntFormat = /*@__PURE__*/core.$constructor("$ZodBigIntFormat", (inst, def) => {
  checks.$ZodCheckBigIntFormat.init(inst, def);
  $ZodBigInt.init(inst, def); // no format checks
});

////////////////////////////////////////////
////////////////////////////////////////////
//////////                        //////////
//////////       $ZodSymbol       //////////
//////////                        //////////
////////////////////////////////////////////
////////////////////////////////////////////

const $ZodSymbol = exports.$ZodSymbol = /*@__PURE__*/core.$constructor("$ZodSymbol", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "symbol") return payload;
    payload.issues.push({
      expected: "symbol",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});

////////////////////////////////////////////
////////////////////////////////////////////
//////////                        //////////
//////////      $ZodUndefined     //////////
//////////                        //////////
////////////////////////////////////////////
////////////////////////////////////////////

const $ZodUndefined = exports.$ZodUndefined = /*@__PURE__*/core.$constructor("$ZodUndefined", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = regexes.undefined;
  inst._zod.values = new Set([undefined]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "undefined") return payload;
    payload.issues.push({
      expected: "undefined",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});

///////////////////////////////////////
///////////////////////////////////////
//////////                   //////////
//////////      $ZodNull      /////////
//////////                   //////////
///////////////////////////////////////
///////////////////////////////////////

const $ZodNull = exports.$ZodNull = /*@__PURE__*/core.$constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = regexes.null;
  inst._zod.values = new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null) return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});

//////////////////////////////////////
//////////////////////////////////////
//////////                  //////////
//////////      $ZodAny     //////////
//////////                  //////////
//////////////////////////////////////
//////////////////////////////////////

const $ZodAny = exports.$ZodAny = /*@__PURE__*/core.$constructor("$ZodAny", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = payload => payload;
});

//////////////////////////////////////////
//////////////////////////////////////////
//////////                      //////////
//////////      $ZodUnknown     //////////
//////////                      //////////
//////////////////////////////////////////
//////////////////////////////////////////

const $ZodUnknown = exports.$ZodUnknown = /*@__PURE__*/core.$constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = payload => payload;
});

/////////////////////////////////////////
/////////////////////////////////////////
//////////                     //////////
//////////      $ZodNever      //////////
//////////                     //////////
/////////////////////////////////////////
/////////////////////////////////////////

const $ZodNever = exports.$ZodNever = /*@__PURE__*/core.$constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});

////////////////////////////////////////
////////////////////////////////////////
//////////                    //////////
//////////      $ZodVoid      //////////
//////////                    //////////
////////////////////////////////////////
////////////////////////////////////////

const $ZodVoid = exports.$ZodVoid = /*@__PURE__*/core.$constructor("$ZodVoid", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "undefined") return payload;
    payload.issues.push({
      expected: "void",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});

///////////////////////////////////////
///////////////////////////////////////
//////////                     ////////
//////////      $ZodDate        ////////
//////////                     ////////
///////////////////////////////////////
///////////////////////////////////////

const $ZodDate = exports.$ZodDate = /*@__PURE__*/core.$constructor("$ZodDate", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce) {
      try {
        payload.value = new Date(payload.value);
      } catch (_err) {}
    }
    const input = payload.value;
    const isDate = input instanceof Date;
    const isValidDate = isDate && !Number.isNaN(input.getTime());
    if (isValidDate) return payload;
    payload.issues.push({
      expected: "date",
      code: "invalid_type",
      input,
      ...(isDate ? {
        received: "Invalid Date"
      } : {}),
      inst
    });
    return payload;
  };
});

/////////////////////////////////////////
/////////////////////////////////////////
//////////                     //////////
//////////      $ZodArray      //////////
//////////                     //////////
/////////////////////////////////////////
/////////////////////////////////////////

// an oversized container fails its leading size checks before any element is parsed
function capSize(inst, size) {
  const caps = util.sizeCaps(inst._zod.def.checks);
  if (!caps.length) return;
  const cap = Math.min(...caps.map(c => c[0]));
  const parse = inst._zod.parse;
  inst._zod.parse = (payload, ctx) => {
    const n = size(payload.value);
    if (n > cap && !(ctx !== null && ctx !== void 0 && ctx.skipChecks) && (ctx === null || ctx === void 0 ? void 0 : ctx.direction) !== "backward") {
      for (const [max, ch] of util.sizeCaps(inst._zod.def.checks)) {
        if (n > max && ch._zod.def.when(payload)) {
          const start = payload.issues.length;
          ch._zod.check(payload);
          // the value is still the raw input, so no later check may read it
          payload.issues[start].continue = false;
          util.attachSchema(payload.issues, start, inst);
          return payload;
        }
      }
    }
    return parse(payload, ctx);
  };
}
const arraySize = input => Array.isArray(input) ? input.length : -1;
const mapSize = input => input instanceof Map ? input.size : -1;
const setSize = input => input instanceof Set ? input.size : -1;
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...util.prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
const $ZodArray = exports.$ZodArray = /*@__PURE__*/core.$constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  const memo = core.globalConfig.memoizer;
  memo === null || memo === void 0 || memo.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo ? memo.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
    const proms = [];
    const abortEarly = ctx === null || ctx === void 0 ? void 0 : ctx.abortEarly;
    for (let i = 0; i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then(result => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
        // the element's payload is authoritative here, since handleArrayResult forwards every issue; an object's is not, because it drops a failed absent optional
        if (abortEarly && result.issues.length !== 0 && util.aborted(result)) break;
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload; //handleArrayResultsAsync(parseResults, final);
  };
  capSize(inst, arraySize);
});

//////////////////////////////////////////
//////////////////////////////////////////
//////////                      //////////
//////////      $ZodObject      //////////
//////////                      //////////
//////////////////////////////////////////
//////////////////////////////////////////

// experimental
// export type $InferObjectOutput<T extends $ZodLooseShape, Extra extends Record<string, unknown>> = keyof (T &
//   Extra) extends never
//   ? Record<string, never>
//   : string extends keyof T
//     ? util.Prettify<
//         {
//           [k: string]: util.IsAny<T[string]["_zod"]["output"]> extends true ? unknown : T[string]["_zod"]["output"];
//         } & $InferObjectOutputNoIndex<util.OmitIndexSignature<T>, Extra>
//       >
//     : util.Prettify<$InferObjectOutputNoIndex<T, Extra>>;

// export type $InferObjectOutputNoIndex<T extends $ZodLooseShape, Extra extends Record<string, unknown>> = {
//   [k in keyof T as string extends k
//     ? never
//     : k extends string
//       ? T[k] extends OptionalOutSchema
//         ? never
//         : k
//       : never]: T[k]["_zod"]["output"];
// } & {
//   [k in keyof T as string extends k
//     ? never
//     : k extends string
//       ? T[k] extends OptionalOutSchema
//         ? k
//         : never
//       : never]?: T[k]["_zod"]["output"];
// } & Extra;

function handlePropertyResult(result, final, key, input, optin, optout) {
  const isPresent = key in input;
  const isOptionalOut = optout === "optional";
  // The middle rung means "absence permitted, nothing supplied in its place", so an absent key contributes nothing — whatever the schema made of `undefined` is invented, not substituted. Only `optional` reaches this with a value: `defaulted` substitutes, and a schema that isn't optional-out has to keep the key.
  if (!isPresent && isOptionalOut && optin === "optional") {
    return;
  }
  if (result.issues.length) {
    // For optional-in/out schemas, ignore errors on absent keys.
    if (optin !== undefined && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...util.prefixIssues(key, result.issues));
  }
  if (!isPresent && optin === undefined) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent || optin === "defaulted" && !isOptionalOut) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
// one shared instance; a fresh [] per schema cost 56 bytes retained
const NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  const ownSymbols = Object.getOwnPropertySymbols(def.shape);
  const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
  // aliases `keys` when there are no symbols, so a string-only shape keeps one array
  const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
  for (const k of allKeys) {
    var _def$shape;
    if (!((_def$shape = def.shape) !== null && _def$shape !== void 0 && (_def$shape = _def$shape[k]) !== null && _def$shape !== void 0 && (_def$shape = _def$shape._zod) !== null && _def$shape !== void 0 && (_def$shape = _def$shape.traits) !== null && _def$shape !== void 0 && _def$shape.has("$ZodType"))) {
      throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
    }
  }
  const okeys = util.optionalKeys(def.shape);
  return {
    ...def,
    allKeys,
    symbolKeys,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const optin = _catchall.optin;
  const optout = _catchall.optout;
  // starts at 0, not the current length: the shape phase already ran and may have aborted
  let seen = 0;
  for (const key in input) {
    if (abortEarly && payload.issues.length !== seen) {
      if (util.aborted(payload, seen)) break;
      seen = payload.issues.length;
    }
    // Must precede the __proto__ branch: a declared key is not unrecognized, even though the shape loop deliberately strips __proto__ from the parsed output.
    if (keySet.has(key)) continue;
    // Don't copy an undeclared __proto__ into the result; assignment to a plain {} would replace the result prototype. But in strict mode it is still an unknown key, so report it before skipping.
    if (key === "__proto__") {
      if (t === "never") unrecognized.push(key);
      continue;
    }
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({
      value: input[key],
      issues: []
    }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then(r => handlePropertyResult(r, payload, key, input, optin, optout)));
    } else {
      handlePropertyResult(r, payload, key, input, optin, optout);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst,
      // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
      continue: true
    });
  }
  if (!proms.length) return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
const $ZodObject = exports.$ZodObject = /*@__PURE__*/core.$constructor("$ZodObject", (inst, def) => {
  var _def$shape2;
  // requires cast because technically $ZodObject doesn't extend
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  // a cloned def carries its source's accessor, which knows the shape it answers from; adopting that keeps the clone's keys readable without running it
  const sh = desc !== null && desc !== void 0 && desc.get ? desc.get.raw : (_def$shape2 = def.shape) !== null && _def$shape2 !== void 0 ? _def$shape2 : {};
  if (sh) {
    // Freezes the shape on first read, so its getters resolve once and every later read sees the same schemas.
    const get = () => {
      const newSh = {
        ...sh
      };
      Object.defineProperty(def, "shape", {
        value: newSh
      });
      get.raw = newSh;
      return newSh;
    };
    get.raw = sh;
    Object.defineProperty(def, "shape", {
      get
    });
  }
  const _normalized = util.cached(() => normalizeDef(def));
  util.defineLazyInternal(inst, "propValues", zod => {
    const shape = zod.def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        if (!Object.prototype.hasOwnProperty.call(propValues, key)) {
          util.assignProp(propValues, key, new Set());
        }
        for (const v of field.values) propValues[key].add(v);
        // An omittable slot reads back as undefined at a discriminator lookup, so it has to claim undefined: two options that can both omit the key are not discriminable on it.
        if (field.optin !== undefined) propValues[key].add(undefined);
      }
    }
    return propValues;
  });
  const isObject = util.isObject;
  const catchall = def.catchall;
  let value;
  const memo = core.globalConfig.memoizer;
  memo === null || memo === void 0 || memo.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    value !== null && value !== void 0 ? value : value = _normalized.value;
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
    const proms = [];
    const shape = value.shape;
    const abortEarly = ctx === null || ctx === void 0 ? void 0 : ctx.abortEarly;
    let seen = payload.issues.length;
    for (const key of value.allKeys) {
      if (abortEarly && payload.issues.length !== seen) {
        if (util.aborted(payload, seen)) break;
        seen = payload.issues.length;
      }
      if (key === "__proto__") continue;
      const el = shape[key];
      const optin = el._zod.optin;
      const optout = el._zod.optout;
      const r = el._zod.run({
        value: input[key],
        issues: []
      }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then(r => handlePropertyResult(r, payload, key, input, optin, optout)));
      } else {
        handlePropertyResult(r, payload, key, input, optin, optout);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
  };
});
const $ZodObjectJIT = exports.$ZodObjectJIT = /*@__PURE__*/core.$constructor("$ZodObjectJIT", (inst, def) => {
  // requires cast because technically $ZodObject doesn't extend
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = util.cached(() => normalizeDef(def));
  const memo = core.globalConfig.memoizer;
  const generateFastpass = shape => {
    const normalized = _normalized.value;
    const syms = normalized.symbolKeys;
    // a symbol has no source literal, so it is read as `syms[i]` off the closed-over scope
    const doc = new _doc.Doc(["payload", "ctx"], {
      shape,
      inst,
      memo,
      syms
    });
    const parseStr = k => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;

    // prefixes in place, like util.prefixIssues. newResult must land before the early return: a catchall runs after this and would otherwise write onto the caller's input
    const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.allKeys) {
      ids[key] = `key_${counter++}`;
    }

    // A: preserve key order {
    doc.write(memo ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
    for (const key of normalized.allKeys) {
      var _schema$_zod, _schema$_zod2;
      if (key === "__proto__") continue;
      const id = ids[key];
      const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : util.esc(key);
      const isPresent = `${k} in input`;
      const schema = shape[key];
      const optin = schema === null || schema === void 0 || (_schema$_zod = schema._zod) === null || _schema$_zod === void 0 ? void 0 : _schema$_zod.optin;
      const isOptionalIn = optin !== undefined;
      const isOptionalOut = (schema === null || schema === void 0 || (_schema$_zod2 = schema._zod) === null || _schema$_zod2 === void 0 ? void 0 : _schema$_zod2.optout) === "optional";
      doc.write(`const ${id} = ${parseStr(k)};`);
      if (isOptionalIn && isOptionalOut) {
        // For optional-in/out schemas, ignore errors on absent keys — and, like the interpreted path, drop the value produced alongside them. The middle rung goes further: it permits absence without supplying anything in its place, so an absent key contributes nothing at all.
        const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
        doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
        if (optin === "defaulted") {
          doc.write(`newResult[${k}] = ${id}.value;`);
        } else {
          doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
        }
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    // closing `shape` in is what pays: turbofan specializes the parser against that one shape object, so every `shape[k]._zod.run` folds to a known callee. as a parameter it stays a generic load and measures 13% slower even with the forwarding frame gone
    return doc.compile();
  };
  let fastpass;
  const isObject = util.isObject;
  const jit = !core.globalConfig.jitless;
  const allowsEval = util.allowsEval;
  const fastEnabled = jit && allowsEval.value; // && !def.catchall;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value !== null && value !== void 0 ? value : value = _normalized.value;
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && (ctx === null || ctx === void 0 ? void 0 : ctx.async) === false && ctx.jitless !== true) {
      // always synchronous
      if (!fastpass) fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall) return payload;
      return handleCatchall([], input, payload, ctx, value, inst, (ctx === null || ctx === void 0 ? void 0 : ctx.abortEarly) === true);
    }
    return superParse(payload, ctx);
  };
});

/////////////////////////////////////////
/////////////////////////////////////////
//////////                    ///////////
//////////      $ZodUnion      //////////
//////////                    ///////////
/////////////////////////////////////////
/////////////////////////////////////////
// use generic to distribute union types

function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter(r => !util.aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map(result => result.issues.map(iss => util.finalizeIssue(iss, ctx, core.config())))
  });
  return final;
}
const $ZodUnion = exports.$ZodUnion = /*@__PURE__*/core.$constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  util.defineLazyInternal(inst, "optin", zod => zod.def.options.some(o => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some(o => o._zod.optin !== undefined) ? "optional" : undefined);
  util.defineLazyInternal(inst, "optout", zod => zod.def.options.some(o => o._zod.optout === "optional") ? "optional" : undefined);
  util.defineLazyInternal(inst, "values", zod => {
    if (zod.def.options.every(o => o._zod.values)) {
      return new Set(zod.def.options.flatMap(option => Array.from(option._zod.values)));
    }
    return undefined;
  });
  util.defineLazyInternal(inst, "pattern", zod => {
    if (zod.def.options.every(o => o._zod.pattern)) {
      const patterns = zod.def.options.map(o => o._zod.pattern);
      return new RegExp(`^(${patterns.map(p => util.cleanRegex(p.source)).join("|")})$`);
    }
    return undefined;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0) return result;
        results.push(result);
      }
    }
    if (!async) return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then(results => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
function handleExclusiveUnionResults(results, final, inst, ctx) {
  const matches = [];
  for (let i = 0; i < results.length; i++) {
    if (results[i].issues.length === 0) matches.push(i);
  }
  if (matches.length === 1) {
    final.value = results[matches[0]].value;
    return final;
  }
  if (matches.length === 0) {
    // No matches - same as regular union
    final.issues.push({
      code: "invalid_union",
      input: final.value,
      inst,
      errors: results.map(result => result.issues.map(iss => util.finalizeIssue(iss, ctx, core.config())))
    });
  } else {
    // Multiple matches - exclusive union failure
    final.issues.push({
      code: "invalid_union",
      input: final.value,
      inst,
      errors: [],
      inclusive: false,
      matches
    });
  }
  return final;
}
const $ZodXor = exports.$ZodXor = /*@__PURE__*/core.$constructor("$ZodXor", (inst, def) => {
  $ZodUnion.init(inst, def);
  def.inclusive = false;
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        results.push(result);
      }
    }
    if (!async) return handleExclusiveUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then(results => {
      return handleExclusiveUnionResults(results, payload, inst, ctx);
    });
  };
});

//////////////////////////////////////////////////////
//////////////////////////////////////////////////////
//////////                                  //////////
//////////      $ZodDiscriminatedUnion      //////////
//////////                                  //////////
//////////////////////////////////////////////////////
//////////////////////////////////////////////////////

/** The discriminator values a member of `Options` can declare. An omittable discriminator contributes `undefined`, matching what `propValues` claims for it. */

/** The member of `Options` that declares `V`. */

/** Returns the option whose discriminator claims `value`, or throws if ambiguous. */
function getDiscriminatedOption(union, value) {
  const internals = union._zod;
  let map = internals.bag.optionsMap;
  if (!map) {
    map = discriminatorMap(internals.def);
    internals.bag.optionsMap = map;
  }
  const option = map.get(value);
  if (option === null) throw new Error(`Ambiguous discriminator value "${String(value)}"`);
  return option;
}
function discriminatorMap(def) {
  const map = new Map();
  for (const option of def.options) {
    var _option$_zod$propValu;
    const values = (_option$_zod$propValu = option._zod.propValues) === null || _option$_zod$propValu === void 0 ? void 0 : _option$_zod$propValu[def.discriminator];
    if (!values || values.size === 0) throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
    for (const value of values) {
      if (map.has(value)) {
        if (value !== undefined) throw new Error(`Duplicate discriminator value "${String(value)}"`);
        // keep the collision marked so a later member cannot reclaim it
        map.set(value, null);
      } else {
        map.set(value, option);
      }
    }
  }
  return map;
}
const $ZodDiscriminatedUnion = exports.$ZodDiscriminatedUnion = /*@__PURE__*/
core.$constructor("$ZodDiscriminatedUnion", (inst, def) => {
  def.inclusive = false;
  $ZodUnion.init(inst, def);
  const _super = inst._zod.parse;
  util.defineLazyInternal(inst, "propValues", zod => {
    var _propValues$zod$def$d;
    const propValues = {};
    let undefinedCount = 0;
    for (const option of zod.def.options) {
      var _pv$zod$def$discrimin;
      const pv = option._zod.propValues;
      if (!pv || Object.keys(pv).length === 0) throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
      if ((_pv$zod$def$discrimin = pv[zod.def.discriminator]) !== null && _pv$zod$def$discrimin !== void 0 && _pv$zod$def$discrimin.has(undefined)) undefinedCount++;
      for (const [k, v] of Object.entries(pv)) {
        if (!Object.prototype.hasOwnProperty.call(propValues, k)) {
          util.assignProp(propValues, k, new Set());
        }
        for (const val of v) {
          propValues[k].add(val);
        }
      }
    }
    if (!zod.def.unionFallback && undefinedCount > 1) (_propValues$zod$def$d = propValues[zod.def.discriminator]) === null || _propValues$zod$def$d === void 0 || _propValues$zod$def$d.delete(undefined);
    return propValues;
  });

  // Checked now rather than in the lookup map below, so an option that lacks the discriminator fails at the `discriminatedUnion` call instead of on the first object parsed. Options whose shape cannot be enumerated without resolving it — pipes and lazies — are left to the map.
  def.options.forEach((option, i) => {
    const propShape = util.rawShape(option._zod.def);
    if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator)) {
      throw new Error(`Invalid discriminated union option at index "${i}"`);
    }
  });
  const disc = util.cached(() => discriminatorMap(def));
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!util.isObject(input)) {
      payload.issues.push({
        code: "invalid_type",
        expected: "object",
        input,
        inst
      });
      return payload;
    }
    const value = input === null || input === void 0 ? void 0 : input[def.discriminator];
    const opt = disc.value.get(value);
    // forward metadata cannot choose an encoder for an absent tag
    if (opt && (value !== undefined || ctx.direction !== "backward")) {
      return opt._zod.run(payload, ctx);
    }

    // Fall back to union matching when the fast discriminator path fails:
    // - explicitly enabled via unionFallback, or
    // - during backward direction (encode), since codec-based discriminators have different values in forward vs backward directions
    if (def.unionFallback || ctx.direction === "backward") {
      return _super(payload, ctx);
    }

    // no matching discriminator
    payload.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: def.discriminator,
      options: Array.from(disc.value.keys()).filter(value => disc.value.get(value) !== null),
      input,
      path: [def.discriminator],
      inst
    });
    return payload;
  };
});

////////////////////////////////////////////////
////////////////////////////////////////////////
//////////                            //////////
//////////      $ZodIntersection      //////////
//////////                            //////////
////////////////////////////////////////////////
////////////////////////////////////////////////

const $ZodIntersection = exports.$ZodIntersection = /*@__PURE__*/core.$constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({
      value: input,
      issues: []
    }, ctx);
    const right = def.right._zod.run({
      value: input,
      issues: []
    }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  // const aType = parse.t(a);
  // const bType = parse.t(b);

  if (a === b) {
    return {
      valid: true,
      data: a
    };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return {
      valid: true,
      data: a
    };
  }
  if (util.isPlainObject(a) && util.isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter(key => bKeys.indexOf(key) !== -1);
    const newObj = {
      ...a,
      ...b
    };
    if (Object.prototype.hasOwnProperty.call(newObj, "__proto__")) delete newObj.__proto__;
    for (const key of sharedKeys) {
      if (key === "__proto__") continue;
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return {
      valid: true,
      data: newObj
    };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return {
        valid: false,
        mergeErrorPath: []
      };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return {
      valid: true,
      data: newArray
    };
  }
  return {
    valid: false,
    mergeErrorPath: []
  };
}
function handleIntersectionResults(result, left, right) {
  // Track which side(s) reject each key. A key rejection is reported only when BOTH sides reject it, so a key owned by one branch survives the other's key schema. strictObject reports these as unrecognized_keys; a record with an open key schema reports one invalid_key per key.
  const unrecKeys = new Map();
  let unrecIssue;
  const keyIssues = new Map();
  const collect = (iss, side) => {
    var _iss$path, _iss$path2;
    let keys;
    if (iss.code === "unrecognized_keys" && !((_iss$path = iss.path) !== null && _iss$path !== void 0 && _iss$path.length)) {
      unrecIssue !== null && unrecIssue !== void 0 ? unrecIssue : unrecIssue = iss;
      keys = iss.keys;
    } else if (iss.code === "invalid_key" && iss.origin === "record" && ((_iss$path2 = iss.path) === null || _iss$path2 === void 0 ? void 0 : _iss$path2.length) === 1) {
      const k = String(iss.path[0]);
      if (!keyIssues.has(k)) keyIssues.set(k, iss);
      keys = [k];
    } else {
      return false;
    }
    for (const k of keys) {
      if (!unrecKeys.has(k)) unrecKeys.set(k, {});
      unrecKeys.get(k)[side] = true;
    }
    return true;
  };
  for (const iss of left.issues) {
    if (!collect(iss, "l")) result.issues.push(iss);
  }
  for (const iss of right.issues) {
    if (!collect(iss, "r")) result.issues.push(iss);
  }

  // Report only keys rejected by BOTH sides
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length) {
    const aggregated = unrecIssue ? bothKeys.filter(k => unrecIssue.keys.includes(k)) : [];
    if (aggregated.length) result.issues.push({
      ...unrecIssue,
      keys: aggregated
    });
    for (const k of bothKeys) {
      if (!aggregated.includes(k) && keyIssues.has(k)) result.issues.push(keyIssues.get(k));
    }
  }
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    if (util.aborted(result)) return result;
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}

/////////////////////////////////////////
/////////////////////////////////////////
//////////                     //////////
//////////      $ZodTuple      //////////
//////////                     //////////
/////////////////////////////////////////
/////////////////////////////////////////

const $ZodTuple = exports.$ZodTuple = /*@__PURE__*/core.$constructor("$ZodTuple", (inst, def) => {
  $ZodType.init(inst, def);
  const items = def.items;
  const memo = core.globalConfig.memoizer;
  memo === null || memo === void 0 || memo.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        input,
        inst,
        expected: "tuple",
        code: "invalid_type"
      });
      return payload;
    }
    payload.value = memo ? memo.alloc(inst, payload, [], ctx) : [];
    const proms = [];
    const optinStart = getTupleOptStart(items, "optin");
    const optoutStart = getTupleOptStart(items, "optout");
    if (!def.rest) {
      if (input.length < optinStart) {
        payload.issues.push({
          code: "too_small",
          minimum: optinStart,
          inclusive: true,
          input,
          inst,
          origin: "array"
        });
        return payload;
      }
      if (input.length > items.length) {
        payload.issues.push({
          code: "too_big",
          maximum: items.length,
          inclusive: true,
          input,
          inst,
          origin: "array"
        });
      }
    }

    // Run every item in parallel, collecting results into an indexed array. The post-processing in `handleTupleResults` walks them in order so it can decide whether an absent optional-output error can truncate the tail or must be reported to preserve required output.
    const itemResults = new Array(items.length);
    // only tracked when there is a rest loop to skip
    const abortEarly = def.rest ? ctx === null || ctx === void 0 ? void 0 : ctx.abortEarly : undefined;
    let itemAborted = false;
    for (let i = 0; i < items.length; i++) {
      const r = items[i]._zod.run({
        value: input[i],
        issues: []
      }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then(rr => {
          itemResults[i] = rr;
        }));
      } else {
        itemResults[i] = r;
        if (abortEarly && !itemAborted && r.issues.length) itemAborted = util.aborted(r);
      }
    }

    // sound because rest is non-empty exactly when every fixed index is present, the one case handleTupleResults cannot discard an item's issues
    if (def.rest && !itemAborted) {
      let i = items.length - 1;
      const rest = input.slice(items.length);
      let seen = payload.issues.length;
      for (const el of rest) {
        if (abortEarly && payload.issues.length !== seen) {
          if (util.aborted(payload, seen)) break;
          seen = payload.issues.length;
        }
        i++;
        const result = def.rest._zod.run({
          value: el,
          issues: []
        }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then(r => handleTupleResult(r, payload, i)));
        } else {
          handleTupleResult(result, payload, i);
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => handleTupleResults(itemResults, payload, items, input, optoutStart));
    }
    return handleTupleResults(itemResults, payload, items, input, optoutStart);
  };
});
function getTupleOptStart(items, key) {
  for (let i = items.length - 1; i >= 0; i--) {
    // optin is a three-rung ladder so any rung above `undefined` permits an absent slot; optout stays two-valued.
    const omittable = key === "optin" ? items[i]._zod.optin !== undefined : items[i]._zod.optout === "optional";
    if (!omittable) return i + 1;
  }
  return 0;
}
function handleTupleResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...util.prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
function handleTupleResults(itemResults, final, items, input, optoutStart) {
  // Walk results in order. Mirror $ZodObject's swallow-on-absent-optional rule, but only after `optoutStart`: the first index where the output tuple tail can be absent.
  for (let i = 0; i < items.length; i++) {
    const r = itemResults[i];
    const isPresent = i < input.length;
    // The array analog of `handlePropertyResult`'s absent-key early return: the middle rung permits absence without supplying anything in its place, so the tail truncates here instead of materializing whatever the item made of `undefined`.
    if (!isPresent && i >= optoutStart && items[i]._zod.optin === "optional") {
      final.value.length = i;
      break;
    }
    if (r.issues.length) {
      if (!isPresent && i >= optoutStart) {
        final.value.length = i;
        break;
      }
      final.issues.push(...util.prefixIssues(i, r.issues));
    }
    final.value[i] = r.value;
  }

  // Drop trailing slots that produced `undefined` for absent input
  // (the array analog of an absent optional key on an object). The
  // `i >= input.length` floor is critical: an explicit `undefined`
  // *inside* the input must be preserved even when the schema is
  // optional-out (e.g. `z.string().or(z.undefined())` accepting an
  // explicit undefined value).
  for (let i = final.value.length - 1; i >= input.length; i--) {
    if (items[i]._zod.optout === "optional" && final.value[i] === undefined) {
      final.value.length = i;
    } else {
      break;
    }
  }
  return final;
}

//////////////////////////////////////////
//////////////////////////////////////////
//////////                      //////////
//////////      $ZodRecord      //////////
//////////                      //////////
//////////////////////////////////////////
//////////////////////////////////////////

// $HasValues | $HasPattern;

// export type $InferZodRecordOutput<
//   Key extends $ZodRecordKey = $ZodRecordKey,
//   Value extends SomeType = $ZodType,
// > = undefined extends Key["_zod"]["values"]
//   ? string extends core.output<Key>
//     ? Record<core.output<Key>, core.output<Value>>
//     : number extends core.output<Key>
//       ? Record<core.output<Key>, core.output<Value>>
//       : symbol extends core.output<Key>
//         ? Record<core.output<Key>, core.output<Value>>
//         : Record<core.output<Key>, core.output<Value>>
//   : Record<core.output<Key>, core.output<Value>>;

// export type $InferZodRecordInput<
//   Key extends $ZodRecordKey = $ZodRecordKey,
//   Value extends SomeType = $ZodType,
// > = undefined extends Key["_zod"]["values"]
//   ? string extends core.input<Key>
//     ? Record<core.input<Key>, core.input<Value>>
//     : number extends core.input<Key>
//       ? Record<core.input<Key>, core.input<Value>>
//       : symbol extends core.input<Key>
//         ? Record<core.input<Key>, core.input<Value>>
//         : Record<core.input<Key>, core.input<Value>>
//   : Record<core.input<Key>, core.input<Value>>;

const $ZodRecord = exports.$ZodRecord = /*@__PURE__*/core.$constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  const memo = core.globalConfig.memoizer;
  memo === null || memo === void 0 || memo.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!util.isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }

    // no guard in either loop below: a record's invalid_key aborts but an enclosing intersection can reconcile it, so a stopped loop hides keys the sibling does not own and the intersection then rejects nothing
    const proms = [];
    const values = def.keyType._zod.values;
    if (values && !def.partial) {
      payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
      const recordKeys = new Set();
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          // A declared __proto__ is stripped but is not an unrecognized key.
          if (key === "__proto__") continue;
          const keyResult = def.keyType._zod.run({
            value: key,
            issues: []
          }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map(iss => util.finalizeIssue(iss, ctx, core.config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          if (outKey === "__proto__") continue;
          const result = def.valueType._zod.run({
            value: input[key],
            issues: []
          }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then(result => {
              if (result.issues.length) {
                payload.issues.push(...util.prefixIssues(key, result.issues));
              }
              payload.value[outKey] = result.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...util.prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          if (def.mode === "loose") {
            // skip __proto__ so it can't replace the result prototype via the assignment setter on the plain {} we build into
            if (key === "__proto__") continue;
            payload.value[key] = input[key];
          } else {
            unrecognized = unrecognized !== null && unrecognized !== void 0 ? unrecognized : [];
            unrecognized.push(key);
          }
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    } else {
      payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
      // An enumerable key schema declares which keys the record owns, so a key outside the set is unrecognized. A non-enumerable one (regex, refine) is a constraint every key must satisfy, so a failing key is invalid. Only the former is reconcilable against the other side of an intersection.
      let unrecognized;
      // Reflect.ownKeys for Symbol-key support; filter non-enumerable to match z.object()
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__") continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key)) continue;
        let keyResult = def.keyType._zod.run({
          value: key,
          issues: []
        }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }

        // Numeric string fallback: if key is a numeric string and failed, retry with Number(key). This handles z.number(), z.literal([1, 2, 3]), and unions containing numeric literals
        const checkNumericKey = typeof key === "string" && regexes.number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({
            value: Number(key),
            issues: []
          }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            // Pass through unchanged
            payload.value[key] = input[key];
          } else if (values) {
            unrecognized = unrecognized !== null && unrecognized !== void 0 ? unrecognized : [];
            unrecognized.push(key);
          } else {
            // Default "strict" behavior: error on invalid key
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map(iss => util.finalizeIssue(iss, ctx, core.config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }

        // the guard above tests the raw input key, but the key schema can normalize an ordinary key into __proto__; re-check the key we actually write under
        const outKey = keyResult.value;
        if (outKey === "__proto__") continue;
        const result = def.valueType._zod.run({
          value: input[key],
          issues: []
        }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then(result => {
            if (result.issues.length) {
              payload.issues.push(...util.prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...util.prefixIssues(key, result.issues));
          }
          payload.value[outKey] = result.value;
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});

///////////////////////////////////////
///////////////////////////////////////
//////////                   //////////
//////////      $ZodMap      //////////
//////////                   //////////
///////////////////////////////////////
///////////////////////////////////////

const $ZodMap = exports.$ZodMap = /*@__PURE__*/core.$constructor("$ZodMap", (inst, def) => {
  $ZodType.init(inst, def);
  const memo = core.globalConfig.memoizer;
  memo === null || memo === void 0 || memo.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!(input instanceof Map)) {
      payload.issues.push({
        expected: "map",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    payload.value = memo ? memo.alloc(inst, payload, new Map(), ctx) : new Map();
    const abortEarly = ctx === null || ctx === void 0 ? void 0 : ctx.abortEarly;
    let seen = payload.issues.length;
    for (const [key, value] of input) {
      if (abortEarly && payload.issues.length !== seen) {
        if (util.aborted(payload, seen)) break;
        seen = payload.issues.length;
      }
      const keyResult = def.keyType._zod.run({
        value: key,
        issues: []
      }, ctx);
      const valueResult = def.valueType._zod.run({
        value: value,
        issues: []
      }, ctx);
      if (keyResult instanceof Promise || valueResult instanceof Promise) {
        proms.push(Promise.all([keyResult, valueResult]).then(([keyResult, valueResult]) => {
          handleMapResult(keyResult, valueResult, payload, key, input, inst, ctx);
        }));
      } else {
        handleMapResult(keyResult, valueResult, payload, key, input, inst, ctx);
      }
    }
    if (proms.length) return Promise.all(proms).then(() => payload);
    return payload;
  };
  capSize(inst, mapSize);
});
function handleMapResult(keyResult, valueResult, final, key, input, inst, ctx) {
  if (keyResult.issues.length) {
    if (util.propertyKeyTypes.has(typeof key)) {
      final.issues.push(...util.prefixIssues(key, keyResult.issues));
    } else {
      final.issues.push({
        code: "invalid_key",
        origin: "map",
        input,
        inst,
        issues: keyResult.issues.map(iss => util.finalizeIssue(iss, ctx, core.config()))
      });
    }
  }
  if (valueResult.issues.length) {
    if (util.propertyKeyTypes.has(typeof key)) {
      final.issues.push(...util.prefixIssues(key, valueResult.issues));
    } else {
      final.issues.push({
        origin: "map",
        code: "invalid_element",
        input,
        inst,
        key: key,
        issues: valueResult.issues.map(iss => util.finalizeIssue(iss, ctx, core.config()))
      });
    }
  }
  final.value.set(keyResult.value, valueResult.value);
}

///////////////////////////////////////
///////////////////////////////////////
//////////                   //////////
//////////      $ZodSet      //////////
//////////                   //////////
///////////////////////////////////////
///////////////////////////////////////

const $ZodSet = exports.$ZodSet = /*@__PURE__*/core.$constructor("$ZodSet", (inst, def) => {
  $ZodType.init(inst, def);
  const memo = core.globalConfig.memoizer;
  memo === null || memo === void 0 || memo.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!(input instanceof Set)) {
      payload.issues.push({
        input,
        inst,
        expected: "set",
        code: "invalid_type"
      });
      return payload;
    }
    const proms = [];
    payload.value = memo ? memo.alloc(inst, payload, new Set(), ctx) : new Set();
    const abortEarly = ctx === null || ctx === void 0 ? void 0 : ctx.abortEarly;
    let seen = payload.issues.length;
    for (const item of input) {
      if (abortEarly && payload.issues.length !== seen) {
        if (util.aborted(payload, seen)) break;
        seen = payload.issues.length;
      }
      const result = def.valueType._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then(result => handleSetResult(result, payload)));
      } else handleSetResult(result, payload);
    }
    if (proms.length) return Promise.all(proms).then(() => payload);
    return payload;
  };
  capSize(inst, setSize);
});
function handleSetResult(result, final) {
  if (result.issues.length) {
    final.issues.push(...result.issues);
  }
  final.value.add(result.value);
}

////////////////////////////////////////
////////////////////////////////////////
//////////                    //////////
//////////      $ZodEnum      //////////
//////////                    //////////
////////////////////////////////////////
////////////////////////////////////////

const $ZodEnum = exports.$ZodEnum = /*@__PURE__*/core.$constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = util.getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  util.defineLazyInternal(inst, "pattern", zod => {
    const patternValues = util.getEnumValues(zod.def.entries).filter(k => util.propertyKeyTypes.has(typeof k));
    // unmatchable fallback, RE2-safe: an empty alternation would compile to /^()$/, which matches ""
    return new RegExp(patternValues.length ? `^(${patternValues.map(o => util.escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});

////////////////////////////////////////
////////////////////////////////////////
//////////                    //////////
//////////      $ZodLiteral      //////////
//////////                    //////////
////////////////////////////////////////
////////////////////////////////////////

const $ZodLiteral = exports.$ZodLiteral = /*@__PURE__*/core.$constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const values = new Set(def.values);
  inst._zod.values = values;
  util.defineLazyInternal(inst, "pattern", zod => {
    const vals = zod.def.values;
    // unmatchable fallback, RE2-safe: an empty alternation would compile to /^()$/, which matches ""
    return new RegExp(vals.length ? `^(${vals.map(o => typeof o === "string" ? util.escapeRegex(o) : o ? util.escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});

////////////////////////////////////////
////////////////////////////////////////
//////////                    //////////
//////////      $ZodConst      //////////
//////////                    //////////
////////////////////////////////////////
////////////////////////////////////////

// export interface $ZodConstDef extends $ZodTypeDef {
//   type: "const";
//   value: unknown;
// }

// export _interface $ZodConstInternals<T extends util.Literal = util.Literal> extends $ZodTypeInternals<T, T> {
//   _def: $ZodConstDef;
//   _values: util.PrimitiveSet;
//   _pattern: RegExp;
//   _isst: errors.$ZodIssueInvalidValue;
// }

// export const $ZodConst: core.$constructor<{_zod: $ZodConstInternals}> = /*@__PURE__*/ core.$constructor("$ZodConst", (inst, def) => {
//   $ZodType.init(inst, def);

//   if (util.primitiveTypes.has(typeof def.value) || def.value === null) {
//     inst._zod.values = new Set<util.Primitive>(def.value as any);
//   }

//   if (util.propertyKeyTypes.has(typeof def.value)) {
//     inst._zod.pattern = new RegExp(
//       `^(${typeof def.value === "string" ? util.escapeRegex(def.value) : (def.value as any).toString()})$`
//     );
//   } else {
//     throw new Error("Const value cannot be converted to regex");
//   }

//   inst._zod.parse = (payload, _ctx) => {
//     payload.value = def.value; // always override
//     return payload;
//   };
// });

//////////////////////////////////////////
//////////////////////////////////////////
//////////                      //////////
//////////      $ZodFile        //////////
//////////                      //////////
//////////////////////////////////////////
//////////////////////////////////////////

// provide a fallback in case the File interface isn't provided in the environment

/** Do not reference this directly. */

const $ZodFile = exports.$ZodFile = /*@__PURE__*/core.$constructor("$ZodFile", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    // @ts-ignore
    if (input instanceof File) return payload;
    payload.issues.push({
      expected: "file",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});

//////////////////////////////////////////////
//////////////////////////////////////////////
//////////                          //////////
//////////        $ZodTransform        //////////
//////////                          //////////
//////////////////////////////////////////////
//////////////////////////////////////////////

const $ZodTransform = exports.$ZodTransform = /*@__PURE__*/core.$constructor("$ZodTransform", (inst, def) => {
  var _core$globalConfig$me;
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  (_core$globalConfig$me = core.globalConfig.memoizer) === null || _core$globalConfig$me === void 0 || _core$globalConfig$me.guard(inst);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new core.$ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then(output => {
        payload.value = output;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new core.$ZodAsyncError();
    }
    payload.value = _out;
    return payload;
  };
});

////////////////////////////////////////////
////////////////////////////////////////////
//////////                        //////////
//////////      $ZodOptional      //////////
//////////                        //////////
////////////////////////////////////////////
////////////////////////////////////////////

function handleOptionalResult(payload, result) {
  // A substituting schema that still failed has no usable answer; yield undefined. Its issues are simply dropped: it ran on a payload of its own, so there is no shared array to truncate and nothing of the caller's to lose with it.
  payload.value = result.issues.length ? undefined : result.value;
  return payload;
}
const $ZodOptional = exports.$ZodOptional = /*@__PURE__*/core.$constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  // .optional() propagates absence rather than substituting for it, so a defaulted inner keeps its rung.
  util.defineLazyInternal(inst, "optin", zod => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  inst._zod.optout = "optional";
  util.defineLazyInternal(inst, "values", zod => {
    const values = zod.def.innerType._zod.values;
    return values ? new Set([...values, undefined]) : undefined;
  });
  util.defineLazyInternal(inst, "pattern", zod => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${util.cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === undefined) {
      // Only the top rung substitutes a value for absence; everything else leaves it intact, which is what .optional() means.
      if (def.innerType._zod.optin !== "defaulted") return payload;
      // Its own payload, for the same reason $ZodCatch gets one: a pipe forwards an unrecognized key through the caller's issues array, and this must not read that as the substituting schema failing and drop it.
      const result = def.innerType._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) return result.then(result => handleOptionalResult(payload, result));
      return handleOptionalResult(payload, result);
    }
    return def.innerType._zod.run(payload, ctx);
  };
});

////////////////////////////////////////////////
////////////////////////////////////////////////
//////////                            //////////
//////////      $ZodExactOptional     //////////
//////////                            //////////
////////////////////////////////////////////////
////////////////////////////////////////////////

// Def extends $ZodOptionalDef (no additional fields needed)

// Internals extends $ZodOptionalInternals but narrows output/input types (removes | undefined)

const $ZodExactOptional = exports.$ZodExactOptional = /*@__PURE__*/core.$constructor("$ZodExactOptional", (inst, def) => {
  // Call parent init - inherits optin/optout = "optional"
  $ZodOptional.init(inst, def);

  // Override values/pattern to NOT add undefined
  util.defineLazyInternal(inst, "values", zod => zod.def.innerType._zod.values);
  util.defineLazyInternal(inst, "pattern", zod => zod.def.innerType._zod.pattern);

  // Override parse to just delegate (no undefined handling)
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});

////////////////////////////////////////////
////////////////////////////////////////////
//////////                        //////////
//////////      $ZodNullable      //////////
//////////                        //////////
////////////////////////////////////////////
////////////////////////////////////////////

const $ZodNullable = exports.$ZodNullable = /*@__PURE__*/core.$constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  util.defineLazyInternal(inst, "optin", zod => zod.def.innerType._zod.optin);
  util.defineLazyInternal(inst, "optout", zod => zod.def.innerType._zod.optout);
  util.defineLazyInternal(inst, "pattern", zod => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${util.cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  util.defineLazyInternal(inst, "values", zod => {
    return zod.def.innerType._zod.values ? new Set([...zod.def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    // Forward direction (decode): allow null to pass through
    if (payload.value === null) return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
// );

////////////////////////////////////////////
////////////////////////////////////////////
//////////                        //////////
//////////      $ZodDefault       //////////
//////////                        //////////
////////////////////////////////////////////
////////////////////////////////////////////

const $ZodDefault = exports.$ZodDefault = /*@__PURE__*/core.$constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);

  // inst._zod.qin = "true";
  inst._zod.optin = "defaulted";
  util.defineLazyInternal(inst, "values", zod => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }

    // Forward direction (decode): apply defaults for undefined input
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      /**
       * $ZodDefault returns the default value immediately in forward direction.
       * It doesn't pass the default value into the validator ("prefault"). There's no reason to pass the default value through validation. The validity of the default is enforced by TypeScript statically. Otherwise, it's the responsibility of the user to ensure the default is valid. In the case of pipes with divergent in/out types, you can specify the default on the `in` schema of your ZodPipe to set a "prefault" for the pipe.   */
      return payload;
    }
    // Forward direction: continue with default handling
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(result => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}

////////////////////////////////////////////
////////////////////////////////////////////
//////////                        //////////
//////////      $ZodPrefault      //////////
//////////                        //////////
////////////////////////////////////////////
////////////////////////////////////////////

const $ZodPrefault = exports.$ZodPrefault = /*@__PURE__*/core.$constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  util.defineLazyInternal(inst, "values", zod => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }

    // Forward direction (decode): apply prefault for undefined input
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});

///////////////////////////////////////////////
///////////////////////////////////////////////
//////////                           //////////
//////////      $ZodNonOptional      //////////
//////////                           //////////
///////////////////////////////////////////////
///////////////////////////////////////////////

const $ZodNonOptional = exports.$ZodNonOptional = /*@__PURE__*/core.$constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  util.defineLazyInternal(inst, "values", zod => {
    const v = zod.def.innerType._zod.values;
    return v ? new Set([...v].filter(x => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(result => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}

////////////////////////////////////////////
////////////////////////////////////////////
//////////                        //////////
//////////      $ZodCoalesce      //////////
//////////                        //////////
////////////////////////////////////////////
////////////////////////////////////////////
// export interface $ZodCoalesceDef<T extends $ZodType = $ZodType> extends $ZodTypeDef {
//   type: "coalesce";
//   innerType: T;
//   defaultValue: () => NonNullable<T['_zod']["output"]>;
// }

// export _interface $ZodCoalesceInternals<T extends $ZodType = $ZodType>
//   extends $ZodTypeInternals<NonNullable<T['_zod']["output"]>, T['_zod']["input"] | undefined | null> {
//   _def: $ZodCoalesceDef<T>;
//   _isst: errors.$ZodIssueInvalidType;
//   _qin: "true";
// }

// function handleCoalesceResult(payload: ParsePayload, def: $ZodCoalesceDef) {
//   payload.value ??= def.defaultValue();
//   return payload;
// }

// export const $ZodCoalesce: core.$constructor<{_zod: $ZodCoalesceInternals}> = /*@__PURE__*/ core.$constructor(
//   "$ZodCoalesce",
//   (inst, def) => {
//     $ZodType.init(inst, def);
// inst._zod.qin = "true";
//     inst._zod.parse = (payload, ctx) => {
//       const result = def.innerType._zod.run(payload, ctx);
//       if (result instanceof Promise) {
//         return result.then((result) => handleCoalesceResult(result, def));
//       }
//       return handleCoalesceResult(result, def);
//     };
//   }
// );

/////////////////////////////////////////////
/////////////////////////////////////////////
//////////                         //////////
//////////      $ZodSuccess        //////////
//////////                         //////////
/////////////////////////////////////////////
/////////////////////////////////////////////

const $ZodSuccess = exports.$ZodSuccess = /*@__PURE__*/core.$constructor("$ZodSuccess", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new core.$ZodEncodeError("ZodSuccess");
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(result => {
        payload.value = result.issues.length === 0;
        return payload;
      });
    }
    payload.value = result.issues.length === 0;
    return payload;
  };
});

////////////////////////////////////////////
////////////////////////////////////////////
//////////                        //////////
//////////       $ZodCatch        //////////
//////////                        //////////
////////////////////////////////////////////
////////////////////////////////////////////

function handleCatchResult(payload, result, def, ctx) {
  if (!result.issues.length) {
    payload.value = result.value;
    // The value carries up, so the flag describing it has to carry with it: a back-edge into a node still being parsed must not be frozen by an enclosing readonly, and its checks belong to the node itself. Guarded so the ordinary case adds no own property.
    if (result.memo) payload.memo = true;
    return payload;
  }

  // Spread the inner's own payload, not ours: `value` has to stay the input the catch was handed, and the inner ran on a payload of its own so its issues are already private to this call.
  payload.value = def.catchValue({
    ...result,
    value: payload.value,
    error: {
      issues: result.issues.map(iss => util.finalizeIssue(iss, ctx, core.config()))
    },
    input: payload.value
  });
  return payload;
}
const $ZodCatch = exports.$ZodCatch = /*@__PURE__*/core.$constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  util.defineLazyInternal(inst, "optin", zod => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  util.defineLazyInternal(inst, "optout", zod => zod.def.innerType._zod.optout);
  util.defineLazyInternal(inst, "values", zod => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }

    // Forward direction (decode): apply catch logic
    const result = def.innerType._zod.run({
      value: payload.value,
      issues: []
    }, ctx);
    if (result instanceof Promise) {
      return result.then(result => handleCatchResult(payload, result, def, ctx));
    }
    return handleCatchResult(payload, result, def, ctx);
  };
});

////////////////////////////////////////////
////////////////////////////////////////////
//////////                        //////////
//////////        $ZodNaN         //////////
//////////                        //////////
////////////////////////////////////////////
////////////////////////////////////////////

const $ZodNaN = exports.$ZodNaN = /*@__PURE__*/core.$constructor("$ZodNaN", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "number" || !Number.isNaN(payload.value)) {
      payload.issues.push({
        input: payload.value,
        inst,
        expected: "nan",
        code: "invalid_type"
      });
      return payload;
    }
    return payload;
  };
});

////////////////////////////////////////////
////////////////////////////////////////////
//////////                        //////////
//////////      $ZodPipe      //////////
//////////                        //////////
////////////////////////////////////////////
////////////////////////////////////////////

const $ZodPipe = exports.$ZodPipe = /*@__PURE__*/core.$constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  util.defineLazyInternal(inst, "values", zod => zod.def.in._zod.values);
  util.defineLazyInternal(inst, "optin", zod => zod.def.in._zod.optin);
  util.defineLazyInternal(inst, "optout", zod => zod.def.out._zod.optout);
  util.defineLazyInternal(inst, "propValues", zod => zod.def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then(right => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then(left => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  // Any issue stops the pipe, so a failing refinement never feeds its transform. An unrecognized key is the exception: it describes the input's extra properties, not the value being piped, and an enclosing intersection may yet reconcile it.
  if (left.issues.some(iss => iss.code !== "unrecognized_keys")) {
    // prevent further checks
    left.aborted = true;
    return left;
  }
  return next._zod.run({
    value: left.value,
    issues: left.issues
  }, ctx);
}

////////////////////////////////////////////
////////////////////////////////////////////
//////////                        //////////
//////////      $ZodCodec         //////////
//////////                        //////////
////////////////////////////////////////////
////////////////////////////////////////////

const $ZodCodec = exports.$ZodCodec = /*@__PURE__*/core.$constructor("$ZodCodec", (inst, def) => {
  $ZodType.init(inst, def);
  util.defineLazyInternal(inst, "values", zod => zod.def.in._zod.values);
  util.defineLazyInternal(inst, "optin", zod => zod.def.in._zod.optin);
  util.defineLazyInternal(inst, "optout", zod => zod.def.out._zod.optout);
  util.defineLazyInternal(inst, "propValues", zod => zod.def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    const direction = ctx.direction || "forward";
    if (direction === "forward") {
      const left = def.in._zod.run(payload, ctx);
      if (left instanceof Promise) {
        return left.then(left => handleCodecAResult(left, def, ctx));
      }
      return handleCodecAResult(left, def, ctx);
    } else {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then(right => handleCodecAResult(right, def, ctx));
      }
      return handleCodecAResult(right, def, ctx);
    }
  };
});
function handleCodecAResult(result, def, ctx) {
  if (result.issues.length) {
    // prevent further checks
    result.aborted = true;
    return result;
  }
  const direction = ctx.direction || "forward";
  if (direction === "forward") {
    const transformed = def.transform(result.value, result);
    if (transformed instanceof Promise) {
      return transformed.then(value => handleCodecTxResult(result, value, def.out, ctx));
    }
    return handleCodecTxResult(result, transformed, def.out, ctx);
  } else {
    const transformed = def.reverseTransform(result.value, result);
    if (transformed instanceof Promise) {
      return transformed.then(value => handleCodecTxResult(result, value, def.in, ctx));
    }
    return handleCodecTxResult(result, transformed, def.in, ctx);
  }
}
function handleCodecTxResult(left, value, nextSchema, ctx) {
  // Check if transform added any issues
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return nextSchema._zod.run({
    value,
    issues: left.issues
  }, ctx);
}

/////////////////////////////////////////////////
/////////////////////////////////////////////////
//////////                             //////////
//////////      $ZodPreprocess         //////////
//////////                             //////////
/////////////////////////////////////////////////
/////////////////////////////////////////////////

const $ZodPreprocess = exports.$ZodPreprocess = /*@__PURE__*/core.$constructor("$ZodPreprocess", (inst, def) => {
  $ZodPipe.init(inst, def);
});

////////////////////////////////////////////
////////////////////////////////////////////
//////////                        //////////
//////////      $ZodReadonly      //////////
//////////                        //////////
////////////////////////////////////////////
////////////////////////////////////////////

const $ZodReadonly = exports.$ZodReadonly = /*@__PURE__*/core.$constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  util.defineLazyInternal(inst, "propValues", zod => zod.def.innerType._zod.propValues);
  util.defineLazyInternal(inst, "values", zod => zod.def.innerType._zod.values);
  util.defineLazyInternal(inst, "optin", zod => {
    var _zod$def$innerType;
    return (_zod$def$innerType = zod.def.innerType) === null || _zod$def$innerType === void 0 || (_zod$def$innerType = _zod$def$innerType._zod) === null || _zod$def$innerType === void 0 ? void 0 : _zod$def$innerType.optin;
  });
  util.defineLazyInternal(inst, "optout", zod => {
    var _zod$def$innerType2;
    return (_zod$def$innerType2 = zod.def.innerType) === null || _zod$def$innerType2 === void 0 || (_zod$def$innerType2 = _zod$def$innerType2._zod) === null || _zod$def$innerType2 === void 0 ? void 0 : _zod$def$innerType2.optout;
  });
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  // A repeat visit hands back a node that is still being built; freezing it here would make the rest of its keys fail to assign.
  if (!payload.memo) payload.value = Object.freeze(payload.value);
  return payload;
}

/////////////////////////////////////////////
/////////////////////////////////////////////
//////////                         //////////
//////////   $ZodTemplateLiteral   //////////
//////////                         //////////
/////////////////////////////////////////////
/////////////////////////////////////////////

//string | number | boolean | null | undefined;

// type lkjasd = ConcatenateTupleOfStrings<["Hello", " ", "World", "!"]>; // "Hello World!"

// a leaf's pattern source with its own checks folded in: the last pattern-carrying check wins, else length bounds narrow the catch-all, else an integer format narrows the number form. the fold lives here instead of on `_zod.pattern` so a bundle without template literals never pays for it
function leafPattern(schema) {
  var _def$format, _ref;
  const def = schema._zod.def;
  let pattern = def.pattern;
  let isInt = !!((_def$format = def.format) !== null && _def$format !== void 0 && _def$format.includes("int"));
  let minimum;
  let maximum;
  for (const ch of (_def$checks = def.checks) !== null && _def$checks !== void 0 ? _def$checks : []) {
    var _def$checks, _d$format, _d$minimum, _d$maximum;
    const d = ch._zod.def;
    if (d.pattern) pattern = d.pattern;
    isInt || (isInt = !!((_d$format = d.format) !== null && _d$format !== void 0 && _d$format.includes("int")));
    const lo = (_d$minimum = d.minimum) !== null && _d$minimum !== void 0 ? _d$minimum : d.length;
    const hi = (_d$maximum = d.maximum) !== null && _d$maximum !== void 0 ? _d$maximum : d.length;
    if (lo !== undefined && (minimum === undefined || lo > minimum)) minimum = lo;
    if (hi !== undefined && (maximum === undefined || hi < maximum)) maximum = hi;
  }
  if (pattern) return pattern.source;
  // an empty range matches nothing at runtime, and `{8,5}` is not a legal quantifier
  if (minimum !== undefined && maximum !== undefined && minimum > maximum) return "(?!)";
  if (minimum !== undefined || maximum !== undefined) return regexes.string({
    minimum,
    maximum
  }).source;
  const own = schema._zod.pattern;
  return (_ref = isInt && own === regexes.number ? regexes.integer : own) === null || _ref === void 0 ? void 0 : _ref.source;
}

// a part's pattern source. a wrapper's pattern embeds its inner pattern's source verbatim, so the folded form is substituted in place without knowing the wrapper's own composition; a union's options are joined the way the union builds its own pattern
function partPattern(schema) {
  var _schema$_zod$pattern, _def$innerType;
  const def = schema._zod.def;
  const own = (_schema$_zod$pattern = schema._zod.pattern) === null || _schema$_zod$pattern === void 0 ? void 0 : _schema$_zod$pattern.source;
  // lazy resolves its inner on the internals, not the def
  const inner = (_def$innerType = def.innerType) !== null && _def$innerType !== void 0 ? _def$innerType : schema._zod.innerType;
  if (inner) {
    var _inner$_zod$pattern;
    const before = (_inner$_zod$pattern = inner._zod.pattern) === null || _inner$_zod$pattern === void 0 ? void 0 : _inner$_zod$pattern.source;
    const after = partPattern(inner);
    if (own && before && after && after !== before) {
      return own.replace(util.cleanRegex(before), () => util.cleanRegex(after));
    }
    return own;
  }
  if (def.options) {
    const sources = def.options.map(partPattern);
    if (sources.every(Boolean)) return `^(${sources.map(s => util.cleanRegex(s)).join("|")})$`;
  }
  return leafPattern(schema);
}
const $ZodTemplateLiteral = exports.$ZodTemplateLiteral = /*@__PURE__*/core.$constructor("$ZodTemplateLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const regexParts = [];
  for (const part of def.parts) {
    if (typeof part === "object" && part !== null) {
      // is Zod schema
      const source = partPattern(part);
      if (!source) {
        throw new Error(`Invalid template literal part, no pattern found: ${[...part._zod.traits].shift()}`);
      }
      regexParts.push(util.cleanRegex(source));
    } else if (part === null || util.primitiveTypes.has(typeof part)) {
      regexParts.push(util.escapeRegex(`${part}`));
    } else {
      throw new Error(`Invalid template literal part: ${part}`);
    }
  }
  inst._zod.pattern = new RegExp(`^${regexParts.join("")}$`);
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "string") {
      payload.issues.push({
        input: payload.value,
        inst,
        expected: "string",
        code: "invalid_type"
      });
      return payload;
    }
    inst._zod.pattern.lastIndex = 0;
    if (!inst._zod.pattern.test(payload.value)) {
      var _def$format2;
      payload.issues.push({
        input: payload.value,
        inst,
        code: "invalid_format",
        format: (_def$format2 = def.format) !== null && _def$format2 !== void 0 ? _def$format2 : "template_literal",
        pattern: inst._zod.pattern.source
      });
      return payload;
    }
    return payload;
  };
});

//////////////////////////////////////////
//////////////////////////////////////////
//////////                      //////////
//////////     $ZodFunction     //////////
//////////                      //////////
//////////////////////////////////////////
//////////////////////////////////////////

const $ZodFunction = exports.$ZodFunction = /*@__PURE__*/core.$constructor("$ZodFunction", (inst, def) => {
  $ZodType.init(inst, def);
  // Defined, not assigned: the classic prototype exposes `_def` as a getter with no setter.
  Object.defineProperty(inst, "_def", {
    value: def
  });
  inst._zod.def = def;
  inst.implement = func => {
    if (typeof func !== "function") {
      throw new Error("implement() must be called with a function");
    }
    // Defined inline so the closure stays anonymous: binding it to a `const` first names it, which costs 256 bytes per implemented function.
    return Object.defineProperty(function (...args) {
      const parsedArgs = inst._def.input ? (0, _parse.parse)(inst._def.input, args) : args;
      const result = Reflect.apply(func, this, parsedArgs);
      if (inst._def.output) {
        return (0, _parse.parse)(inst._def.output, result);
      }
      return result;
    }, "_zod", {
      value: inst._zod,
      enumerable: false
    });
  };
  inst.implementAsync = func => {
    if (typeof func !== "function") {
      throw new Error("implementAsync() must be called with a function");
    }
    return Object.defineProperty(async function (...args) {
      const parsedArgs = inst._def.input ? await (0, _parse.parseAsync)(inst._def.input, args) : args;
      const result = await Reflect.apply(func, this, parsedArgs);
      if (inst._def.output) {
        return await (0, _parse.parseAsync)(inst._def.output, result);
      }
      return result;
    }, "_zod", {
      value: inst._zod,
      enumerable: false
    });
  };
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "function") {
      payload.issues.push({
        code: "invalid_type",
        expected: "function",
        input: payload.value,
        inst
      });
      return payload;
    }

    // Check if output is a promise type to determine if we should use async implementation
    const hasPromiseOutput = inst._def.output && inst._def.output._zod.def.type === "promise";
    if (hasPromiseOutput) {
      payload.value = inst.implementAsync(payload.value);
    } else {
      payload.value = inst.implement(payload.value);
    }
    return payload;
  };
  inst.input = (...args) => {
    const F = inst.constructor;
    if (Array.isArray(args[0])) {
      return new F({
        type: "function",
        input: new $ZodTuple({
          type: "tuple",
          items: args[0],
          rest: args[1]
        }),
        output: inst._def.output
      });
    }
    return new F({
      type: "function",
      input: args[0],
      output: inst._def.output
    });
  };
  inst.output = output => {
    const F = inst.constructor;
    return new F({
      type: "function",
      input: inst._def.input,
      output
    });
  };
  return inst;
});

/////////////////////////////////////////
/////////////////////////////////////////
//////////                     //////////
//////////     $ZodPromise     //////////
//////////                     //////////
/////////////////////////////////////////
/////////////////////////////////////////

const $ZodPromise = exports.$ZodPromise = /*@__PURE__*/core.$constructor("$ZodPromise", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    return Promise.resolve(payload.value).then(inner => def.innerType._zod.run({
      value: inner,
      issues: []
    }, ctx));
  };
});

//////////////////////////////////////////
//////////////////////////////////////////
//////////                      //////////
//////////      $ZodLazy        //////////
//////////                      //////////
//////////////////////////////////////////
//////////////////////////////////////////

const $ZodLazy = exports.$ZodLazy = /*@__PURE__*/core.$constructor("$ZodLazy", (inst, def) => {
  $ZodType.init(inst, def);

  // Cache the resolved inner type on the shared `def` so all clones of this lazy (e.g. via `.describe()`/`.meta()`) share the same inner instance, preserving identity for cycle detection on recursive schemas.
  util.defineLazy(inst._zod, "innerType", () => {
    const d = def;
    if (!d._cachedInner) d._cachedInner = def.getter();
    return d._cachedInner;
  });
  util.defineLazyInternal(inst, "pattern", zod => {
    var _zod$innerType;
    return (_zod$innerType = zod.innerType) === null || _zod$innerType === void 0 || (_zod$innerType = _zod$innerType._zod) === null || _zod$innerType === void 0 ? void 0 : _zod$innerType.pattern;
  });
  util.defineLazyInternal(inst, "propValues", zod => {
    var _zod$innerType2;
    return (_zod$innerType2 = zod.innerType) === null || _zod$innerType2 === void 0 || (_zod$innerType2 = _zod$innerType2._zod) === null || _zod$innerType2 === void 0 ? void 0 : _zod$innerType2.propValues;
  });
  util.defineLazyInternal(inst, "optin", zod => {
    var _zod$innerType$_zod$o, _zod$innerType3;
    return (_zod$innerType$_zod$o = (_zod$innerType3 = zod.innerType) === null || _zod$innerType3 === void 0 || (_zod$innerType3 = _zod$innerType3._zod) === null || _zod$innerType3 === void 0 ? void 0 : _zod$innerType3.optin) !== null && _zod$innerType$_zod$o !== void 0 ? _zod$innerType$_zod$o : undefined;
  });
  util.defineLazyInternal(inst, "optout", zod => {
    var _zod$innerType$_zod$o2, _zod$innerType4;
    return (_zod$innerType$_zod$o2 = (_zod$innerType4 = zod.innerType) === null || _zod$innerType4 === void 0 || (_zod$innerType4 = _zod$innerType4._zod) === null || _zod$innerType4 === void 0 ? void 0 : _zod$innerType4.optout) !== null && _zod$innerType$_zod$o2 !== void 0 ? _zod$innerType$_zod$o2 : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const inner = inst._zod.innerType;
    return inner._zod.run(payload, ctx);
  };
});

////////////////////////////////////////
////////////////////////////////////////
//////////                    //////////
//////////     $ZodCustom     //////////
//////////                    //////////
////////////////////////////////////////
////////////////////////////////////////

const $ZodCustom = exports.$ZodCustom = /*@__PURE__*/core.$constructor("$ZodCustom", (inst, def) => {
  checks.$ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = payload => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then(r => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    var _inst$_zod$def$path;
    const _iss = {
      code: "custom",
      input,
      inst,
      // incorporates params.error into issue reporting
      path: [...((_inst$_zod$def$path = inst._zod.def.path) !== null && _inst$_zod$def$path !== void 0 ? _inst$_zod$def$path : [])],
      // incorporates params.error into issue reporting
      continue: !inst._zod.def.abort
      // params: inst._zod.def.params,
    };
    if (inst._zod.def.params) _iss.params = inst._zod.def.params;
    payload.issues.push(util.issue(_iss));
  }
}

},
"zod/core/standard-schema.js":function(module,exports,require){
"use strict";

},
"zod/core/to-json-schema.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createToJSONSchemaMethod = exports.createStandardJSONSchemaMethod = void 0;
exports.extractDefs = extractDefs;
exports.finalize = finalize;
exports.handleUnrepresentable = handleUnrepresentable;
exports.initializeContext = initializeContext;
exports.process = exports.processSchema = processSchema;
var _registries = require("./registries.js");
var _util = require("./util.js");
function assignProps(target, ...sources) {
  for (const source of sources) {
    for (const key of Reflect.ownKeys(source)) {
      if (Object.prototype.propertyIsEnumerable.call(source, key)) {
        (0, _util.assignProp)(target, key, source[key]);
      }
    }
  }
  return target;
}

/**
 * Called for each schema that has no JSON Schema equivalent. Return a JSON Schema to use in its
 * place, `"any"` to fall back to the `unrepresentable: "any"` behavior, or `"throw"`/`undefined` to
 * throw the default error. Throwing from the handler propagates, so custom errors work too.
 */

/**
 * Parameters for the toJSONSchema function.
 */

/**
 * Parameters for the toJSONSchema function when passing a registry.
 */

// function initializeContext<T extends schemas.$ZodType>(inputs: JSONSchemaGeneratorParams<T>): ToJSONSchemaContext<T> {
//   return {
//     processor: inputs.processor,
//     metadataRegistry: inputs.metadata ?? globalRegistry,
//     target: inputs.target ?? "draft-2020-12",
//     unrepresentable: inputs.unrepresentable ?? "throw",
//   };
// }

function initializeContext(params) {
  var _params$target, _params$processors, _params$metadata, _ref, _ref2, _params$io, _params$cycles, _params$reused, _params$external;
  // Normalize target: convert old non-hyphenated versions to hyphenated versions
  let target = (_params$target = params === null || params === void 0 ? void 0 : params.target) !== null && _params$target !== void 0 ? _params$target : "draft-2020-12";
  if (target === "draft-4") target = "draft-04";
  if (target === "draft-7") target = "draft-07";
  return {
    processors: (_params$processors = params.processors) !== null && _params$processors !== void 0 ? _params$processors : {},
    metadataRegistry: (_params$metadata = params === null || params === void 0 ? void 0 : params.metadata) !== null && _params$metadata !== void 0 ? _params$metadata : _registries.globalRegistry,
    target,
    unrepresentable: (_ref = params === null || params === void 0 ? void 0 : params.unrepresentable) !== null && _ref !== void 0 ? _ref : "throw",
    override: (_ref2 = params === null || params === void 0 ? void 0 : params.override) !== null && _ref2 !== void 0 ? _ref2 : () => {},
    io: (_params$io = params === null || params === void 0 ? void 0 : params.io) !== null && _params$io !== void 0 ? _params$io : "output",
    counter: 0,
    seen: new Map(),
    sharedDefsExtractedFor: undefined,
    sharedEmitDoneFor: undefined,
    cycles: (_params$cycles = params === null || params === void 0 ? void 0 : params.cycles) !== null && _params$cycles !== void 0 ? _params$cycles : "ref",
    reused: (_params$reused = params === null || params === void 0 ? void 0 : params.reused) !== null && _params$reused !== void 0 ? _params$reused : "inline",
    intersections: [],
    deferred: [],
    external: (_params$external = params === null || params === void 0 ? void 0 : params.external) !== null && _params$external !== void 0 ? _params$external : undefined
  };
}

/**
 * Applies the `unrepresentable` setting at a site that has no JSON Schema equivalent. Throws
 * `message` unless the setting (or the handler's return value) says otherwise. Returns `true` if a
 * custom JSON Schema was written into `json`, in which case the caller must not write its own.
 */
function handleUnrepresentable(schema, ctx, json, params, message) {
  const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({
    zodSchema: schema,
    path: params.path,
    message
  }) : ctx.unrepresentable;
  if (result === "any") return false;
  if (result === undefined || result === "throw") throw new Error(message);
  Object.assign(json, result);
  return true;
}

// never rename this back to `process`: bundler polyfills inject a top-level `const process` that a lexical declaration of the same name collides with (#6397)
function processSchema(schema, ctx, _params = {
  path: [],
  schemaPath: []
}) {
  var _schema$_zod$toJSONSc, _schema$_zod, _result$schema, _result$schema$defaul;
  const def = schema._zod.def;

  // check for schema in seens
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;

    // check if cycle
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }

  // initialize
  const result = {
    schema: {},
    count: 1,
    cycle: undefined,
    path: _params.path
  };
  ctx.seen.set(schema, result);
  ctx.sharedDefsExtractedFor = undefined;
  ctx.sharedEmitDoneFor = undefined;

  // custom method overrides default behavior
  const overrideSchema = (_schema$_zod$toJSONSc = (_schema$_zod = schema._zod).toJSONSchema) === null || _schema$_zod$toJSONSc === void 0 ? void 0 : _schema$_zod$toJSONSc.call(_schema$_zod);
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      // Also set ref if processor didn't (for inheritance)
      if (!result.ref) result.ref = parent;
      processSchema(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }

  // metadata
  const meta = ctx.metadataRegistry.get(schema);
  if (meta) assignProps(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    // examples/defaults only apply to output type of pipe
    delete result.schema.examples;
    delete result.schema.default;
  }

  // set prefault as default
  if (ctx.io === "input" && "_prefault" in result.schema) (_result$schema$defaul = (_result$schema = result.schema).default) !== null && _result$schema$defaul !== void 0 ? _result$schema$defaul : _result$schema.default = result.schema._prefault;
  delete result.schema._prefault;

  // pulling fresh from ctx.seen in case it was overwritten
  const _result = ctx.seen.get(schema);
  return _result.schema;
}

/** @deprecated Renamed to `processSchema`. An export alias declares no binding, so it is safe to keep. */

// Escape a reference token for use in a JSON Pointer fragment (RFC 6901): `~` becomes `~0` and `/` becomes `~1`. The `~` replacement must run first.
function encodeJSONPointerSegment(segment) {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
  // iterate over seen map;
  const root = ctx.seen.get(schema);
  if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");

  // With `external` set, every registered schema resolves through the external branch of `makeURI`, so the root branch below produces the same ref the external branch would — this pass is identical whichever schema it is called with, and only needs to run once.
  if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external) return;

  // Track ids to detect duplicates across different schemas
  const idToSchema = new Map();
  for (const entry of ctx.seen.entries()) {
    var _ctx$metadataRegistry;
    const id = (_ctx$metadataRegistry = ctx.metadataRegistry.get(entry[0])) === null || _ctx$metadataRegistry === void 0 ? void 0 : _ctx$metadataRegistry.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }

  // returns a ref to the schema defId will be empty if the ref points to an external schema (or #)
  const makeURI = entry => {
    var _entry$1$schema$id;
    // comparing the seen objects because sometimes multiple schemas map to the same seen object. e.g. lazy

    // external is configured
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      var _ctx$external$registr, _ctx$external$uri, _ref3, _entry$1$defId;
      const externalId = (_ctx$external$registr = ctx.external.registry.get(entry[0])) === null || _ctx$external$registr === void 0 ? void 0 : _ctx$external$registr.id; // ?? "__shared";// `__schema${ctx.counter++}`;

      // check if schema is in the external registry
      const uriGenerator = (_ctx$external$uri = ctx.external.uri) !== null && _ctx$external$uri !== void 0 ? _ctx$external$uri : id => id;
      if (externalId) {
        return {
          ref: uriGenerator(externalId)
        };
      }

      // otherwise, add to __shared
      const id = (_ref3 = (_entry$1$defId = entry[1].defId) !== null && _entry$1$defId !== void 0 ? _entry$1$defId : entry[1].schema.id) !== null && _ref3 !== void 0 ? _ref3 : `schema${ctx.counter++}`;
      entry[1].defId = id; // set defId so it will be reused if needed
      return {
        defId: id,
        ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}`
      };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;

    // an id-less root has nowhere to be extracted to, so it stays inline and self-references as `#`
    if (entry[1] === root && !entry[1].schema.id) {
      return {
        ref: uriPrefix
      };
    }

    // self-contained schema
    const defId = (_entry$1$schema$id = entry[1].schema.id) !== null && _entry$1$schema$id !== void 0 ? _entry$1$schema$id : `__schema${ctx.counter++}`;
    return {
      defId,
      ref: defUriPrefix + encodeJSONPointerSegment(defId)
    };
  };

  // stored cached version in `def` property remove all properties, set $ref
  const extractToDef = entry => {
    // if the schema is already a reference, do not extract it
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const {
      ref,
      defId
    } = makeURI(entry);
    seen.def = {
      ...seen.schema
    };
    // defId won't be set if the schema is a reference to an external schema or if the schema is the root schema
    if (defId) seen.defId = defId;
    // wipe away all properties except $ref
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };

  // throw on cycles

  // break cycles
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        var _seen$cycle;
        throw new Error("Cycle detected: " + `#/${(_seen$cycle = seen.cycle) === null || _seen$cycle === void 0 ? void 0 : _seen$cycle.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }

  // extract schemas into $defs
  for (const entry of ctx.seen.entries()) {
    var _ctx$metadataRegistry2;
    const seen = entry[1];

    // convert root schema to # $ref
    if (schema === entry[0]) {
      extractToDef(entry); // this has special handling for the root schema
      continue;
    }

    // extract schemas that are in the external registry
    if (ctx.external) {
      var _ctx$external$registr2;
      const ext = (_ctx$external$registr2 = ctx.external.registry.get(entry[0])) === null || _ctx$external$registr2 === void 0 ? void 0 : _ctx$external$registr2.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }

    // extract schemas with `id` meta
    const id = (_ctx$metadataRegistry2 = ctx.metadataRegistry.get(entry[0])) === null || _ctx$metadataRegistry2 === void 0 ? void 0 : _ctx$metadataRegistry2.id;
    if (id) {
      extractToDef(entry);
      continue;
    }

    // break cycles
    if (seen.cycle) {
      // any
      extractToDef(entry);
      continue;
    }

    // extract reused schemas
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
      }
    }
  }
  if (ctx.external) ctx.sharedDefsExtractedFor = ctx.external;
}

/** Rewrites `anyOf: [{type: "a"}, {type: "b"}]` to `type: ["a", "b"]`, which every JSON Schema draft treats as equivalent and most consumers render far better for the nullable case. Only branches that are a bare type assertion qualify — anything carrying a constraint, `$ref`, `const` or metadata is left alone. Runs after `flattenRef`, so a branch an override decorated or `$defs` extraction turned into a `$ref` is no longer bare and correctly stays in `anyOf`. `oneOf` is excluded: `integer` and `number` overlap, so "exactly one" and "at least one" are not the same there. OpenAPI 3.0 is excluded: its `type` must be a single string. */
function compactTypeUnion(schema) {
  const options = schema.anyOf;
  if (!Array.isArray(options) || options.length === 0 || schema.type !== undefined) return;
  const types = [];
  for (const option of options) {
    if (!option || typeof option !== "object") return;
    // A branch that is itself a compactible union folds into this one — nested `anyOf` and a flat `type` array say the same thing. Compacting it first also makes the result independent of the order this pass walks the seen map in.
    compactTypeUnion(option);
    const keys = Object.keys(option);
    if (keys.length !== 1 || keys[0] !== "type") return;
    const type = option.type;
    for (const member of Array.isArray(type) ? type : [type]) {
      if (typeof member !== "string") return;
      if (!types.includes(member)) types.push(member);
    }
  }
  delete schema.anyOf;
  // A `type` array must be non-empty and unique (metaschema); a single member is spelled as a bare string.
  schema.type = types.length === 1 ? types[0] : types;
}

/** Keywords `foldIntersection` knows how to combine. Anything else — `$ref`, `patternProperties`,
 * an annotation like `description` — makes a member unfoldable, so a constraint this does not
 * understand leaves the `allOf` alone instead of being silently dropped or misattributed. */
const FOLDABLE_KEYS = new Set(["type", "properties", "required", "additionalProperties"]);
const UNION_KEYS = ["oneOf", "anyOf"];

/** A member's constraint on a key it does not declare itself. A `catchall` states one; `false`, an absent `additionalProperties`, and the empty schema a loose object emits state nothing. */
function undeclaredConstraint(member) {
  const extra = member.additionalProperties;
  if (extra === undefined || extra === false || typeof extra !== "object" || extra === null) return null;
  return Object.keys(extra).length ? extra : null;
}

/** Combines object members into the single object they describe together, or returns `null` if any of them carries a keyword outside {@link FOLDABLE_KEYS}. */
function foldObjects(members) {
  const objects = [];
  for (const member of members) {
    // A boolean subschema is legal JSON Schema and carries no keywords to fold.
    if (typeof member !== "object" || member.type !== "object") return null;
    for (const key in member) {
      if (!FOLDABLE_KEYS.has(key)) return null;
    }
    objects.push(member);
  }
  const properties = {};
  const required = new Set();
  for (const object of objects) {
    for (const key in object.properties) {
      var _foldObjects;
      // `in` would report a `__proto__` key as already present via the prototype chain and skip it.
      if (Object.prototype.hasOwnProperty.call(properties, key)) continue;
      // Every member constrains this key: the ones that declare it say how, and a `catchall` member constrains it too even though it does not name it. The key has to satisfy all of them, which is the same intersection one level down.
      const parts = [];
      for (const other of objects) {
        var _other$properties$key, _other$properties;
        const part = (_other$properties$key = (_other$properties = other.properties) === null || _other$properties === void 0 ? void 0 : _other$properties[key]) !== null && _other$properties$key !== void 0 ? _other$properties$key : undeclaredConstraint(other);
        if (part === null || part === undefined) continue;
        if (!parts.some(seen => JSON.stringify(seen) === JSON.stringify(part))) parts.push(part);
      }
      const merged = parts.length === 1 ? parts[0] : (_foldObjects = foldObjects(parts)) !== null && _foldObjects !== void 0 ? _foldObjects : {
        allOf: parts
      };
      (0, _util.assignProp)(properties, key, merged);
    }
    for (const key of (_object$required = object.required) !== null && _object$required !== void 0 ? _object$required : []) {
      var _object$required;
      required.add(key);
    }
  }
  const folded = {
    type: "object",
    properties
  };
  if (required.size) folded.required = [...required];
  // A key no member declares is rejected only when every member rejects it, so the fold is closed only when every member is. Otherwise it carries whatever the `catchall` members demand of such a key.
  if (objects.every(object => object.additionalProperties === false)) {
    folded.additionalProperties = false;
  } else {
    const constraints = [];
    for (const object of objects) {
      const constraint = undeclaredConstraint(object);
      if (constraint && !constraints.some(seen => JSON.stringify(seen) === JSON.stringify(constraint))) constraints.push(constraint);
    }
    if (constraints.length === 1) folded.additionalProperties = constraints[0];else if (constraints.length > 1) folded.additionalProperties = {
      allOf: constraints
    };
  }
  return folded;
}

/** `additionalProperties` in an `allOf` member sees only that member's own `properties`, so two
 * closed object members reject each other's keys and the schema validates nothing. Zod's parser
 * pools the key sets instead — `handleIntersectionResults` reports a key as unrecognized only when
 * *every* side rejects it — so the emitted schema has to pool them too, and folding the members
 * into one object is the encoding that says so on every target.
 *
 * This runs from `finalize`, after `extractDefs`, which is what keeps it clear of the `$ref`
 * machinery: a member extracted into `$defs` is already a `$ref` by now and declines to fold, so it
 * keeps its reference and its own closedness rather than being inlined as a stale copy. */
function foldIntersection(json) {
  const allOf = json.allOf;
  if (!Array.isArray(allOf) || allOf.length < 2) return;
  // An `override` runs before this pass and may have written object keywords onto the intersection itself. Those are deliberate, so decline rather than overwrite them.
  for (const key of FOLDABLE_KEYS) if (key in json) return;

  // An intersection distributes over a union: `A & (X | Y)` is `(A & X) | (A & Y)`. Only the first union is distributed over; a second one stays among the members every branch folds against, where it fails the object check and declines the whole intersection rather than multiplying out.
  const unions = allOf.filter(m => UNION_KEYS.some(k => Array.isArray(m[k])));
  let folded = null;
  if (!unions.length) {
    folded = foldObjects(allOf);
  } else {
    const union = unions[0];
    const keyword = UNION_KEYS.find(k => Array.isArray(union[k]));
    if (Object.keys(union).length !== 1) return;
    const rest = allOf.filter(m => m !== union);
    const branches = union[keyword].map(branch => foldObjects([...rest, branch]));
    if (branches.some(b => !b)) return;
    folded = {
      [keyword]: branches
    };
  }
  if (!folded) return;
  delete json.allOf;
  assignProps(json, folded);
}
function finalize(ctx, schema) {
  var _ctx$external, _root$def, _ctx$metadataRegistry3, _ctx$external$defs, _ctx$external2;
  const root = ctx.seen.get(schema);
  if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");

  // flatten refs - inherit properties from parent schemas
  const flattenRef = zodSchema => {
    var _seen$def, _seen$path;
    const seen = ctx.seen.get(zodSchema);

    // already processed
    if (seen.ref === null) return;
    const schema = (_seen$def = seen.def) !== null && _seen$def !== void 0 ? _seen$def : seen.schema;
    const _cached = {
      ...schema
    };
    const ref = seen.ref;
    seen.ref = null; // prevent infinite recursion

    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;

      // merge referenced schema into current
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        var _schema$allOf;
        // older drafts can't combine $ref with other properties
        schema.allOf = (_schema$allOf = schema.allOf) !== null && _schema$allOf !== void 0 ? _schema$allOf : [];
        schema.allOf.push(refSchema);
      } else {
        assignProps(schema, refSchema);
      }
      // restore child's own properties (child wins)
      assignProps(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;

      // For parent chain, child is a refinement - remove parent-only properties
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf") continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }

      // When ref was extracted to $defs, remove properties that match the definition
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf") continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }

    // If parent was extracted (has $ref), propagate $ref to this schema. This handles cases like: readonly().meta({id}).describe() where processor sets ref to innerType but parent should be referenced
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      // Ensure parent is processed first so its def has inherited properties
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen !== null && parentSeen !== void 0 && parentSeen.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        // De-duplicate with parent's definition
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf") continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }

    // execute overrides
    ctx.override({
      zodSchema: zodSchema,
      jsonSchema: schema,
      path: (_seen$path = seen.path) !== null && _seen$path !== void 0 ? _seen$path : []
    });
  };

  // Flattening walks the whole map and clears each `ref` as it goes, so a second call over the same map is a no-op scan. Skip it outright once it has run for a registry conversion.
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of [...ctx.seen.entries()].reverse()) {
      flattenRef(entry[0]);
    }
    if (ctx.target !== "openapi-3.0") {
      for (const entry of ctx.seen.entries()) {
        var _entry$1$def;
        compactTypeUnion((_entry$1$def = entry[1].def) !== null && _entry$1$def !== void 0 ? _entry$1$def : entry[1].schema);
      }
    }
    for (const rewrite of ctx.deferred) rewrite();

    // After flattening, every member that was extracted is a `$ref`, so the fold sees the final shape. A schema that inherits an intersection — through `z.lazy`, or any `ref` chain — holds the same `allOf` array, so fold by array identity to catch every copy.
    if (ctx.intersections.length) {
      const carriers = new Map();
      for (const seen of ctx.seen.values()) {
        for (const json of [seen.schema, seen.def]) {
          const allOf = json === null || json === void 0 ? void 0 : json.allOf;
          if (!Array.isArray(allOf)) continue;
          const existing = carriers.get(allOf);
          if (existing) existing.push(json);else carriers.set(allOf, [json]);
        }
      }
      for (const allOf of ctx.intersections) {
        for (const json of (_carriers$get = carriers.get(allOf)) !== null && _carriers$get !== void 0 ? _carriers$get : []) {
          var _carriers$get;
          foldIntersection(json);
        }
      }
    }
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {
    // OpenAPI 3.0 schema objects should not include a $schema property
  } else {
    // Arbitrary string values are allowed but won't have a $schema property set
  }
  if ((_ctx$external = ctx.external) !== null && _ctx$external !== void 0 && _ctx$external.uri) {
    var _ctx$external$registr3;
    const id = (_ctx$external$registr3 = ctx.external.registry.get(schema)) === null || _ctx$external$registr3 === void 0 ? void 0 : _ctx$external$registr3.id;
    if (!id) throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }

  // when the root was extracted into $defs, `root.schema` is the `$ref` wrapper and `root.def` is the body that now lives under $defs
  assignProps(result, root.defId ? root.schema : (_root$def = root.def) !== null && _root$def !== void 0 ? _root$def : root.schema);

  // The `id` in `.meta()` is a Zod-specific registration tag used to extract schemas into $defs — it is not user-facing JSON Schema metadata. Strip it from the output body where it would otherwise leak. The id is preserved implicitly via the $defs key (and via $ref paths).
  const rootMetaId = (_ctx$metadataRegistry3 = ctx.metadataRegistry.get(schema)) === null || _ctx$metadataRegistry3 === void 0 ? void 0 : _ctx$metadataRegistry3.id;
  if (rootMetaId !== undefined && result.id === rootMetaId) delete result.id;

  // build defs object. With `external`, `defs` is the shared object every schema writes into, so the same entries are reassigned on every call. Without it, `defs` is fresh per call and must be rebuilt.
  const defs = (_ctx$external$defs = (_ctx$external2 = ctx.external) === null || _ctx$external2 === void 0 ? void 0 : _ctx$external2.defs) !== null && _ctx$external$defs !== void 0 ? _ctx$external$defs : {};
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.def && seen.defId) {
        if (seen.def.id === seen.defId) delete seen.def.id;
        (0, _util.assignProp)(defs, seen.defId, seen.def);
      }
    }
  }
  if (ctx.external) ctx.sharedEmitDoneFor = ctx.external;

  // set definitions in result
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    // this "finalizes" this schema and ensures all cycles are removed each call to finalize() is functionally independent though the seen map is shared
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx !== null && _ctx !== void 0 ? _ctx : {
    seen: new Set()
  };
  if (ctx.seen.has(_schema)) return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform") return true;
  if (def.type === "array") return isTransforming(def.element, ctx);
  if (def.type === "set") return isTransforming(def.valueType, ctx);
  if (def.type === "lazy") return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec")) return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx)) return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx)) return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx)) return true;
    }
    if (def.rest && isTransforming(def.rest, ctx)) return true;
    return false;
  }
  return false;
}
/**
 * Creates a toJSONSchema method for a schema instance.
 * This encapsulates the logic of initializing context, processing, extracting defs, and finalizing.
 */
const createToJSONSchemaMethod = (schema, processors = {}) => params => {
  const ctx = initializeContext({
    ...params,
    processors
  });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};

/**
 * Creates a toJSONSchema method for a schema instance.
 * This encapsulates the logic of initializing context, processing, extracting defs, and finalizing.
 */
exports.createToJSONSchemaMethod = createToJSONSchemaMethod;
const createStandardJSONSchemaMethod = (schema, io, processors = {}) => params => {
  const {
    libraryOptions,
    target
  } = params !== null && params !== void 0 ? params : {};
  const ctx = initializeContext({
    ...(libraryOptions !== null && libraryOptions !== void 0 ? libraryOptions : {}),
    target,
    io,
    processors
  });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
exports.createStandardJSONSchemaMethod = createStandardJSONSchemaMethod;

},
"zod/core/util.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.NUMBER_FORMAT_RANGES = exports.Class = exports.CONSTANT_CATCH = exports.BIGINT_FORMAT_RANGES = void 0;
exports.aborted = aborted;
exports.allowsEval = void 0;
exports.assert = assert;
exports.assertEqual = assertEqual;
exports.assertIs = assertIs;
exports.assertNever = assertNever;
exports.assertNotEqual = assertNotEqual;
exports.assignProp = assignProp;
exports.attachSchema = attachSchema;
exports.base64ToUint8Array = base64ToUint8Array;
exports.base64urlToUint8Array = base64urlToUint8Array;
exports.cached = cached;
exports.captureStackTrace = void 0;
exports.cleanEnum = cleanEnum;
exports.cleanRegex = cleanRegex;
exports.clone = clone;
exports.cloneDef = cloneDef;
exports.codePointLength = codePointLength;
exports.constantCatch = constantCatch;
exports.createTransparentProxy = createTransparentProxy;
exports.defineLazy = defineLazy;
exports.defineLazyInternal = defineLazyInternal;
exports.derived = derived;
exports.esc = esc;
exports.escapeRegex = escapeRegex;
exports.explicitlyAborted = explicitlyAborted;
exports.extend = extend;
exports.finalizeIssue = finalizeIssue;
exports.floatSafeRemainder = floatSafeRemainder;
exports.getElementAtPath = getElementAtPath;
exports.getEnumValues = getEnumValues;
exports.getLengthableOrigin = getLengthableOrigin;
exports.getParsedType = void 0;
exports.getSizableOrigin = getSizableOrigin;
exports.hexToUint8Array = hexToUint8Array;
exports.hide = hide;
exports.installLazyProp = installLazyProp;
exports.isObject = isObject;
exports.isPlainObject = isPlainObject;
exports.issue = issue;
exports.joinValues = joinValues;
exports.jsonStringifyReplacer = jsonStringifyReplacer;
exports.members = members;
exports.merge = merge;
exports.mergeDefs = mergeDefs;
exports.normalizeParams = normalizeParams;
exports.nullish = nullish;
exports.numKeys = numKeys;
exports.objectClone = objectClone;
exports.omit = omit;
exports.optionalKeys = optionalKeys;
exports.own = own;
exports.parsedType = parsedType;
exports.partial = partial;
exports.pick = pick;
exports.prefixIssues = prefixIssues;
exports.primitiveTypes = void 0;
exports.promiseAllObject = promiseAllObject;
exports.propertyKeyTypes = void 0;
exports.randomString = randomString;
exports.rawShape = rawShape;
exports.required = required;
exports.safeExtend = safeExtend;
exports.shallowClone = shallowClone;
exports.sizeCaps = sizeCaps;
exports.slugify = slugify;
exports.stringifyPrimitive = stringifyPrimitive;
exports.toZod = toZod;
exports.uint8ArrayToBase64 = uint8ArrayToBase64;
exports.uint8ArrayToBase64url = uint8ArrayToBase64url;
exports.uint8ArrayToHex = uint8ArrayToHex;
exports.unwrapMessage = unwrapMessage;
var _core = require("./core.js");
// json

// utils

// Stays a `$ZodType` so it still satisfies the shape constraint, and carries a brand no real schema has so the offending property is the one TypeScript reports as unassignable.

// An enum reference and the union of exactly its members are mutually assignable but not identical, so `AssertEqual` alone rejects `z.enum(SomeEnum)` against a `SomeEnum` target. Unioning each side with a private dummy forces the union to be rebuilt, which collapses that one difference and nothing else — plain literals against an enum, member subsets, brands and `any` all still fail. The symbol is not exported, so no user type can smuggle it in and cancel a real difference.

// Homomorphic, so `readonly` and optional modifiers survive the rebuild and only leaves are normalized. An intersection flattens here, which is why an intersection target and the flat object with the same keys match each other. A callable stops the walk because `keyof` a function is `never`, so mapping one would erase its signature and make every function compare equal.

// Rebuilds the shape with a marker on each key that disagrees, so the diagnostic names the key instead of failing the whole schema at the top level. A key the target lacks reports `expected: never`; a key the schema lacks reports `received: never`.

// Forces the mapped type to display expanded, so the error prints the keys rather than the alias name.

// Only localizes when a key is genuinely at fault. A whole-type difference the per-key walk cannot see — a `readonly` modifier, an intersection versus the flat object with the same keys — leaves every key agreeing, and reporting nothing there would silently accept what the top-level check rejected.

// literal inputs widen to their primitive so a property check over `"https:"` accepts a `string` property

// | bigint | boolean | symbol;

// string | Array<unknown> | Set<unknown> | File;

// functions
function assertEqual(val) {
  return val;
}
function assertNotEqual(val) {
  return val;
}
function toZod() {
  return schema => schema;
}
function assertIs(_arg) {}
function assertNever(_x) {
  throw new Error("Unexpected value in exhaustive check");
}
function assert(_) {}
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter(v => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function joinValues(array, separator = "|") {
  return array.map(val => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint") return value.toString();
  return value;
}

// the accessor lives on a shared prototype: an own accessor makes every box a dictionary-mode object (~360 B and a slow load per read against ~100 B and an inlined getter here)
class Cached {
  constructor(getter) {
    this._getter = void 0;
    this._value = void 0;
    this._getter = getter;
    this._value = undefined;
  }
  get value() {
    const getter = this._getter;
    if (getter !== undefined) {
      this._value = getter();
      this._getter = undefined;
    }
    return this._value;
  }
}
function cached(getter) {
  return new Cached(getter);
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  // `val` and `step` each round to a double before the division rounds again, so a true decimal multiple's quotient can sit up to 1.5 of these scaled epsilons from the integer. A 1x tolerance therefore rejected 2.03 as a multiple of 0.07; 4x covers the worst case with margin.
  const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance) return 0;
  return ratio - roundedRatio;
}
const EVALUATING = /* @__PURE__*/Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value = undefined;
  Object.defineProperty(object, key, {
    get() {
      if (value === EVALUATING) {
        // Circular reference detected, return undefined to break the cycle
        return undefined;
      }
      if (value === undefined) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
        // configurable: true,
      });
      // object[key] = v;
    },
    configurable: true
  });
}
function objectClone(obj) {
  return Object.create(Object.getPrototypeOf(obj), Object.getOwnPropertyDescriptors(obj));
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}

/** A def's `shape` accessor, carrying whichever object it currently answers from. */

/**
 * Whichever object a def's `shape` currently answers from: the one the caller passed until the first read, the frozen copy after it.
 *
 * Its keys and descriptors read without invoking anything, which is what lets a discriminated union check its discriminator, and the cycle walk read a shape, without resolving a getter that references the schema being constructed. A def that answers `shape` from an accessor of its own has none.
 */
function rawShape(def) {
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  return desc !== null && desc !== void 0 && desc.get ? desc.get.raw : desc === null || desc === void 0 ? void 0 : desc.value;
}

// where a builder reads its source's keys and descriptors, resolving only a shape a def answers for itself. A shape resolves by object spread, so only its enumerable keys are ever part of it.
function sourceShape(schema) {
  var _rawShape;
  return (_rawShape = rawShape(schema._zod.def)) !== null && _rawShape !== void 0 ? _rawShape : schema._zod.def.shape;
}

// a key whose value is not settled yet, self-caching so every read after the first gets the same one
function deferProp(target, key, getter) {
  Object.defineProperty(target, key, {
    get() {
      const value = getter();
      assignProp(this, key, value);
      return value;
    },
    enumerable: true,
    configurable: true
  });
}

// Writes a settled key. A plain assignment is much cheaper than `defineProperty` and produces the same descriptor, but it runs whatever setter already answers to the key — an accessor this shape deferred, or an inherited one, which `__proto__` has on every object and prototype pollution can add for any name.
function putProp(target, key, value) {
  if (key in target) assignProp(target, key, value);else target[key] = value;
}

/**
 * Copies `keys` of `source`'s shape onto `target`, each value passed through `wrap`.
 *
 * A key the source has resolved is copied through now, so the derived shape states it outright and nothing has to resolve it to learn what it holds. A key the source still defers stays deferred, and reads back through the source's own `shape`, so it resolves once and both shapes get that one schema.
 */
function mirrorShape(target, source, keys, wrap) {
  const raw = sourceShape(source);
  for (const key of keys) {
    const desc = Object.getOwnPropertyDescriptor(raw, key);
    if (!desc.enumerable) continue;
    if (desc.get) {
      deferProp(target, key, () => {
        const value = source._zod.def.shape[key];
        return wrap ? wrap(value, key) : value;
      });
    } else putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
  }
}

// same, for a plain shape a caller passed rather than a schema's
function mirrorProps(target, source) {
  for (const key of Reflect.ownKeys(source)) {
    const desc = Object.getOwnPropertyDescriptor(source, key);
    if (!desc.enumerable) continue;
    if (desc.get) deferProp(target, key, () => source[key]);else putProp(target, key, desc.value);
  }
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function cloneDef(schema) {
  return mergeDefs(schema._zod.def);
}
function getElementAtPath(obj, path) {
  if (!path) return obj;
  return path.reduce((acc, key) => acc === null || acc === void 0 ? void 0 : acc[key], obj);
}
function promiseAllObject(promisesObj) {
  const keys = Object.keys(promisesObj);
  const promises = keys.map(key => promisesObj[key]);
  return Promise.all(promises).then(results => {
    const resolvedObj = {};
    for (let i = 0; i < keys.length; i++) {
      resolvedObj[keys[i]] = results[i];
    }
    return resolvedObj;
  });
}
function randomString(length = 10) {
  const chars = "abcdefghijklmnopqrstuvwxyz";
  let str = "";
  for (let i = 0; i < length; i++) {
    str += chars[Math.floor(Math.random() * chars.length)];
  }
  return str;
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const captureStackTrace = exports.captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
const allowsEval = exports.allowsEval = /* @__PURE__*/cached(() => {
  var _navigator;
  // Skip the probe under `jitless`: strict CSPs report the caught `new Function` as a `securitypolicyviolation` even though the throw is swallowed.
  if (_core.globalConfig.jitless) {
    return false;
  }

  // @ts-ignore
  if (typeof navigator !== "undefined" && (_navigator = navigator) !== null && _navigator !== void 0 && (_navigator = _navigator.userAgent) !== null && _navigator !== void 0 && _navigator.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false) return false;

  // modified constructor
  const ctor = o.constructor;
  if (ctor === undefined) return true;
  if (typeof ctor !== "function") return true;

  // modified prototype
  const prot = ctor.prototype;
  if (isObject(prot) === false) return false;

  // ctor doesn't have static `isPrototypeOf`
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o)) return {
    ...o
  };
  if (Array.isArray(o)) return [...o];
  if (o instanceof Map) return new Map(o);
  if (o instanceof Set) return new Set(o);
  return o;
}
function numKeys(data) {
  let keyCount = 0;
  for (const key in data) {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      keyCount++;
    }
  }
  return keyCount;
}
const getParsedType = data => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return "undefined";
    case "string":
      return "string";
    case "number":
      return Number.isNaN(data) ? "nan" : "number";
    case "boolean":
      return "boolean";
    case "function":
      return "function";
    case "bigint":
      return "bigint";
    case "symbol":
      return "symbol";
    case "object":
      if (Array.isArray(data)) {
        return "array";
      }
      if (data === null) {
        return "null";
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return "promise";
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return "map";
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return "set";
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return "date";
      }
      // @ts-ignore
      if (typeof File !== "undefined" && data instanceof File) {
        return "file";
      }
      return "object";
    default:
      throw new Error(`Unknown data type: ${t}`);
  }
};
exports.getParsedType = getParsedType;
const propertyKeyTypes = exports.propertyKeyTypes = /* @__PURE__*/new Set(["string", "number", "symbol"]);
const primitiveTypes = exports.primitiveTypes = /* @__PURE__*/new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// zod-specific utils
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def !== null && def !== void 0 ? def : inst._zod.def);
  if (!def || params !== null && params !== void 0 && params.parent) cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params) return {};
  if (typeof params === "string") return {
    error: () => params
  };
  if ((params === null || params === void 0 ? void 0 : params.message) !== undefined) {
    if ((params === null || params === void 0 ? void 0 : params.error) !== undefined) throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string") return {
    ...params,
    error: () => params.error
  };
  return params;
}
function createTransparentProxy(getter) {
  let target;
  return new Proxy({}, {
    get(_, prop, receiver) {
      target !== null && target !== void 0 ? target : target = getter();
      return Reflect.get(target, prop, receiver);
    },
    set(_, prop, value, receiver) {
      target !== null && target !== void 0 ? target : target = getter();
      return Reflect.set(target, prop, value, receiver);
    },
    has(_, prop) {
      target !== null && target !== void 0 ? target : target = getter();
      return Reflect.has(target, prop);
    },
    deleteProperty(_, prop) {
      target !== null && target !== void 0 ? target : target = getter();
      return Reflect.deleteProperty(target, prop);
    },
    ownKeys(_) {
      target !== null && target !== void 0 ? target : target = getter();
      return Reflect.ownKeys(target);
    },
    getOwnPropertyDescriptor(_, prop) {
      target !== null && target !== void 0 ? target : target = getter();
      return Reflect.getOwnPropertyDescriptor(target, prop);
    },
    defineProperty(_, prop, descriptor) {
      target !== null && target !== void 0 ? target : target = getter();
      return Reflect.defineProperty(target, prop, descriptor);
    }
  });
}
function stringifyPrimitive(value) {
  if (typeof value === "bigint") return value.toString() + "n";
  if (typeof value === "string") return `"${value}"`;
  return `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter(k => {
    return shape[k]._zod.optin !== undefined && shape[k]._zod.optout === "optional";
  });
}
// Wrapped in a `@__PURE__` IIFE: esbuild never tree-shakes a top-level initializer that contains a member access on `Number`, so the bare object literal survived into every bundle.
const NUMBER_FORMAT_RANGES = exports.NUMBER_FORMAT_RANGES = /*@__PURE__*/(() => ({
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-3.4028234663852886e38, 3.4028234663852886e38],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
const BIGINT_FORMAT_RANGES = exports.BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__*/BigInt("-9223372036854775808"), /* @__PURE__*/BigInt("9223372036854775807")],
  uint64: [/* @__PURE__*/BigInt(0), /* @__PURE__*/BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const newShape = {};
  mirrorShape(newShape, schema, maskedKeys(schema, mask));
  return clone(schema, mergeDefs(currDef, {
    shape: newShape,
    checks: []
  }));
}

// the mask keys that select something, checked against the source's shape without resolving it
function maskedKeys(schema, mask) {
  const raw = sourceShape(schema);
  const keys = [];
  // `for...in` skips symbols, so a symbol in the mask would select nothing
  for (const key of Reflect.ownKeys(mask)) {
    var _Object$getOwnPropert;
    if (!((_Object$getOwnPropert = Object.getOwnPropertyDescriptor(raw, key)) !== null && _Object$getOwnPropert !== void 0 && _Object$getOwnPropert.enumerable)) {
      throw new Error(`Unrecognized key: "${String(key)}"`);
    }
    if (mask[key]) keys.push(key);
  }
  return keys;
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const omitted = new Set(maskedKeys(schema, mask));
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter(key => !omitted.has(key)));
  return clone(schema, mergeDefs(currDef, {
    shape: newShape,
    checks: []
  }));
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    // Only throw if new shape overlaps with existing shape. Use getOwnPropertyDescriptor to check key existence without accessing values
    const existingShape = sourceShape(schema);
    for (const key of Reflect.ownKeys(shape)) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  return clone(schema, mergeDefs(schema._zod.def, {
    shape: extended(schema, shape)
  }));
}

// the source's keys, then the caller's overlaid on top
function extended(schema, shape) {
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
  mirrorProps(newShape, shape);
  return newShape;
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  return clone(schema, mergeDefs(schema._zod.def, {
    shape: extended(schema, shape)
  }));
}
function merge(a, b) {
  var _b$_zod, _a$_zod$def$checks, _b$_zod$def$checks;
  if (!(b !== null && b !== void 0 && (_b$_zod = b._zod) !== null && _b$_zod !== void 0 && _b$_zod.def)) {
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  }
  if ((_a$_zod$def$checks = a._zod.def.checks) !== null && _a$_zod$def$checks !== void 0 && _a$_zod$def$checks.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const newShape = {};
  mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
  mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
  const def = mergeDefs(a._zod.def, {
    shape: newShape,
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: (_b$_zod$def$checks = b._zod.def.checks) !== null && _b$_zod$def$checks !== void 0 ? _b$_zod$def$checks : []
  });
  return clone(a, def);
}
function partial(Class, schema, mask, name = "partial") {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
  }
  const selected = mask ? new Set(maskedKeys(schema, mask)) : undefined;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class && ((value, key) => selected && !selected.has(key) ? value : new Class({
    type: "optional",
    innerType: value
  })));
  return clone(schema, mergeDefs(schema._zod.def, {
    shape: newShape,
    checks: []
  }));
}
function required(Class, schema, mask) {
  const selected = mask ? new Set(maskedKeys(schema, mask)) : undefined;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) =>
  // overwrite with non-optional
  selected && !selected.has(key) ? value : new Class({
    type: "nonoptional",
    innerType: value
  }));
  return clone(schema, mergeDefs(schema._zod.def, {
    shape: newShape
  }));
}
// invalid_type | too_big | too_small | invalid_format | not_multiple_of | unrecognized_keys | invalid_union | invalid_key | invalid_element | invalid_value | custom
function aborted(x, startIndex = 0) {
  if (x.aborted === true) return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    var _x$issues$i;
    if (((_x$issues$i = x.issues[i]) === null || _x$issues$i === void 0 ? void 0 : _x$issues$i.continue) !== true) {
      return true;
    }
  }
  return false;
}

// Checks for explicit abort (continue === false), as opposed to implicit abort (continue === undefined). Used to respect `abort: true` in .refine() even for checks that have a `when` function.
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true) return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    var _x$issues$i2;
    if (((_x$issues$i2 = x.issues[i]) === null || _x$issues$i2 === void 0 ? void 0 : _x$issues$i2.continue) === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map(iss => {
    var _ref, _ref$path;
    (_ref$path = (_ref = iss).path) !== null && _ref$path !== void 0 ? _ref$path : _ref.path = [];
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message === null || message === void 0 ? void 0 : message.message;
}

/* A check holds no link back to the schema it is attached to — the same check instance is shared by every clone of that schema — so the owner is stamped onto the issues a check just raised, at the only point where both are in scope. Runs on the failure path only; `start` is the issue count from before the check ran. */
/** The leading size checks of `defChecks` that set an upper bound, each paired with it. */
function sizeCaps(defChecks) {
  const caps = [];
  for (const ch of defChecks !== null && defChecks !== void 0 ? defChecks : []) {
    var _ref2, _d$maximum;
    const d = ch._zod.def;
    // a later check may rewrite the value
    if (!/_(length|size)$|_equals$/.test(d.check)) break;
    const max = (_ref2 = (_d$maximum = d.maximum) !== null && _d$maximum !== void 0 ? _d$maximum : d.length) !== null && _ref2 !== void 0 ? _ref2 : d.size;
    if (max >= 0) caps.push([max, ch]);
  }
  return caps;
}
function attachSchema(issues, start, inst) {
  for (let i = start; i < issues.length; i++) {
    var _ref3, _ref3$schema;
    (_ref3$schema = (_ref3 = issues[i]).schema) !== null && _ref3$schema !== void 0 ? _ref3$schema : _ref3.schema = inst;
  }
}
function finalizeIssue(iss, ctx, config) {
  var _iss$inst, _iss$schema, _ref5, _ref6, _ref7, _ref8, _unwrapMessage, _iss$inst2, _iss$inst2$error, _ctx$error, _config$customError, _config$localeError, _full$path;
  // A schema that raised an issue itself owns it outright, and outranks any stamp an enclosing check left in `attachSchema`. String formats and z.custom() are schema and check at once, so when they act as a check they defer to that stamp instead.
  const traits = (_iss$inst = iss.inst) === null || _iss$inst === void 0 || (_iss$inst = _iss$inst._zod) === null || _iss$inst === void 0 ? void 0 : _iss$inst.traits;
  if (traits !== null && traits !== void 0 && traits.has("$ZodType")) {
    var _ref4, _ref4$schema;
    if (traits.has("$ZodCheck")) (_ref4$schema = (_ref4 = iss).schema) !== null && _ref4$schema !== void 0 ? _ref4$schema : _ref4.schema = iss.inst;else iss.schema = iss.inst;
  }

  // Decreasing specificity, first map to return a message wins. `inst` is whatever raised the issue, so a check's own map outranks the owning schema's.
  const schemaError = iss.schema !== iss.inst ? (_iss$schema = iss.schema) === null || _iss$schema === void 0 || (_iss$schema = _iss$schema._zod.def) === null || _iss$schema === void 0 ? void 0 : _iss$schema.error : undefined;
  const message = iss.message ? iss.message : (_ref5 = (_ref6 = (_ref7 = (_ref8 = (_unwrapMessage = unwrapMessage((_iss$inst2 = iss.inst) === null || _iss$inst2 === void 0 || (_iss$inst2 = _iss$inst2._zod.def) === null || _iss$inst2 === void 0 || (_iss$inst2$error = _iss$inst2.error) === null || _iss$inst2$error === void 0 ? void 0 : _iss$inst2$error.call(_iss$inst2, iss))) !== null && _unwrapMessage !== void 0 ? _unwrapMessage : unwrapMessage(schemaError === null || schemaError === void 0 ? void 0 : schemaError(iss))) !== null && _ref8 !== void 0 ? _ref8 : unwrapMessage(ctx === null || ctx === void 0 || (_ctx$error = ctx.error) === null || _ctx$error === void 0 ? void 0 : _ctx$error.call(ctx, iss))) !== null && _ref7 !== void 0 ? _ref7 : unwrapMessage((_config$customError = config.customError) === null || _config$customError === void 0 ? void 0 : _config$customError.call(config, iss))) !== null && _ref6 !== void 0 ? _ref6 : unwrapMessage((_config$localeError = config.localeError) === null || _config$localeError === void 0 ? void 0 : _config$localeError.call(config, iss))) !== null && _ref5 !== void 0 ? _ref5 : "Invalid input";

  // an explicit own-key copy beats object rest with excluded keys, which v8 routes through a generic runtime call; Object.keys rather than for-in so an issue pushed with a prototype does not leak inherited keys, and an own __proto__ key is dropped rather than assigned through the setter
  const full = {};
  for (const k of Object.keys(iss)) {
    if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__") continue;
    full[k] = iss[k];
  }
  (_full$path = full.path) !== null && _full$path !== void 0 ? _full$path : full.path = [];
  full.message = message;
  if (ctx !== null && ctx !== void 0 && ctx.reportInput) {
    full.input = iss.input;
  }
  return full;
}
function getSizableOrigin(input) {
  if (input instanceof Set) return "set";
  if (input instanceof Map) return "map";
  // @ts-ignore
  if (input instanceof File) return "file";
  return "unknown";
}
const highSurrogate = /[\uD800-\uDBFF]/;

// Code points in `str`: a surrogate pair counts once, a lone surrogate as itself. Hand-rolled because the string iterator allocates and runs ~250x slower on this path; the regex probe exits ~50x quicker for a string with no astral characters.
function codePointLength(str) {
  const units = str.length;
  if (!highSurrogate.test(str)) return units;
  let count = units;
  for (let i = 0; i < units - 1; i++) {
    if ((str.charCodeAt(i) & 0xfc00) === 0xd800 && (str.charCodeAt(i + 1) & 0xfc00) === 0xdc00) {
      count--;
      i++;
    }
  }
  return count;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input)) return "array";
  if (typeof input === "string") return "string";
  return "unknown";
}
function parsedType(data) {
  const t = typeof data;
  switch (t) {
    case "number":
      {
        return Number.isNaN(data) ? "nan" : "number";
      }
    case "object":
      {
        if (data === null) {
          return "null";
        }
        if (Array.isArray(data)) {
          return "array";
        }
        const obj = data;
        if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) {
          return obj.constructor.name;
        }
      }
  }
  return t;
}

//////////    REFINES     //////////

function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return {
    ...iss
  };
}
function cleanEnum(obj) {
  return Object.entries(obj).filter(([k, _]) => {
    // return true if NaN, meaning it's not a number, thus a string key
    return Number.isNaN(Number.parseInt(k, 10));
  }).map(el => el[1]);
}

// Codec utility functions
function base64ToUint8Array(base64) {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}
function uint8ArrayToBase64(bytes) {
  let binaryString = "";
  for (let i = 0; i < bytes.length; i++) {
    binaryString += String.fromCharCode(bytes[i]);
  }
  return btoa(binaryString);
}
function base64urlToUint8Array(base64url) {
  const base64 = base64url.replace(/-/g, "+").replace(/_/g, "/");
  const padding = "=".repeat((4 - base64.length % 4) % 4);
  return base64ToUint8Array(base64 + padding);
}
function uint8ArrayToBase64url(bytes) {
  return uint8ArrayToBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function hexToUint8Array(hex) {
  const cleanHex = hex.replace(/^0x/, "");
  if (cleanHex.length % 2 !== 0) {
    throw new Error("Invalid hex string length");
  }
  const bytes = new Uint8Array(cleanHex.length / 2);
  for (let i = 0; i < cleanHex.length; i += 2) {
    bytes[i / 2] = Number.parseInt(cleanHex.slice(i, i + 2), 16);
  }
  return bytes;
}
function uint8ArrayToHex(bytes) {
  return Array.from(bytes).map(b => b.toString(16).padStart(2, "0")).join("");
}

// instanceof
class Class {
  constructor(..._args) {}
}

//////////    PROTOTYPE INSTALLERS     //////////
//
// Members live on the prototype and materialize per instance on first read, which keeps own-property count under the step where V8 stops using inline slots. Changing anything here means re-measuring runtime, memory and bundle size together — see "The three axes" in AGENTS.md.

/**
 * Installs a trait's members on its prototype. Each value builds that member for the instance on first read; the built value shadows the accessor as an own property, so a detached `const { parse } = schema` keeps working.
 *
 * Call this from a `proto` initializer, which runs once per prototype — never per instance.
 */
exports.Class = Class;
function members(proto, table) {
  for (const key in table) {
    const desc = Object.getOwnPropertyDescriptor(table, key);
    // a getter installs as written, so it stays live: `description` reads through to the registry on every access. not enumerable: an object literal's is, and a prototype member never was
    if (desc.get) Object.defineProperty(proto, key, {
      ...desc,
      enumerable: false
    });
    // a method materializes bound on first read, which is what keeps a detached member working: `const opt = schema.optional; opt()`
    else defineBound(proto, key, desc.value);
  }
}

/** Shadows a prototype member with an own value, so a getter that builds from the instance runs once. */
function own(inst, key, value, enumerable = true) {
  Object.defineProperty(inst, key, {
    configurable: true,
    writable: true,
    enumerable,
    value
  });
  return value;
}

/** Like {@link own}, for a member that was never an own data property and has to stay out of `Object.keys`. */
function hide(inst, key, value) {
  return own(inst, key, value, false);
}

/** Adds members a table derives from the instance: each builds on first read and shadows as own data, and assignment shadows the same way, as when these were own properties. */
/*@__NO_SIDE_EFFECTS__*/function derived(computes, table) {
  for (const key in computes) {
    const compute = computes[key];
    // an object literal's accessor is configurable and enumerable, and `members` copies the descriptor as written
    Object.defineProperty(table, key, {
      configurable: true,
      enumerable: true,
      get() {
        return own(this, key, compute(this));
      },
      set(value) {
        own(this, key, value);
      }
    });
  }
  return table;
}
function defineBound(proto, key, fn) {
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      // vitest's spyOn calls a prototype getter bare to find the function it wraps, so a nullish receiver answers the raw method
      return this == null ? fn : own(this, key, fn.bind(this));
    },
    set(value) {
      own(this, key, value);
    }
  });
}

/** Returns the prototype to install on, or `undefined` if this group is already installed on it. */
function claim(inst, sentinel) {
  const proto = Object.getPrototypeOf(inst);
  // Runs on every construction, so `in` rather than the costlier `hasOwnProperty.call`. Sentinels are keys the group itself defines.
  return sentinel in proto ? undefined : proto;
}

/** A trait's prototype members: a partial view of its own interface, with `this` typed as the instance. */

// The internals whose init chain is installing. A second call for the same one is a derived constructor overriding its base, so it must not construct another schema in between or the override is dropped.
let installing;

// Set while a getter is running, so a value that resolved through a recursion break is not memoized. One shared descriptor shadows the key for the duration, which costs no per-key allocation.
let broke = false;
const breaker = {
  configurable: true,
  get() {
    broke = true;
    return undefined;
  }
};

/**
 * Installs a lazily-derived internal on the `_zod` prototype of `inst`'s
 * constructor, computed from the internals object itself and cached there on
 * first read. One accessor per constructor rather than one per instance.
 */
function defineLazyInternal(inst, key, compute) {
  const proto = Object.getPrototypeOf(inst._zod);
  if (key in proto && installing !== inst._zod) {
    // A repeat construction: everything is installed already. Cleared here so the reference is not held past the first construction of every type.
    installing = undefined;
    return;
  }
  installing = inst._zod;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      // Shadowed before computing so a re-entrant read from a recursive schema resolves to undefined instead of running the getter again.
      Object.defineProperty(this, key, breaker);
      const outer = broke;
      broke = false;
      try {
        const value = compute(this);
        // A result that resolved through a recursion break is recomputed once the graph is complete; everything else memoizes, undefined included.
        if (broke) delete this[key];else Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          value
        });
        broke = broke || outer;
        return value;
      } catch (err) {
        // A compute that threw memoizes nothing, so a later read runs it again and fails the same way. The shadow goes with it, since leaving it installed would answer undefined for every later read.
        delete this[key];
        broke = broke || outer;
        throw err;
      }
    },
    set(value) {
      Object.defineProperty(this, key, {
        configurable: true,
        writable: true,
        value
      });
    }
  });
}

/**
 * Installs `key` on `inst`'s prototype, computed by `make` on first read and cached there as an own
 * data property. One accessor per constructor rather than one per instance, because an own accessor
 * puts every instance after the first into v8 dictionary mode. The key doubles as the sentinel.
 */
function installLazyProp(inst, key, make, enumerable) {
  const proto = claim(inst, key);
  if (!proto) return;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      // Shadowed before computing, so a re-entrant read from a self-referential shape resolves to undefined instead of running the getter again. A data property rather than an accessor: an own accessor is the dictionary-mode transition this exists to avoid.
      const desc = {
        configurable: true,
        writable: true,
        enumerable,
        value: undefined
      };
      Object.defineProperty(this, key, desc);
      // a compute that throws leaves the shadow behind, so later reads answer undefined instead of re-throwing; `defineLazy` did the same, and `defineLazyInternal`'s delete-on-catch would cost bytes in every bundle for a case only a throwing user getter reaches
      desc.value = make(this);
      Object.defineProperty(this, key, desc);
      return desc.value;
    },
    set(value) {
      Object.defineProperty(this, key, {
        configurable: true,
        writable: true,
        enumerable,
        value
      });
    }
  });
}

/** Marks the thunk `_catch` synthesises for a constant catch value. `Function.length` cannot tell that thunk from a user callback — rest and defaulted parameters both report arity 0 — and a user callback reads `ctx.error`, whose issues only finalize correctly against the caller's per-parse error map. Provenance can say what arity cannot. A plain string key rather than `Symbol.for`, whose call at module scope no bundler can prove pure — the same shape that anchored `urlCanParse` into every build. */
const CONSTANT_CATCH = exports.CONSTANT_CATCH = "~constantCatch";

/** Wraps a constant catch value in a thunk tagged with {@link CONSTANT_CATCH}. */
function constantCatch(value) {
  const fn = () => value;
  fn[CONSTANT_CATCH] = true;
  return fn;
}

},
"zod/core/versions.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.version = void 0;
const version = exports.version = {
  major: 4,
  minor: 6,
  patch: 7
};

},
"zod/core/visit.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.visit = visit;
var schemas = _interopRequireWildcard(require("./schemas.js"));
var _util = require("./util.js");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
// Traversal pattern adapted from Jaen's v3 `mapOnSchema` (Apache-2.0): https://gist.github.com/jaens/7e15ae1984bb338c86eb5e452dee3010

const RESOLVING = Symbol("z.visit/resolving");

/** The concrete schema class for a `def.type`, or `$ZodType` for kinds with no dedicated class. */

/**
 * @internal Bottom-up rewrite of a schema tree. Unhandled kinds and unchanged branches keep their
 * identity. Returns `$ZodType`: a visitor can swap in a schema of any type, so callers declare
 * their own return type. `rewritten` tells a handler whether the traversal replaced anything
 * below the node it is looking at.
 */

function visit(schema, fnOrHandlers) {
  const fn = typeof fnOrHandlers === "function" ? fnOrHandlers : (node, rewritten) => {
    // A union of handlers isn't callable with one argument; handler `K` only ever sees kind `K`.
    const h = fnOrHandlers[node._zod.def.type];
    return h ? h(node, rewritten) : node;
  };
  const cache = new Map();
  function run(s) {
    const cached = cache.get(s);
    if (cached === RESOLVING) {
      // Non-lazy cycle. Defer to parse time, when the cache holds the finished node.
      return new schemas.$ZodLazy({
        type: "lazy",
        getter: () => cache.get(s)
      });
    }
    if (cached !== undefined) return cached;
    cache.set(s, RESOLVING);
    const inner = mapInner(s);
    const mapped = fn(inner, inner !== s);
    cache.set(s, mapped);
    return mapped;
  }
  function mapInner(s) {
    const def = s._zod.def;
    const kind = def.type;
    switch (kind) {
      case "object":
        {
          const oldShape = def.shape;
          const keys = Object.keys(oldShape);
          let changed = false;
          const newShape = {};
          for (const k of keys) {
            const mapped = run(oldShape[k]);
            if (mapped !== oldShape[k]) changed = true;
            newShape[k] = mapped;
          }
          let newCatchall = def.catchall;
          if (def.catchall) {
            newCatchall = run(def.catchall);
            if (newCatchall !== def.catchall) changed = true;
          }
          return changed ? (0, _util.clone)(s, {
            ...def,
            shape: newShape,
            catchall: newCatchall
          }) : s;
        }
      case "array":
        {
          const mapped = run(def.element);
          return mapped === def.element ? s : (0, _util.clone)(s, {
            ...def,
            element: mapped
          });
        }
      case "tuple":
        {
          const oldItems = def.items;
          let changed = false;
          const newItems = [];
          for (const item of oldItems) {
            const mapped = run(item);
            if (mapped !== item) changed = true;
            newItems.push(mapped);
          }
          let newRest = def.rest;
          if (def.rest) {
            newRest = run(def.rest);
            if (newRest !== def.rest) changed = true;
          }
          return changed ? (0, _util.clone)(s, {
            ...def,
            items: newItems,
            rest: newRest
          }) : s;
        }
      case "record":
      case "map":
        {
          const newKey = run(def.keyType);
          const newVal = run(def.valueType);
          return newKey === def.keyType && newVal === def.valueType ? s : (0, _util.clone)(s, {
            ...def,
            keyType: newKey,
            valueType: newVal
          });
        }
      case "set":
        {
          const newVal = run(def.valueType);
          return newVal === def.valueType ? s : (0, _util.clone)(s, {
            ...def,
            valueType: newVal
          });
        }
      case "union":
        {
          const oldOptions = def.options;
          let changed = false;
          const newOptions = [];
          for (const opt of oldOptions) {
            const mapped = run(opt);
            if (mapped !== opt) changed = true;
            newOptions.push(mapped);
          }
          return changed ? (0, _util.clone)(s, {
            ...def,
            options: newOptions
          }) : s;
        }
      case "intersection":
        {
          const newLeft = run(def.left);
          const newRight = run(def.right);
          return newLeft === def.left && newRight === def.right ? s : (0, _util.clone)(s, {
            ...def,
            left: newLeft,
            right: newRight
          });
        }
      case "optional":
      case "nullable":
      case "default":
      case "prefault":
      case "catch":
      case "readonly":
      case "nonoptional":
      case "promise":
      case "success":
        {
          const newInner = run(def.innerType);
          return newInner === def.innerType ? s : (0, _util.clone)(s, {
            ...def,
            innerType: newInner
          });
        }
      case "pipe":
        {
          const newIn = run(def.in);
          const newOut = run(def.out);
          return newIn === def.in && newOut === def.out ? s : (0, _util.clone)(s, {
            ...def,
            in: newIn,
            out: newOut
          });
        }
      case "function":
        {
          const newInput = run(def.input);
          const newOutput = run(def.output);
          return newInput === def.input && newOutput === def.output ? s : (0, _util.clone)(s, {
            ...def,
            input: newInput,
            output: newOutput
          });
        }
      case "lazy":
        {
          // Invoking the getter here would trip the cycle check, so lazy nodes always re-clone.
          const original = def.getter;
          // Drop the memo, or it shadows the new getter forever.
          const {
            _cachedInner,
            ...rest
          } = def;
          return (0, _util.clone)(s, {
            ...rest,
            getter: () => run(original())
          });
        }
      // A leaf by choice: `parts` are regex fragments, not data positions.
      case "template_literal":
      // Leaves.
      case "string":
      case "number":
      case "int":
      case "boolean":
      case "bigint":
      case "symbol":
      case "undefined":
      case "null":
      case "void":
      case "never":
      case "any":
      case "unknown":
      case "date":
      case "nan":
      case "enum":
      case "literal":
      case "file":
      case "transform":
      case "custom":
        return s;
      default:
        {
          // A new built-in kind becomes a compile error here; unknown user kinds fall through.
          kind;
          return s;
        }
    }
  }
  return run(schema);
}

},
"zod/core/zsf.js":function(module,exports,require){
"use strict";

},
"zod/locales/en.js":function(module,exports,require){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = _default;
var util = _interopRequireWildcard(require("../core/util.js"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const error = () => {
  const Sizable = {
    string: {
      unit: "characters",
      verb: "to have"
    },
    file: {
      unit: "bytes",
      verb: "to have"
    },
    array: {
      unit: "items",
      verb: "to have"
    },
    set: {
      unit: "items",
      verb: "to have"
    },
    map: {
      unit: "entries",
      verb: "to have"
    }
  };
  function getSizing(origin) {
    var _Sizable$origin;
    return (_Sizable$origin = Sizable[origin]) !== null && _Sizable$origin !== void 0 ? _Sizable$origin : null;
  }
  const FormatDictionary = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  };

  // type names: missing keys = do not translate (use raw value via ?? fallback)
  const TypeDictionary = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function getTypeName(type, input) {
    var _TypeDictionary$type;
    if (type === "number" && typeof input === "number" && !Number.isFinite(input)) {
      return String(input);
    }
    return (_TypeDictionary$type = TypeDictionary[type]) !== null && _TypeDictionary$type !== void 0 ? _TypeDictionary$type : type;
  }
  return issue => {
    switch (issue.code) {
      case "invalid_type":
        {
          const expected = getTypeName(issue.expected);
          const receivedType = util.parsedType(issue.input);
          const received = getTypeName(receivedType, issue.input);
          return `Invalid input: expected ${expected}, received ${received}`;
        }
      case "invalid_value":
        if (issue.values.length === 1) return `Invalid input: expected ${util.stringifyPrimitive(issue.values[0])}`;
        return `Invalid option: expected one of ${util.joinValues(issue.values, "|")}`;
      case "too_big":
        {
          var _issue$origin, _sizing$unit, _issue$origin2;
          const adj = issue.exact ? "exactly " : issue.inclusive ? "<=" : "<";
          const sizing = getSizing(issue.origin);
          if (sizing) return `Too big: expected ${(_issue$origin = issue.origin) !== null && _issue$origin !== void 0 ? _issue$origin : "value"} to have ${adj}${issue.maximum.toString()} ${(_sizing$unit = sizing.unit) !== null && _sizing$unit !== void 0 ? _sizing$unit : "elements"}`;
          return `Too big: expected ${(_issue$origin2 = issue.origin) !== null && _issue$origin2 !== void 0 ? _issue$origin2 : "value"} to be ${adj}${issue.maximum.toString()}`;
        }
      case "too_small":
        {
          const adj = issue.exact ? "exactly " : issue.inclusive ? ">=" : ">";
          const sizing = getSizing(issue.origin);
          if (sizing) {
            return `Too small: expected ${issue.origin} to have ${adj}${issue.minimum.toString()} ${sizing.unit}`;
          }
          return `Too small: expected ${issue.origin} to be ${adj}${issue.minimum.toString()}`;
        }
      case "invalid_format":
        {
          var _FormatDictionary$_is;
          const _issue = issue;
          if (_issue.format === "starts_with") {
            return `Invalid string: must start with "${_issue.prefix}"`;
          }
          if (_issue.format === "ends_with") return `Invalid string: must end with "${_issue.suffix}"`;
          if (_issue.format === "includes") return `Invalid string: must include "${_issue.includes}"`;
          if (_issue.format === "regex") return `Invalid string: must match pattern ${_issue.pattern}`;
          return `Invalid ${(_FormatDictionary$_is = FormatDictionary[_issue.format]) !== null && _FormatDictionary$_is !== void 0 ? _FormatDictionary$_is : issue.format}`;
        }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue.keys.length > 1 ? "s" : ""}: ${util.joinValues(issue.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue.origin}`;
      case "invalid_union":
        if (issue.options && Array.isArray(issue.options) && issue.options.length > 0) {
          const opts = issue.options.map(o => `'${o}'`).join(" | ");
          return `Invalid discriminator value. Expected ${opts}`;
        }
        if (issue.inclusive === false) {
          return "Invalid input: more than one option matched";
        }
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function _default() {
  return {
    localeError: error()
  };
}

},
"zod/locales/index.js":function(module,exports,require){
exports.en=require("./en.js").default;
}};
const iconNodes={"Cog":[["path",{"d":"M11 10.27 7 3.34"}],["path",{"d":"m11 13.73-4 6.93"}],["path",{"d":"M12 22v-2"}],["path",{"d":"M12 2v2"}],["path",{"d":"M14 12h8"}],["path",{"d":"m17 20.66-1-1.73"}],["path",{"d":"m17 3.34-1 1.73"}],["path",{"d":"M2 12h2"}],["path",{"d":"m20.66 17-1.73-1"}],["path",{"d":"m20.66 7-1.73 1"}],["path",{"d":"m3.34 17 1.73-1"}],["path",{"d":"m3.34 7 1.73 1"}],["circle",{"cx":"12","cy":"12","r":"2"}],["circle",{"cx":"12","cy":"12","r":"8"}]],"GraduationCap":[["path",{"d":"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"}],["path",{"d":"M22 10v6"}],["path",{"d":"M6 12.5V16a6 3 0 0 0 12 0v-3.5"}]],"Box":[["path",{"d":"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{"d":"m3.3 7 8.7 5 8.7-5"}],["path",{"d":"M12 22V12"}]],"Layers":[["path",{"d":"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{"d":"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{"d":"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]],"Waves":[["path",{"d":"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{"d":"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{"d":"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]],"Wrench":[["path",{"d":"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]],"Activity":[["path",{"d":"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]],"Atom":[["circle",{"cx":"12","cy":"12","r":"1"}],["path",{"d":"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"}],["path",{"d":"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"}]],"Thermometer":[["path",{"d":"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]],"Code":[["path",{"d":"m16 18 6-6-6-6"}],["path",{"d":"m8 6-6 6 6 6"}]],"Cpu":[["path",{"d":"M12 20v2"}],["path",{"d":"M12 2v2"}],["path",{"d":"M17 20v2"}],["path",{"d":"M17 2v2"}],["path",{"d":"M2 12h2"}],["path",{"d":"M2 17h2"}],["path",{"d":"M2 7h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"M20 17h2"}],["path",{"d":"M20 7h2"}],["path",{"d":"M7 20v2"}],["path",{"d":"M7 2v2"}],["rect",{"x":"4","y":"4","width":"16","height":"16","rx":"2"}],["rect",{"x":"8","y":"8","width":"8","height":"8","rx":"1"}]],"Mail":[["path",{"d":"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{"x":"2","y":"4","width":"20","height":"16","rx":"2"}]],"FileText":[["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{"d":"M10 9H8"}],["path",{"d":"M16 13H8"}],["path",{"d":"M16 17H8"}]],"Files":[["path",{"d":"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"}],["path",{"d":"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"}],["path",{"d":"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"}]],"BookOpen":[["path",{"d":"M12 7v14"}],["path",{"d":"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]],"Search":[["path",{"d":"m21 21-4.34-4.34"}],["circle",{"cx":"11","cy":"11","r":"8"}]],"FilterX":[["path",{"d":"M12.531 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l.427-.473"}],["path",{"d":"m16.5 3.5 5 5"}],["path",{"d":"m21.5 3.5-5 5"}]],"ChevronRight":[["path",{"d":"m9 18 6-6-6-6"}]],"Layers3":[["path",{"d":"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{"d":"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{"d":"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]],"Boxes":[["path",{"d":"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{"d":"m7 16.5-4.74-2.85"}],["path",{"d":"m7 16.5 5-3"}],["path",{"d":"M7 16.5v5.17"}],["path",{"d":"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{"d":"m17 16.5-5-3"}],["path",{"d":"m17 16.5 4.74-2.85"}],["path",{"d":"M17 16.5v5.17"}],["path",{"d":"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{"d":"M12 8 7.26 5.15"}],["path",{"d":"m12 8 4.74-2.85"}],["path",{"d":"M12 13.5V8"}]],"DraftingCompass":[["path",{"d":"m12.99 6.74 1.93 3.44"}],["path",{"d":"M19.136 12a10 10 0 0 1-14.271 0"}],["path",{"d":"m21 21-2.16-3.84"}],["path",{"d":"m3 21 8.02-14.26"}],["circle",{"cx":"12","cy":"5","r":"2"}]],"MapPin":[["path",{"d":"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{"cx":"12","cy":"10","r":"3"}]],"ScanLine":[["path",{"d":"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{"d":"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{"d":"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{"d":"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{"d":"M7 12h10"}]],"FileUser":[["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{"d":"M16 22a4 4 0 0 0-8 0"}],["circle",{"cx":"12","cy":"15","r":"3"}]],"SlidersHorizontal":[["path",{"d":"M10 5H3"}],["path",{"d":"M12 19H3"}],["path",{"d":"M14 3v4"}],["path",{"d":"M16 17v4"}],["path",{"d":"M21 12h-9"}],["path",{"d":"M21 19h-5"}],["path",{"d":"M21 5h-7"}],["path",{"d":"M8 10v4"}],["path",{"d":"M8 12H3"}]],"Check":[["path",{"d":"M20 6 9 17l-5-5"}]],"Copy":[["rect",{"width":"14","height":"14","x":"8","y":"8","rx":"2","ry":"2"}],["path",{"d":"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]],"Download":[["path",{"d":"M12 15V3"}],["path",{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{"d":"m7 10 5 5 5-5"}]],"NotebookPen":[["path",{"d":"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"}],["path",{"d":"M2 6h4"}],["path",{"d":"M2 10h4"}],["path",{"d":"M2 14h4"}],["path",{"d":"M2 18h4"}],["path",{"d":"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]],"Folder":[["path",{"d":"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]],"LayoutDashboard":[["rect",{"width":"7","height":"9","x":"3","y":"3","rx":"1"}],["rect",{"width":"7","height":"5","x":"14","y":"3","rx":"1"}],["rect",{"width":"7","height":"9","x":"14","y":"12","rx":"1"}],["rect",{"width":"7","height":"5","x":"3","y":"16","rx":"1"}]],"Settings":[["path",{"d":"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{"cx":"12","cy":"12","r":"3"}]],"User":[["path",{"d":"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}],["circle",{"cx":"12","cy":"7","r":"4"}]],"Workflow":[["rect",{"width":"8","height":"8","x":"3","y":"3","rx":"2"}],["path",{"d":"M7 11v4a2 2 0 0 0 2 2h4"}],["rect",{"width":"8","height":"8","x":"13","y":"13","rx":"2"}]],"FileUp":[["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{"d":"M12 12v6"}],["path",{"d":"m15 15-3-3-3 3"}]],"ImagePlus":[["path",{"d":"M16 5h6"}],["path",{"d":"M19 2v6"}],["path",{"d":"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"}],["path",{"d":"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}],["circle",{"cx":"9","cy":"9","r":"2"}]],"Paperclip":[["path",{"d":"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"}]],"Hexagon":[["path",{"d":"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"}]],"Menu":[["path",{"d":"M4 5h16"}],["path",{"d":"M4 12h16"}],["path",{"d":"M4 19h16"}]],"Moon":[["path",{"d":"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]],"Sun":[["circle",{"cx":"12","cy":"12","r":"4"}],["path",{"d":"M12 2v2"}],["path",{"d":"M12 20v2"}],["path",{"d":"m4.93 4.93 1.41 1.41"}],["path",{"d":"m17.66 17.66 1.41 1.41"}],["path",{"d":"M2 12h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"m6.34 17.66-1.41 1.41"}],["path",{"d":"m19.07 4.93-1.41 1.41"}]],"X":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],"ArrowUpRight":[["path",{"d":"M7 7h10v10","key":"1tivn9"}],["path",{"d":"M7 17 17 7","key":"1vkiza"}]],"Facebook":[["path",{"d":"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z","key":"1jg4f8"}]],"Instagram":[["rect",{"width":"20","height":"20","x":"2","y":"2","rx":"5","ry":"5","key":"2e1cvw"}],["path",{"d":"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z","key":"9exkf1"}],["line",{"x1":"17.5","x2":"17.51","y1":"6.5","y2":"6.5","key":"r4j83e"}]],"Phone":[["path",{"d":"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384","key":"9njp5v"}]]};
const h=React.createElement;
const cache=new Map();
const mount="/mechanical-systems-and-structures-design/cssm";
const home="/zennoun-akram-mouiz/conception-des-systemes-et-structures-mecaniques";
const query=new URLSearchParams(location.search);
function usePageOption(key, fallback, accepts) {
  const [value, setValue] = React.useState(() => {
    const initial = new URLSearchParams(location.search).get(key);
    return initial !== null && accepts(initial) ? initial : fallback;
  });
  function update(next) {
    setValue(next);
    const url = new URL(location.href);
    if (next === fallback) url.searchParams.delete(key);
    else url.searchParams.set(key, next);
    try { history.replaceState(history.state, "", url); }
    catch { /* Keep controls usable when history access is restricted. */ }
  }
  return [value, update];
}
const currentPath=location.pathname.slice(mount.length).replace(/\/index\.html$/, "/").replace(/\/$/,"")||home;
const env={NODE_ENV:"production"};
const process={env};
function urlFor(href) {
        if (typeof href !== "string" || !href.startsWith("/")) return href;
        const target = new URL(href, location.origin);
        const page = target.pathname.replace(/\/+$/, "") + "/";
        return mount + page + target.search + target.hash;
      }
      function Link({href,children,...rest}){return h("a",{...rest,href:urlFor(href)},children)}
function Image({src,priority,sizes,...rest}){return h("img",{...rest,src:mount+src,loading:priority?"eager":"lazy",decoding:"async"})}
function jsx(type,props,key){return h(type,key==null?props:{...props,key})}
const icons={};
for(const [n,paths] of Object.entries(iconNodes))icons[n]=({size=24,strokeWidth=2,...props})=>h("svg",{xmlns:"http://www.w3.org/2000/svg",width:size,height:size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...props},...paths.map(([tag,p],i)=>h(tag,{...p,key:i})));
const DialogContext=React.createContext(null);
const Dialog={
  Root:({open,onOpenChange,children})=>h(DialogContext.Provider,{value:{open,setOpen:onOpenChange}},children),
  Trigger:({children,...props})=>{const d=React.useContext(DialogContext);return h("button",{...props,type:"button",id:"portfolio-menu-trigger","aria-haspopup":"dialog","aria-expanded":d.open,onClick:()=>d.setOpen(true)},children)},
  Portal:({children})=>React.useContext(DialogContext).open?children:null,
  Overlay:props=>{const d=React.useContext(DialogContext);return h("div",{...props,onClick:()=>d.setOpen(false)})},
  Content:({children,...props})=>{
    const d=React.useContext(DialogContext),ref=React.useRef(null);
    React.useEffect(()=>{
      const previous=document.activeElement, original=document.body.style.overflow;document.body.style.overflow="hidden";
      ref.current.querySelector("button,a").focus();
      const key=e=>{if(e.key==="Escape"){e.preventDefault();d.setOpen(false)}else if(e.key==="Tab"){
        const nodes=[...ref.current.querySelectorAll("a[href],button")],first=nodes[0],last=nodes[nodes.length-1];
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
      }};
      document.addEventListener("keydown",key);return()=>{document.removeEventListener("keydown",key);document.body.style.overflow=original;previous?.focus()};
    },[]);
    return h("div",{...props,ref,role:"dialog","aria-modal":"true","aria-labelledby":"portfolio-menu-title"},children);
  },
  Title:({children})=>h("h2",{id:"portfolio-menu-title"},children),
  Close:({children,...props})=>{const d=React.useContext(DialogContext);return h("button",{...props,type:"button",onClick:()=>d.setOpen(false)},children)}
};
const externals={"react":React,"react/jsx-runtime":{jsx,jsxs:jsx,Fragment:React.Fragment},"next/link":Link,"next/image":Image,"next/navigation":{usePathname:()=>currentPath,notFound:()=>{throw Error("PAGE_NOT_FOUND")}},"lucide-react":icons,"@radix-ui/react-dialog":Dialog};
function normalize(id){const out=[];for(const part of id.split("/")){if(part==="..")out.pop();else if(part&&part!==".")out.push(part)}return out.join("/")}
function requireModule(name,importer=""){
  if(Object.prototype.hasOwnProperty.call(externals,name))return externals[name];
  const key=name==="zod"?"zod/classic/index.js":name.startsWith("@/")?name.slice(2):name.startsWith(".")?normalize(importer.split("/").slice(0,-1).join("/")+"/"+name):name;
  const resolved=[key,key+".ts",key+".tsx",key+".json",key+"/index.ts"].find(k=>Object.prototype.hasOwnProperty.call(factories,k));
  if(!resolved)throw Error("Module absent: "+key+" dans "+importer);
  if(cache.has(resolved))return cache.get(resolved).exports;
  const module={exports:{}};cache.set(resolved,module);
  factories[resolved](module,module.exports,s=>requireModule(s,resolved));return module.exports;
}
function revealFragment(content){
  if(!content || !location.hash || window.scrollY!==0)return;
  const target=document.getElementById(location.hash.slice(1));
  if(target && content.contains(target))target.scrollIntoView({block:"start"});
}
async function start(){
  
  // A restored page can still contain the edits submitted on the next history entry.
  if (currentPath === "/projets") window.addEventListener("pageshow", event => {
    if (event.persisted) document.querySelector('form[role="search"]')?.reset();
  });
  const {Header}=requireModule("components/shell/header"),{Footer}=requireModule("components/shell/footer");
  const project=currentPath.match(/^\/projets\/([^/]+)$/),file="app"+(project?"/projets/[slug]":currentPath)+"/page.tsx";
  let entry=Object.prototype.hasOwnProperty.call(factories,file)?requireModule(file):requireModule("app/not-found");
  const args={searchParams:Object.fromEntries(["q","domaine"].map(key=>{const values=query.getAll(key);return [key,values.length>1?values:values[0]]})),params:{slug:project?.[1]}};
  let page,title;
  try{
    page=await entry.default(args);
    title=entry.generateMetadata?(await entry.generateMetadata(args)).title:entry.metadata?.title;
  }catch(e){if(e.message!=="PAGE_NOT_FOUND")throw e;page=h(requireModule("app/not-found").default);title="Page introuvable"}
  if(typeof title==="string")document.title=title+" · CSSM Engineering Portfolio";
  ReactDOM.createRoot(document.getElementById("portfolio")).render(h(React.Fragment,null,h("a",{className:"skip-link",href:"#contenu"},"Aller au contenu"),h(Header),h("div",{id:"contenu",tabIndex:-1,ref:revealFragment},page),h(Footer)));

}
start().catch(e=>{console.error(e);document.getElementById("portfolio").textContent="Impossible d’ouvrir cette page du portfolio."});

})();

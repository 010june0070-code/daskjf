"use strict";

const interests = {
  "💻 컴퓨터·AI": ["컴퓨터", "소프트웨어", "인공지능", "AI", "데이터", "정보보안", "사이버", "코딩", "정보통신"],
  "🤖 기계·전자": ["기계", "전자", "전기", "로봇", "반도체", "모빌리티", "자동차", "메카트로닉스"],
  "🩺 의료·건강": ["의학", "의예", "치의", "한의", "간호", "약학", "약과학", "보건", "재활", "임상", "치료", "응급구조", "방사선", "치위생"],
  "🧑‍🏫 교육": ["교육", "교직", "유아", "특수교육", "평생학습"],
  "💰 경영·경제": ["경영", "경제", "금융", "회계", "세무", "무역", "마케팅", "재무", "유통"],
  "🎨 디자인·미술": ["디자인", "미술", "회화", "조형", "공예", "일러스트", "만화", "애니메이션", "시각"],
  "🎬 미디어·방송": ["미디어", "방송", "언론", "영상", "영화", "콘텐츠", "광고", "신문", "커뮤니케이션"],
  "🌏 외국어·국제": ["영어", "중국", "일본", "독일", "프랑스", "스페인", "외국어", "국제", "글로벌", "통번역", "외교"],
  "🔬 생명·화학": ["생명", "바이오", "생물", "화학", "분자", "유전", "제약", "생명공학"],
  "🌱 환경·에너지": ["환경", "생태", "기후", "에너지", "산림", "해양", "신재생", "지구", "자원"],
  "🏛️ 법·행정": ["법학", "법률", "행정", "정치", "경찰", "공공", "정책", "범죄", "소방"],
  "🤝 사회·복지": ["사회", "복지", "상담", "심리", "아동", "가족", "청소년", "인권"],
  "🏗️ 건축·도시": ["건축", "도시", "토목", "건설", "공간", "조경", "부동산", "인테리어"],
  "🎵 음악·공연": ["음악", "음향", "연극", "공연", "작곡", "성악", "피아노", "실용음악", "무용"],
  "⚽ 체육·스포츠": ["체육", "스포츠", "운동", "레저", "태권도", "골프", "무도"]
};
const subjects = {
  국어: ["국어", "국문", "문예", "문학", "언어", "문헌", "출판"],
  수학: ["수학", "수리", "통계", "데이터", "경제", "계리"],
  영어: ["영어", "영문", "영미", "국제", "통번역", "글로벌"],
  사회: ["사회", "행정", "경제", "정치", "법학", "복지", "지리", "국제"],
  역사: ["역사", "사학과", "문화재", "고고", "문화유산", "박물관"],
  물리: ["물리", "기계", "전자", "반도체", "전기", "천문", "광학"],
  화학: ["화학", "화공", "제약", "약학", "소재", "재료", "화장품"],
  생명과학: ["생명", "생물", "바이오", "유전", "식품", "농생명", "보건", "간호"],
  지구과학: ["지구", "지질", "해양", "천문", "대기", "기후", "환경"],
  정보: ["컴퓨터", "소프트웨어", "데이터", "인공지능", "정보", "AI", "사이버"],
  미술: ["미술", "디자인", "조형", "회화", "공예", "만화", "애니메이션"],
  음악: ["음악", "음향", "작곡", "성악", "피아노", "기악", "악기"],
  체육: ["체육", "스포츠", "운동", "태권도", "레저", "무용", "골프"]
};
const activities = {
  코딩: interests["💻 컴퓨터·AI"], 프로그래밍: interests["💻 컴퓨터·AI"],
  봉사: ["복지", "사회", "간호", "교육", "상담", "아동"],
  로봇: interests["🤖 기계·전자"], 메이커: ["기계", "전자", "디자인", "융합"],
  실험: ["과학", "화학", "생명", "보건", "물리", "바이오", "제약"],
  토론: ["정치", "행정", "외교", "사회", "법학", "언론"],
  영상: interests["🎬 미디어·방송"], 방송: interests["🎬 미디어·방송"],
  독서: ["국어", "국문", "문헌", "문예", "문학", "출판"],
  멘토링: ["교육", "심리", "상담", "청소년"],
  운동: interests["⚽ 체육·스포츠"], 디자인: interests["🎨 디자인·미술"],
  공연: interests["🎵 음악·공연"], 환경: interests["🌱 환경·에너지"],
  창업: interests["💰 경영·경제"], 통역: interests["🌏 외국어·국제"]
};
const regionOrder = ["부산", "서울", "경기", "인천", "대구", "대전", "울산", "세종", "강원", "충북", "충남", "전북", "전남광주", "경북", "경남", "제주"];
const regionalLabel = region => region === "전남광주" ? "전남·광주" : region;
const admissions = ADMISSIONS.map((row, index) => ({ ...row, id: "a" + index }));
const universities = new Map();
for (const row of admissions) {
  if (!universities.has(row.대학명)) {
    universities.set(row.대학명, { name: row.대학명, region: row.지역, type: row.설립, majors: new Set(), info: UNIV_INFO[row.대학명] || {} });
  }
  universities.get(row.대학명).majors.add(row.모집단위);
}
const admissionsById = new Map(admissions.map(row => [row.id, row]));
const regions = regionOrder.filter(region => admissions.some(row => row.지역 === region));
const storageKey = "dream-university:2026:v1";
const defaults = {
  grade: "", gradeSystem: "9", recommendRegions: [], interests: [], subjects: [], experience: "",
  keyword: "", establishment: "all", recommendSort: "fit", universitySearch: "",
  browseRegions: ["부산"], browseEstablishment: "all", browseSort: "ratio", favoritesOnly: false,
  favorites: [], selected: [], tab: "recommend", scope: ""
};
let state = { ...defaults };
try {
  state = { ...state, ...JSON.parse(localStorage.getItem(storageKey)) };
} catch {
  // Browsers can restrict persistent storage for local files.
}
const $ = id => document.getElementById(id);
const html = value => String(value ?? "").replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);
const normalize = value => value.normalize("NFKC").toLowerCase().replace(/\s/g, "");
const numberFormat = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 2 });
const names = new Intl.Collator("ko", { numeric: true });
const present = value => Number.isFinite(value);
const fmt = (value, unit = "") => present(value) ? numberFormat.format(value) + unit : "정보 없음";
const compareValues = (a, b, descending = false) => {
  if (!present(a)) return present(b) ? 1 : 0;
  if (!present(b)) return -1;
  return descending ? b - a : a - b;
};
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // The app still works during this visit when storage is unavailable.
  }
}
const tabs = ["recommend", "browse", "favorites"];
const tiers = [
  { key: "stable", name: "안정" },
  { key: "target", name: "적정" },
  { key: "reach", name: "도전" }
];
const pageSize = 10;
const visible = {};
function resetPages() {
  for (const { key } of tiers) visible[key] = pageSize;
}
const schoolId = name => "u:" + name;
const favoriteSchool = id => admissionsById.get(id)?.대학명 || (id.startsWith("u:") ? id.slice(2) : "");
state.favorites = [...new Set(state.favorites)].filter(id => universities.has(favoriteSchool(id)));
state.selected = [...new Set(state.selected)].filter(id => state.favorites.includes(id)).slice(0, 3);
if (!universities.has(state.scope)) state.scope = "";

function chipSet(elementId, key, options, labelFor = value => value) {
  $(elementId).innerHTML = options.map(value => `<button type="button" class="chip" data-chipset="${key}" data-value="${html(value)}" aria-pressed="${state[key].includes(value)}">${html(labelFor(value))}</button>`).join("");
}
function updateChips() {
  document.querySelectorAll("[data-chipset]").forEach(button => {
    const { chipset, value } = button.dataset;
    button.setAttribute("aria-pressed", state[chipset].includes(value));
    button.disabled = chipset === "recommendRegions" && Boolean(state.scope);
  });
}
function switchTab(tab, focus = false) {
  state.tab = tab;
  for (const name of tabs) {
    const active = name === tab;
    $("tab-" + name).setAttribute("aria-selected", active);
    $("tab-" + name).tabIndex = active ? 0 : -1;
    $(name).hidden = !active;
  }
  if (tab === "recommend") renderRecommendations();
  if (tab === "browse") renderUniversities();
  if (tab === "favorites") renderFavorites();
  if (focus) $("tab-" + tab).focus();
  save();
}

const midpoints = cumulative => cumulative.map((end, i) => (end + (cumulative[i - 1] ?? 0)) / 2);
const fiveMidpoints = midpoints([10, 34, 66, 90, 100]);
const nineMidpoints = midpoints([4, 11, 23, 40, 60, 77, 89, 96, 100]);
function convertGrade(grade) {
  const low = Math.min(Math.floor(grade) - 1, fiveMidpoints.length - 2);
  const percentile = fiveMidpoints[low] + (grade - low - 1) * (fiveMidpoints[low + 1] - fiveMidpoints[low]);
  const high = nineMidpoints.findIndex(point => point >= percentile);
  if (high <= 0) return high === 0 ? 1 : 9;
  return high + (percentile - nineMidpoints[high - 1]) / (nineMidpoints[high] - nineMidpoints[high - 1]);
}
function category(diff) {
  // Decimal cut values can produce tiny floating-point errors at the boundaries.
  const tolerance = 1e-9;
  if (diff <= -0.5 + tolerance) return "stable";
  if (diff <= 0.5 + tolerance) return "target";
  if (diff <= 1 + tolerance) return "reach";
  return "";
}
function establishmentMatches(filter, type) {
  return filter === "all" || (filter === "private" ? type === "사립" : /^(국립|공립)/.test(type));
}
function preferenceGroups() {
  const text = normalize(state.experience);
  const foundActivities = Object.keys(activities).filter(word => text.includes(normalize(word)));
  return [
    { label: "관심", score: 3, terms: state.interests, dictionary: interests },
    { label: "과목", score: 2, terms: state.subjects, dictionary: subjects },
    { label: "경험", score: 1.5, terms: foundActivities, dictionary: activities }
  ].map(group => ({
    ...group, terms: group.terms.map(term => ({
      term, words: group.dictionary[term].map(normalize)
    }))
  }));
}
function fitFor(major, groups) {
  let score = 0;
  const reasons = [];
  for (const group of groups) {
    const hits = group.terms.filter(({ words }) => words.some(word => major.includes(word)));
    if (!hits.length) continue;
    score += group.score;
    const labels = hits.map(hit => hit.term.replace(/^\S+ /, "")).join(", ");
    reasons.push(`${group.label} ${labels} +${group.score}`);
  }
  return { score, percent: Math.round(score / 6.5 * 100), reasons };
}
function getRecommended(grade, useFit) {
  const groups = preferenceGroups();
  const results = [];
  const fitCache = new Map();
  for (const row of admissions) {
    if (!present(row.컷70)) continue;
    if (state.scope && row.대학명 !== state.scope) continue;
    if (!state.scope && state.recommendRegions.length && !state.recommendRegions.includes(row.지역)) continue;
    if (!establishmentMatches(state.establishment, row.설립)) continue;
    const difference = grade - row.컷70;
    const tier = category(difference);
    if (!tier) continue;
    const major = normalize(row.모집단위);
    if (!fitCache.has(major)) fitCache.set(major, fitFor(major, groups));
    const fit = fitCache.get(major);
    if (useFit && !fit.score) continue;
    results.push({ row, tier, difference, major, fit });
  }
  return results;
}
function recommendationOrder(a, b) {
  const distance = Math.abs(a.difference) - Math.abs(b.difference);
  const fit = b.fit.score - a.fit.score;
  if (state.recommendSort === "distance" && distance) return distance;
  if (state.recommendSort === "ratio") {
    const order = compareValues(a.row.경쟁률, b.row.경쟁률);
    if (order) return order;
  }
  if (state.recommendSort === "seats") {
    const order = compareValues(a.row.모집인원, b.row.모집인원, true);
    if (order) return order;
  }
  return fit || distance || names.compare(a.row.대학명, b.row.대학명) || names.compare(a.row.모집단위, b.row.모집단위);
}
function renderTop(rows, useFit) {
  const el = $("top-majors");
  if (!rows.length || !useFit) {
    el.innerHTML = `<p class="muted">${useFit ? "현재 조건에서 어울리는 학과가 없어요." : "내신 등급과 관심 분야, 과목 또는 경험을 입력해 보세요."}</p>`;
    return;
  }
  const grouped = new Map();
  for (const { row, fit } of rows) {
    if (!grouped.has(row.모집단위)) grouped.set(row.모집단위, { name: row.모집단위, score: fit.score, schools: new Set() });
    grouped.get(row.모집단위).schools.add(row.대학명);
  }
  const majors = [...grouped.values()].sort((a, b) => b.score - a.score || b.schools.size - a.schools.size || names.compare(a.name, b.name));
  el.innerHTML = majors.slice(0, 5).map(({ name, schools }) =>
    `<button type="button" class="chip" data-major="${html(name)}" aria-pressed="${state.keyword === name}">${html(name)} (${schools.size}곳)</button>`
  ).join("");
}
function meter(value, maximum, color = "") {
  const width = Math.max(0, Math.min(100, value / maximum * 100));
  return `<div class="meter" aria-hidden="true"><span style="width:${width}%;${color ? "--bar:" + color : ""}"></span></div>`;
}
function star(id, label) {
  const saved = state.favorites.includes(id);
  return `<button class="star" type="button" data-star="${html(id)}" aria-label="${html(label)} 관심 표시" aria-pressed="${saved}">${saved ? "★" : "☆"}</button>`;
}
function tags(values) {
  return `<div class="tags">${values.map(text => `<span class="tag">${html(text)}</span>`).join("")}</div>`;
}
function admissionCard({ row, fit }, useFit) {
  const reason = useFit ? fit.reasons.join(" · ") : "관심 조건을 추가하면 어울림을 계산해요.";
  return `<article class="card admission-card">
    <div class="card-head"><div><p class="school-name">${html(row.대학명)}</p><h4 class="major-name">${html(row.모집단위)}</h4></div>${star(row.id, row.대학명 + " " + row.모집단위 + " " + row.전형명)}</div>
    ${tags([regionalLabel(row.지역), row.설립, row.전형명])}
    <dl class="admission-metrics">
      <div><dt>70% 컷</dt><dd>${fmt(row.컷70)}</dd></div>
      <div><dt>경쟁률</dt><dd>${fmt(row.경쟁률, ":1")}</dd></div>
      <div><dt>모집인원</dt><dd>${fmt(row.모집인원, "명")}</dd></div>
    </dl>
    <div class="fit"><div class="metric-label"><span>어울림</span><strong>${fit.percent}%</strong></div>${meter(fit.percent, 100)}<p class="muted">${html(reason)}</p></div>
  </article>`;
}
function renderRecommendations() {
  const max = Number(state.gradeSystem);
  const grade = Number(state.grade);
  const valid = grade >= 1 && grade <= max;
  const comparedGrade = max === 5 && valid ? convertGrade(grade) : grade;
  $("grade").max = max;
  $("grade").setAttribute("aria-invalid", Boolean(state.grade) && !valid);
  $("grade-help").textContent = `1.0~${max}.0 사이로 입력`;
  $("scope").hidden = !state.scope;
  $("scope-name").textContent = state.scope ? state.scope + " 학과만 보고 있어요" : "";
  $("conversion").hidden = !(max === 5 && valid);
  $("conversion").textContent = max === 5 && valid
    ? `내 5등급제 ${fmt(grade)}등급을 9등급제 ${comparedGrade.toFixed(2)}등급으로 바꿔 비교했어요` : "";
  const useFit = Boolean(state.interests.length || state.subjects.length || state.experience.trim());
  const recommended = valid ? getRecommended(comparedGrade, useFit) : [];
  renderTop(recommended, valid && useFit);
  const keyword = normalize(state.keyword);
  const rows = recommended.filter(item => item.major.includes(keyword)).sort(recommendationOrder);
  $("recommend-count").textContent = valid ? `${fmt(rows.length)}개 전형` : "";
  const recognized = preferenceGroups().some(group => group.terms.length);
  const empty = !valid ? `내신 평균 등급을 1.0~${max}.0 사이로 입력해 주세요.`
    : useFit && !recognized ? "관련 학과를 찾을 수 있는 경험 낱말을 넣거나 경험 칸을 비워 보세요."
      : "이 구간에 해당하는 전형이 없어요.";
  $("recommend-results").innerHTML = tiers.map(({ key, name }) => {
    const matches = rows.filter(row => row.tier === key);
    const limit = visible[key];
    return `<section class="result-column ${key}" aria-label="${name} 전형">
      <div class="column-header"><h4>${name}</h4><span>${fmt(matches.length)}개</span></div>
      ${matches.length ? matches.slice(0, limit).map(row => admissionCard(row, useFit)).join("") : `<p class="empty">${empty}</p>`}
      ${matches.length > limit ? `<button type="button" class="secondary more" data-more="${key}">더 보기 <span>(${fmt(matches.length - limit)}개)</span></button>` : ""}
    </section>`;
  }).join("");
}

const metrics = [
  { label: "신입생 경쟁률", field: "신입생경쟁률", unit: ":1", max: 20, color: "#426fda", sort: "ratio" },
  { label: "취업률", field: "취업률", unit: "%", max: 100, color: "#19816d", sort: "employment", best: "high" },
  { label: "평균 등록금", field: "평균등록금", unit: "만원", max: 1000, color: "#bd6c22", sort: "tuition", best: "low" },
  { label: "1인 장학금", field: "학생1인당장학금", unit: "만원", max: 800, color: "#8152bd", sort: "scholarship", best: "high" },
  { label: "기숙사 수용률", field: "기숙사수용률", unit: "%", max: 100, color: "#b54b74", sort: "dorm", best: "high" }
];
function universityCard({ name, region, type, majors, info }) {
  const bars = metrics.map(metric => {
    const value = info[metric.field];
    return `<div><div class="metric-label"><span>${metric.label}</span><strong>${fmt(value, metric.unit)}</strong></div>
      ${present(value) ? meter(value, metric.max, metric.color) : ""}</div>`;
  }).join("");
  return `<article class="card university-card">
    <div class="card-head"><h4>${html(name)}</h4>${star(schoolId(name), name)}</div>
    ${tags([regionalLabel(region), type, "재학생 " + fmt(info.재학생, "명"), "모집단위 " + fmt(majors.size, "개")])}
    <div class="university-metrics">${bars}</div>
    <button type="button" class="primary" data-scope="${html(name)}">🎯 이 대학 학과 추천</button>
  </article>`;
}
function renderUniversities() {
  const query = normalize(state.universitySearch);
  const starred = new Set(state.favorites.map(favoriteSchool));
  const metric = metrics.find(item => item.sort === state.browseSort);
  const matches = [...universities.values()].filter(university =>
    normalize(university.name).includes(query)
    && (!state.browseRegions.length || state.browseRegions.includes(university.region))
    && establishmentMatches(state.browseEstablishment, university.type)
    && (!state.favoritesOnly || starred.has(university.name))
  );
  matches.sort((a, b) => (metric ? compareValues(a.info[metric.field], b.info[metric.field], metric.best !== "low") : 0)
    || names.compare(a.name, b.name));
  $("university-count").textContent = `🎓 ${fmt(matches.length)}개 대학`;
  $("university-results").innerHTML = matches.length ? matches.map(universityCard).join("")
    : '<p class="empty">검색 조건에 맞는 대학이 없어요.</p>';
}

function favoriteTitle(id) {
  const row = admissionsById.get(id);
  return row ? { school: row.대학명, detail: row.모집단위 + " · " + row.전형명 } : { school: favoriteSchool(id), detail: "대학 전체" };
}
const comparisonRows = [
  { label: "모집인원", field: "모집인원", unit: "명" },
  { label: "경쟁률", field: "경쟁률", unit: ":1", best: "low" },
  { label: "50% 컷", field: "컷50" },
  { label: "70% 컷", field: "컷70" },
  ...metrics.slice(1).map(metric => ({ ...metric, label: metric.field === "평균등록금" ? "연 등록금" : metric.label, university: true }))
];
function renderComparison() {
  $("compare-panel").hidden = !state.selected.length;
  $("compare-count").textContent = `${state.selected.length} / 3개 선택`;
  if (!state.selected.length) {
    $("compare-table").replaceChildren();
    return;
  }
  const columns = state.selected.map(id => ({
    ...favoriteTitle(id), row: admissionsById.get(id), info: universities.get(favoriteSchool(id)).info
  }));
  const columnHeaders = columns.map(({ school, detail }) => `<th scope="col">${html(school)}<small>${html(detail)}</small></th>`).join("");
  const rows = comparisonRows.map(metric => {
    const cells = columns.map(column => {
      const schoolRatio = metric.field === "경쟁률" && !column.row;
      const group = schoolRatio ? "school-ratio" : "shared";
      const value = schoolRatio ? column.info.신입생경쟁률 : (metric.university ? column.info : column.row)?.[metric.field];
      return { value, group, schoolRatio };
    });
    const results = cells.map(({ value, group, schoolRatio }) => {
      const known = cells.filter(cell => cell.group === group && present(cell.value)).map(cell => cell.value);
      const best = metric.best && known.length >= 2 ? (metric.best === "high" ? Math.max : Math.min)(...known) : null;
      return `<td>${fmt(value, metric.unit)}${best !== null && value === best ? ' <span aria-label="가장 좋은 값">👑</span>' : ""}${schoolRatio ? "<small>대학 전체</small>" : ""}</td>`;
    }).join("");
    return `<tr><th scope="row">${metric.label}</th>${results}</tr>`;
  }).join("");
  $("compare-table").innerHTML = `<thead><tr><th scope="col">비교 항목</th>${columnHeaders}</tr></thead><tbody>${rows}</tbody>`;
}
function updateSelection() {
  $("favorites-list").querySelectorAll("[data-compare]").forEach(input => {
    input.checked = state.selected.includes(input.dataset.compare);
    input.disabled = !input.checked && state.selected.length >= 3;
  });
  renderComparison();
}
function renderFavorites() {
  $("favorites-list").innerHTML = state.favorites.length ? state.favorites.map(id => {
    const { school, detail } = favoriteTitle(id);
    return `<div class="favorite-row">
      <label class="check-label"><input type="checkbox" data-compare="${html(id)}"><span><strong>${html(school)}</strong><small>${html(detail)}</small></span></label>
      <button class="secondary" type="button" data-star="${html(id)}" aria-label="${html(school + " " + detail)} 관심 목록에서 삭제">삭제</button>
    </div>`;
  }).join("") : '<p class="empty">추천 카드나 대학 카드의 별을 눌러 관심 목록에 저장해 보세요.</p>';
  updateSelection();
}
function toggleFavorite(id, button) {
  const saved = state.favorites.includes(id);
  state.favorites = saved ? state.favorites.filter(item => item !== id) : [...state.favorites, id];
  if (saved) state.selected = state.selected.filter(item => item !== id);
  if (state.tab === "favorites") renderFavorites();
  else if (state.tab === "browse" && state.favoritesOnly) renderUniversities();
  else {
    button.setAttribute("aria-pressed", !saved);
    button.textContent = saved ? "☆" : "★";
  }
  save();
}

const inputKeys = [
  "grade", "gradeSystem", "experience", "keyword", "establishment", "recommendSort",
  "universitySearch", "browseEstablishment", "browseSort", "favoritesOnly"
];
const recommendInputs = new Set(inputKeys.slice(0, 6));
for (const key of inputKeys) {
  const element = $(key);
  if (element.type === "checkbox") element.checked = state[key];
  else element.value = state[key];
  const event = element.tagName === "SELECT" || element.type === "checkbox" ? "change" : "input";
  element.addEventListener(event, () => {
    state[key] = element.type === "checkbox" ? element.checked : element.value;
    if (recommendInputs.has(key)) {
      resetPages();
      renderRecommendations();
    } else renderUniversities();
    save();
  });
}
$("recommend-form").addEventListener("submit", event => event.preventDefault());
chipSet("recommend-regions", "recommendRegions", regions, regionalLabel);
chipSet("browse-regions", "browseRegions", regions, regionalLabel);
chipSet("interests", "interests", Object.keys(interests));
chipSet("subjects", "subjects", Object.keys(subjects));
updateChips();
resetPages();
switchTab(tabs.includes(state.tab) ? state.tab : "recommend");

for (const tab of tabs) {
  const button = $("tab-" + tab);
  button.addEventListener("click", () => switchTab(tab));
  button.addEventListener("keydown", event => {
    const index = tabs.indexOf(tab);
    const next = { ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    switchTab(tabs[next], true);
  });
}
document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const { chipset, value, star: favorite, major, more, scope } = button.dataset;
  if (chipset) {
    state[chipset] = state[chipset].includes(value) ? state[chipset].filter(item => item !== value) : [...state[chipset], value];
    updateChips();
    if (chipset === "browseRegions") renderUniversities();
    else {
      resetPages();
      renderRecommendations();
    }
    save();
  } else if (favorite) {
    toggleFavorite(favorite, button);
  } else if (major) {
    state.keyword = major;
    $("keyword").value = major;
    resetPages();
    renderRecommendations();
    $("top-majors").querySelector('[aria-pressed="true"]')?.focus();
    save();
  } else if (more) {
    const firstNew = visible[more];
    visible[more] += pageSize;
    renderRecommendations();
    const column = document.querySelector("." + more + ".result-column");
    column.querySelectorAll(".admission-card .star")[firstNew]?.focus();
  } else if (scope || button.id === "clear-scope") {
    state.scope = scope || "";
    updateChips();
    resetPages();
    switchTab("recommend");
    if (scope) {
      $("clear-scope").focus({ preventScroll: true });
      $("scope").scrollIntoView({ block: "nearest" });
    } else $("tab-recommend").focus();
  }
});
$("favorites-list").addEventListener("change", event => {
  const id = event.target.dataset.compare;
  if (!id) return;
  if (event.target.checked && state.selected.length < 3) state.selected = [...state.selected, id];
  else state.selected = state.selected.filter(item => item !== id);
  updateSelection();
  save();
});

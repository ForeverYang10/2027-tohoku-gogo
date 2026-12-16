const itinerary = [
  {
    location: "宮城縣・仙台",
    title: "抵達仙台，<br />讓旅程從牛舌開始。",
    description: "抵達仙台機場後搭乘電車進市區。先放下行李，再到商店街吃一份熱騰騰的仙台牛舌。",
    tags: ["仙台朝市", "定禪寺通", "牛舌晚餐"],
    stay: "仙台站周邊 · 1 晚",
    transport: "機場電車・市區步行",
    highlight: "仙",
  },
  {
    location: "宮城縣・松島",
    title: "搭船去松島，<br />看海風慢下來。",
    description: "搭乘 JR 仙石線前往日本三景之一。乘船巡遊松島灣，午後散步瑞巖寺與五大堂。",
    tags: ["松島灣遊船", "瑞巖寺", "牡蠣小吃"],
    stay: "仙台站周邊 · 1 晚",
    transport: "JR 仙石線・觀光船",
    highlight: "松",
  },
  {
    location: "岩手縣・平泉",
    title: "走進平安時代，<br />在古寺停留片刻。",
    description: "前往世界遺產平泉，參觀中尊寺金色堂與毛越寺庭園，傍晚移動到盛岡入住。",
    tags: ["中尊寺", "毛越寺", "盛岡冷麵"],
    stay: "盛岡市區 · 1 晚",
    transport: "東北新幹線・岩手交通巴士",
    highlight: "平",
  },
  {
    location: "青森縣・青森市",
    title: "抵達青森，<br />讓蘋果香帶路。",
    description: "搭新幹線一路向北。走訪睡魔之家、青森魚菜中心，傍晚到港邊看夕陽。",
    tags: ["睡魔之家 WA・RASSE", "A-FACTORY", "古川市場"],
    stay: "青森站周邊 · 1 晚",
    transport: "東北新幹線・市區步行",
    highlight: "青",
  },
  {
    location: "青森縣・奧入瀨",
    title: "沿著溪流散步，<br />把森林裝進記憶。",
    description: "搭乘巴士前往奧入瀨溪流與十和田湖。依季節和天候調整步道長度，晚上住湖畔溫泉。",
    tags: ["奧入瀨溪流", "十和田湖", "溫泉旅館"],
    stay: "十和田湖畔 · 1 晚",
    transport: "JR 巴士・步行",
    highlight: "森",
  },
  {
    location: "秋田縣・角館",
    title: "走一趟武家屋敷，<br />感受城下町日常。",
    description: "穿過山林抵達角館，漫步黑板塀與武家屋敷通。依季節安排櫻花或新綠散策。",
    tags: ["武家屋敷通", "青柳家", "稻庭烏龍麵"],
    stay: "秋田市區 · 1 晚",
    transport: "JR 巴士・秋田新幹線",
    highlight: "角",
  },
  {
    location: "岩手縣・盛岡",
    title: "留一點空白，<br />在盛岡散步吃麵。",
    description: "回到盛岡，逛逛紅磚建築與中津川河畔。安排一頓在地麵食，享受沒有趕路的一天。",
    tags: ["岩手銀行紅磚館", "中津川", "盛岡三大麵"],
    stay: "盛岡市區 · 1 晚",
    transport: "秋田新幹線・市區步行",
    highlight: "盛",
  },
  {
    location: "宮城縣・仙台",
    title: "回到仙台，<br />把伴手禮裝滿行李。",
    description: "搭新幹線返回仙台。最後採買毛豆麻糬與在地點心，再依航班時間前往機場。",
    tags: ["仙台車站", "伴手禮採買", "平安返家"],
    stay: "返程日",
    transport: "東北新幹線・仙台機場線",
    highlight: "旅",
  },
];

const dayTabs = [...document.querySelectorAll(".day-tab")];
const departureDate = document.querySelector("#departure-date");
const dateSummary = document.querySelector("#date-summary");
const savedDate = localStorage.getItem("tohoku-departure-date");
if (savedDate) {
  departureDate.value = savedDate;
  updateDateSummary(savedDate);
}

dayTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const day = Number(tab.dataset.day);
    const plan = itinerary[day];
    dayTabs.forEach((item, index) => {
      const selected = index === day;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-selected", String(selected));
    });
    document.querySelector("#day-number").textContent = `DAY ${String(day + 1).padStart(2, "0")}`;
    document.querySelector("#day-location").textContent = plan.location;
    document.querySelector("#day-title").innerHTML = plan.title;
    document.querySelector("#day-description").textContent = plan.description;
    document.querySelector("#day-tags").innerHTML = plan.tags.map((tag) => `<span>${tag}</span>`).join("");
    document.querySelector("#day-stay").textContent = plan.stay;
    document.querySelector("#day-transport").textContent = plan.transport;
    document.querySelector("#highlight-illustration span").textContent = plan.highlight;
  });
});

departureDate.addEventListener("change", (event) => {
  const date = event.target.value;
  if (date) {
    localStorage.setItem("tohoku-departure-date", date);
    updateDateSummary(date);
  } else {
    localStorage.removeItem("tohoku-departure-date");
    dateSummary.textContent = "日期待決定";
  }
});

function updateDateSummary(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  dateSummary.textContent = new Intl.DateTimeFormat("zh-TW", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).format(date);
}

const checkboxes = [...document.querySelectorAll(".check-item input")];
const savedTasks = JSON.parse(localStorage.getItem("tohoku-checklist") || "{}");
checkboxes.forEach((checkbox) => {
  checkbox.checked = Boolean(savedTasks[checkbox.dataset.task]);
  checkbox.addEventListener("change", updateChecklist);
});
updateChecklist();

function updateChecklist() {
  const completed = checkboxes.filter((checkbox) => checkbox.checked).length;
  const percent = Math.round((completed / checkboxes.length) * 100);
  const tasks = Object.fromEntries(checkboxes.map((checkbox) => [checkbox.dataset.task, checkbox.checked]));
  localStorage.setItem("tohoku-checklist", JSON.stringify(tasks));
  document.querySelector("#checklist-count").textContent = `已完成 ${completed} / ${checkboxes.length} 項`;
  document.querySelector("#progress-ring").style.background = `conic-gradient(var(--orange) ${percent}%, #d9ddd3 0)`;
  document.querySelector("#progress-ring strong").textContent = `${percent}%`;
}

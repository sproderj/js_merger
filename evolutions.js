const levels =
{
    "easy": {
        "name": "Easy",
        "points": 5,
        "time": 0.1,
        "cols": 4,
        "rows": 4

    },
    "medium": {
        "name": "Medium",
        "points": 10,
        "time": 15,
        "cols": 6,
        "rows": 6
    },
    "hard": {
        "name": "Hard",
        "points": 15,
        "time": 20,
        "cols": 8,
        "rows": 8
    }
}

const evolutions = [
    {
        "name": "Scripting Evolution",
        "tooltip": "Scripting.png",
        "points": 5,
        "difficulty": "easy",
        "description": "The rise of scripting languages from basic JS to powerful full-stack frameworks.",
        "steps": [
            {
                "step": 1,
                "name": "JavaScript",
                "img": "js.png",
                "description": "A scripting language for web interactivity."
            },
            {
                "step": 2,
                "name": "jQuery",
                "img": "jquery.png",
                "description": "A library simplifying JavaScript development."
            },
            {
                "step": 3,
                "name": "Node.js",
                "img": "node.png",
                "description": "Brought JavaScript to the backend."
            },
            {
                "step": 4,
                "name": "Vue.js",
                "img": "vue.png",
                "description": "A progressive JavaScript framework for UI development."
            }, {
                "step": 5,
                "name": "React",
                "img": "react.png",
                "description": "React is a JavaScript library for building interactive user interfaces."
            },
            {
                "step": 6,
                "name": "Next.js",
                "img": "next js.png",
                "description": "A React framework optimized for performance."
            }
        ]
    },
    {
        "name": "Styling Technologies",
        "tooltip": "Styling.png",
        "points": 5,
        "difficulty": "easy",
        "description": "The evolution of styling from basic CSS to modern utility-first frameworks.",
        "steps": [
            {
                "step": 1,
                "name": "CSS",
                "img": "css.png",
                "description": "A basic styling language for web pages."
            },
            {
                "step": 2,
                "name": "CSS3",
                "img": "css3.png",
                "description": "Introduced advanced styling options like animations."
            },
            {
                "step": 3,
                "name": "Bootstrap",
                "img": "bootstrap.png",
                "description": "A framework for responsive web design."
            },
            {
                "step": 4,
                "name": "SASS",
                "img": "sass.png",
                "description": "A preprocessor adding variables and functions to CSS."
            }, {
                "step": 5,
                "name": "Material UI",
                "img": "material_ui.png",
                "description": "Material UI is a React-based UI framework following Google's Material Design principles."
            },
            {
                "step": 6,
                "name": "Tailwind",
                "img": "tailwind.png",
                "description": "A utility-first CSS framework for fast styling."
            }
        ]
    },
    {
        "name": "Markup Languages",
        "tooltip": "Markup.png",
        "points": 5,
        "difficulty": "easy",
        "description": "The evolution of markup languages from basic HTML to modern web structures.",
        "steps": [
            {
                "step": 1,
                "name": "HTML",
                "img": "HTML.png",
                "description": "The first version of HTML which containing only the basic tags."
            },
            {
                "step": 2,
                "name": "HTML 2",
                "img": "html2.png",
                "description": "The early version of HTML introduced basic markup for web pages."
            },
            {
                "step": 3,
                "name": "HTML 4",
                "img": "html4.png",
                "description": "HTML4 improved structure and added CSS support."
            },
            {
                "step": 4,
                "name": "XHTML",
                "img": "xhtml.png",
                "description": "A stricter version of HTML, following XML syntax rules."
            },
            {
                "step": 5,
                "name": "HTML5",
                "img": "html5.png",
                "description": "Introduced multimedia elements and APIs for modern web apps."
            },
            {
                "step": 6,
                "name": "HTML6",
                "img": "html6.png",
                "description": "The future of web markup, with enhanced capabilities."
            }
        ]
    },
    {
        "name": "C Language Evolution",
        "tooltip": "C language.png",
        "points": 10,
        "difficulty": "medium",
        "description": "The progress of C-based programming languages from C to modern .NET platforms.",
        "steps": [
            {
                "step": 1,
                "name": "C",
                "img": "c.png",
                "description": "A foundational programming language for system development."
            },
            {
                "step": 2,
                "name": "C++",
                "img": "cpp.png",
                "description": "Extended C with object-oriented programming features."
            },
            {
                "step": 3,
                "name": "C#",
                "img": "csharp.png",
                "description": "A Microsoft-developed language combining OOP and .NET features."
            },
            {
                "step": 4,
                "name": ".NET Framework",
                "img": "dotNet_FrameWork.png",
                "description": "A framework for running and developing applications on Windows."
            },
            {
                "step": 5,
                "name": ".NET Core",
                "img": "dotNet_core.png",
                "description": "A cross-platform version of .NET for modern cloud applications."
            },
            {
                "step": 6,
                "name": ".NET 5",
                "img": "dotNet5.png",
                "description": ".NET 5 is a unified, cross-platform framework merging .NET Core and .NET Framework."
            }
        ]
    },
    {
        "name": "IDE Evolution",
        "tooltip": "IDE.png",
        "points": 10,
        "difficulty": "medium",
        "description": "The progress of development environments from simple text editors to AI-powered IDEs.",
        "steps": [
            {
                "step": 1,
                "name": "Lotus Notes",
                "img": "lotus_notes.png",
                "description": "One of the earliest business application platforms."
            },
            {
                "step": 2,
                "name": "Vim",
                "img": "vim.png",
                "description": "A powerful, keyboard-centric text editor."
            },
            {
                "step": 3,
                "name": "Delphi",
                "img": "delphi.png",
                "description": "An early visual development environment for Windows."
            },
            {
                "step": 4,
                "name": "Eclipse",
                "img": "eclipse.png",
                "description": "A Java-focused open-source IDE."
            },
            {
                "step": 5,
                "name": "VS Code",
                "img": "vs_code.png",
                "description": "A lightweight yet powerful modern IDE."
            },
            {
                "step": 6,
                "name": "GitHub Copilot",
                "img": "copilot.png",
                "description": "GitHub Copilot is an AI-powered coding assistant that helps developers write code faster."
            }
        ]
    },
    {
        "name": "Audio Formats",
        "tooltip": "Audio.png",
        "points": 10,
        "difficulty": "medium",
        "description": "From early sound files to high-quality spatial audio formats.",
        "steps": [
            {
                "step": 1,
                "name": "MIDI",
                "img": "midi.png",
                "description": "A protocol for synthesizing and sequencing music."
            },
            {
                "step": 2,
                "name": "WAV",
                "img": "wav.png",
                "description": "A lossless, uncompressed audio file format."
            },
            {
                "step": 3,
                "name": "MP3",
                "img": "mp3.png",
                "description": "A compressed format revolutionizing digital music."
            }, {
                "step": 3,
                "name": "AAC",
                "img": "aac.png",
                "description": "AAC is an advanced audio codec offering better compression and quality than MP3."
            },
            {
                "step": 5,
                "name": "FLAC",
                "img": "flac.png",
                "description": "A lossless audio codec for high-fidelity sound."
            },
            {
                "step": 6,
                "name": "Spatial Audio",
                "img": "spatial_audio.png",
                "description": "3D audio technology for immersive experiences."
            }
        ]
    },
    {
        "name": "Video Formats",
        "tooltip": "Video.png",
        "points": 10,
        "difficulty": "medium",
        "description": "The transition from early video formats to high-definition and streaming solutions.",
        "steps": [
            {
                "step": 1,
                "name": "AVI",
                "img": "avi.png",
                "description": "One of the first video file formats, developed by Microsoft."
            },
            {
                "step": 2,
                "name": "MPEG",
                "img": "mpeg.png",
                "description": "A compressed video format standard for digital media."
            },
            {
                "step": 3,
                "name": "MP4",
                "img": "mp4.png",
                "description": "A widely used video format optimized for streaming."
            },
            {
                "step": 4,
                "name": "MKV",
                "img": "mkv.png",
                "description": "MKV is a versatile multimedia container format supporting multiple video, audio, and subtitle tracks."
            },
            {
                "step": 5,
                "name": "HEVC",
                "img": "hevc_h.265.png",
                "description": "High-Efficiency Video Coding for better compression."
            },
            {
                "step": 6,
                "name": "8K UltraHD",
                "img": "8k.png",
                "description": "The latest high-definition standard for ultra-clear visuals."
            }
        ]
    },
    {
        "name": "Image Formats",
        "tooltip": "Image.png",
        "points": 15,
        "difficulty": "hard",
        "description": "The evolution of image file formats from early bitmaps to modern compression techniques.",
        "steps": [
            {
                "step": 1,
                "name": "BMP",
                "img": "bmp.png",
                "description": "A raw image format with no compression."
            },
            {
                "step": 2,
                "name": "GIF",
                "img": "gif.png",
                "description": "A format supporting simple animations."
            },
            {
                "step": 3,
                "name": "JPEG",
                "img": "jpg.png",
                "description": "A compressed image format balancing quality and size."
            },
            {
                "step": 4,
                "name": "PNG",
                "img": "png.png",
                "description": "A lossless image format supporting transparency."
            },
            {
                "step": 5,
                "name": "WebP",
                "img": "webp.png",
                "description": "A modern image format optimizing quality and size."
            },
            {
                "step": 6,
                "name": "AVIF",
                "img": "avif.png",
                "description": "AVIF is a modern image format offering better compression and quality than JPEG and WebP."
            }
        ]
    },
    {
        "name": "CMS Evolution",
        "tooltip": "CMS.png",
        "points": 15,
        "difficulty": "hard",
        "description": "The rise of content management systems from early PHP-based systems to AI-driven platforms.",
        "steps": [
            {
                "step": 1,
                "name": "PHP-Nuke",
                "img": "php_nuke.png",
                "description": "An early CMS focused on dynamic content management."
            },
            {
                "step": 2,
                "name": "WordPress",
                "img": "wp.png",
                "description": "The most popular CMS for blogs and websites."
            },
            {
                "step": 3,
                "name": "Drupal",
                "img": "drupal.png",
                "description": "A flexible and modular CMS for complex web applications."
            },
            {
                "step": 4,
                "name": "Shopify",
                "img": "shopify.png",
                "description": "A leading e-commerce CMS for online stores."
            },
            {
                "step": 5,
                "name": "Sanity",
                "img": "sanity.png",
                "description": "Sanity is a headless CMS focused on real-time content management and structured data."
            },
            {
                "step": 6,
                "name": "Wix",
                "img": "wix.png",
                "description": "A no-code website builder with AI-powered design."
            }
        ]
    },
    {
        "name": "Database Evolution",
        "tooltip": "DB.png",
        "points": 15,
        "difficulty": "hard",
        "description": "The development of database management systems from simple text storage to blockchain.",
        "steps": [
            {
                "step": 1,
                "name": "CSV",
                "img": "csv.png",
                "description": "A simple format for storing structured data in plain text."
            },
            {
                "step": 2,
                "name": "IBM IMS",
                "img": "ibm_ims.png",
                "description": "One of the first hierarchical database management systems."
            },
            {
                "step": 3,
                "name": "MySQL",
                "img": "mysql.png",
                "description": "A popular relational database system used in web applications."
            },
            {
                "step": 4,
                "name": "NoSQL",
                "img": "nosql.png",
                "description": "Designed for large-scale, distributed data storage."
            },
            {
                "step": 5,
                "name": "New SQL",
                "img": "newsql.png",
                "description": "Relational databases with NoSQL scaling capabilities."
            },
            {
                "step": 6,
                "name": "BigchainDB",
                "img": "bigchainDB.png",
                "description": "A blockchain-based database for secure, immutable records."
            }
        ]
    }
]

// JAVASCRIPT BEADANDÓ KÓD

// VÁLTOZÓK
const title = document.querySelector("h1");
const button = document.querySelector("button#play");
const startscreen = document.querySelector("div#startscreen");
const difficulty = document.querySelector("select");
const player = document.querySelector("input#name");
const playerinfo = document.querySelector("div#playerinfo");
const main = document.querySelector("main");
const points = document.querySelector("div#points");
const leaderboard = document.querySelector("div#leaderboard");
const table = document.querySelector("table");
const tooltip = document.querySelector("#tooltip");

difficulty.innerHTML = Object.entries(levels)
  .map(([key, x]) => `<option value="${key}">${x.name}</option>`)
  .join("");

// PLAY
button.addEventListener("click", playStart);

function playStart() {
  title.innerText = "WEB PROG EVOLUTION";
  startscreen.remove();

  main.style.flexDirection = "row";
  playerinfo.className = "container";
  points.className = "container";
  leaderboard.className = "container";

  const selectedLevel = difficulty.value;
  const level = levels[selectedLevel];
  const playerName = player.value || "Játékos";

  UpdateLeaderboard();
  difficulty.addEventListener("change", UpdateLeaderboard);

  playerinfo.innerHTML = `
    <p>NAME: ${playerName}<p>
    <p>DIFFICULTY: ${level.name}</p>
    <p>TIME: <span id="timeDisplay">${level.time}:00</span></p>
    <p>POITS: <span id="scoreTotal">0</span></p>
  `;

  const drawButton = document.createElement("button");
  drawButton.id = "drawButton";
  drawButton.innerText = "DRAW";
  drawButton.addEventListener("click", Draw);
  playerinfo.appendChild(drawButton);

  for (let row = 0; row < level.rows; row++) {
    const tr = document.createElement("tr");
    for (let col = 0; col < level.cols; col++) {
      const td = document.createElement("td");
      td.innerHTML = `<img src="assets/logos/nologo.png" />`;
      td.className = "cell";
      tr.appendChild(td);
    }
    table.appendChild(tr);
  }

  const firstLevelTechnologies = evolutions
    .filter(evo => evo.difficulty === selectedLevel)
    .map(evo => evo.steps[0]);

  const techCount = selectedLevel === "easy" ? 4 : selectedLevel === "medium" ? 6 : 8;
  const cells = [...table.querySelectorAll("td")];
  const shuffled = cells.sort(() => 0.5 - Math.random());
  const selectedCells = shuffled.slice(0, techCount);

  selectedCells.forEach(cell => {
    const tech = firstLevelTechnologies[Math.floor(Math.random() * firstLevelTechnologies.length)];
    cell.className = "technologieslogo";
    cell.innerHTML = `<img src="assets/logos/${tech.img}" alt="${tech.name}" title="${tech.name}" />`;
    cell.dataset.tech = tech.name;
  });

  Points();
  remainingSeconds = level.time * 60;
  StartTimer();
}

// TOOLTIP
let tooltipTimeout;

table.addEventListener("mouseover", (e) => {
  const cell = e.target.closest("td");
  if (!cell?.dataset.tech) return;

  tooltipTimeout = setTimeout(() => {
    const techName = cell.dataset.tech;
    const evo = evolutions.find(evo => evo.steps.some(step => step.name === techName));
    if (!evo) return;

    const evoChain = evo.steps.map(step =>
      `<img src="assets/logos/${step.img}" alt="${step.name}" title="${step.name}" />`
    ).join("");

    tooltip.innerHTML = `
      <div><strong>${techName}</strong></div>
      <div style="margin: 5px 0;">${evo.description || "Nincs leírás."}</div>
      <div>${evoChain}</div>
    `;

    const rect = cell.getBoundingClientRect();
    tooltip.style.left = `${rect.left + window.scrollX + 10}px`;
    tooltip.style.top = `${rect.top + window.scrollY + 10}px`;
    tooltip.style.display = "block";
  }, 3000);
});

table.addEventListener("mouseout", () => {
  clearTimeout(tooltipTimeout);
  tooltip.style.display = "none";
});

// DRAW
function Draw() {
  const emptyCells = [...table.querySelectorAll("td")].filter(td => !td.dataset.tech);
  if (emptyCells.length === 0) return;

  const selectedCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  const techs = evolutions.filter(evo => evo.difficulty === difficulty.value).map(evo => evo.steps[0]);
  const tech = techs[Math.floor(Math.random() * techs.length)];

  selectedCell.innerHTML = `<img src="assets/logos/${tech.img}" alt="${tech.name}" title="${tech.name}" />`;
  selectedCell.dataset.tech = tech.name;
  selectedCell.className = "technologieslogo";

  UpdatePoints();
}

// KATTINTÁSOS LERAKÁS + MERGE
let firstSelectedCell = null;

table.addEventListener("click", (e) => {
  const cell = e.target.closest("td");
  if (!cell) return;

  if (!cell.dataset.tech) {
    const techs = evolutions.filter(evo => evo.difficulty === difficulty.value).map(evo => evo.steps[0]);
    const tech = techs[Math.floor(Math.random() * techs.length)];
    cell.innerHTML = `<img src="assets/logos/${tech.img}" alt="${tech.name}" title="${tech.name}" />`;
    cell.dataset.tech = tech.name;
    cell.className = "technologieslogo";
    UpdatePoints();
    return;
  }

  // Merge
  if (!firstSelectedCell) {
    firstSelectedCell = cell;
    cell.classList.add("selected");
    return;
  }

  if (firstSelectedCell === cell) {
    cell.classList.remove("selected");
    firstSelectedCell = null;
    return;
  }

  if (firstSelectedCell.dataset.tech !== cell.dataset.tech) {
    firstSelectedCell.classList.remove("selected");
    firstSelectedCell = null;
    return;
  }

  const evo = evolutions.find(evo => evo.steps.some(step => step.name === cell.dataset.tech));
  const index = evo.steps.findIndex(step => step.name === cell.dataset.tech);

  if (index === -1 || index + 1 >= evo.steps.length) {
    firstSelectedCell.classList.remove("selected");
    firstSelectedCell = null;
    return;
  }

  const next = evo.steps[index + 1];
  firstSelectedCell.innerHTML = `<img src="assets/logos/${next.img}" alt="${next.name}" title="${next.name}" />`;
  firstSelectedCell.dataset.tech = next.name;

  cell.innerHTML = "idk";
  cell.removeAttribute("data-tech");
  cell.className = "cell";

  firstSelectedCell.classList.remove("selected");
  firstSelectedCell = null;

  UpdatePoints();
});

// PONTOK
function Points() {
  points.innerHTML = "";
  const ul = document.createElement("ul");

  evolutions.forEach(evo => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${evo.name} 
      * ${evo.points} pont = <span class="current-points">0</span> pont <br><br>
    `;
    ul.appendChild(li);
  });

  points.appendChild(ul);
}

function UpdatePoints() {
  const counters = Array.from(table.querySelectorAll("td"))
    .map(td => td.dataset.tech)
    .filter(Boolean);

  let total = 0;
  const lis = points.querySelectorAll("li");

  evolutions.forEach((evo, i) => {
    let score = 0;
    counters.forEach(name => {
      const index = evo.steps.findIndex(step => step.name === name);
      if (index !== -1) score += (index + 1) * evo.points;
    });

    total += score;
    const span = lis[i].querySelector(".current-points");
    if (span) span.innerText = score;
  });

  const scoreDisplay = document.querySelector("#scoreTotal");
  if (scoreDisplay) scoreDisplay.innerText = total;
}

// TIMER
let remainingSeconds = 0;
let timerInterval = null;

function StartTimer() {
  updateTimeDisplay();
  timerInterval = setInterval(() => {
    remainingSeconds--;
    updateTimeDisplay();

    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      GameOver();
    }
  }, 1000);
}

function updateTimeDisplay() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = String(remainingSeconds % 60).padStart(2, "0");
  const display = `${minutes}:${seconds}`;

  const timeDisplay = document.querySelector("#timeDisplay");
  if (timeDisplay) timeDisplay.innerText = display;
}

// GAME OVER
function GameOver() {
  const finalScore = parseInt(document.querySelector("#scoreTotal").innerText, 10);
  const selectedLevel = difficulty.value;
  const storageKey = `leaderboard_${selectedLevel}`;
  const scores = JSON.parse(localStorage.getItem(storageKey)) || [];

  scores.push({ name: player.value || "Játékos", score: finalScore });

  const sorted = scores.sort((a, b) => b.score - a.score).slice(0, 5);
  localStorage.setItem(storageKey, JSON.stringify(sorted));
  UpdateLeaderboard();

  const gameOverDiv = document.createElement("div");
  gameOverDiv.className = "game-over";
  gameOverDiv.innerHTML = `
    <h2>GAME OVER</h2>
    <p>Végső pontszám: <strong>${finalScore}</strong></p>
    <button id="restartButton">Újraindítás</button>
  `;
  main.innerHTML = '';
  main.appendChild(gameOverDiv);

  document.querySelector("#restartButton").addEventListener("click", () => location.reload());
}

// LEADERBOARD
function UpdateLeaderboard() {
  const selectedLevel = difficulty.value;
  const scores = JSON.parse(localStorage.getItem(`leaderboard_${selectedLevel}`)) || [];

  leaderboard.innerHTML = `
    <p>Leaderboard – ${levels[selectedLevel].name}<p>
    <ol>
      ${scores.map(entry => `<li>${entry.name} – ${entry.score} pont</li>`).join("")}
    </ol>
  `;
}

















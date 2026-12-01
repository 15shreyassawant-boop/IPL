const API_URL = "https://my-json-server.typicode.com/FreSauce/json-ipl/data";const tableHead = document.getElementById("tableHead");
const tableBody = document.getElementById("tableBody");
const message = document.getElementById("message");

// Finds the NRR field whatever its exact spelling is (nrr, NRR ...)
function getNrr(team) {
  const key = Object.keys(team).find((k) => k.toLowerCase() === "nrr");
  return parseFloat(team[key]); // handles numbers and strings like "+0.316" / "-0.253"
}

// Ascending order: lowest NRR first
function sortByNrr(teams) {
  return [...teams].sort((a, b) => getNrr(a) - getNrr(b));
}

function isImage(key, value) {
  return (
    typeof value === "string" &&
    (/\.(png|jpe?g|svg|gif|webp)(\?.*)?$/i.test(value) ||
      (/^https?:\/\//i.test(value) && /flag|logo|img|image/i.test(key)))
  );
}

function renderTable(teams) {
  if (teams.length === 0) return;
  const columns = Object.keys(teams[0]);

  tableHead.innerHTML =
    "<tr>" + columns.map((c) => `<th>${c.toUpperCase()}</th>`).join("") + "</tr>";

  tableBody.innerHTML = teams
    .map(
      (team) =>
        "<tr>" +
        columns
          .map((c) =>
            isImage(c, team[c])
              ? `<td><img src="${team[c]}" alt="${team.name || ""}" class="team-logo" /></td>`
              : `<td>${team[c]}</td>`
          )
          .join("") +
        "</tr>"
    )
    .join("");
}

async function loadPointsTable() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const json = await response.json();

    // Works whether the API returns an array or { data: [...] }
    const teams = Array.isArray(json) ? json : json.data;

    console.log("Fetched data:", teams); // check field names in DevTools if needed
    renderTable(sortByNrr(teams));
  } catch (error) {
    message.textContent = "Could not load data: " + error.message;
    console.error(error);
  }
}

loadPointsTable();
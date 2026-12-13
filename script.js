const applications = [
  {"application_id":"APPLICATION-0001","role":"owner","status":"pending","submitted_date":"Submitted Date 1","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0002","role":"agent","status":"pending","submitted_date":"Submitted Date 2","reviewer_role":"viewer"},
  {"application_id":"APPLICATION-0003","role":"owner","status":"pending","submitted_date":"Submitted Date 3","reviewer_role":"viewer"},
  {"application_id":"APPLICATION-0004","role":"requester","status":"closed","submitted_date":"Submitted Date 4","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0005","role":"agent","status":"closed","submitted_date":"Submitted Date 5","reviewer_role":"viewer"},
  {"application_id":"APPLICATION-0006","role":"requester","status":"pending","submitted_date":"Submitted Date 1","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0007","role":"owner","status":"closed","submitted_date":"Submitted Date 2","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0008","role":"agent","status":"pending","submitted_date":"Submitted Date 3","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0009","role":"agent","status":"pending","submitted_date":"Submitted Date 4","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0010","role":"requester","status":"closed","submitted_date":"Submitted Date 5","reviewer_role":"viewer"},
  {"application_id":"APPLICATION-0011","role":"agent","status":"open","submitted_date":"Submitted Date 1","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0012","role":"owner","status":"closed","submitted_date":"Submitted Date 2","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0013","role":"owner","status":"pending","submitted_date":"Submitted Date 3","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0014","role":"requester","status":"pending","submitted_date":"Submitted Date 4","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0015","role":"owner","status":"open","submitted_date":"Submitted Date 5","reviewer_role":"viewer"},
  {"application_id":"APPLICATION-0016","role":"owner","status":"open","submitted_date":"Submitted Date 1","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0017","role":"owner","status":"open","submitted_date":"Submitted Date 2","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0018","role":"requester","status":"open","submitted_date":"Submitted Date 3","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0019","role":"agent","status":"pending","submitted_date":"Submitted Date 4","reviewer_role":"viewer"},
  {"application_id":"APPLICATION-0020","role":"requester","status":"open","submitted_date":"Submitted Date 5","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0021","role":"agent","status":"pending","submitted_date":"Submitted Date 1","reviewer_role":"viewer"},
  {"application_id":"APPLICATION-0022","role":"owner","status":"open","submitted_date":"Submitted Date 2","reviewer_role":"recruiter"},
  {"application_id":"APPLICATION-0023","role":"agent","status":"open","submitted_date":"Submitted Date 3","reviewer_role":"viewer"},
  {"application_id":"APPLICATION-0024","role":"owner","status":"open","submitted_date":"Submitted Date 4","reviewer_role":"viewer"}
];

let selectedId = applications.length ? applications[0].application_id : null;

const statusFilter = document.getElementById("statusFilter");
const reviewerFilter = document.getElementById("reviewerFilter");
const search = document.getElementById("search");

function counts() {
  ["pending", "open", "closed"].forEach((status) => {
    document.getElementById(status).textContent =
      applications.filter((application) => application.status === status).length;
  });
  document.getElementById("total").textContent = applications.length;
}

function filtered() {
  const status = statusFilter.value;
  const reviewer = reviewerFilter.value;
  const query = search.value.toLowerCase().trim();

  return applications.filter((application) =>
    (status === "all" || application.status === status) &&
    (reviewer === "all" || application.reviewer_role === reviewer) &&
    (!query ||
      application.application_id.toLowerCase().includes(query) ||
      application.role.toLowerCase().includes(query))
  );
}

function showDetail(application) {
  selectedId = application.application_id;

  const detail = document.getElementById("detail");
  detail.className = "detail";
  detail.innerHTML =
    '<div class="field"><span>Application ID</span><strong>' + application.application_id + '</strong></div>' +
    '<div class="field"><span>Application Role</span><strong>' + application.role + '</strong></div>' +
    '<div class="field"><span>Status</span><strong><span class="status ' + application.status + '">' + application.status + '</span></strong></div>' +
    '<div class="field"><span>Submitted Date (supplied label)</span><strong>' + application.submitted_date + '</strong></div>' +
    '<div class="field"><span>Reviewer Role</span><strong>' + application.reviewer_role + '</strong></div>';

  render();
}

function render() {
  const list = filtered();
  document.getElementById("shown").textContent = "(" + list.length + ")";
  document.getElementById("rows").innerHTML = list.map((application) =>
    '<tr class="' + (application.application_id === selectedId ? "selected" : "") +
    '" data-id="' + application.application_id + '">' +
    "<td>" + application.application_id + "</td>" +
    "<td>" + application.role + "</td>" +
    '<td><span class="status ' + application.status + '">' + application.status + "</span></td>" +
    "<td>" + application.reviewer_role + "</td></tr>"
  ).join("");

  document.getElementById("noRows").hidden = list.length > 0;

  document.querySelectorAll("#rows tr").forEach((row) => {
    row.addEventListener("click", () => {
      const application = applications.find(
        (item) => item.application_id === row.dataset.id
      );
      showDetail(application);
    });
  });

  if (!list.some((application) => application.application_id === selectedId)) {
    const detail = document.getElementById("detail");
    detail.className = "detail empty";
    detail.textContent = list.length
      ? "Select an application from the list."
      : "No record selected.";
    selectedId = null;
  }
}

statusFilter.addEventListener("change", render);
reviewerFilter.addEventListener("change", render);
search.addEventListener("input", render);

counts();
render();

if (selectedId) {
  showDetail(applications[0]);
}

document.addEventListener("DOMContentLoaded", () => {
  const jobsData = {
    "job-1": {
      title: "Programme Officer – Inclusive Education",
      orgBackground:
        "TEN/MET is a national network of civil society organizations working to promote inclusive, equitable and quality education in Tanzania. We partner with members, government and communities to influence policy and practice.",
      description:
        "The Programme Officer will support the design, implementation and coordination of inclusive education projects, working closely with members, schools and local government stakeholders in selected regions.",
      requirements: [
        "Bachelor’s degree in Education, Social Sciences or related field.",
        "At least 3 years’ experience in programme implementation within the education or child rights sector.",
        "Practical knowledge of inclusive education and gender-responsive approaches.",
        "Strong facilitation, coordination and reporting skills."
      ],
      application:
        "Interested candidates should send a cover letter and detailed CV (with three referees) to recruitment@tenmet.or.tz, clearly indicating “Programme Officer – Inclusive Education” in the subject line."
    },
    "job-2": {
      title: "Communications & Advocacy Officer",
      orgBackground:
        "TEN/MET coordinates national advocacy on key education priorities, amplifying the voices of learners, teachers and civil society organizations across Tanzania.",
      description:
        "The Communications & Advocacy Officer will lead storytelling, digital campaigns and media engagement to support TEN/MET’s advocacy agenda and highlight member initiatives.",
      requirements: [
        "Degree in Communications, Journalism, Public Relations or related field.",
        "Minimum of 3 years’ experience in communications, media or advocacy roles.",
        "Excellent writing, editing and digital content skills.",
        "Experience managing social media platforms and engaging with media houses."
      ],
      application:
        "To apply, send your portfolio, cover letter and CV to recruitment@tenmet.or.tz with the subject line “Communications & Advocacy Officer”."
    },
    "job-3": {
      title: "Monitoring, Evaluation & Learning (MEL) Officer",
      orgBackground:
        "TEN/MET is committed to evidence-based advocacy and learning, generating data and insights from implementation to inform national education policy and practice.",
      description:
        "The MEL Officer will design and implement monitoring frameworks, tools and learning processes across TEN/MET projects, ensuring high-quality data, analysis and reporting.",
      requirements: [
        "Degree in Statistics, M&E, Development Studies or a related field.",
        "At least 3 years’ experience in monitoring and evaluation in NGOs or development projects.",
        "Strong skills in data collection, analysis and visualization.",
        "Experience with qualitative and quantitative methods."
      ],
      application:
        "Qualified candidates should submit a CV and cover letter describing their relevant experience to recruitment@tenmet.or.tz with the subject “MEL Officer Application”."
    }
  };

  const jobsListEl = document.getElementById("jobsList");
  const jobsContentEl = document.getElementById("jobsContent");
  const emptyStateEl = document.getElementById("jobsEmptyState");
  const detailEl = document.getElementById("jobsDetail");

  const titleEl = document.getElementById("jobTitle");
  const orgBgEl = document.getElementById("jobOrgBackground");
  const descEl = document.getElementById("jobDescription");
  const reqListEl = document.getElementById("jobRequirements");
  const appEl = document.getElementById("jobApplication");

  if (!jobsListEl) return;

  jobsListEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".job-item");
    if (!btn) return;

    const jobId = btn.dataset.jobId;
    const job = jobsData[jobId];
    if (!job) return;

    // Set active tab
    jobsListEl.querySelectorAll(".job-item").forEach((item) => {
      item.classList.toggle("active", item === btn);
    });

    // Fill details
    titleEl.textContent = job.title;
    orgBgEl.textContent = job.orgBackground;
    descEl.textContent = job.description;

    // Requirements
    reqListEl.innerHTML = "";
    job.requirements.forEach((req) => {
      const li = document.createElement("li");
      li.textContent = req;
      reqListEl.appendChild(li);
    });

    appEl.textContent = job.application;

    // Toggle views
    if (emptyStateEl) emptyStateEl.hidden = true;
    if (detailEl) detailEl.hidden = false;

    // Scroll top of details for long content
    jobsContentEl.scrollTop = 0;
  });

  // If you want to handle “no jobs” case:
  // if (Object.keys(jobsData).length === 0) { ... show only empty state ... }
});

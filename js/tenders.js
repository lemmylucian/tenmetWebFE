document.addEventListener("DOMContentLoaded", () => {
  const jobsData = {
    "job-1": {
      title: "Programme Officer – Inclusive Education",
      orgBackground:
        "TEN/MET is a national network of civil society organizations working to promote inclusive, equitable and quality education in Tanzania. We partner with members, government and communities to influence policy and practice.",
      description:
        "The consultant will develop a Communications Strategy and its Implementation Plan that reflects both TEN/MET’s broader mandate and the specific requirements of the Teachers Motivation project, including activities which focus on improving teacher motivation and retention using communications messages to highlight the contribution of teachers to improving the quality and relevance of learning for learners, to elevate respect for the profession, and to encourage the media to profile education stories and enhance their portrayal of the contribution teachers make to youth education and broader society.",
      requirements: [
        "A Master’s degree in Communications, Public Relations, Journalism, Development Communication, or a related field from a recognized institution.",
    "A minimum of seven (7) years of progressive professional experience in developing and implementing communications strategies for NGOs, civil society coalitions, education programmes, or advocacy initiatives.",
    "Proven experience in strategic digital communications, including social media, websites, online campaigns, media relations, public engagement, and advocacy messaging.",
    "Demonstrated experience in designing and delivering communications strategies for multi-stakeholder advocacy initiatives involving civil society organizations, education stakeholders, development partners, and government actors.",
    "Strong ability to translate complex education, policy, and development narratives into clear, compelling, and accessible messages for diverse audiences, including policymakers, communities, donors, and the media.",
    "Solid experience in social and behaviour change communication (SBCC), including the design of campaigns, Information, Education and Communication (IEC) materials, and community-facing communication tools.",
    "Excellent analytical, writing, facilitation, and presentation skills, with a strong orientation toward quality, clarity, and impact.",
    "Demonstrated creativity and innovation in previous communications work, including visual storytelling, branding, and multimedia content.",
    "Strong understanding of gender-responsive communication, ethical standards, child safeguarding principles, and child-safe reporting practices.",
    "A professional profile that combines strategic messaging expertise with a keen eye for visual design, branding, and audience-centered communication approaches."
      ],
      application:
        "All submissions must be submitted electronically in a single ZIP folder to recruitment@tenmet.or.tz with a copy to procurement@tenmet.or.tz, clearly indicating “Consultancy Development of TEN/MET Communications Strategy” in the subject line."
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

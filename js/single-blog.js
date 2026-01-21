document.addEventListener("DOMContentLoaded", () => {
  const latestPosts = [
    {
      title: "GAWE 2025: Strengthening Education Accountability in Tanzania",
      link: "#"
    },
    {
      title: "Community Voices Shape Education Planning in Katavi",
      link: "#"
    },
    {
      title: "Inclusive Education and Disability Rights Advocacy",
      link: "#"
    },
    {
      title: "Education Budget Tracking: What Citizens Need to Know",
      link: "#"
    },
    {
      title: "The Role of CSOs in Improving Learning Outcomes",
      link: "#"
    }
  ];

  const latestPostsList = document.getElementById("latest-posts");
  const searchInput = document.getElementById("search-bar");

  function renderPosts(posts) {
    latestPostsList.innerHTML = "";
    posts.forEach(post => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = post.link;
      a.textContent = post.title;
      li.appendChild(a);
      latestPostsList.appendChild(li);
    });
  }

  renderPosts(latestPosts);

  searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.toLowerCase();
    const filtered = latestPosts.filter(post =>
      post.title.toLowerCase().includes(keyword)
    );
    renderPosts(filtered);
  });
});

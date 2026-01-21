document.addEventListener("DOMContentLoaded", () => {
  // Example posts – replace or extend with your real posts
  const posts = [
    {
      id: 1,
      title: "Education campaign reaches marginalized communities",
      category: "Campaigns",
      date: "12 Dec 2025",
      image: "./news/news-01.png",
      excerpt:
        "TEN/MET members coordinated a nationwide education campaign to raise awareness on inclusive, quality education in remote areas."
    },
    {
      id: 2,
      title: "Stakeholders dialogue on curriculum reform",
      category: "Policy Dialogue",
      date: "28 Nov 2025",
      image: "./news/news-02.jpg",
      excerpt:
        "Civil society, government and development partners met in Dar es Salaam to reflect on curriculum reforms and learning outcomes."
    },
    {
      id: 3,
      title: "Teacher learning circles strengthen literacy practices",
      category: "Teacher Support",
      date: "10 Nov 2025",
      image: "./news/news-03.png",
      excerpt:
        "Learning circles are helping teachers exchange practices, reflect on classroom challenges and improve early grade literacy."
    },
    {
      id: 4,
      title: "Girls’ education clubs champion STEM in secondary schools",
      category: "Girls’ Education",
      date: "02 Nov 2025",
      image: "./news/news-04.jpeg",
      excerpt:
        "Clubs are inspiring girls to pursue STEM subjects while building leadership, confidence and peer support."
    },
    {
      id: 5,
      title: "Community dialogues promote inclusive education in rural districts",
      category: "Community Engagement",
      date: "22 Oct 2025",
      image: "./news/news-05.jpg",
      excerpt:
        "Parents, leaders and teachers are working together to break barriers for children with disabilities and out-of-school learners."
    },
    {
      id: 6,
      title: "Youth voices inform national education advocacy agenda",
      category: "Youth Engagement",
      date: "09 Oct 2025",
      image: "./news/news-06.png",
      excerpt:
        "Young people shared their experiences of school, transitions and skills, shaping key priorities for national advocacy."
    },
    // you can add more posts; pagination will adapt automatically
  ];

  const perPage = 9; // 3 rows x 3 columns
  let currentPage = 1;
  let filteredPosts = [...posts]; // start with all posts

  const gridEl = document.getElementById("blogGrid");
  const pageNumbersEl = document.getElementById("blogPageNumbers");
  const prevBtn = document.querySelector(".blog-page-prev");
  const nextBtn = document.querySelector(".blog-page-next");
  const searchInput = document.getElementById("blogSearchInput");
  const searchBtn = document.getElementById("blogSearchBtn");

  function renderPosts() {
    gridEl.innerHTML = "";

    const start = (currentPage - 1) * perPage;
    const end = start + perPage;
    const pageItems = filteredPosts.slice(start, end);

    if (pageItems.length === 0) {
      gridEl.innerHTML =
        "<p style='grid-column:1/-1; text-align:center; color:#455b52;'>No posts found for your search.</p>";
      return;
    }

    pageItems.forEach((post, index) => {
      const card = document.createElement("article");
      card.className = "blog-card";

      card.innerHTML = `
        <a href="blog-single.html" class="blog-card-link">
          <div class="blog-image-wrap">
            <img src="${post.image}" alt="${post.title}">
          </div>
          <div class="blog-body">
            <div class="blog-meta">
              <span>${post.category}</span>
              <span>${post.date}</span>
            </div>
            <h3 class="blog-heading">${post.title}</h3>
            <p class="blog-excerpt">${post.excerpt}</p>
            <span class="blog-readmore">Read more</span>
          </div>
        </a>
      `;

      gridEl.appendChild(card);

      // small delay to stagger "visible" animation
      setTimeout(() => {
        card.classList.add("visible");
      }, 60 * index);
    });
  }

  function renderPagination() {
    pageNumbersEl.innerHTML = "";

    const totalPages = Math.ceil(filteredPosts.length / perPage) || 1;

    // Clamp currentPage
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "blog-page-number";
      if (i === currentPage) btn.classList.add("active");
      btn.textContent = i;
      btn.addEventListener("click", () => {
        currentPage = i;
        renderPosts();
        renderPagination();
        window.scrollTo({ top: document.getElementById("blog-section").offsetTop - 100, behavior: "smooth" });
      });
      pageNumbersEl.appendChild(btn);
    }

    // prev/next state
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
  }

  function applySearch() {
    const term = searchInput.value.trim().toLowerCase();
    if (!term) {
      filteredPosts = [...posts];
    } else {
      filteredPosts = posts.filter((post) => {
        return (
          post.title.toLowerCase().includes(term) ||
          post.category.toLowerCase().includes(term) ||
          post.excerpt.toLowerCase().includes(term)
        );
      });
    }
    currentPage = 1;
    renderPosts();
    renderPagination();
  }

  // Events
  searchBtn.addEventListener("click", applySearch);
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      applySearch();
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderPosts();
      renderPagination();
      window.scrollTo({ top: document.getElementById("blog-section").offsetTop - 100, behavior: "smooth" });
    }
  });

  nextBtn.addEventListener("click", () => {
    const totalPages = Math.ceil(filteredPosts.length / perPage) || 1;
    if (currentPage < totalPages) {
      currentPage++;
      renderPosts();
      renderPagination();
      window.scrollTo({ top: document.getElementById("blog-section").offsetTop - 100, behavior: "smooth" });
    }
  });

  // Initial render
  renderPosts();
  renderPagination();
});

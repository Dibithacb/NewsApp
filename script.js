//https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=40cb2130845f41df97f2d31bf447ef0f
const newsapi_load =
  "https://newsapi.org/v2/top-headlines?country=us&apiKey=40cb2130845f41df97f2d31bf447ef0f";
let newsData = [];
let currentPage = 1;
let itemsPerPage = 6;
let totalPages = 1;
const newsCard = document.querySelector(".newsCard");
const business = document.getElementById("business");
const sports = document.getElementById("sports");
const loading = document.getElementById("loading");
const error_det = document.getElementById("error");
const searchField = document.getElementById("searchField");

document.querySelector(".navbar-nav").addEventListener("click", (e) => {
  if (e.target.tagName !== "A") {
    return;
  }
  e.preventDefault();
  //Remove active from all link
  document
    .querySelectorAll(".navbar-nav .nav-link")
    .forEach((link) => link.classList.remove("active"));
   //Add active to clicked 
  e.target.classList.add("active");
  const category = e.target.id;
  const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=40cb2130845f41df97f2d31bf447ef0f`;
  console.log(url);
  fetchData(url);
});

console.log(newsCard);
const fetchData = async (apiUrl) => {
  try {
    loading.classList.remove("d-none");
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new error("Api issue");
    }
    newsData = await response.json();
    //console.log(newsData.articles[0])
    currentPage = 1;
    displayNews(newsData);
    loading.classList.add("d-none");

    //console.log(newsData.articles[0].source.name)
  } catch (error) {
    error_det.classList.remove("d-none");
    loading.classList.add("d-none");
  }
};

function displayNews(News_Data) {
  const articles = News_Data.articles;

  //total pages
  totalPages = Math.ceil(articles.length / itemsPerPage);

  //calculate slice range
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  //slice 6 items for this page
  const pageItems = articles.slice(start, end);
  newsCard.innerHTML = "";
  console.log(News_Data);
  pageItems.forEach((news) => {
    //Use placeholder if news.urlToImage is null or empty
    const imageUrl =
      news.urlToImage || "https://via.placeholder.com/400x200?text=No+Image";
    //formatted date
    const publishedDate = new Date(news.publishedAt);
    const formattedDate =
      publishedDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short", // "Dec"
        day: "numeric",
      }) +
      " " +
      publishedDate.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
    const card = document.createElement("div");
    card.classList.add("col-sm-12", "col-md-6", "col-lg-4");

    card.innerHTML = `
          <div class="card shadow-lg">
            <div class="card-body">
              <img class="news_img" src=${imageUrl} alt="News Image" />
              <h2>${news.title ? news.title : ""}</h2>
              <p>${news.description ? news.description : ""}</p>
              <h5>${news.author ? news.author : ""}</h5>
              <p>${formattedDate}</p>
              <button class="btn btn-dark" onclick="window.open('${
                news.url
              }','_blank')">Read More</button>
            </div>
          </div>
        </div>`;
    newsCard.appendChild(card);
  });

  //update pagination
  updatePagination();
}

document.getElementById("search_Form").addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("test");
  const searchValue = searchField.value.trim();
  if (!searchValue) return;
  const filtered = newsData.articles.filter((one_news) => {
    return (
      one_news.title?.toLowerCase().includes(searchValue.toLowerCase()) ||
      one_news.description?.toLowerCase().includes(searchValue.toLowerCase()) ||
      one_news.author?.toLowerCase().includes(searchValue.toLowerCase())
    );
  });
  console.log(filtered);
  currentPage = 1;
  displayNews({ articles: filtered });
});

function updatePagination() {
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";
  //previous
  pagination.innerHTML += `<li class="page-item ${
    currentPage === 1 ? "disabled" : ""
  }">
    <a href="#" class="page-link" data-page="${currentPage - 1}">Previous</a>
    </li>`;
  //page numbers
  for (let i = 1; i <= totalPages; i++) {
    pagination.innerHTML += `<li class="page-item ${
      currentPage === i ? "active" : ""
    }">
      <a class="page-link" href="#" data-page="${i}">${i}</a></li>`;
  }

  //next
  pagination.innerHTML += `<li class="page-item ${
    currentPage === totalPages ? "disabled" : ""
  }">
    <a href="#" class="page-link" data-page="${currentPage + 1}">Next</a>
    </li>`;

  //Click listeners
  document.querySelectorAll("#pagination .page-link").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      //ignore click on disabled buttons
      if (btn.parentElement.classList.contains("disabled")) return;

      const page = Number(btn.dataset.page);
      if (page >= 1 && page <= totalPages) {
        currentPage = page;
        displayNews(newsData);
      }
    });
  });
}

fetchData(newsapi_load);

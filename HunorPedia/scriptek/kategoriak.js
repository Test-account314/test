document.addEventListener("DOMContentLoaded", () => {
    const bar = document.getElementById("filterBar");
    const cards = Array.from(document.querySelectorAll(".filmek > a"));

    const primaryCategories = [
        { id: "all", label: "Összes" },
        { id: "romance", label: "Romance" },
        { id: "drama", label: "Drama" },
        { id: "comedy", label: "Comedy" },
        { id: "slice-of-life", label: "Slice of Life" },
        { id: "sci-fi", label: "Sci-Fi" }
    ];

    const extraCategories = [
        { id: "school", label: "School" },
        { id: "supernatural", label: "Supernatural" },
        { id: "mystery", label: "Mystery" },
        { id: "psychological", label: "Psychological" },
        { id: "sports", label: "Sports" },
        { id: "adventure", label: "Adventure" },
        { id: "harem", label: "Harem" },
        { id: "ecchi", label: "Ecchi" },
        { id: "music", label: "Music" },
        { id: "thriller", label: "Thriller" },
        { id: "tragedy", label: "Tragedy" },
        { id: "fantasy", label: "Fantasy" },
        { id: "coming-of-age", label: "Coming of Age" },
        { id: "action", label: "Action" },
        { id: "horror", label: "Horror" },
        { id: "vampire", label: "Vampire" },
        { id: "cgdct", label: "CGDCT" },
        { id: "cyberpunk", label: "Cyberpunk" },
        { id: "showbiz", label: "Showbiz" },
        { id: "revenge", label: "Revenge" },
        { id: "gaming", label: "Gaming" },
        { id: "college", label: "College" },
        { id: "dark", label: "Dark" },
        { id: "shounen", label: "Shounen" }
    ];

    const allButtons = [];

    function filterCards(category) {
        cards.forEach((card) => {
            if (category === "all") {
                card.style.display = "";
                return;
            }
            const genres = (card.dataset.genres || "").split(/\s+/).filter(Boolean);
            card.style.display = genres.includes(category) ? "" : "none";
        });
    }

    function createBtn(cat, isActive = false) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = isActive ? "gomb active" : "gomb";
        btn.dataset.category = cat.id;
        btn.textContent = cat.label;

        btn.addEventListener("click", () => {
            allButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            filterCards(cat.id);
            moreMenu.classList.remove("open");
        });

        allButtons.push(btn);
        return btn;
    }

    primaryCategories.forEach((cat, i) => bar.appendChild(createBtn(cat, i === 0)));

    const moreWrap = document.createElement("div");
    moreWrap.className = "more-wrap";

    const moreBtn = document.createElement("button");
    moreBtn.type = "button";
    moreBtn.className = "gomb";
    moreBtn.textContent = "Több ▾";

    const moreMenu = document.createElement("div");
    moreMenu.className = "more-menu";
    extraCategories.forEach((cat) => moreMenu.appendChild(createBtn(cat)));

    moreBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        moreMenu.classList.toggle("open");
    });

    document.addEventListener("click", () => moreMenu.classList.remove("open"));

    moreWrap.append(moreBtn, moreMenu);
    bar.appendChild(moreWrap);
});
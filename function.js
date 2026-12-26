
const papers = [
    document.getElementById("p1"),
    document.getElementById("p2"),
    document.getElementById("p3"),
    document.getElementById("p4"),
    document.getElementById("p5")
];

let currentPage = 0;

function updateBook() {
    papers.forEach((paper, index) => {
        if (index < currentPage) {
            paper.classList.add("flipped");
            paper.style.zIndex = index + 1;
        } else {
            paper.classList.remove("flipped");
            paper.style.zIndex = papers.length - index;
        }
    });

    document.getElementById("pageNumber").textContent =
        currentPage === 0
        ? "Cover"
        : currentPage === papers.length
        ? "Finished"
        : "Page " + currentPage;

    document.getElementById("prev").disabled =
        currentPage === 0;

    document.getElementById("next").disabled =
        currentPage === papers.length;
}

function startBook() {
    if (currentPage === 0) {
        nextPage();
    }
}

function nextPage() {
    if (currentPage < papers.length) {
        currentPage++;
        updateBook();
    }
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        updateBook();
    }
}

function restartBook() {
    currentPage = 0;
    updateBook();
}

function toggleMusic() {
    const music = document.getElementById("music");

    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

updateBook();

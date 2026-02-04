const mark = document.querySelector(".mark");
const num = document.querySelector(".num");

mark.addEventListener("click", () => {
    document.querySelectorAll(".unread").forEach((unread) => {
        unread.classList.remove("unread");
    });

    num.remove();
});

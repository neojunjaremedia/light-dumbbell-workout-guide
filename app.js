const VIDEO_ID = "BKTtJk9-3x0";

const exercises = [
  { name: "Dumbbell Skull Crushers", start: 121, end: 134 },
  { name: "Dumbbell Stiff-Legged Deadlifts", start: 138, end: 164 },
  { name: "Dumbbell Upright Rows", start: 255, end: 281 },
  { name: "Dumbbell Split Squats", start: 281, end: 300 },
  { name: "Standing Dumbbell Curls", start: 377, end: 405 },
  { name: "Dumbbell Front Squats", start: 405, end: 449 },
  { name: "Two-Arm Dumbbell Pullovers", start: 526, end: 564 },
  { name: "Dumbbell Chest Flies", start: 568, end: 599 },
  { name: "Push-Ups", start: 686, end: 709 },
  { name: "Dumbbell Bent-Over Rows to the Hips", start: 713, end: 744 },
];

const list = document.querySelector("#exercise-list");

exercises.forEach((exercise, index) => {
  const article = document.createElement("article");
  article.className = "exercise";
  article.innerHTML = `
    <div class="exercise-heading">
      <span class="number">${String(index + 1).padStart(2, "0")}</span>
      <h2>${exercise.name}</h2>
    </div>
    <div class="video-shell"
      data-start="${exercise.start}"
      data-end="${exercise.end}"
      aria-label="${exercise.name} video loop">
      <div class="placeholder">Loading exercise loop…</div>
    </div>
  `;
  list.appendChild(article);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    const shell = entry.target;
    const { start, end } = shell.dataset;
    const iframe = document.createElement("iframe");
    const params = new URLSearchParams({
      autoplay: "1",
      mute: "1",
      controls: "1",
      modestbranding: "1",
      playsinline: "1",
      rel: "0",
      loop: "1",
      playlist: VIDEO_ID,
      start,
      end,
    });

    iframe.src = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?${params}`;
    iframe.title = shell.getAttribute("aria-label");
    iframe.allow = "autoplay; encrypted-media; picture-in-picture";
    iframe.loading = "lazy";
    shell.replaceChildren(iframe);
    observer.unobserve(shell);
  });
}, {
  rootMargin: "280px 0px",
});

document.querySelectorAll(".video-shell").forEach((shell) => observer.observe(shell));

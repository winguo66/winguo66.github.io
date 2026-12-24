// Plays the chosen episode inside the page. See _includes/video_series.liquid.
// Without JavaScript the list still works: every row is a normal link to Bilibili.
document.querySelectorAll(".video-series").forEach((series) => {
  const player = series.querySelector(".vs-player");
  const partBar = series.querySelector(".vs-parts");
  const rows = [...series.querySelectorAll(".vs-list a")];

  const mark = (items, current) =>
    items.forEach((item) => {
      if (item === current) item.setAttribute("aria-current", "true");
      else item.removeAttribute("aria-current");
    });

  // Bilibili's embedded player shows a single part, so long videos get one button per part.
  const showParts = (row, part) => {
    const count = Number(row.dataset.parts || 1);
    partBar.hidden = count < 2;
    const buttons = Array.from({ length: count }, (_, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = `P${index + 1}`;
      button.dataset.bvid = row.dataset.bvid;
      button.dataset.part = index + 1;
      return button;
    });
    mark(buttons, buttons[part - 1]);
    partBar.replaceChildren(...buttons);
  };

  const play = (id, part) => {
    const row = rows.find((item) => item.dataset.bvid === id);
    const frame = document.createElement("iframe");
    // Same address as Bilibili's own embed code (Share > Embed code); autoplay because the visitor just pressed play.
    // aid and cid are required on phones: without them the mobile player asks Bilibili's API for them, is refused
    // (HTTP 412) and plays an "unable to play" clip instead.
    const cid = (row.dataset.cids || "").split(",")[part - 1];
    const numbers = row.dataset.aid && cid ? `&aid=${row.dataset.aid}&cid=${cid}` : "";
    frame.src = `https://player.bilibili.com/player.html?isOutside=true&bvid=${id}${numbers}&p=${part}&autoplay=1`;
    frame.title = row.querySelector(".vs-title").textContent;
    frame.allow = "autoplay; fullscreen";
    frame.allowFullscreen = true;
    frame.setAttribute("scrolling", "no");
    player.replaceChildren(frame);
    mark(rows, row);
    showParts(row, part);
  };

  const first = rows.find((row) => row.hasAttribute("aria-current"));
  if (first) showParts(first, 1);

  series.addEventListener("click", (event) => {
    const target = event.target.closest("[data-bvid]");
    // Let people open an episode in a new tab the usual way.
    if (!target || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    play(target.dataset.bvid, Number(target.dataset.part || 1));
    player.scrollIntoView({ block: "nearest" });
  });
});

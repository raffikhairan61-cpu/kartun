const videos = [
  {
    title: "Tom & Jerry Classic",
    thumbnail: "https://img.youtube.com/vi/t0Q2otsqC4I/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=t0Q2otsqC4I"
  },
  {
    title: "Naruto Kecil Episode Awal",
    thumbnail: "https://img.youtube.com/vi/-G9BqkgZXRA/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=-G9BqkgZXRA"
  },
  {
    title: "Scooby Doo Misteri",
    thumbnail: "https://img.youtube.com/vi/3Fzi4lBzqIg/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=3Fzi4lBzqIg"
  },
  {
    title: "Pokemon Episode Awal",
    thumbnail: "https://img.youtube.com/vi/rg6CiPI6h2g/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=rg6CiPI6h2g"
  },
  {
    title: "Oscar's Oasis - January COMPILATION",
    thumbnail: "https://i.pinimg.com/1200x/c4/e8/64/c4e8643ea449d2e8ecc83b893ef5a69c.jpg",
    url: "https://youtu.be/KUXjXW7PtC0?si=eMaV-0otD19fufm6"
  },
  {
    title: "Jungle Beat - Munki and Trunk Trailer",
    thumbnail: "https://i.pinimg.com/1200x/ea/dc/fc/eadcfc6c54fbba473e1eaeb1619f83b3.jpg",
    url: "https://youtu.be/YLwAERe2lRw?si=zvxnAEvt0Pk4RGmj"
  },
  {
    title: "SpongeBob Episode Seru",
    thumbnail: "https://i.pinimg.com/736x/c7/5d/d9/c75dd9ffac21cd9eb87270867d526d06.jpg",
    url: "https://youtu.be/hm-6Hg69v_o?si=t5bWn4RVMhsrt0tg"
  },
  {
    title: "Upin & Ipin Lucu",
    thumbnail: "https://i.pinimg.com/736x/0b/3c/f9/0b3cf98b29b0039d52acec3671de7a8c.jpg",
    url: "https://youtu.be/zMejDfSDHmY?si=BXWNmUPYYg3x_vmN"
  }
];

const container = document.getElementById("videoList");

videos.forEach(video => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${video.thumbnail}" class="thumbnail">
    <div class="content">
      <div class="title">${video.title}</div>
      <a href="${video.url}" target="_blank" class="btn">▶ Tonton</a>
    </div>
  `;

  container.appendChild(card);
});
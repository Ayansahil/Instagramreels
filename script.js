let reels = [
  {
    username: "travelwithadi",
    likeCount: 12840,
    isLiked: false,
    commentCount: 342,
    caption: "Sunset vibes in Bali 🌅✨",
    video: "./reels/video1.mp4",
    userprofile: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    shareCount: 520,
    isFollowed: false,
  },
  {
    username: "fit_rhea",
    likeCount: 45210,
    isLiked: true,
    commentCount: 890,
    caption: "Leg day hits different🔥🏋️‍♀️",
    video: "./reels/video2.mp4",
    userprofile: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
    shareCount: 1200,
    isFollowed: true,
  },
  {
    username: "chef_kabir",
    likeCount: 7800,
    isLiked: false,
    commentCount: 210,
    caption: "Homemade pasta tastes better 😍🍝",
    video: "./reels/video3.mp4",
    userprofile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    shareCount: 330,
    isFollowed: true,
  },
  {
    username: "dailytechupdates",
    likeCount: 152300,
    isLiked: true,
    commentCount: 2300,
    caption: "New iPhone features explained in 30 sec! 📱⚡",
    video: "./reels/video4.mp4",
    userprofile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    shareCount: 5400,
    isFollowed: false,
  },
  {
    username: "laughwithrahul",
    likeCount: 94200,
    isLiked: false,
    commentCount: 1900,
    caption: "POV: When your mom sees electricity bill 😂⚡",
    video: "./reels/video5.mp4",
    userprofile: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    shareCount: 2100,
    isFollowed: true,
  },
  {
    username: "fashionbyriya",
    likeCount: 38100,
    isLiked: true,
    commentCount: 670,
    caption: "Winter outfit inspo ❄️🧥✨",
    video: "./reels/video6.mp4",
    userprofile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    shareCount: 980,
    isFollowed: false,
  },
  {
    username: "codingwithvivek",
    likeCount: 11500,
    isLiked: false,
    commentCount: 310,
    caption: "How I learned JavaScript in 60 days 👨‍💻💡",
    video: "./reels/video7.mp4",
    userprofile: "https://images.unsplash.com/photo-1599566150163-29194dcaad36",
    shareCount: 450,
    isFollowed: true,
  },
  {
    username: "petlove_aaru",
    likeCount: 78400,
    isLiked: false,
    commentCount: 1500,
    caption: "Dogs > Humans 🐶❤️",
    video: "./reels/video8.mp4",
    userprofile:
      "https://plus.unsplash.com/premium_photo-1669850858893-068d0a6bf144?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shareCount: 1800,
    isFollowed: true,
  },
  {
    username: "musicbyananya",
    likeCount: 25100,
    isLiked: false,
    commentCount: 580,
    caption: "Quick guitar cover 🎸✨",
    video: "./reels/video9.mp4",
    userprofile: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    shareCount: 710,
    isFollowed: false,
  },
  {
    username: "streetfoodbites",
    likeCount: 102300,
    isLiked: true,
    commentCount: 2600,
    caption: "Delhi chole bhature supremacy 🤤🔥",
    video: "./reels/video10.mp4",
    userprofile: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7",
    shareCount: 3200,
    isFollowed: true,
  },
];

// 1) HTML
let sum = "";

reels.forEach(function (elem) {
  sum += `
    <div class="reel">
      <video autoplay loop muted src="${elem.video}"></video>

      <div class="bottom">
        <div class="user">
          <img src="${elem.userprofile}" alt="" />
          <h4>${elem.username}</h4>
          <button>${elem.isFollowed ? "Unfollow" : "Follow"}</button>
        </div>
        <h3>${elem.caption}</h3>
      </div>

      <div class="right">
        <div class="like">
          <h4 class="like-icon icon">
       ${
         elem.isLiked
           ? '<i class="love ri-heart-3-fill"></i>'
           : '<i class="ri-heart-3-line"></i>'
       }   
          </h4>
          <h6>${elem.likeCount}</h6>
        </div>
        <div class="comment">
          <h4 class="comment-icon icon">
            <i class="ri-chat-3-line"></i>
          </h4>
          <h6>${elem.commentCount}</h6>
        </div>
        <div class="share">
          <h4 class="share-icon icon">
            <i class="ri-share-forward-line"></i>
          </h4>
          <h6>${elem.shareCount}</h6>
        </div>
        <div class="menu">
          <h4 class="menu-icon icon">
            <i class="ri-more-2-line"></i>
          </h4>
        </div>
      </div>
    </div>
  `;
});

let allReels = document.querySelector(".all-reels");
allReels.innerHTML = sum;

// 2) Ab videos select kari (innerHTML ke baad)
let videos = document.querySelectorAll(".reel video");

// sabko muted autoplay
videos.forEach((v) => {
  v.muted = true;
  v.loop = true;
  v.autoplay = true;
  v.play(); // muted autoplay allowed.
});

// jis reel ka audio ON hai (sirf ek)
let soundOnVideo = null;

// Scroll: sirf play / pause
let options = {
  root: null,
  rootMargin: "-40% 0px -40% 0px",
  threshold: 0.1,
};

let observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const video = entry.target;

    if (entry.isIntersecting) {
      // viewport me aayi -> play
      const p = video.play(); // kabhi‑kabhi pause ke saath race condition se warning aati hai.
      if (p !== undefined) {
        p.catch(() => {}); // warning ko ignore karne ke liye
      }
    } else {
      // bahar gayi -> pause
      video.pause();
      // sound status jaisa hai waisa rehne do, sirf play/pause.
    }
  });
}, options);

videos.forEach((video) => observer.observe(video));

// Click: sound control

videos.forEach(function (video) {
  video.addEventListener("click", function () {
    const isUnmuted = !video.muted;

    if (isUnmuted) {
      // yahi current sound wali reel hai -> ab OFF
      video.muted = true;
      video.volume = 0;
      soundOnVideo = null;
    } else {
      // sabka sound band
      videos.forEach((v) => {
        v.muted = true;
        v.volume = 0;
      });

      // sirf is reel ka sound ON
      video.muted = false;
      video.volume = 1;
      video.play(); // user gesture, isliye audio allowed.
      soundOnVideo = video;
    }
  });
});

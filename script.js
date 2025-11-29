let reels = [
  {
    username: "travelwithadi",
    likeCount: 12840,
    isLiked: false,
    commentCount: 342,
    caption: "Just your friendly neighborhood Spiderman... ❤️🕷️🕸️",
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
    caption: "I have to give your chicken back 🐔😂",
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
    caption: "Send me location. Alhamdulillah 🦅💪",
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
    caption: "Welcome to the Upside Down 🔦👾",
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
    caption: "The beginning is the end 🌀⏰",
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
    caption: "I'm flying, Jack! 🚢💔",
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
    caption: "Always. ⚡🦌",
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
    caption: "Which would be worse? 🏝️🧠",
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
    caption: "Ronaldo's best goal ever! ⚽🔥",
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
    caption: "The Sword of Allah ⚔️🔥",
    video: "./reels/video10.mp4",
    userprofile: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7",
    shareCount: 3200,
    isFollowed: true,
  },
];

let allReels = document.querySelector(".all-reels");

function addData() {
  let sum = "";
  reels.forEach(function (elem, idx) {
    sum += `
    <div class="reel">
      <video autoplay loop muted src="${elem.video}"></video>

      <div class="bottom">
        <div class="user">
          <img src="${elem.userprofile}" alt="" />
          <h4>${elem.username}</h4>
          <button class="follow" data-index="${idx}">${
      elem.isFollowed ? "Unfollow" : "Follow"
    }</button>
        </div>
        <h3>${elem.caption}</h3>
      </div>

      <div class="right">
        <div class="like" data-index="${idx}">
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

  allReels.innerHTML = sum;
}

addData();

// like / dislike and follow/unfollow - OPTIMIZED (No re-render)
allReels.addEventListener("click", function (dets) {
  // LIKE FUNCTIONALITY
  const likeDiv = dets.target.closest(".like");

  if (likeDiv) {
    const idx = likeDiv.dataset.index;
    if (idx === undefined || !reels[idx]) return;

    // Toggle like in data
    if (!reels[idx].isLiked) {
      reels[idx].likeCount++;
      reels[idx].isLiked = true;
    } else {
      reels[idx].likeCount--;
      reels[idx].isLiked = false;
    }

    // Sirf icon aur count update karo
    const likeIcon = likeDiv.querySelector(".like-icon i");
    const likeCountDisplay = likeDiv.querySelector("h6");

    if (reels[idx].isLiked) {
      likeIcon.className = "love ri-heart-3-fill";
    } else {
      likeIcon.className = "ri-heart-3-line";
    }

    likeCountDisplay.textContent = reels[idx].likeCount;
    return;
  }

  // FOLLOW/UNFOLLOW FUNCTIONALITY
  const followBtn = dets.target.closest(".follow");

  if (followBtn) {
    const idx = followBtn.dataset.index;
    if (idx === undefined || !reels[idx]) return;

    // Toggle follow in data
    reels[idx].isFollowed = !reels[idx].isFollowed;

    // Sirf button text update karo
    followBtn.textContent = reels[idx].isFollowed ? "Unfollow" : "Follow";
  }
});

// 2) Ab videos select kari (innerHTML ke baad)
let videos = document.querySelectorAll(".reel video");

// sabko muted autoplay
videos.forEach(function (v) {
  v.muted = true;
  v.loop = true;
  v.autoplay = true;
  v.play();
});

// jis reel ka audio ON hai (sirf ek)
let soundOnVideo = null;

// Scroll: sirf play / pause
let options = {
  root: null,
  rootMargin: "-40% 0px -40% 0px",
  threshold: 0.1,
};

let observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    const video = entry.target;

    if (entry.isIntersecting) {
      const p = video.play();
      if (p !== undefined) {
        p.catch(function () {});
      }
    } else {
      video.pause();
    }
  });
}, options);

videos.forEach(function (video) {
  observer.observe(video);
});

// Click: sound control
videos.forEach(function (video) {
  video.addEventListener("click", function () {
    const isUnmuted = !video.muted;

    if (isUnmuted) {
      video.muted = true;
      video.volume = 0;
      soundOnVideo = null;
    } else {
      videos.forEach(function (v) {
        v.muted = true;
        v.volume = 0;
      });

      video.muted = false;
      video.volume = 1;
      video.play();
      soundOnVideo = video;
    }
  });
});



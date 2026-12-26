// 1. NEW YEAR 2027 TARGET (Jan 1, 2027 00:00:00 IST = Dec 31, 2026 18:30:00 UTC)
const isoTarget = Date.parse("2027-01-01T00:00:00+05:30");
const targetTime = Number.isNaN(isoTarget)
  ? Date.UTC(2026, 11, 31, 18, 30, 0)
  : isoTarget;

// 2. CHOSEN PHOTO PATHS, VIDEOS, SONGS, LETTERS, MOMENT CARDS & SORRY VIDEO
const pageConfig = {
  bgPhoto: "photos/1.jpg",
  polaroids: [
    "photos/2.jpg",
    "photos/3.jpg",
    "photos/4.jpg",
    "photos/5.jpg"
  ],
  caption: "DUGGU-MUGGU",
  subline: "TO MY PYAARA SA BACCHA",

  // Songs list ("CLICK HERE!" / Preview dabane par silently loop hoga)
  songs: [
    "songs/song1.mp3", // Humsafar
    "songs/song2.mp3",
    "songs/song3.mp3"
  ],

  // Section 2 side scrolling photos (top to bottom)
  leftStripPhotos: [
    "photos/1.jpg",
    "photos/2.jpg",
    "photos/3.jpg",
    "photos/4.jpg",
    "photos/5.jpg"
  ],
  rightStripPhotos: [
    "photos/5.jpg",
    "photos/4.jpg",
    "photos/3.jpg",
    "photos/2.jpg",
    "photos/1.jpg"
  ],

  // Section 3 side scrolling videos (bottom to top)
  leftStripVideos: [
    "videos/clip1.mp4",
    "videos/clip2.mp4",
    "videos/clip3.mp4"
  ],
  rightStripVideos: [
    "videos/clip3.mp4",
    "videos/clip2.mp4",
    "videos/clip1.mp4"
  ],

  // Next section intro
  nextHeading: "Our Next Chapter — 2027",
  nextText: "Screen ke paar bhi har din tumhare saath special lagta hai. Welcome to 2027!",

  // Clickable moment cards ("mediaType" mein "image" ya "video" likh sakte ho)
  momentCards: [
    {
      icon: "💍",
      tag: "Core Memory",
      title: "When You Say Yes to My Proposal",
      preview: "Wo ek pal jab poori duniya ruk gayi thi...",
      mediaType: "image",
      mediaSrc: "photos/6.jpg",
      fullText:
        "Soo Helloo 😅 uhh pheli baar bna rha hu to thoda dekh lena 👉🏻👈🏻\n" +
        "Haa to baat h uss time ki when you accept my proposal 😝😝💗 mtlb ki haa mujhe pta tha kahi na kahi ki ho to jayega accept 😏😏 pr kab ye nahi to thoda dar bhi tha😭ki nahi hua to...\n\n" +
        "Lekinnn lekin tumne kr liyaa aaj bhi yaad h jiyaaa wo raat 😭 or puri zindagi rahegi 😌\n\n" +
        "Me to samjha hi nahi tha wallpaper se 🤡 wo to tum esi ho ki mujhe judge nahi krti ki iss baat pr ki mere ye sab cheezen palle nahi padhti 😭 🙏🏻 \n" +
        "Pr yrrr jab tumne video call pr kha ki haa bola jab tumne tab mere shakal pr to kuch esa expression nahi tha kyunki me sach btaunn to me process nahi kr paya tha 😭 mtlb pheli baar tha meraa haa mtlb tumhara bhi but me zyada pagal hu to meri Sunni jayegi 🤡 \n\n" +
        "Andar se jo me kushhh tha bta nahi sakta aaj bhi uss raat ko yaad krke hasta rehta hu 😝 ki uss raat hi tum mere jhaanse me fass gyi hahahah 😈😈\n\n" +
        "Koi nahi mil rhi Maggie,ramen ghar ka khana khao😈😈 wo to mene phasane ke liye bola tha tumhe😈\n\n" +
        "Hafte me ek baar Chalo thike werna tum maarogi mujhe 😭🥲 wese mujhe usme bhi problem h nahi pit lunga mee too tumhare softy softy hathon se😝😝\n\n" +
        "Haa to kha tha me tumhare haa bolne ke baad me to pagal ho gyaa tha mene or didi ne khaii icee cream😋 kushi ka moka tha yrr kuch meetha to banta tha 😝\n\n" +
        "Or didi ke phone pr wo msg dekh ke ki mujhe room pr jaldi bhej dena I was like Ohooo 😝😝😝 ye to full patni mode on kr liya apne 😝💗 or fir uss din nahi tehle hum ice cream khake room pr aagya or kon hi tehlega bhaii itni sundar gf.(Biwi) Intezaar kr rhi ho to,😋😋😋feeling to esi aa rhi thi jese biwi suhagraat pr intezar krti hena pati ka😝😭 koi nahi wo moment bhi aayegaa januuu😚😚😚\n\n" +
        "Or fir humne baat kri 4 bje tak kya hii to mzaa aya,😋\n" +
        "Pr pta h me room pr jate jate soch to rha tha girlfriend se baat kya krni hoti h 😭mtlb baat to hum wese bhi krte hi the to mene ki ab kya special hogaa😭 prr special huaaa 😝😝 ab to hum kesi bhi baaten kr lete hen😋😋 haa mtlb tum nahi krti pr me to kr hi letaa huu 😁😁 \n\n" +
        "Phele pyaar wagera ki reel bs me hi bhejta ta tha. Pr jab tumne bhejna chaalu kra🤌🏻🤌🏻🤌🏻😌 kitna accha lga tha mujhee ya kitna accha lagta h mujhee😚😌 bta nahi sakta\n\n" +
        "Jab mene tumhari lover side dekhi I was like ooo myyyy goddd 😝ye ladki to full lattuuu h mere peee 😝😝😸(mere se zyada nahi 😼)\n\n" +
        "Pheli baar kisi ladki ke liye itne efforts kre the worth it nikleee 😝😝 orr bhi krne bakki h abhi too😌😌😚\n\n" +
        "Ab to puri zindagi tumahre sang rehne ko milegaa ohoooo😝😝😝😸😸😸💗💗💗😚."
    },
    {
      icon: "😘",
      tag: "Sweetest Moment",
      title: "My First Puchhii",
      preview: "Uss din ki smile aaj tak yaad hai.",
      mediaType: "image",
      mediaSrc: "photos/7.jpg",
      fullText:
        "Haa to yee baat h merii pheli puchhi kii uhh kitni sharam aa rhi thi mujhee😭😭😭😭 \n" +
        "Tumse to mangli pr khud dene me esi ki tesi ho gyiii 🥲\n" +
        "Ab too khair I am comfortable with you 🤡 Kuch bhi bol deta huuu puuchi bhi de deta huu \n" +
        "But starting mee to bhaiyaa 😭😭🤌🏻 kitni phat ti thi merii khud ki hi jiyaa ko puchhi dene me phat rhi h meri🥲🤡\n" +
        "Me kese tumhare sath zabardasti wo harkaten krunga 😭meri to isme hi phat jaa rhi h🫠\n" +
        "Pr koii naa ab too 😼😼😼 kuch bhi kr sakta huuux😼😼 kyaa kr logii haa maar lenaa pit lungaa pr wo sab to krunga 😋😋😋\n\n" +
        "Pr yrr kisi ki khud ki bandi ko pucchi dene me kese phat sakti h🤡 or bhaiii shabb jiss raat tumne haa bola tha mera kya sawaal tha me puchhi wali emoji bhej sakta huu🤡🤡🥲 mtlb heinnnn jiiii 😭😭 me apni wali se ye sawal kyun puch rha hu 😭 pr chalo \n" +
        "Thikee h yrr consent is very important 😌😌 \n\n" +
        "Pr ab umeed mat krnaa 😼😼😼 ab to hahahha😈😈😈 me khaa jaunga tumhe without any consent (juth bol rha hu🤡)\n" +
        "Ab to meri hoo tumhe nahi kahunga to or kisse khaungaaa😈😈(puch ke khaunga tension mat lena 🥲)\n\n" +
        "Pr yrrr jesa feel mujhe pheli baar tumne puchhi bheji thi tab huaa tha wesa hi har baar hota h😝😝😝\n" +
        "Itni sundar ladkiii ho ek to upr se meriii hooo ooo myyyy godddd or puchhiii bhi detiii hooo 😝😝haye daiya maar dalaaa😋😋😝😝😚😚😚"
    },
    {
      icon: "✨",
      tag: "From The Heart",
      title: "Things I Can't Explain",
      preview: "Kuch baatein words se zyada feel hoti hain.",
      mediaType: "image",
      mediaSrc: "photos/8.jpg",
      fullText:
        "When you treat me like a babyyyy😋😋\n\n" +
        "When you show me your jealous sidee😸😸\n\n" +
        "When youuu give me reassurance \n\n" +
        "When you tell me your only minee 😌😚and I am yours\n\n" +
        "When you tie your hair in front of mee🤌🏻🤌🏻🤌🏻\n\n" +
        "When you give me puchhi 😚😚\n\n" +
        "When you tell me everything about your day without asking 😸😸 like a babyyyy is telling what happen  today  awwiii mera chotuu saa bacchaa ho tum 😚😚😚\n\n" +
        "When you sleep on a video call kitniii cutee lagti honaa jiss din mere paas soogi uss din to tumhe dekhte dekhte thakunga nahi me puri raat 😸😸\n\n" +
        "When you scold me 😭😭 i mean cute lagti ho 😚😭 or lagta haa bhai tum nahi datogi to kon dategaa chlao mere pr hukumat bhaiii tumhara hi to huuu😌😌😚😚😚\n\n" +
        "Jab mujhse problem share krti ho I feel like ki me tumhari safe place like sachh mee 😌😌😌 esa hi to bnna h mujhe tumhare liye jhan tum sab kuch bol sako bina sochee 😚😚😚 \n\n" +
        "Or gussa bhi ata h jab tum kehti ho kharch mat kro itna are kyun haa tumhare liye thoda bhaut to kr sakta hu me me wese bhi esa kuch highfigh to bhejta nahi hu 🤡🫠 pr tumhe tabhi dikkat hoti rehti h itne mn se bhejta hu me. 😑 \n\n" +
        "When you say that me seekh lungi aap ke liye bnana \n" +
        "Ohiioiii meraaa ladduuuu mere liyee seekhogi tumm haa 😭😭😌😌mera pyara sa bacchaa 😚😚 \n\n" +
        "When you get upset jab me Ghar jata hu kyunki utna time nahi de pata fir like itna pyaar krti ho mere see 🤭🤭 🙈😚😚 ek baar mil jao fir kabhi na jaun😌\n\n" +
        "When you tell me ki me tumhare sapne me aya tha pagal ho jata hu me 😭😝😝me apke sapne mee ata huu hmm hmm😝😝 \n\n" +
        "Or bhi bhaut cheezen hen jo ki jab experience kraunga wo bhi can't explain wali category me ayegi 😭 jese ki tumhe in real dekhunga jab 🤌🏻🤌🏻🤌🏻 tumhee pyaar krunga 😋 bahut sara in real 😌😌 tumhe puchi dungaaa tumhari goddi me soungaa 😌🤌🏻 ik ye sab bhi me kabhi explain nahi kr paunga kyunki ye h hi itni acchi cheezen 😚😚🙈🤭 jab hum ek dusre se chipak ke soyengeee kyaaa dinn. Hongee woooo sath rahenge 😚😚😚😚🤌🏻🤌🏻🤌🏻"
    }
  ],

  // Envelope letter modal (Section 2)
  letterBgPhoto: "photos/1.jpg",
  letterTitle: "To My Pyaara Sa Baccha,",
  letterBody:
    "Happy New Year 2027!\n\n" +
    "Thank you for making every ordinary day feel special 💕😚❤️💕😚❤️❤️😚💕😚.\n\n" +
    "Made a little something for you! It's my first time creating a website, so it's not perfect, but I really hope you like it 😚😚😚😚😚😚😚😚💕💕💕❤️❤️❤️❤️❤️❤️",
  letterSignoff: "Always yours ❤️",

  // Long letter (Section 3)
  longLetterHeading: "Everything I Want You To Know...",
  longLetterBody:
    "My pyaara sa baccha,\n\n" +
    "To me tumse bs itna kehna chahta hu ki bhale hi aaj tak hum mile nahi h humne aaj tak ek dusre ka hath nahi pakda kabhi sath nahi ghume pr fir bhii har pal chahe me kush hu ya gussa ya udaas mujhe bs tum chayiyo or koi nahi\n\n" +
    "kaash me tumhare paas hota kaash hum hatho me hath daal ke asmaan me dekh ke ek dusree ko happy new year bol paate pr thike good things takes time to happen(pta nahi kitna)\n\n" +
    "tum meri wo dost jo kabhi sath nahi chhodta,tum meri wo mummy ho jo daant ti h pr khayal rakhti h,tum mere liye wo apni ho jo mujhe kabhi judge nahi krti or hamesha mera sath deti ho\n" +
    "tum mere liye wo sab kuch ho jisse me kabhi khona nahi chahta tum meri wo chhoti si bacchi ho jisse me apna sara pyaar dena chahta hu jitna me de sakun tum mere liye mera sa kuch ho jiyuu.\n\n" +
    "Mummy ne ek baar mujhse kha tha ki jab teri bacchi hogi tab dekhung tujhe kitni tension hogi or haa ab unka kha sach lagta h jabhi tumhare pet me dard hota h ya sir me ya koi bhi pareshani tab mujhe realise hota h mummy sahi kehti h tension to bhaut hoti ho jese hi ghadi ki sui 3:15 se upr jaati h tab esa lagta h ki kaash me whan hota kaash mujhe pta hota tum kha ho kesi ho ghar kyun nahi phaunchi pr me kuch nahi kr pata bss bethe bethe intezaar krne ke alawa...\n\n" +
    "lekinnn ek din jab humari shaadi ho jayegi tab meri adhi chinta khatam ho jayegi mere mn me se tumhare jane ka dar khatam ho jayega ,tumhare sath har jgah jaa paunga tumhe jee bhar ke nihar paunga tumhara utna dhyaan rakh paunga jitna shayad kabhi koi na rakh paye tumhe wo sara pyaar de paunga jo tum deserve krti ho or wo har cheez jo mere bss me hogi wo sab kr paunga\n\n" +
    "Mujhe nahi pta me kab mere har future plan me tumhe lane lga ,mujhe nahi pta me kab kisi ke liye raat raat bhar jagne lga, mujhe nahi pta me kab tumhare naam ke aage mera lgane lga and inn sab cheezon ke liye shukriya meraa bacchha haa tum bolti ho thankyou kyun bol rhe ho ye wo pr tumhe nahi pta jo tum krti ho uske liye shayad kabhi kissi ne khwab dekhe shayad tum nahi janti ki ye sab kabhi sochna bhi sapna lagta tha kyuki shayad kabhi kisi ne kiya hi nahi and i am glad ki nahi kiya jiski wjah se mujhe tum mil saki jiski wjah se mujhe tumhara pyaar mill saka or ye pta chla ki jab samne wala utna hi pyaar kre ya or zyada hi to kitna accha lagta h kitna sukoon milta h dil ko or isliye thankyouu bolna to banta h\n\n" +
    "wese tumhari daat deni padegi mujhe jhel liya tumne or puri zindagi jhelne ke liye tayiyar bhi ho woooowww yrrr i am so proud of youuu\n\n" +
    "or haan mene tumhare liye kuch likha h pheli baar bura bhi ho sakta h dekh lena 😭😭😭\n\n" +
    "Dur hoke bhi kitne pass ho tum\n" +
    "Mere Dil me bassi har saans ho tum\n" +
    "Log to bhaut h mere paas pr sabse zyada khaas ho tum\n\n" +
    "Phele rota tha me akele me chup chup ke har kisi se\n" +
    "Pr ab sabke samne meri chhoti si hassi ka raaz ho tum\n\n" +
    "Oron ke liye pta nahi kya ho pr mere liye\n" +
    "Uss bhagwan se kri har fariyad ho tum\n\n" +
    "Mere liye Unn roti aankhon ka rumal ho tum\n" +
    "Jese kisi chhote se bhakt ka bhagwaan ho tum\n" +
    "Duniya to mujhe bhi bhaut dekhni h pr roz jhan thak ke laut aaun me Mera wo Gharbaar ho tum\n\n" +
    "Niddar to bhaut banta hu me duniya ke samne\n" +
    "Lekin jhan me khul ke roo sakun wo sansaar ho tum\n\n" +
    "Meri aakhri sanson me tum mere aakhon ke samne Rehna kyunki ye kambhakt jinhe aakhri palon me dekhna chahen wo ek lauta pyaar ho tum\n\n" +
    "Kese btaun me kitni khaas ho tum...",
  longLetterSignoff: "Forever yours ❤️",

  // Last section: Sorry Note + Video + Final Script Wish
  sorryHeading: "I'm Really Sorry...",
  sorryBody:
    "To akhri me me tumse sorry mangna chahta hu unn sare aansu ke jo meri wjah se aaye\n" +
    "uss thumbs up ke liye jo mujhe kabhi nahi bhejna chayiya tha or woo sari galti jo mene kri jiski wjah se tumhe bura lga\n\n" +
    "or tumahri permission ke bina wo sab sochna apne sapno me 😋😋\n" +
    "tumhe pareshan krne ke liye pr wo to aage bhi krunga kyunki wo to me puri zindagi krne wala hu kyunki mujhe mzaa ata h😋😚😚😚😚\n\n" +
    "or mujhe pta h ye kitni acchi website bnai h mene 🤡🤡 to uske liye bhi sorry\n" +
    "or meri shayri wo to bhaut hi achhi h😭🤡 uske liye bhi sorry\n\n" +
    "or me tumahre paas nahi aa sakta iske liye sorry tumhare liye filhal zyada kuch nahi kr sakta uske liye sorry jab tumhare sir me dard ho to tumhara sir nahi dba sakta uske liye sorry\n\n" +
    "or esi bhaut cheezen jo tum deserve krti ho pr me filhal nahi kr sakta...\n\n" +
    "isliye ek pucchi record kr rha hu i hope tum mujhe maaf krogi humesha ki trah\n\n" +
    "At the end i just want to say I love love you my baccha mera cutuuuu saaa chhotuu sa pyara sa bachhha i love youuuuuuuuuuuuuuu😚😚😘😘😘❤️❤️❤️💕💕💕",
  sorryVideoSrc: "videos/sorry-video.mp4",
  finalWishText: "Once again, Happy New Year, my Jiyuu"
};

// Apply hero photos & text
document.getElementById("hero-bg-photo").style.backgroundImage = `url('${pageConfig.bgPhoto}')`;
document.getElementById("polaroid-photo-1").style.backgroundImage = `url('${pageConfig.polaroids[0]}')`;
document.getElementById("polaroid-photo-2").style.backgroundImage = `url('${pageConfig.polaroids[1]}')`;
document.getElementById("polaroid-photo-3").style.backgroundImage = `url('${pageConfig.polaroids[2]}')`;
document.getElementById("polaroid-photo-4").style.backgroundImage = `url('${pageConfig.polaroids[3]}')`;

document.getElementById("polaroid-caption").textContent = pageConfig.caption;
document.getElementById("hero-subtitle").textContent = pageConfig.subline;

// Apply next section intro
document.getElementById("next-heading").textContent = pageConfig.nextHeading;
document.getElementById("next-text").textContent = pageConfig.nextText;

// Apply long letter (Section 3)
document.getElementById("long-letter-heading").textContent = pageConfig.longLetterHeading;
document.getElementById("long-letter-body").textContent = pageConfig.longLetterBody;
document.getElementById("long-letter-signoff").textContent = pageConfig.longLetterSignoff;

// Apply sorry note & final wish (Section 4)
document.getElementById("sorry-heading").textContent = pageConfig.sorryHeading;
document.getElementById("sorry-body").textContent = pageConfig.sorryBody;
document.getElementById("jiyuu-final-wish").textContent = pageConfig.finalWishText;

// Build seamless top-to-bottom looping side photo strips (Section 2)
function populateMarquee(trackId, photos) {
  const track = document.getElementById(trackId);
  if (!track || !photos.length) return;
  const doubled = [...photos, ...photos];
  track.innerHTML = doubled
    .map((src) => `<div class="marquee-photo"><img src="${src}" alt="" /></div>`)
    .join("");
}
populateMarquee("left-marquee-track", pageConfig.leftStripPhotos);
populateMarquee("right-marquee-track", pageConfig.rightStripPhotos);

// Build seamless bottom-to-top looping side video strips (Section 3)
function populateVideoMarquee(trackId, videos) {
  const track = document.getElementById(trackId);
  if (!track || !videos.length) return;
  const doubled = [...videos, ...videos];
  track.innerHTML = doubled
    .map(
      (src) => `
        <div class="marquee-video">
          <video class="side-loop-video" src="${src}" loop muted playsinline preload="metadata"></video>
        </div>
      `
    )
    .join("");
}
populateVideoMarquee("left-video-track", pageConfig.leftStripVideos);
populateVideoMarquee("right-video-track", pageConfig.rightStripVideos);

function setSideVideosPlaying(shouldPlay) {
  document.querySelectorAll(".side-loop-video").forEach((vid) => {
    if (shouldPlay) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  });
}

// Apply envelope letter modal content
const letterBgEl = document.getElementById("letter-modal-bg");
if (pageConfig.letterBgPhoto) {
  letterBgEl.style.backgroundImage = `url('${pageConfig.letterBgPhoto}')`;
} else {
  letterBgEl.style.display = "none";
}
document.getElementById("letter-title").textContent = pageConfig.letterTitle;
document.getElementById("letter-body").textContent = pageConfig.letterBody;
document.getElementById("letter-signoff").textContent = pageConfig.letterSignoff;

// Build clickable moment cards + split modal
const cardsGrid = document.getElementById("moment-cards-grid");
const momentModal = document.getElementById("moment-modal");
const momentMediaBox = document.getElementById("moment-media-box");
const momentModalTag = document.getElementById("moment-modal-tag");
const momentModalTitle = document.getElementById("moment-modal-title");
const momentModalText = document.getElementById("moment-modal-text");

cardsGrid.innerHTML = pageConfig.momentCards
  .map(
    (card, idx) => `
      <button type="button" class="moment-card" data-idx="${idx}">
        <div>
          <div class="moment-card-icon">${card.icon}</div>
          <span class="moment-card-tag">${card.tag}</span>
          <div class="moment-card-title">${card.title}</div>
          <p class="moment-card-preview">${card.preview}</p>
        </div>
        <span class="moment-card-cta">Open memory →</span>
      </button>
    `
  )
  .join("");

cardsGrid.querySelectorAll(".moment-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = pageConfig.momentCards[Number(btn.dataset.idx)];
    if (item.mediaType === "video") {
      momentMediaBox.innerHTML = `<video src="${item.mediaSrc}" controls autoplay playsinline></video>`;
    } else {
      momentMediaBox.innerHTML = `<img src="${item.mediaSrc}" alt="${item.title}" />`;
    }
    momentModalTag.textContent = item.tag;
    momentModalTitle.textContent = item.title;
    momentModalText.textContent = item.fullText;
    momentModal.classList.add("is-visible");
    momentModal.setAttribute("aria-hidden", "false");
    document.querySelector(".moment-modal-body").scrollTop = 0;
  });
});

function closeMomentModal() {
  momentModal.classList.remove("is-visible");
  momentModal.setAttribute("aria-hidden", "true");
  momentMediaBox.innerHTML = "";
}

document.getElementById("close-moment-btn").addEventListener("click", closeMomentModal);
momentModal.addEventListener("click", (e) => {
  if (e.target === momentModal) closeMomentModal();
});

// Interactive envelope -> letter modal
const envelopeBtn = document.getElementById("envelope-btn");
const letterModal = document.getElementById("letter-modal");

function openLetter() {
  envelopeBtn.classList.add("is-open");
  setTimeout(() => {
    letterModal.classList.add("is-visible");
    letterModal.setAttribute("aria-hidden", "false");
  }, 420);
}

function closeLetterModal() {
  letterModal.classList.remove("is-visible");
  letterModal.setAttribute("aria-hidden", "true");
  setTimeout(() => {
    envelopeBtn.classList.remove("is-open");
  }, 200);
}

envelopeBtn.addEventListener("click", openLetter);
envelopeBtn.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openLetter();
  }
});

document.getElementById("close-letter-btn").addEventListener("click", closeLetterModal);
letterModal.addEventListener("click", (e) => {
  if (e.target === letterModal) closeLetterModal();
});

// Close modals with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLetterModal();
    closeMomentModal();
  }
});

// Smooth Hover Layering for Polaroids
const polaroidCards = document.querySelectorAll(".polaroid-card");
const baseZMap = new Map();

polaroidCards.forEach((card, idx) => {
  const defaultZ = String(idx + 2);
  card.style.zIndex = defaultZ;
  baseZMap.set(card, defaultZ);

  card.addEventListener("mouseenter", () => {
    card.style.zIndex = "50";
    card.classList.add("is-hovered");
  });

  card.addEventListener("mouseleave", () => {
    card.classList.remove("is-hovered");
    setTimeout(() => {
      if (!card.classList.contains("is-hovered")) {
        card.style.zIndex = baseZMap.get(card);
      }
    }, 320);
  });
});

// Live Middle-Center Countdown Updater + Lock/Unlock "CLICK HERE!"
const centerTimerEl = document.getElementById("center-timer");
const clickHereBtn = document.getElementById("click-here-btn");
const lockHintEl = document.getElementById("lock-hint");
let isUnlocked = false;
let countdownInterval = null;

function setUnlockedState() {
  isUnlocked = true;
  centerTimerEl.textContent = "Happy 2027!";
  clickHereBtn.classList.remove("is-locked");
  clickHereBtn.textContent = "CLICK HERE!";
  lockHintEl.textContent = "";
}

function updateCenterCounter() {
  const diff = Math.max(0, targetTime - Date.now());
  if (diff === 0) {
    setUnlockedState();
    if (countdownInterval) clearInterval(countdownInterval);
    return;
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hrs = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  centerTimerEl.textContent =
    `${days}d ${String(hrs).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`;
}

updateCenterCounter();
countdownInterval = setInterval(updateCenterCounter, 1000);

// Light confetti burst when opening Section 2
function launchConfetti() {
  const layer = document.getElementById("confetti-layer");
  const colors = ["#d8b4fe", "#ef233c", "#fb7185", "#a855f7", "#fde047", "#ffffff"];
  layer.innerHTML = "";

  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    const size = 6 + Math.random() * 8;
    piece.style.width = `${size}px`;
    piece.style.height = `${size * 1.4}px`;
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = `${2.4 + Math.random() * 2.2}s`;
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    layer.appendChild(piece);
  }
}

// Silent Song Playlist + Pause bg audio when Sorry Video plays
const audio = document.getElementById("bg-audio");
let songIndex = 0;
let musicStarted = false;
let audioErrorRetries = 0;

function playSongAt(idx) {
  if (!pageConfig.songs.length) return;
  songIndex = ((idx % pageConfig.songs.length) + pageConfig.songs.length) % pageConfig.songs.length;
  audio.src = pageConfig.songs[songIndex];
  audio.load();
  audio.currentTime = 0;
  audio.play().then(() => {
    musicStarted = true;
    audioErrorRetries = 0;
  }).catch((err) => {
    console.warn("Audio play blocked/failed:", audio.src, err);
  });
}

audio.addEventListener("error", () => {
  console.warn("Audio load/decode error:", audio.src, audio.error?.code);
  audioErrorRetries += 1;
  if (audioErrorRetries < pageConfig.songs.length) {
    playSongAt(songIndex + 1);
  }
});

audio.addEventListener("ended", () => {
  audioErrorRetries = 0;
  playSongAt(songIndex + 1);
});

// Sorry Video Reveal Button
const revealSorryVideoBtn = document.getElementById("reveal-sorry-video-btn");
const sorryVideoWrap = document.getElementById("sorry-video-wrap");
const sorryVideo = document.getElementById("sorry-video");

revealSorryVideoBtn.addEventListener("click", () => {
  const isOpen = sorryVideoWrap.classList.contains("is-open");

  if (!isOpen) {
    if (!sorryVideo.src) {
      sorryVideo.src = pageConfig.sorryVideoSrc;
    }
    sorryVideoWrap.classList.add("is-open");
    sorryVideoWrap.setAttribute("aria-hidden", "false");
    revealSorryVideoBtn.textContent = "Hide Video ✕";
    audio.pause();
    sorryVideo.play().catch(() => {});
  } else {
    sorryVideo.pause();
    sorryVideoWrap.classList.remove("is-open");
    sorryVideoWrap.setAttribute("aria-hidden", "true");
    revealSorryVideoBtn.textContent = "Watch My Video 🎥";
    if (musicStarted) {
      audio.play().catch(() => {});
    }
  }
});

// Navigation helper
const heroSection = document.getElementById("hero-section");
const nextSection = document.getElementById("next-section");
const finalSection = document.getElementById("final-section");
const chapter4Section = document.getElementById("chapter-4-section");

function showSection(sectionToShow) {
  if (sectionToShow !== chapter4Section && !sorryVideo.paused) {
    sorryVideo.pause();
    if (musicStarted) audio.play().catch(() => {});
  }

  // Play side looping videos only on Section 3 to keep performance smooth
  setSideVideosPlaying(sectionToShow === finalSection);

  [heroSection, nextSection, finalSection, chapter4Section].forEach((sec) => {
    sec.classList.remove("active");
  });
  sectionToShow.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function enterNextSection() {
  audioErrorRetries = 0;
  playSongAt(songIndex);
  showSection(nextSection);
  launchConfetti();
}

// Locked CLICK HERE! until midnight IST
clickHereBtn.addEventListener("click", () => {
  if (!isUnlocked) {
    clickHereBtn.classList.remove("shake");
    void clickHereBtn.offsetWidth;
    clickHereBtn.classList.add("shake");
    lockHintEl.textContent = "Unlocks on Jan 1, 2027 at 12:00 AM IST";
    return;
  }
  enterNextSection();
});



document.getElementById("back-to-hero-btn").addEventListener("click", () => showSection(heroSection));
document.getElementById("go-to-final-btn").addEventListener("click", () => showSection(finalSection));
document.getElementById("back-to-next-btn").addEventListener("click", () => showSection(nextSection));
document.getElementById("go-to-ch4-btn").addEventListener("click", () => showSection(chapter4Section));
document.getElementById("back-to-final-btn").addEventListener("click", () => showSection(finalSection));

// Initial Front-End Passcode Lock (case-insensitive)
const SECRET_PASSCODE = "duggu-4/9/26-muggu"; // <-- Yahan apna passcode change kar lena

const siteLockOverlay = document.getElementById("site-lock-overlay");
const siteLockForm = document.getElementById("site-lock-form");
const siteLockInput = document.getElementById("site-lock-input");
const siteLockError = document.getElementById("site-lock-error");
const siteLockCard = document.querySelector(".site-lock-card");

if (sessionStorage.getItem("jiyuu_site_unlocked") === "true") {
  siteLockOverlay.classList.add("is-unlocked");
}

siteLockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = siteLockInput.value.trim().toLowerCase();

  if (entered === SECRET_PASSCODE.toLowerCase()) {
    sessionStorage.setItem("jiyuu_site_unlocked", "true");
    siteLockOverlay.classList.add("is-unlocked");
    siteLockError.textContent = "";
  } else {
    siteLockError.textContent = "Oops! Wrong passcode, try again 🙈";
    siteLockCard.classList.remove("shake");
    void siteLockCard.offsetWidth;
    siteLockCard.classList.add("shake");
    siteLockInput.value = "";
    siteLockInput.focus();
  }
});
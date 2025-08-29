document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.querySelector('.main-nav');

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
});




function toggleAwards() {
  const awards = document.getElementById('pastAwards');
  const btn = document.querySelector('.toggle-button');
  if (awards.style.display === 'none' || awards.style.display === '') {
    awards.style.display = 'block';
    btn.textContent = '閉じる';
  } else {
    awards.style.display = 'none';
    btn.textContent = '過去の受賞歴を見る';
  }
}










const translations = {
  ja: {
    aboutTitle: "会社概要",
    aboutP1: "和紙の温もりを通じて、癒しと安らぎを届けたい。",
    aboutP2: "美濃和紙ならではの温かみのある灯りを。",
    aboutP3: "一三〇〇年の歴史を重ねた「美濃和紙」を中心に、全国の趣ある和紙を使用した「和の灯りや生活の道具」のオリジナルブランド。伝統工芸「岐阜提灯」の発祥の地にあって、その伝統技法を駆使し、美しさと機能をあわせ持つ和紙インテリア製品を作り続けてきました。",
    galleryTitle: "GALLERY",
    newsTitle: "グッドデザイン賞 受賞のお知らせ",
    newsP1: "林工芸株式会社は、美濃和紙を用いた照明デザインが評価され、2025年度グッドデザイン賞を受賞いたしました。",
    newsP2: "今後も伝統と革新を融合したものづくりに取り組んでまいります。",
    accessTitle: "ACCESS"
  },
  en: {
    aboutTitle: "About Us",
    aboutP1: "Delivering healing and peace through the warmth of Japanese paper.",
    aboutP2: "Lighting with the warmth unique to Mino Washi.",
    aboutP3: "Our original brand uses Mino Washi, a traditional paper with over 1300 years of history, and other unique papers from around Japan. Located in the birthplace of Gifu lanterns, we combine traditional techniques with modern design to produce beautiful and functional paper interior products.",
    galleryTitle: "GALLERY",
    newsTitle: "Good Design Award Announcement",
    newsP1: "Hayashi Kogei Co., Ltd. has received the 2025 Good Design Award for its lighting designs using Mino Washi.",
    newsP2: "We will continue to create products that blend tradition with innovation.",
    accessTitle: "ACCESS"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const langSelect = document.getElementById("language-select");
  if (!langSelect) return;

  langSelect.addEventListener("change", () => {
    const lang = langSelect.value;
    const t = translations[lang];

    // 会社概要
    document.querySelector("#about h2").textContent = t.aboutTitle;
    const aboutPs = document.querySelectorAll("#about p");
    aboutPs[0].textContent = t.aboutP1;
    aboutPs[1].textContent = t.aboutP2;
    aboutPs[2].textContent = t.aboutP3;

    // ギャラリー
    document.querySelector("#gallery h2").textContent = t.galleryTitle;

    // お知らせ
    document.querySelector(".gda-content h2").textContent = t.newsTitle;
    const newsPs = document.querySelectorAll(".gda-content p");
    newsPs[0].textContent = t.newsP1;
    newsPs[1].textContent = t.newsP2;

    // アクセス
    document.querySelector("#access h2").textContent = t.accessTitle;
  });
});


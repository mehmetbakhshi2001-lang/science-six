const lessonData = {
  1: {title:"درس اول: زنگ علوم", description:"در این بخش درباره مشاهده، پرسشگری، پیش‌بینی و طراحی آزمایش یاد می‌گیریم.", question:"چرا مشاهده و پرسیدن سؤال، نخستین گام در یک پژوهش علمی است؟"},
  2: {title:"درس دوم: سرگذشت دفتر من", description:"در این مسیر با مواد، منابع طبیعی و فرایند تبدیل مواد به محصولات آشنا می‌شوی.", question:"برای ساخت کاغذ چه منابعی به کار می‌روند و چگونه می‌توان در مصرف آن صرفه‌جویی کرد؟"},
  3: {title:"آزمایشگاه کشف", description:"این بخش برای فعالیت‌های تعاملی و شبیه‌سازی آزمایش‌ها آماده شده است.", question:"در یک آزمایش علمی چرا باید هر بار فقط یک عامل را تغییر دهیم؟"}
};
const title = document.querySelector("#lesson-title");
const description = document.querySelector("#lesson-description");
const question = document.querySelector("#question");
document.querySelectorAll(".lesson-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".lesson-card").forEach(item => item.classList.remove("active"));
    card.classList.add("active");
    const lesson = lessonData[card.dataset.lesson];
    title.textContent = lesson.title;
    description.textContent = lesson.description;
    question.textContent = lesson.question;
    document.querySelector("#feedback").textContent = "";
  });
});
document.querySelector("#save-answer").addEventListener("click", () => {
  const answer = document.querySelector("#student-answer").value.trim();
  const feedback = document.querySelector("#feedback");
  if (!answer) {
    feedback.textContent = "اول پاسخ خودت را بنویس.";
    return;
  }
  try {
    const saved = JSON.parse(localStorage.getItem("scienceSixAnswers") || "[]");
    saved.push({question: question.textContent, answer, date: new Date().toISOString()});
    localStorage.setItem("scienceSixAnswers", JSON.stringify(saved));
    feedback.textContent = "پاسخت در همین دستگاه ذخیره شد. آفرین دانشمند!";
    document.querySelector("#student-answer").value = "";
  } catch {
    feedback.textContent = "ذخیره‌سازی در این مرورگر در دسترس نیست.";
  }
});

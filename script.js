// الانتظار حتى يتم تحميل عناصر الصفحة بالكامل
document.addEventListener("DOMContentLoaded", () => {
  
  // 1. إضافة زر لتبديل الوضع الليلي (Dark Mode) أعلى الصفحة
  const header = document.querySelector("header");
  const themeBtn = document.createElement("button");
  themeBtn.textContent = "🌙 الوضع الليلي";
  themeBtn.style.cssText = `
    padding: 8px 16px;
    border: none;
    border-radius: 6px;
    background-color: #f59e0b;
    color: #fff;
    font-weight: bold;
    cursor: pointer;
    margin-bottom: 15px;
    font-family: inherit;
  `;

  let isDark = false;
  themeBtn.addEventListener("click", () => {
    isDark = !isDark;
    document.body.style.backgroundColor = isDark ? "#111827" : "#f9fafb";
    document.body.style.color = isDark ? "#f3f4f6" : "#1f2937";

    // تحديث ألوان الأقسام والهيدر
    document.querySelectorAll("header, section").forEach((el) => {
      el.style.backgroundColor = isDark ? "#1f2937" : "#ffffff";
      el.style.color = isDark ? "#f3f4f6" : "#1f2937";
    });

    // تحديث ألوان العناوين
    document.querySelectorAll("h1, h2").forEach((el) => {
      el.style.color = isDark ? "#fbbf24" : "#111827";
    });

    themeBtn.textContent = isDark ? "☀️ الوضع النهاري" : "🌙 الوضع الليلي";
  });

  if (header) {
    header.prepend(themeBtn);
  }

  // 2. إضافة زر "نسخ الكود" داخل صندوق الكود البرمجي (pre)
  const codeBlocks = document.querySelectorAll("pre");
  codeBlocks.forEach((pre) => {
    pre.style.position = "relative";

    const copyBtn = document.createElement("button");
    copyBtn.textContent = "نسخ الكود";
    copyBtn.style.cssText = `
      position: absolute;
      top: 10px;
      right: 10px;
      padding: 4px 10px;
      font-size: 12px;
      border: none;
      border-radius: 4px;
      background-color: #334155;
      color: #f8fafc;
      cursor: pointer;
    `;

    copyBtn.addEventListener("click", () => {
      const codeText = pre.querySelector("code").innerText;
      navigator.clipboard.writeText(codeText).then(() => {
        copyBtn.textContent = "تم النسخ! ✓";
        copyBtn.style.backgroundColor = "#10b981";
        setTimeout(() => {
          copyBtn.textContent = "نسخ الكود";
          copyBtn.style.backgroundColor = "#334155";
        }, 2000);
      });
    });

    pre.appendChild(copyBtn);
  });

  // 3. إمكانية طيّ وفتح كل قسم عند الضغط على عنوانه (h2)
  document.querySelectorAll("section h2").forEach((heading) => {
    heading.style.cursor = "pointer";
    heading.title = "اضغط لإظهار أو إخفاء المحتوى";

    heading.addEventListener("click", () => {
      let sibling = heading.nextElementSibling;
      while (sibling) {
        sibling.style.display = sibling.style.display === "none" ? "" : "none";
        sibling = sibling.nextElementSibling;
      }
    });
  });

});
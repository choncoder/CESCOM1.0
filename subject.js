// subject.js
document.addEventListener('DOMContentLoaded', () => {
    const subjectsData = DB.subjects; // อ่านจาก "ตำรากลาง"

    const params = new URLSearchParams(window.location.search);
    const subject = params.get('subject');

    const subjectTitleEl = document.getElementById('subject-title');
    const subjectSubtitleEl = document.getElementById('subject-subtitle');
    const conceptListEl = document.getElementById('concept-list');
    const backBtn = document.getElementById('back-to-category-btn');

    if (subject && subjectsData[subject]) {
        const data = subjectsData[subject];
        
        subjectTitleEl.textContent = data.title;
        subjectSubtitleEl.textContent = data.subtitle;
        document.title = data.title;
        backBtn.href = `category-detail.html?category=${data.category}`;

        data.concepts.forEach(concept => {
            const conceptCard = document.createElement('div');
            conceptCard.className = 'mission-card';
            
            const conceptTitle = document.createElement('h3');
            conceptTitle.textContent = concept.title;
            
            const conceptContent = document.createElement('p');
            conceptContent.textContent = concept.content;
            
            conceptCard.appendChild(conceptTitle);
            conceptCard.appendChild(conceptContent);
            conceptListEl.appendChild(conceptCard);
        });

    } else {
        subjectTitleEl.textContent = 'ไม่พบข้อมูลวิชา';
        subjectSubtitleEl.textContent = 'ดูเหมือนว่าวิชานี้ยังไม่มีเนื้อหาให้เรียนรู้นะ';
    }
});
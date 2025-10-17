// lesson.js
document.addEventListener('DOMContentLoaded', () => {
    const lessonsData = DB.lessons; // อ่านจาก "ตำรากลาง"

    const params = new URLSearchParams(window.location.search);
    const career = params.get('career');

    const careerTitleEl = document.getElementById('career-title');
    const careerSubtitleEl = document.getElementById('career-subtitle');
    const lessonListEl = document.getElementById('lesson-list');
    const backBtn = document.getElementById('back-to-category-btn');

    if (career && lessonsData[career]) {
        const data = lessonsData[career];
        
        careerTitleEl.textContent = data.title;
        careerSubtitleEl.textContent = data.subtitle;
        document.title = data.title;
        backBtn.href = `category-detail.html?category=${data.category}`;

        data.missions.forEach(mission => {
            const missionCard = document.createElement('div');
            missionCard.className = 'mission-card';
            
            const missionTitle = document.createElement('h3');
            missionTitle.textContent = mission.title;
            
            const missionContent = document.createElement('p');
            missionContent.textContent = mission.content;
            
            missionCard.appendChild(missionTitle);
            missionCard.appendChild(missionContent);
            lessonListEl.appendChild(missionCard);
        });

    } else {
        careerTitleEl.textContent = 'ไม่พบข้อมูลภารกิจ';
        careerSubtitleEl.textContent = 'ดูเหมือนว่าอาชีพนี้ยังไม่มีภารกิจให้ฝึกฝนนะ';
    }
});
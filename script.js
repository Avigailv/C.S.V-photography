// --- הגדרות משתנים ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const counter = document.getElementById('image-counter');
const allImages = document.querySelectorAll('.gallery-grid img');

let currentImgIndex = 0;

/* פתיחת הלייטבוקס מהגלריה*/
function openLightbox(img) {
    // הופך את רשימת התמונות למערך כדי למצוא את המיקום של התמונה שנלחצה
    currentImgIndex = Array.from(allImages).indexOf(img);
    updateLightbox();
    lightbox.style.display = 'flex';
}

/*עדכון התמונה המוצגת והמונה*/
function updateLightbox() {
    if (allImages[currentImgIndex]) {
        lightboxImg.src = allImages[currentImgIndex].src;
        
        if (counter) {
            counter.innerText = ` ${allImages.length} / ${currentImgIndex + 1}`;
        }
    }
}

/** מעבר בין תמונות (קדימה או אחורה)
 * @param {number} step - (1 לתמונה הבאה, -1 לתמונה הקודמת)*/

function changeImage(step) {
    currentImgIndex += step;
    // לופ אינסופי - אם עברנו את הסוף חוזרים להתחלה ולהיפך
    if (currentImgIndex >= allImages.length) {
        currentImgIndex = 0;
    } else if (currentImgIndex < 0) {
        currentImgIndex = allImages.length - 1;
    }

    updateLightbox();
}

/** סגירת הלייטבוקס */
function closeLightbox() {
    lightbox.style.display = 'none';
}

// --- האזנה לאירועים (EventListeners) ---

// סגירה בלחיצה על הרקע הכהה בלבד
lightbox.addEventListener('click', (e) => {
    // אם לחצנו על הדיב הגדול (הרקע) ולא על התמונה או החצים שבתוכו
    if (e.target === lightbox) {
        closeLightbox();
    }
});

//מניעת סגירה כשלוחצים על התמונה עצמה
lightboxImg.addEventListener('click', (e) => {
    e.stopPropagation(); // עוצר את הלחיצה מלהגיע לרקע
});

// 3. כפתורי הניווט (חצים על המסך)
// חשוב: השמות class חייבים להתאים למה שיש ב-HTML (prev, next, close)
document.querySelector('.next')?.addEventListener('click', (e) => {
    e.stopPropagation();
    changeImage(1);
});

document.querySelector('.prev')?.addEventListener('click', (e) => {
    e.stopPropagation();
    changeImage(-1);
});

document.querySelector('.close')?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeLightbox();
});

//  שליטה מהמקלדת
document.addEventListener('keydown', (e) => {
    // מפעיל רק אם הלייטבוקס פתוח
    if (lightbox.style.display === 'flex') {
        if (e.key === "ArrowLeft") changeImage(1);  // בגלל ה-RTL חץ שמאל לוקח קדימה
        if (e.key === "ArrowRight") changeImage(-1); // חץ ימין לוקח אחורה
        if (e.key === "Escape") closeLightbox();      // מקש אסקייפ לסגירה
    }
});


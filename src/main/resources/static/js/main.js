// 1. 헤더 스크롤 효과
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});

// 2. 스크롤 시 요소 페이드인 애니메이션 (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// 3. 히어로 섹션 슬라이더 (자동 재생 + 인디케이터)
const heroSlides = document.querySelectorAll('.hero-slide');
const indicators = document.querySelectorAll('.indicator');

// 요소가 존재할 때만 실행 (에러 방지)
if (heroSlides.length > 0 && indicators.length > 0) {
    let currentSlide = 0;
    const slideInterval = 5000;

    function showSlide(index) {
        heroSlides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        heroSlides[index].classList.add('active');
        indicators[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % heroSlides.length;
        showSlide(currentSlide);
    }

    let slideTimer = setInterval(nextSlide, slideInterval);

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            clearInterval(slideTimer);
            slideTimer = setInterval(nextSlide, slideInterval);
        });
    });
}

// ==========================================
// 4. 무한 루프 캐러셀 (Seamless Infinite Loop)
// ==========================================
const track = document.getElementById('courseTrack');
let carouselCards = [];
let currentCarouselIndex = 0;
let cardWidth = 0;
let isTransitioning = false; // 애니메이션 중복 방지

// 초기화 함수 실행
if (track) {
    initCarousel();
    window.addEventListener('resize', resetCarousel);
}

function initCarousel() {
    // 1. 기존 카드들 가져오기
    // (HTML에 이미 있는 원본 카드들)
    const originalCards = Array.from(track.getElementsByClassName('course-card'));
    if (originalCards.length === 0) return;

    // 2. 카드 너비 계산 (gap 포함)
    // offsetWidth가 0일 경우(숨겨진 상태 등)를 대비해 계산
    const gap = 24;
    cardWidth = originalCards[0].offsetWidth + gap;

    // 3. 무한 루프를 위해 앞뒤로 복제본(Clone) 만들기
    // 화면에 보일 수 있는 최대 개수만큼 여유 있게 복제 (여기선 3~4개 정도)
    const cloneCount = 4;

    // 기존에 추가된 클론이 있다면 제거하고 다시 시작 (리사이즈 등 대응)
    // (간단하게는 innerHTML을 초기화하고 다시 빌드하는 방식이 안전함)
    // 여기서는 로직 단순화를 위해 트랙을 비우고 원본+클론을 다시 채웁니다.
    track.innerHTML = '';

    // (1) 뒤쪽 클론: 원본의 앞부분을 뒤에 붙임 [1,2,3,4] -> [End]
    const clonesEnd = originalCards.slice(0, cloneCount).map(card => {
        const clone = card.cloneNode(true);
        clone.classList.add('clone');
        return clone;
    });

    // (2) 앞쪽 클론: 원본의 뒷부분을 앞에 붙임 [Start] <- [3,4,5,6]
    const clonesStart = originalCards.slice(-cloneCount).map(card => {
        const clone = card.cloneNode(true);
        clone.classList.add('clone');
        return clone;
    });

    // (3) DOM에 추가: [앞클론] + [원본] + [뒤클론]
    clonesStart.forEach(clone => track.appendChild(clone));
    originalCards.forEach(card => track.appendChild(card));
    clonesEnd.forEach(clone => track.appendChild(clone));

    // 4. 초기 위치 잡기
    // 앞쪽 클론 개수만큼 밀어서 '진짜 1번'이 보이게 함
    currentCarouselIndex = cloneCount;
    updateCarouselPosition(false); // 애니메이션 없이 즉시 이동

    // 전역 변수 업데이트 (이벤트 리스너에서 쓰기 위해)
    carouselCards = track.getElementsByClassName('course-card');

    // 트랙의 transition이 끝났을 때의 처리 (순간 이동 로직)
    track.addEventListener('transitionend', () => {
        isTransitioning = false;
        checkIndexReset(originalCards.length, cloneCount);
    });
}

function moveCarousel(direction) {
    if (isTransitioning) return; // 애니메이션 중이면 클릭 무시

    isTransitioning = true;
    currentCarouselIndex += direction;
    updateCarouselPosition(true); // 애니메이션 켜고 이동
}

function updateCarouselPosition(useTransition) {
    track.style.transition = useTransition ? 'transform 0.5s ease-in-out' : 'none';
    const translateX = -(currentCarouselIndex * cardWidth);
    track.style.transform = `translateX(${translateX}px)`;
}

function checkIndexReset(totalOriginal, cloneCount) {
    // 1. 오른쪽 끝(복제된 1번들)에 도달했을 때 -> 진짜 1번 위치로 순간 이동
    if (currentCarouselIndex >= totalOriginal + cloneCount) {
        currentCarouselIndex = cloneCount; // 진짜 1번 인덱스
        updateCarouselPosition(false); // 애니메이션 없이
    }
    // 2. 왼쪽 끝(복제된 6번들)에 도달했을 때 -> 진짜 6번 위치로 순간 이동
    else if (currentCarouselIndex < cloneCount) {
        currentCarouselIndex = totalOriginal + cloneCount - 1; // 진짜 마지막 번호 인덱스 (예: 3 + 6 - 1 = 8)
        // 정확한 계산: 앞클론(3) + 원본(6) 상태에서 원본 끝은 인덱스 8 (0부터 시작하므로 9번째)
        // 위 로직이 헷갈린다면: '왼쪽으로 더 갈 수 없을 때' -> '원본의 마지막'으로 점프
        currentCarouselIndex = cloneCount + totalOriginal - 1; // 이게 맞음? 다시 계산
        // 예: clone=3. 진짜 시작=3. 진짜 끝=3+6-1=8.
        // 0,1,2(클론) ... 에서 2(클론 6번)로 왔다면 -> 8(진짜 6번)으로 점프
        // 하지만 move(-1)해서 인덱스 2가 되면 화면엔 클론 6번이 보임.
        // transitionend에서: 인덱스가 cloneCount(3)보다 작으면 -> 뒤쪽 진짜 6번 위치로.
        // 뒤쪽 진짜 6번 위치는? cloneCount + totalOriginal - (cloneCount - currentCarouselIndex)?
        // 간단히: 원본 개수만큼 더해줌.
        currentCarouselIndex += totalOriginal;
        updateCarouselPosition(false);
    }
    // 오른쪽 끝 논리도 다시 점검:
    // clone=3. 진짜 1번=3. 마지막 6번=8.
    // 6번(8)에서 next -> 9 (클론 1번). 화면엔 1번 보임.
    // transitionend에서 9면 -> 3으로 점프. (9 - 6 = 3). 맞음.
    if (currentCarouselIndex >= totalOriginal + cloneCount) {
        currentCarouselIndex -= totalOriginal;
        updateCarouselPosition(false);
    }
}

function resetCarousel() {
    // 리사이즈 시 위치가 틀어지므로 초기화 (간단하게 새로고침 효과)
    // 혹은 cardWidth 재계산 후 위치 보정만 해도 됨
    const originalCards = Array.from(track.querySelectorAll('.course-card:not(.clone)'));
    if(originalCards.length > 0) {
        const gap = 24;
        cardWidth = originalCards[0].offsetWidth + gap;
        updateCarouselPosition(false);
    }
}




// 브라우저 크기가 바뀌면 캐러셀 위치 초기화 (카드 크기가 달라질 수 있으므로)
window.addEventListener('resize', () => {
    currentCarouselIndex = 0;
    const track = document.getElementById('courseTrack');
    if (track) {
        track.style.transform = 'translateX(0)';
    }
});
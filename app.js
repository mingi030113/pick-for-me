const decideBtn = document.getElementById('decideBtn');
const resetBtn = document.getElementById('resetBtn');
const inputSection = document.getElementById('inputSection');
const resultSection = document.getElementById('resultSection');
const loader = document.getElementById('loader');
const resultContent = document.getElementById('resultContent');
const recommendationText = document.getElementById('recommendationText');
const reasonText = document.getElementById('reasonText');

// Mock Data Database
const database = [
    {
        item: "마라탕",
        tags: { mood: ["stress", "hungry", "sad", "tired"], weather: ["rainy", "cloudy", "cold"], people: ["1", "2", "small_group"] },
        reason: "스트레스엔 역시 매운맛이죠! 혈중 마라 농도 채울 시간입니다. 🌶️"
    },
    {
        item: "한강 치맥",
        tags: { mood: ["happy", "bored", "adventurous"], weather: ["sunny", "hot"], people: ["2", "small_group", "large_group"] },
        reason: "이 날씨에 집에만 있는 건 유죄! 돗자리 펴고 맥주 한 캔 딱~ 🍺"
    },
    {
        item: "집에서 넷플릭스 & 팝콘",
        tags: { mood: ["tired", "bored", "sad"], weather: ["rainy", "snowy", "cold", "hot"], people: ["1", "2"] },
        reason: "이불 밖은 위험해... 에어컨/전기장판 틀고 정주행이나 합시다. 📺"
    },
    {
        item: "삼겹살에 소주",
        tags: { mood: ["hungry", "happy", "tired"], weather: ["rainy", "cloudy", "cold"], people: ["2", "small_group", "large_group"] },
        reason: "지글지글 굽는 소리... 오늘 하루의 피로는 기름칠로 씻어내야죠. 🥓"
    },
    {
        item: "평양냉면",
        tags: { mood: ["hungry", "adventurous"], weather: ["hot", "sunny"], people: ["1", "2", "small_group"] },
        reason: "슴슴~한 그 맛이 생각날 때가 됐습니다. 선주후면 아시죠? 🍜"
    },
    {
        item: "방탈출 카페",
        tags: { mood: ["bored", "adventurous"], weather: ["rainy", "snowy", "hot", "cold"], people: ["2", "small_group"] },
        reason: "뇌섹남녀가 되어볼 시간! 갇혀서 못 나오면... 그건 그것대로 추억? 🔐"
    },
    {
        item: "따뜻한 국밥",
        tags: { mood: ["hungry", "tired", "sad"], weather: ["cold", "rainy", "snowy"], people: ["1", "2", "small_group"] },
        reason: "K-패스트푸드! 뜨끈~한 국물 한 사발이면 영혼까지 치유됩니다. 🍚"
    },
    {
        item: "호캉스",
        tags: { mood: ["tired", "happy"], weather: ["hot", "rainy", "snowy"], people: ["1", "2"] },
        reason: "돈이 최고야! 푹신한 침대에서 뒹굴거리며 룸서비스 시켜먹자구요. 🏨"
    },
    {
        item: "등산",
        tags: { mood: ["adventurous", "happy"], weather: ["sunny", "cloudy"], people: ["1", "2", "small_group", "large_group"] },
        reason: "정상에서 먹는 컵라면 맛, 궁금하지 않으세요? (내려올 땐 무릎 조심!) ⛰️"
    },
    {
        item: "파전에 막걸리",
        tags: { mood: ["happy", "sad"], weather: ["rainy"], people: ["2", "small_group", "large_group"] },
        reason: "비 오는 날 공식 룰입니다. 빗소리랑 전 굽는 소리랑 구분 안 가게 해주세요. 🍶"
    },
    {
        item: "PC방",
        tags: { mood: ["bored", "happy"], weather: ["hot", "cold", "rainy", "snowy"], people: ["1", "2", "small_group", "large_group"] },
        reason: "라면 맛집은 사실 여기입니다. 승급전 가즈아! 🎮"
    },
    {
        item: "엽기떡볶이",
        tags: { mood: ["stress", "hungry"], weather: ["rainy", "cloudy"], people: ["2", "small_group"] },
        reason: "매운맛으로 스트레스 타파! 쿨피스 필수인 거 아시죠? 🔥"
    }
];

// Fallback recommendation
const fallback = {
    item: "그냥 아무거나 먹어!",
    reason: "조건이 너무 까다로워요! 그냥 눈앞에 보이는 거 드세요. 🤣"
};

decideBtn.addEventListener('click', () => {
    const mood = document.getElementById('mood').value;
    const weather = document.getElementById('weather').value;
    const people = document.getElementById('people').value;

    if (!mood || !weather || !people) {
        alert('모든 항목을 선택해주세요! AI도 정보가 필요해요 🤖');
        return;
    }

    // UI Transition
    inputSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
    loader.classList.remove('hidden');
    resultContent.classList.add('hidden');

    // Simulate AI thinking time
    setTimeout(() => {
        const recommendation = getRecommendation(mood, weather, people);
        showResult(recommendation);
    }, 2000);
});

resetBtn.addEventListener('click', () => {
    resultSection.classList.add('hidden');
    inputSection.classList.remove('hidden');
    
    // Reset selections
    document.getElementById('mood').value = "";
    document.getElementById('weather').value = "";
    document.getElementById('people').value = "";
});

function getRecommendation(mood, weather, people) {
    // Scoring system
    const scoredItems = database.map(item => {
        let score = 0;
        if (item.tags.mood.includes(mood)) score += 3;
        if (item.tags.weather.includes(weather)) score += 2;
        if (item.tags.people.includes(people)) score += 1;
        
        // Add some randomness
        score += Math.random() * 2;
        
        return { ...item, score };
    });

    // Sort by score descending
    scoredItems.sort((a, b) => b.score - a.score);

    // Return top result or fallback if score is too low
    if (scoredItems[0].score < 2) {
        return fallback;
    }
    return scoredItems[0];
}

function showResult(result) {
    loader.classList.add('hidden');
    resultContent.classList.remove('hidden');
    
    recommendationText.textContent = result.item;
    reasonText.textContent = result.reason;
}

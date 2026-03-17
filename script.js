// Храним выбранные часовые пояса для каждого бокса
let timeZones = {
    1: 'Europe/Moscow',
    2: 'Europe/London'
};

function updateTimeZone(boxId, zone) {
    const box = document.getElementById(`box${boxId}`);
    const timeDisplay = box.querySelector('.time-display');
    const cityNameDisplay = box.querySelector('.city-name');
    const select = box.querySelector('.city-select');

    // 1. Добавляем класс падения
    timeDisplay.classList.remove('time-new');
    timeDisplay.classList.add('time-changing');

    // 2. Ждем 300мс (пока анимация падения закончится)
    setTimeout(() => {
        // Обновляем часовой пояс в объекте
        timeZones[boxId] = zone;
        
        // Обновляем текст города
        cityNameDisplay.innerText = select.options[select.selectedIndex].text;

        // 3. Убираем класс падения и добавляем класс появления
        timeDisplay.classList.remove('time-changing');
        timeDisplay.classList.add('time-new');
    }, 300);
}
function toggleExpand(boxId) {
    const box1 = document.getElementById('box1');
    const box2 = document.getElementById('box2');
    
    // Определяем, какой бокс нажали, а какой — "соседний"
    const activeBox = document.getElementById(`box${boxId}`);
    const otherBox = boxId === 1 ? box2 : box1;

    // Переключаем класс расширения у активного бокса
    activeBox.classList.toggle('expanded');

    // Логика скрытия соседа
    if (activeBox.classList.contains('expanded')) {
        // Если открыли этот бокс — прячем второй
        otherBox.classList.add('hidden');
        activeBox.querySelector('.expand-btn').innerText = "Свернуть";
    } else {
        // Если закрыли — возвращаем второй бокс обратно
        otherBox.classList.remove('hidden');
        activeBox.querySelector('.expand-btn').innerText = "Развернуть";
    }
}

function updateClocks() {
    for (let id in timeZones) {
        const box = document.getElementById(`box${id}`);
        const timeDisplay = box.querySelector('.time-display');
        
        const now = new Date();
        const timeString = new Intl.DateTimeFormat('ru-RU', {
            timeZone: timeZones[id],
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        }).format(now);
        
        timeDisplay.innerText = timeString;
    }
}

// Запускаем обновление каждую секунду
setInterval(updateClocks, 1000);
updateClocks(); // Инициализация сразу при загрузке
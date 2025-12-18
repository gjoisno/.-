// -------------------------------------------------------
// 1. Константы и справочная информация
// -------------------------------------------------------

// URL с GeoJSON всех стран мира (границы стран)
// Репозиторий: https://github.com/datasets/geo-countries
const WORLD_GEOJSON_URL =
  'https://raw.githubusercontent.com/datasets/geo-countries/main/data/countries.geojson'

// Список "активных" стран по ISO3-кодам (3 буквы)
// Эти страны будут подсвечиваться ярче и иметь подробное описание
const ACTIVE_ISO3 = [
  'USA', // Соединённые Штаты Америки
  'CAN', // Канада
  'MEX', // Мексика
  'BRA', // Бразилия
  'ARG', // Аргентина
  'GBR', // Великобритания
  'FRA', // Франция
  'DEU', // Германия
  'ESP', // Испания
  'ITA', // Италия
  'RUS', // Россия
  'CHN', // Китай
  'JPN', // Япония
  'IND', // Индия
]

// Справочная информация по активным странам.
// Ключ объекта = ISO3 код страны.
const COUNTRY_INFO = {
  USA: {
    title: 'США',
    subtitle: 'United States of America',
    capital: 'Вашингтон',
    population: '≈ 334 млн человек',
    area: '9,8 млн км²',
    facts: [
      'Крупнейшая экономика мира по номинальному ВВП.',
      'Состоит из 50 штатов.',
      'Крупные технологические центры — Кремниевая долина и Сиэтл.',
    ],
  },
  CAN: {
    title: 'Канада',
    subtitle: 'Canada',
    capital: 'Оттава',
    population: '≈ 39 млн человек',
    area: '9,98 млн км²',
    facts: [
      'Одна из самых больших стран по площади.',
      'Официальные языки — английский и французский.',
      'Известна высоким уровнем жизни и качеством образования.',
    ],
  },
  MEX: {
    title: 'Мексика',
    subtitle: 'Mexico',
    capital: 'Мехико',
    population: '≈ 129 млн человек',
    area: '1,96 млн км²',
    facts: [
      'Граничит с США на севере и странами Центральной Америки на юге.',
      'Богатое культурное наследие: цивилизации майя и ацтеков.',
    ],
  },
  BRA: {
    title: 'Бразилия',
    subtitle: 'Brazil',
    capital: 'Бразилиа',
    population: '≈ 203 млн человек',
    area: '8,5 млн км²',
    facts: [
      'Крупнейшая страна Южной Америки.',
      'Амазонка и Амазонские леса занимают значительную часть территории.',
      'Крупный экспортёр сельскохозяйственной продукции.',
    ],
  },
  ARG: {
    title: 'Аргентина',
    subtitle: 'Argentina',
    capital: 'Буэнос-Айрес',
    population: '≈ 46 млн человек',
    area: '2,78 млн км²',
    facts: [
      'Одна из крупнейших стран Южной Америки.',
      'Известна танцем танго и сильной футбольной культурой.',
    ],
  },
  GBR: {
    title: 'Великобритания',
    subtitle: 'United Kingdom',
    capital: 'Лондон',
    population: '≈ 67 млн человек',
    area: '243 тыс. км²',
    facts: [
      'Является одним из мировых финансовых центров.',
      'Включает Англию, Шотландию, Уэльс и Северную Ирландию.',
    ],
  },
  FRA: {
    title: 'Франция',
    subtitle: 'France',
    capital: 'Париж',
    population: '≈ 68 млн человек',
    area: '551 тыс. км²',
    facts: [
      'Одна из крупнейших экономик Европы.',
      'Известна своей кухней, модой и культурой.',
      'Париж — один из самых посещаемых городов мира.',
    ],
  },
  DEU: {
    title: 'Германия',
    subtitle: 'Germany',
    capital: 'Берлин',
    population: '≈ 84 млн человек',
    area: '357 тыс. км²',
    facts: [
      'Крупнейшая экономика Европы.',
      'Сильный промышленный и автомобильный сектор.',
    ],
  },
  ESP: {
    title: 'Испания',
    subtitle: 'Spain',
    capital: 'Мадрид',
    population: '≈ 48 млн человек',
    area: '506 тыс. км²',
    facts: [
      'Популярное туристическое направление.',
      'Известна архитектурой Гауди в Барселоне и средиземноморским климатом.',
    ],
  },
  ITA: {
    title: 'Италия',
    subtitle: 'Italy',
    capital: 'Рим',
    population: '≈ 59 млн человек',
    area: '301 тыс. км²',
    facts: [
      'Римская империя оставила огромное историческое наследие.',
      'Известна кухней (пицца, паста) и модой.',
    ],
  },
  RUS: {
    title: 'Россия',
    subtitle: 'Russian Federation',
    capital: 'Москва',
    population: '≈ 146 млн человек',
    area: '17,1 млн км²',
    facts: [
      'Самая большая страна мира по площади.',
      'Территория располагается в Европе и Азии.',
    ],
  },
  CHN: {
    title: 'Китай',
    subtitle: 'China',
    capital: 'Пекин',
    population: '≈ 1,4 млрд человек',
    area: '9,6 млн км²',
    facts: [
      'Одна из крупнейших экономик мира.',
      'Великая Китайская стена — одна из самых известных достопримечательностей.',
    ],
  },
  JPN: {
    title: 'Япония',
    subtitle: 'Japan',
    capital: 'Токио',
    population: '≈ 125 млн человек',
    area: '378 тыс. км²',
    facts: [
      'Островное государство в Восточной Азии.',
      'Известна высокими технологиями и уникальной культурой.',
    ],
  },
  IND: {
    title: 'Индия',
    subtitle: 'India',
    capital: 'Нью-Дели',
    population: '≈ 1,4 млрд человек',
    area: '3,29 млн км²',
    facts: [
      'Одна из самых населённых стран мира.',
      'Богатое культурное и религиозное наследие.',
    ],
  },
}

// -------------------------------------------------------
// 2. Получаем элементы DOM для панели информации
// -------------------------------------------------------

const elTitle = document.getElementById('country-title')
const elSubtitle = document.getElementById('country-subtitle')
const elStatus = document.getElementById('country-status')
const elDetails = document.getElementById('country-details')

// -------------------------------------------------------
// 3. Инициализация карты Leaflet
// -------------------------------------------------------

// Создаём карту и ставим стартовый обзор (широта, долгота, масштаб)
const map = L.map('map').setView([20, 0], 2)

// Добавляем слой с подложкой карты (тайлы OpenStreetMap)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  minZoom: 2,
  maxZoom: 7,
  attribution: '&copy; OpenStreetMap contributors',
}).addTo(map)

// -------------------------------------------------------
// 4. Функции стилей для стран
// -------------------------------------------------------

// Базовый стиль страны (цвет контура, заливки и прозрачность)
function countryStyle(feature) {
  const props = feature.properties || {}
  const iso3 = props['ISO3166-1-Alpha-3']
  const isActive = ACTIVE_ISO3.includes(iso3)

  return {
    color: '#555',                  // цвет границы
    weight: 1,                      // толщина линии границы
    fillColor: isActive ? '#ffcc00' : '#3388ff', // цвет заливки
    fillOpacity: isActive ? 0.6 : 0.3,           // прозрачность заливки
  }
}

// Стиль при наведении мыши (hover)
function hoverStyle() {
  return {
    weight: 2,
    color: '#000',
    fillOpacity: 0.7,
  }
}

// Стиль выбранной страны (после клика)
function selectedStyle(isActive) {
  return {
    weight: 3,
    color: isActive ? '#d35400' : '#444', // выделяем активные чуть ярче
    fillOpacity: isActive ? 0.8 : 0.4,
  }
}

// -------------------------------------------------------
// 5. Логика отображения информации в правой панели
// -------------------------------------------------------

// Обновляем правую панель в зависимости от данных страны
function showCountryInfo(props) {
  const name = props.name || 'Неизвестная страна'
  const iso3 = props['ISO3166-1-Alpha-3']
  const isActive = ACTIVE_ISO3.includes(iso3)

  if (isActive && COUNTRY_INFO[iso3]) {
    const info = COUNTRY_INFO[iso3]
    elTitle.textContent = info.title
    elSubtitle.textContent = info.subtitle
    elStatus.textContent = 'Страна активна'
    elStatus.style.color = '#27ae60'

    // Формируем HTML с деталями и фактами
    const factsHtml = info.facts
      .map((f) => `<li>${f}</li>`)
      .join('')

    elDetails.innerHTML = `
      <div><strong>Столица:</strong> ${info.capital}</div>
      <div><strong>Население:</strong> ${info.population}</div>
      <div><strong>Площадь:</strong> ${info.area}</div>
      <div style="margin-top:6px;"><strong>Интересные факты:</strong></div>
      <ul>${factsHtml}</ul>
    `
  } else {
    // Неактивная страна — показываем базовую информацию
    elTitle.textContent = name
    elSubtitle.textContent = iso3 ? `ISO3: ${iso3}` : ''
    elStatus.textContent = 'Страна не активна'
    elStatus.style.color = '#c0392b'
    elDetails.textContent =
      'Для этой страны ещё нет подробной информации. Вы можете добавить её в объект COUNTRY_INFO в коде.'
  }
}

// -------------------------------------------------------
// 6. Загрузка GeoJSON и обработка событий по странам
// -------------------------------------------------------

// Переменные для слоя с геометрией стран и для выбранного слоя
let geoLayer = null
let selectedLayer = null

// Загружаем GeoJSON с границами стран
fetch(WORLD_GEOJSON_URL)
  .then((r) => {
    if (!r.ok) throw new Error('HTTP ' + r.status)
    return r.json()
  })
  .then((data) => {
    // Создаём слой GeoJSON и добавляем его на карту
    geoLayer = L.geoJSON(data, {
      style: countryStyle,
      onEachFeature: (feature, layer) => {
        const props = feature.properties || {}
        const iso3 = props['ISO3166-1-Alpha-3']
        const isActive = ACTIVE_ISO3.includes(iso3)

        // Наведение мыши — подсветить страну
        layer.on('mouseover', (e) => {
          e.target.setStyle(hoverStyle())
        })

        // Увод мыши — вернуть стиль, если страна не выбрана
        layer.on('mouseout', (e) => {
          if (selectedLayer && e.target === selectedLayer) {
            // Если это выбранная страна — оставляем стиль "selected"
            selectedLayer.setStyle(selectedStyle(isActive))
          } else {
            // Иначе сбрасываем к стандартному стилю
            geoLayer.resetStyle(e.target)
          }
        })

        // Клик по стране (или тап на мобильном)
        layer.on('click', (e) => {
          const clickedLayer = e.target

          // Если до этого была выбрана другая страна — сбрасываем её стиль
          if (selectedLayer && selectedLayer !== clickedLayer) {
            geoLayer.resetStyle(selectedLayer)
          }

          // Запоминаем новый выбранный слой
          selectedLayer = clickedLayer
          selectedLayer.setStyle(selectedStyle(isActive))

          // Зумим карту к границам выбранной страны
          const bounds = selectedLayer.getBounds()
          map.fitBounds(bounds, { maxZoom: 6 })

          // Обновляем панель информации
          showCountryInfo(props)
        })
      },
    }).addTo(map)

    // Подгоняем стартовый обзор карты по всем странам
    map.fitBounds(geoLayer.getBounds())
  })
  .catch((err) => {
    console.error(err)
    elTitle.textContent = 'Ошибка загрузки карты'
    elStatus.textContent = ''
    elDetails.textContent =
      'Не удалось загрузить данные GeoJSON. Проверьте подключение к интернету. Файл берётся с GitHub.'
  })

import { useState } from 'react';
import { ArrowRight, CircleDot, Ship, TrainFront } from 'lucide-react';
import { ArchiveTag } from './SiteLayout';

type TransportView = 'east' | 'west' | 'crossing';
const transportTabs: { id: TransportView; label: string; place: string }[] = [
  { id: 'east', label: 'Железные дороги', place: 'КОЛЫБЕЛЬ · ВОСТОК' },
  { id: 'west', label: 'Вечный Состав', place: 'ДИКОБЕРЕЖЬЕ · ЗАПАД' },
  { id: 'crossing', label: 'Переправа', place: 'ПРОЛИВ ПЕПЛА' },
];

export function TransportExplorer() {
  const [active, setActive] = useState<TransportView>('east');

  return (
    <section className="transport-explorer" aria-label="Транспорт Оковья">
      <div className="transport-tabs" role="tablist" aria-label="Выбрать транспортный раздел">
        {transportTabs.map((tab) => (
          <button key={tab.id} role="tab" type="button" aria-selected={active === tab.id} aria-controls="transport-panel" className={active === tab.id ? 'is-active' : ''} onClick={() => setActive(tab.id)}>
            <span>{tab.place}</span><strong>{tab.label}</strong><ArrowRight size={16} />
          </button>
        ))}
      </div>

      <div className={`transport-panel transport-panel-${active}`} id="transport-panel" role="tabpanel" aria-live="polite" key={active}>
        {active === 'east' && (
          <div className="transport-detail transport-east">
            <div className="transport-copy">
              <div className="eyebrow"><span className="eyebrow-index">01</span><span>СЕТЬ КОЛЫБЕЛИ</span></div>
              <ArchiveTag tone="light">ВОСТОЧНЫЙ КОНТИНЕНТ</ArchiveTag>
              <h2>Путь, который соединяет губернии.</h2>
              <p>На Колыбели действует собственная железнодорожная сеть: станции, узлы и линии связывают провинции Державы Колёс. Её нельзя смешивать с Вечным Составом — это отдельный объект западного континента.</p>
              <div className="transport-facts">
                <div><strong>25</strong><span>линий<br />в рабочей схеме</span></div>
                <div><strong>02</strong><span>морских<br />пути</span></div>
                <div><strong>E01–E15</strong><span>провинции<br />Колыбели</span></div>
              </div>
              <p className="transport-source-note"><CircleDot size={14} /> Линии и имена сети опубликованы как рабочая схема; часть привязок в документе помечена «предложение».</p>
            </div>
            <figure className="transport-map-art">
              <img src="/images/cradle-rail-network.webp" alt="Карта рельсовой сети Колыбели с обозначениями станций и линий" loading="lazy" />
              <figcaption><span>КОЛЫБЕЛЬ / РАБОЧАЯ СХЕМА</span><span>Документ 28 · не схема Дикобережья</span></figcaption>
            </figure>
          </div>
        )}

        {active === 'west' && (
          <div className="transport-detail transport-west">
            <figure className="train-concept-art">
              <img src="/images/eternal-train.webp" alt="Эскиз паровоза Вечного Состава на состаренной бумаге" loading="lazy" />
              <figcaption><span>ПАСПОРТНЫЙ ЭСКИЗ</span><span>Визуальное направление · не скриншот</span></figcaption>
            </figure>
            <div className="transport-copy">
              <div className="eyebrow"><span className="eyebrow-index">02</span><span>ДИКОБЕРЕЖЬЕ · ЗАПАД</span></div>
              <ArchiveTag tone="red">УНИКАЛЬНЫЙ ДВИЖУЩИЙСЯ ГОРОД</ArchiveTag>
              <h2>Вечный Состав — город в пути.</h2>
              <p>Паровоз, тендер и жилые вагоны собираются в подвижный хаб: в нём есть касса, таверна, лазарет, цех и жилые районы. Это конкретный поезд-город Дикобережья — не название железнодорожной системы всего мира.</p>
              <div className="train-measurement">
                <div><TrainFront size={20} strokeWidth={1.25} /><strong>12</strong><span>вагонов</span></div>
                <div><span className="measurement-dash">04 + 08</span><span>служебных<br />и жилых</span></div>
                <div><strong>≈240 м</strong><span>длина<br />по внутреннему чертежу</span></div>
              </div>
              <p className="transport-source-note"><CircleDot size={14} /> Число вагонов и планировка — из документа 21. Показанный паровоз — концепт-эскиз команды.</p>
            </div>
          </div>
        )}

        {active === 'crossing' && (
          <div className="transport-detail transport-crossing">
            <div className="transport-copy">
              <div className="eyebrow"><span className="eyebrow-index">03</span><span>ПРОЛИВ ПЕПЛА</span></div>
              <ArchiveTag tone="light">МЕЖДУ КОНТИНЕНТАМИ</ArchiveTag>
              <h2>Переправа — не короткий путь.</h2>
              <p>Цепь паромных станций и рельсовый дюкер пересекают пролив на древних Жилах-мостах. По канону это единственный легальный переход между континентами; морской паром также заходит на таможенный остров.</p>
              <div className="crossing-route" aria-label="Маршрут морского парома">
                <span>Мглистая Пристань</span><i /><span>Таможенный остров</span><i /><span>Полукружье</span>
              </div>
              <p className="transport-source-note"><Ship size={14} /> Маршрут парома «Пристань — Полукружье» указан в документах мира; тарифы и расписание не публикуются здесь как игровые обещания.</p>
            </div>
            <figure className="crossing-art">
              <img src="/images/ferry-train.webp" alt="Концепт паромной переправы с железнодорожными путями и движущимся составом" loading="lazy" />
              <figcaption><span>ПЕРЕПРАВА</span><span>Станция, пролив и таможенный маршрут</span></figcaption>
            </figure>
          </div>
        )}
      </div>
    </section>
  );
}

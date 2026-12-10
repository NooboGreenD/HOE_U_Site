import { ArrowUpRight, CircleDot, Compass, Orbit } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MapExplorer } from '../components/MapExplorer';
import { ArchiveTag, PageHero, Reveal, SEO, SectionHeading } from '../components/SiteLayout';

const inheritance = [
  { number: '01', term: 'Ковчег', text: 'Корабль-семя неизвестной цивилизации; лежит под озером Око.' },
  { number: '02', term: 'Жилы', text: 'Подземные нервные пути и ткань-проводник Наследия.' },
  { number: '03', term: 'Резонанс', text: 'Локальное изменение физики вокруг Жил — не магия.' },
  { number: '04', term: 'Шов', text: 'Аномальный шрам между континентами; его визуальный язык пока не утверждён.' },
];

export function WorldPage() {
  return (
    <>
      <SEO title="Мир Оковья" description="Исследуй Дикобережье и Колыбель, провинции, географию и карту мира HOE. Неутверждённые детали отмечены отдельно." />
      <PageHero
        index="01"
        eyebrow="МИР · ГЕОГРАФИЯ · ПРОВИНЦИИ"
        title="Оковье"
        description="Мир, который семь веков собирал себя заново после Падения. Два континента, государства и пути существуют здесь не ради одного путника."
        image="/images/ashwood-overview.webp"
        imageAlt="Пепельный бор: рыжая хвоя, рельсовый путь и Жилы в земле"
        note="КОД ПРОЕКТА · HOE"
      />

      <section className="world-record section-pad">
        <div className="shell world-record-grid">
          <Reveal className="world-record-lead">
            <div className="eyebrow"><span className="eyebrow-index">ДОСЬЕ / 02</span><span>БИБЛИЯ МИРА</span></div>
            <h2>Наследие не было построено людьми.</h2>
            <p>С орбиты упал Ковчег. Он не сгорел и не взорвался — он пророс. Люди не поняли его устройство, но научились жить рядом с ним: через ремесло, пар, латунь и осторожное обращение с Жилами.</p>
            <p className="world-record-foot">Сейчас — 700-й год Пепла. Резонанс усиливается; причины этого по-разному объясняют разные силы Оковья.</p>
            <Link className="text-link" to="/istoriya">Открыть хронологию <ArrowUpRight size={16} /></Link>
          </Reveal>
          <Reveal className="inheritance-index" delay={100}>
            <div className="inheritance-index-head"><span>СЛОВАРЬ НАСЛЕДИЯ</span><Orbit size={17} strokeWidth={1.3} /></div>
            {inheritance.map((entry) => (
              <div className="inheritance-row" key={entry.number}>
                <span>{entry.number}</span><div><strong>{entry.term}</strong><p>{entry.text}</p></div><CircleDot size={14} strokeWidth={1.2} />
              </div>
            ))}
            <div className="inheritance-index-foot"><ArchiveTag tone="red">НАСЛЕДИЕ · НЕ МАГИЯ</ArchiveTag><span>02 / 05</span></div>
          </Reveal>
        </div>
      </section>

      <section className="map-section section-pad section-dark">
        <div className="shell">
          <MapExplorer />
        </div>
      </section>

      <section className="continent-records section-pad">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="02 / КОНТИНЕНТЫ"
              eyebrow="ДВЕ СТОРОНЫ ПРОЛИВА ПЕПЛА"
              title={<>Одна история Падения.<br />Разные способы жить дальше.</>}
              description="Названия и особенности ниже взяты из внутренней библии мира. Открытые биомы и спорные границы не выдаются за утверждённый канон."
            />
          </Reveal>
          <div className="continent-record-grid">
            <Reveal className="continent-record-card" delay={60}>
              <img src="/images/lilac-coast.webp" alt="Вересковые холмы Лиловой Прибрежи и гавань на западном берегу" loading="lazy" />
              <div className="continent-record-card-copy">
                <div className="record-card-top"><span>ЗАПАД · W01—W06</span><ArchiveTag tone="red">ДИКОБЕРЕЖЬЕ</ArchiveTag></div>
                <h3>Берег, который не подчинился одной державе.</h3>
                <p>Дикобережье — край Вольных Баронств и вольных городов. Осколков здесь много; побережья рваные, а поселения держатся вокруг собственных дорог и промыслов.</p>
                <ul><li>Стужень — город на северных фьордах.</li><li>Угольный Край — округ Капища Углей.</li><li>Пепельный бор — стартовый лес в документации.</li></ul>
                <Link to="/mir#karta">Найти на карте <ArrowUpRight size={15} /></Link>
              </div>
            </Reveal>
            <Reveal className="continent-record-card" delay={140}>
              <img src="/images/misty-harbor.webp" alt="Каналы, набережные и рельсовый путь Мглистого Поморья в утреннем тумане" loading="lazy" />
              <div className="continent-record-card-copy">
                <div className="record-card-top"><span>ВОСТОК · E01—E15</span><ArchiveTag>КОЛЫБЕЛЬ</ArchiveTag></div>
                <h3>Губернии, соединённые рельсом.</h3>
                <p>Колыбель — сердце Державы Колёс. Здесь находятся Валт, озеро Око и самостоятельная железнодорожная сеть восточного континента.</p>
                <ul><li>Валт — столица за тройными стенами.</li><li>Мглистое Поморье — западный берег Колыбели.</li><li>Железные дороги Колыбели — отдельная система путей.</li></ul>
                <Link to="/transport">Изучить железные дороги <ArrowUpRight size={15} /></Link>
              </div>
            </Reveal>
          </div>
          <p className="caption-line"><Compass size={15} /> География основана на библии мира HOE_U; карта выше — интерактивная демонстрационная проекция.</p>
        </div>
      </section>

      <section className="world-open-questions section-pad section-paper">
        <div className="shell open-questions-grid">
          <Reveal>
            <div className="eyebrow"><span className="eyebrow-index">03 / ЧЕСТНО О ГРАНИЦАХ ЗНАНИЯ</span><span>ЧТО ЕЩЁ НЕ ЗАФИКСИРОВАНО</span></div>
            <h2>Архив не обязан<br />делать вид, что знает всё.</h2>
          </Reveal>
          <Reveal className="open-questions-copy" delay={100}>
            <p>Внутренние документы отмечают отдельные провинции и биомы как открытые или рабочие. Для таких мест сайт показывает только подтверждённое название и не дорисовывает историю.</p>
            <p>Точная проекция карты и границы требуют сверки; финальный визуальный язык Шва также не утверждён. Поэтому карта помечена как схема, а не как игровая навигация.</p>
            <Link to="/razrabotka">О статусе материалов <ArrowUpRight size={15} /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

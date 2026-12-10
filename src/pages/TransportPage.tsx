import { ArrowUpRight, CableCar, Sailboat, Truck, Wind } from 'lucide-react';
import { TransportExplorer } from '../components/TransportExplorer';
import { ArchiveTag, PageHero, Reveal, SEO, SectionHeading } from '../components/SiteLayout';

const otherRoutes = [
  { icon: Truck, title: 'По земле', tag: 'ЖИВОТНЫЕ · ПАР', text: 'Внутренний транспортный документ описывает верховых и тягловых животных, паровые машины и дрезины для узкоколейных путей.' },
  { icon: Sailboat, title: 'По воде', tag: 'РЕКИ · ПРОТОКИ · МОРЕ', text: 'Лодки и паровые суда обслуживают реки, каналы и побережья. Пролив Пепла пересекается по правилам Переправы.' },
  { icon: CableCar, title: 'Под землёй', tag: 'ЖИЛЫ · ТУННЕЛИ', text: 'В туннелях-Жилах предусмотрены пульс-сани: быстрый, но зависимый от состояния Резонанса путь.' },
  { icon: Wind, title: 'В воздухе', tag: 'МАЧТЫ · ДИРИЖАБЛИ', text: 'Документы описывают воздушные линии и жилолёты. Погода и состояние Жилы ограничивают их движение.' },
];

export function TransportPage() {
  return (
    <>
      <SEO title="Пути и транспорт" description="Железнодорожная сеть Колыбели, уникальный поезд-город Дикобережья и Переправа между континентами — отдельные транспортные системы HOE." />
      <PageHero
        index="04"
        eyebrow="ЖЕЛЕЗНЫЕ ДОРОГИ · СОСТАВ · ПЕРЕПРАВА"
        title="Пути не одинаковы."
        description="На востоке — железнодорожная сеть Колыбели. На западе — уникальный движущийся город Вечный Состав. Между ними — Переправа через пролив Пепла."
        image="/images/misty-harbor.webp"
        imageAlt="Железнодорожный путь проходит по краю туманной гавани Мглистого Поморья"
        note="ТРАНСПОРТ · ТРИ РАЗНЫХ ИСТОРИИ"
      />

      <section className="transport-intro section-pad">
        <div className="shell transport-intro-grid">
          <Reveal>
            <div className="eyebrow"><span className="eyebrow-index">ДОСЬЕ / 22</span><span>ЛОГИСТИКА ОКОВЬЯ</span></div>
            <h2>Дорога задаёт расстояние.</h2>
          </Reveal>
          <Reveal className="transport-intro-copy" delay={100}>
            <p>Транспорт — не декорация. Железная дорога связывает станции и торговлю, поезд даёт убежище в пути, а пролив напоминает, что между континентами есть граница.</p>
            <ArchiveTag tone="red">СИСТЕМЫ НЕ СМЕШИВАЮТСЯ</ArchiveTag>
          </Reveal>
        </div>
      </section>

      <section className="transport-main-section section-pad section-dark">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="01 / ТРАНСПОРТНЫЙ АТЛАС"
              eyebrow="ВЫБЕРИ ДОРОГУ"
              title="Сеть. Город. Переправа."
              description="Переключай вкладки — каждая показывает собственный регион и роль транспорта."
            />
          </Reveal>
          <Reveal delay={80}><TransportExplorer /></Reveal>
        </div>
      </section>

      <section className="other-routes-section section-pad">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="02 / ПОМИМО РЕЛЬС"
              eyebrow="ДРУГИЕ СПОСОБЫ ДОБРАТЬСЯ"
              title="Не всякий путь проходит по шпалам."
              description="Краткий каталог основан на транспортном документе HOE_U. Точные игровые правила и доступность отдельных средств не публикуются как обещание релиза."
            />
          </Reveal>
          <div className="other-routes-grid">
            {otherRoutes.map((route, index) => {
              const Icon = route.icon;
              return (
                <Reveal className="other-route-card" delay={index * 70} key={route.title}>
                  <div className="other-route-top"><span>0{index + 1}</span><Icon size={21} strokeWidth={1.3} /></div>
                  <span className="other-route-tag">{route.tag}</span>
                  <h3>{route.title}</h3>
                  <p>{route.text}</p>
                  <span className="other-route-rule" />
                </Reveal>
              );
            })}
          </div>
          <div className="other-routes-source"><span>Источник: docs/22_transport.md</span><a href="https://github.com/NooboGreenD/HOE_U/blob/main/docs/22_transport.md" target="_blank" rel="noreferrer">Открыть исходный документ <ArrowUpRight size={14} /></a></div>
        </div>
      </section>

      <section className="transport-principle section-pad section-paper">
        <div className="shell transport-principle-inner">
          <div><ArchiveTag>ПРИНЦИП МИРА</ArchiveTag><h2>Не каждый транспорт<br />ведёт куда угодно.</h2></div>
          <p>Рельсы, переправа, туннели и воздушные мачты связаны с экономикой, географией и Резонансом. Чем дальше путь от привычной станции, тем больше он зависит от людей и состояния мира.</p>
        </div>
      </section>
    </>
  );
}

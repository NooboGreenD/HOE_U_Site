import { ArrowUpRight, CircleDot } from 'lucide-react';
import { FactionExplorer } from '../components/FactionExplorer';
import { ArchiveTag, PageHero, Reveal, SEO, SectionHeading } from '../components/SiteLayout';

export function FactionsPage() {
  return (
    <>
      <SEO title="Фракции Оковья" description="Держава Колёс, Латунный Синод, Жестянщики, Резчики, Вольные Баронства, Эхо-братства и дорожная артель Вечного Состава." />
      <PageHero
        index="03"
        eyebrow="ГОСУДАРСТВА · ЦЕХИ · ОБЩИНЫ"
        title="Семь сил. Ни одной общей правды."
        description="Фракции Оковья спорят о власти, дорогах и Наследии. Их взгляды нельзя свести к одной шкале добра и зла."
        image="/images/stuzhen-fjord.webp"
        imageAlt="Стужень: город у северного фьорда, каменных стен и тёмных склонов"
        note="ФРАКЦИИ · КАНОН МИРА"
      />

      <section className="factions-intro section-pad">
        <div className="shell factions-intro-grid">
          <Reveal>
            <div className="eyebrow"><span className="eyebrow-index">ДОСЬЕ / 06</span><span>ИНТЕРЕСЫ И ТОЛКОВАНИЯ</span></div>
            <h2>Наследие у каждого<br />говорит на своём языке.</h2>
          </Reveal>
          <Reveal className="factions-intro-aside" delay={100}>
            <p>Силам приходится торговаться, помогать друг другу и нарушать собственные правила. Их знаки и территории различаются — и ни одна фракция не владеет всей историей Оковья.</p>
            <div><span>7</span><span>ФРАКЦИЙ В БИБЛИИ МИРА</span></div>
          </Reveal>
        </div>
      </section>

      <section className="factions-catalog-section section-pad section-dark">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="01 / КАТАЛОГ"
              eyebrow="ДОКУМЕНТАЛЬНЫЕ КАРТОЧКИ"
              title="Кто держит путь, кто — печать."
              description="Выбери категорию или карточку. Пиктограммы здесь служат навигацией и не заменяют официальные знаки фракций."
            />
          </Reveal>
          <Reveal delay={80}><FactionExplorer /></Reveal>
        </div>
      </section>

      <section className="faction-notes section-pad section-paper">
        <div className="shell faction-notes-grid">
          <Reveal className="faction-notes-lead">
            <ArchiveTag tone="red">ПРАВИЛО СИМВОЛИКИ</ArchiveTag>
            <h2>Знак — часть истории, не украшение.</h2>
            <p>Архив сохраняет зафиксированные в документах символы и отдельно сообщает, если общего знака нет. Новые логотипы фракциям не придумываются.</p>
            <a className="text-link" href="https://github.com/NooboGreenD/HOE_U/blob/main/docs/25_faction_symbols.md" target="_blank" rel="noreferrer">Читать символику в исходной документации <ArrowUpRight size={15} /></a>
          </Reveal>
          <Reveal className="faction-symbol-checklist" delay={100}>
            <div><span><CircleDot size={14} /> 01</span><p>Красный — цвет огня, тревоги и отдельных сигналов, а не фракционных эмблем.</p></div>
            <div><span><CircleDot size={14} /> 02</span><p>У Вольных Баронств нет общего знака: у каждого рода свой стяг.</p></div>
            <div><span><CircleDot size={14} /> 03</span><p>Знак «Вечного Состава» — колокол в петле, не колесо и не государственная печать.</p></div>
            <div><span><CircleDot size={14} /> 04</span><p>Крестов в символике Оковья нет.</p></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

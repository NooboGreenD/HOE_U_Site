import { ArrowUpRight, BookOpenText, Flame, Landmark, ScrollText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Timeline } from '../components/Timeline';
import { ArchiveTag, PageHero, Reveal, SEO, SectionHeading } from '../components/SiteLayout';

const historicalNotes = [
  { icon: Flame, number: '00', title: 'Падение · 0 л.П.', text: 'Ковчег падает на Оковье. Это начало календаря лет Пепла.' },
  { icon: Landmark, number: '01', title: 'Осколки и Жилы', text: 'За века общество выстраивает новый быт вокруг наследия Ковчега.' },
  { icon: ScrollText, number: '02', title: 'Рельсовый Договор · 690 л.П.', text: 'Договор закрепляет статус-кво после большой войны; открытые войны сменяются экспедициями, тарифами и саботажем.' },
];

export function HistoryPage() {
  return (
    <>
      <SEO title="История Оковья" description="Хронология лет Пепла: Падение Ковчега, эпохи Прорастания и Приручения, Колёсный век и Рельсовый Договор." />
      <PageHero
        index="02"
        eyebrow="ЛЕТОПИСЬ · ЭПОХИ · СОБЫТИЯ"
        title="Семьсот лет Пепла"
        description="Календарь Оковья отсчитывает время от Падения. Здесь нет истории одного героя — только эпохи, которые оставили след на двух континентах."
        image="/images/coal-shrine.webp"
        imageAlt="Шпиль-реликварий Капища Углей над озером в вечернем свете"
        note="НАСТОЯЩЕЕ ВРЕМЯ · 700 Л.П."
      />

      <section className="history-intro section-pad">
        <div className="shell history-intro-grid">
          <Reveal>
            <div className="eyebrow"><span className="eyebrow-index">ХРОНОЛОГИЯ / 02.01</span><span>ОТ ПАДЕНИЯ К КОЛЁСНОМУ ВЕКУ</span></div>
            <h2>Не все события<br />сохранили дату.</h2>
          </Reveal>
          <Reveal className="history-intro-copy" delay={100}>
            <p>Библия мира задаёт границы эпох, но не заполняет каждый год отдельным событием. В ленте отмечены только даты и переходы, указанные в документации.</p>
            <div className="history-source-chip"><BookOpenText size={16} /><span>Источник: docs/02_world_bible.md · §3, §8</span></div>
            <Link className="text-link history-bible-link" to="/bibliya">Открыть полную Библию мира <ArrowUpRight size={15} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="history-timeline-section section-pad section-paper">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="01 / ВРЕМЕННАЯ ШКАЛА"
              eyebrow="ЭПОХИ ОКОВЬЯ"
              title="Выбери эпоху в летописи."
              description="Нажми на отметку, чтобы прочитать её краткую запись. Даты приведены в летах Пепла — л.П."
            />
          </Reveal>
          <Reveal delay={80}><Timeline /></Reveal>
        </div>
      </section>

      <section className="history-notes section-pad section-dark">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="02 / ОПОРНЫЕ СОБЫТИЯ"
              eyebrow="ЗАПИСИ, КОТОРЫЕ МЕНЯЮТ КОНТЕКСТ"
              title="Мир помнит последствия."
              description="Падение, Наследие и договор определяют повседневную жизнь людей — даже если они никогда не отправлялись в экспедицию."
            />
          </Reveal>
          <div className="historical-note-list">
            {historicalNotes.map((note, index) => {
              const Icon = note.icon;
              return (
                <Reveal className="historical-note" delay={index * 80} key={note.number}>
                  <span className="historical-note-number">{note.number}</span>
                  <span className="historical-note-icon"><Icon size={20} strokeWidth={1.3} /></span>
                  <div><span>ЛЕТОПИСЬ / {note.number}</span><h3>{note.title}</h3><p>{note.text}</p></div>
                  <ArchiveTag tone="light">ИСТОЧНИК · HOE_U</ArchiveTag>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="history-footer-note section-pad">
        <div className="shell history-footer-note-inner">
          <div className="history-footer-emblem"><BookOpenText size={24} strokeWidth={1.25} /></div>
          <div><span>ПРИНЦИП АРХИВА</span><p>Пробел в летописи остаётся пробелом. Если точной даты или утверждённого события нет в материалах команды, сайт не заполняет его вымыслом.</p></div>
          <ArchiveTag tone="red">БЕЗ НЕПОДТВЕРЖДЁННЫХ ДАТ</ArchiveTag>
        </div>
      </section>
    </>
  );
}

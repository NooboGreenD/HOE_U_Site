import { ArrowUpRight, FileText, Image, MessageSquareText, ShieldCheck } from 'lucide-react';
import { ConceptGallery } from '../components/ConceptGallery';
import { ArchiveTag, PageHero, Reveal, SEO, SectionHeading } from '../components/SiteLayout';
import { roadmapPhases } from '../data/content';

const requestedMaterials = [
  'Утверждённый логотип HOE, брендбук и правила использования названия «Звёздный Тлен» — оно пока обозначено как рабочее.',
  'Подтверждённая публичная карта: финальная проекция, границы провинций, статусы биомов и подписи без псевдотекста.',
  'Игровые скриншоты или видео с пометками, что именно уже реализовано. Текущие изображения — концепт-направление, не скриншоты.',
  'Единый публичный статус разработки и согласованная версия дорожной карты без неподтверждённых сроков.',
  'Официальные контакты и социальные ссылки, адрес для прессы и правила обратной связи.',
  'Разрешения, кредиты и финальные версии визуальных материалов для публичного использования.',
];

export function DevelopmentPage() {
  return (
    <>
      <SEO title="Разработка HOE" description="Публичный архив разработки HOE: концепт-галерея, пустой пока дневник команды, рабочая схема фаз и материалы, необходимые для согласованной публикации." />
      <PageHero
        index="06"
        eyebrow="ДОКУМЕНТЫ · ГАЛЕРЕЯ · ДНЕВНИК"
        title="Проект ещё пишет свою историю."
        description="Здесь собраны только доступные материалы. Если публичного подтверждения нет, мы оставляем место пустым — и не превращаем внутренний план в обещание игроку."
        image="/images/steppe-overview.webp"
        imageAlt="Степь Колесниц: просторная равнина, копна-городок и далёкие башни"
        note="ПУБЛИЧНЫЙ АРХИВ · БЕЗ ДАТЫ РЕЛИЗА"
      />

      <section className="development-status section-pad">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="01 / ЧТО ЕСТЬ В АРХИВЕ"
              eyebrow="СОСТОЯНИЕ ИСТОЧНИКОВ"
              title="Документация есть. Публичный статус нужно сверить."
              description="Исходный пакет HOE_U обозначен как v0.7 и «пре-продакшн» (2026-12). В отдельных производственных документах описаны закрытые внутренние гейты F1–F3 и задачи F4. Это разные уровни отчётности, поэтому здесь они не объявляются единым публичным статусом."
            />
          </Reveal>
          <div className="development-fact-grid">
            <Reveal className="development-fact-card" delay={40}><FileText size={20} /><span>ИСТОЧНИК</span><strong>HOE_U · docs/</strong><small>Внутренняя документация мира и разработки</small></Reveal>
            <Reveal className="development-fact-card" delay={100}><ShieldCheck size={20} /><span>ВЕРСИЯ ПАКЕТА</span><strong>v0.7</strong><small>Пометка источника: пре-продакшн · 2026-12</small></Reveal>
            <Reveal className="development-fact-card" delay={160}><MessageSquareText size={20} /><span>ПУБЛИЧНЫЕ НОВОСТИ</span><strong>Не предоставлены</strong><small>Не заменяем их фиктивными публикациями</small></Reveal>
            <Reveal className="development-fact-card" delay={220}><Image size={20} /><span>ИЗОБРАЖЕНИЯ</span><strong>Концепт-направление</strong><small>В игровом качестве скриншоты не предоставлены</small></Reveal>
          </div>
          <div className="development-source-link"><a href="https://github.com/NooboGreenD/HOE_U/tree/main/docs" target="_blank" rel="noreferrer">Открыть исходную документацию HOE_U <ArrowUpRight size={15} /></a><span>Названия, факты и подписи сверяйте с первичными файлами проекта.</span></div>
        </div>
      </section>

      <section className="roadmap-section section-pad section-dark">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="02 / ЭТАПЫ"
              eyebrow="СХЕМА ИЗ ВНУТРЕННЕГО ПЛАНА"
              title="Дорожная карта без обещаний по срокам."
              description="Порядок фаз перечислен в docs/07_roadmap_milestones.md. Карточки не являются публичным подтверждением текущего прогресса. Дата выхода игры не объявлена."
            />
          </Reveal>
          <div className="roadmap-list">
            {roadmapPhases.map((phase, index) => (
              <Reveal className="roadmap-card" delay={index * 55} key={phase.id}>
                <span className="roadmap-phase-id">{phase.id}</span>
                <div><h3>{phase.title}</h3><p>{phase.description}</p></div>
                <span className="roadmap-phase-index">ЭТАП {String(index + 1).padStart(2, '0')}</span>
              </Reveal>
            ))}
          </div>
          <div className="roadmap-caveat"><span className="status-dot" /><p>План — документальный каркас. Сроки и текущая фаза должны быть подтверждены командой перед любой публичной коммуникацией.</p></div>
        </div>
      </section>

      <section className="development-gallery-section section-pad section-paper" id="galereya">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="03 / ГАЛЕРЕЯ"
              eyebrow="ОБРАЗЫ МИРА HOE"
              title="Концепты, а не обещание готового кадра."
              description="Материалы перенесены из внутреннего пакета референсов. Нажми на изображение, чтобы открыть его крупно; листай стрелками или клавиатурой."
            />
          </Reveal>
          <Reveal delay={70}><ConceptGallery /></Reveal>
          <p className="gallery-legal-note">Все изображения подписаны по исходным файлам документации. Концепт-изображения могут быть сгенерированными арт-направлениями и не должны использоваться как финальные игровые скриншоты.</p>
        </div>
      </section>

      <section className="dev-journal-section section-pad">
        <div className="shell dev-journal-grid">
          <Reveal className="dev-journal-heading">
            <div className="eyebrow"><span className="eyebrow-index">04 / ДНЕВНИК</span><span>ЗАПИСИ КОМАНДЫ</span></div>
            <h2>Ни одной выдуманной новости.</h2>
            <p>Публичный дневник разработки появится, когда команда предоставит согласованные записи и материалы.</p>
          </Reveal>
          <Reveal className="dev-journal-empty" delay={100}>
            <span>АРХИВ ОЖИДАЕТ ПЕРВОЙ ПУБЛИКАЦИИ</span>
            <strong>ЛИСТ 000</strong>
            <p>Сейчас записи не опубликованы. Мы не добавляем фиктивные даты, патчноуты или планы выхода.</p>
            <ArchiveTag tone="red">ПУБЛИКАЦИЙ НЕТ</ArchiveTag>
          </Reveal>
        </div>
      </section>

      <section className="materials-section section-pad section-paper">
        <div className="shell materials-layout">
          <Reveal className="materials-intro">
            <div className="eyebrow"><span className="eyebrow-index">05 / НУЖНО ОТ КОМАНДЫ</span><span>ДЛЯ ЗАПУСКА ПУБЛИЧНОГО ПОРТАЛА</span></div>
            <h2>Что поможет сделать архив официальным.</h2>
            <p>Пока эти материалы не получены, сайт честно отмечает ограничения и не подменяет их макетными фактами.</p>
          </Reveal>
          <Reveal className="materials-list" delay={100}>
            {requestedMaterials.map((material, index) => (
              <div className="materials-list-item" key={material}><span>0{index + 1}</span><p>{material}</p></div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}

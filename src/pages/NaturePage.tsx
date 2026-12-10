import { ArrowUpRight, Leaf, Scale } from 'lucide-react';
import { ConceptGallery } from '../components/ConceptGallery';
import { NatureExplorer } from '../components/NatureExplorer';
import { ArchiveTag, PageHero, Reveal, SEO, SectionHeading } from '../components/SiteLayout';
import { bestiaryReferences } from '../data/content';

export function NaturePage() {
  return (
    <>
      <SEO title="Бестиарий и природа" description="Биомы, существа и ресурсы Оковья по документации HOE_U. Доступные арт-материалы отделены от неутверждённых иллюстраций." />
      <PageHero
        index="05"
        eyebrow="БИОМЫ · БЕСТИАРИЙ · РЕСУРСЫ"
        title="Жизнь меняется под Жилами."
        description="Фауна Оковья остаётся местной. Резонанс меняет её поведение, а люди учатся читать сигналы среды — от молчания птиц до звенящего тумана."
        image="/images/vein-tunnel.webp"
        imageAlt="Подземный туннель-Жила с рельсовой дорожкой и холодными корнями Наследия"
        note="ПРИРОДА · КАНОН И ОТКРЫТЫЕ МАТЕРИАЛЫ"
      />

      <section className="nature-intro section-pad">
        <div className="shell nature-intro-grid">
          <Reveal>
            <div className="eyebrow"><span className="eyebrow-index">ДОСЬЕ / 12</span><span>ЭКОЛОГИЯ БЕЗ «МОБОВ»</span></div>
            <h2>У каждого вида<br />есть место в среде.</h2>
          </Reveal>
          <Reveal className="nature-intro-aside" delay={100}>
            <p>Существа служат частью экологии: падальщики, распространители спор, индикаторы Тревоги или опасность, которую разумнее обойти. Эхо — люди под Тленом, а не безликие зомби.</p>
            <div className="nature-principles"><span><Leaf size={15} /> МЕСТНАЯ ЖИЗНЬ</span><span><Scale size={15} /> УГРОЗА ПО КЛАССАМ</span></div>
          </Reveal>
        </div>
      </section>

      <section className="nature-catalog-section section-pad section-paper">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="01 / ПОЛЕВОЙ КАТАЛОГ"
              eyebrow="БИОМЫ · ВИДЫ · НАСЛЕДИЕ"
              title="Открой каталог наблюдений."
              description="Сведения взяты из рабочих документов мира. Концепт-изображения подписаны отдельно; отсутствие арта не заполняется случайными картинками."
            />
          </Reveal>
          <Reveal delay={80}><NatureExplorer /></Reveal>
        </div>
      </section>

      <section className="bestiary-reference-section section-pad section-dark" id="art-ref">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="02 / ВИЗУАЛЬНЫЙ АРХИВ"
              eyebrow="РЕФЕРЕНСЫ · БЕСТИАРИЙ"
              title="Листы предварительной проработки."
              description="Команда передала дополнительные референсы для визуального направления видов. Откройте лист крупно; они не подтверждают финальный облик существ в игре."
            />
          </Reveal>
          <Reveal className="bestiary-reference-notice" delay={50}>
            <ArchiveTag tone="red">DEMO · НЕУТВЕРЖДЁННЫЕ ЛИСТЫ</ArchiveTag>
            <p>Подписи, размеры и отдельные детали, добавленные на листах, требуют сверки. Канонические названия, свойства и роли берутся из бестиария HOE_U, а не из надписей на изображениях.</p>
          </Reveal>
          <Reveal delay={90}>
            <ConceptGallery
              items={bestiaryReferences}
              archiveLabel="DEMO · ПРЕДВАРИТЕЛЬНЫЕ ЛИСТЫ · НЕ ИГРОВЫЕ МОДЕЛИ"
              ariaLabel="Галерея предварительных референсов бестиария"
              className="bestiary-reference-gallery"
            />
          </Reveal>
          <p className="gallery-legal-note">Эти материалы предназначены только для визуальной ориентации и не являются точными техническими чертежами. Перед публичным утверждением нужно сверить каждую деталь с командой.</p>
        </div>
      </section>

      <section className="nature-art-note section-pad section-dark">
        <div className="shell nature-art-note-inner">
          <div className="nature-art-note-mark"><Leaf size={23} strokeWidth={1.3} /></div>
          <div><span>ОБ ИЗОБРАЖЕНИЯХ</span><h2>Направление — не финальный арт.</h2><p>Пейзажи взяты из пакета материалов HOE_U; дополнительные листы бестиария переданы отдельно и сжаты для веба. Все они показывают художественное направление, но не подтверждают, что сцена или существо уже реализованы в игре.</p></div>
          <ArchiveTag tone="light">НЕ СКРИНШОТЫ</ArchiveTag>
        </div>
      </section>

      <section className="nature-source-link section-pad">
        <div className="shell nature-source-link-inner">
          <p>В исходном бестиарии описаны классы угрозы, экология видов и открытые вопросы по Шву.</p>
          <a className="button button-outline" href="https://github.com/NooboGreenD/HOE_U/blob/main/docs/12_bestiary.md" target="_blank" rel="noreferrer">Читать исходный бестиарий <ArrowUpRight size={15} /></a>
        </div>
      </section>
    </>
  );
}

import {
  ArrowUpRight,
  Bookmark,
  BookOpenText,
  CircleHelp,
  Compass,
  Leaf,
  Map,
  Search,
  Waves,
} from 'lucide-react';
import { NatureExplorer } from '../components/NatureExplorer';
import { ArchiveTag, PageHero, Reveal, SEO, SectionHeading } from '../components/SiteLayout';

const BESTIARY_SOURCE = 'https://github.com/NooboGreenD/HOE_U/blob/main/docs/';
const ATLAS_PATH = '/bestiary/index.html';
const EMBED_ATLAS_PATH = `${ATLAS_PATH}?embed=1`;

const atlasFeatures = [
  {
    icon: Search,
    index: '01',
    title: 'Поиск по следу',
    description: 'Название, примета, код листа, провинция, выпуск, происхождение встречи и класс угрозы.',
  },
  {
    icon: Map,
    index: '02',
    title: 'Карта провинций',
    description: 'Нажмите на край карты, чтобы увидеть его записи, местные виды и связанные тетради.',
  },
  {
    icon: BookOpenText,
    index: '03',
    title: 'Листы и заметки',
    description: 'Переключайте список и карточки, открывайте лист крупно, читайте приметы, повадки и советы путнику.',
  },
  {
    icon: Bookmark,
    index: '04',
    title: 'Закладки и пары',
    description: 'Сохраняйте наблюдения в браузере и переходите к первому или второму следу.',
  },
  {
    icon: Compass,
    index: '05',
    title: 'Полевые игры',
    description: 'Подписи X, почта IX, журнал VIII, ночная вахта и практикум двойных примет.',
  },
  {
    icon: Waves,
    index: '06',
    title: 'Отдельный морской край',
    description: 'Маршрут Пролива Пепла и десять концептов берега вынесены за счёт 21 провинции.',
  },
];

export function NaturePage() {
  return (
    <>
      <SEO
        title="Бестиарий и природа"
        description="Полный полевой атлас Оковья: поиск по видам и приметам, карта, провинциальные тетради, игры и отдельный морской раздел. Канон, предложения и открытые вопросы разделены."
      />
      <PageHero
        index="05"
        eyebrow="БИОМЫ · БЕСТИАРИЙ · РЕСУРСЫ"
        title="У каждого следа есть причина."
        description="Фауна Оковья — часть среды, а не список целей. Полевой атлас собирает наблюдения по провинциям, классам угрозы и сигналам Резонанса."
        image="/images/vein-tunnel.webp"
        imageAlt="Подземный туннель-Жила с рельсовой дорожкой и холодными корнями Наследия"
        note="ПРИРОДА · ПОЛНЫЙ ПОЛЕВОЙ АТЛАС"
      />

      <section className="nature-intro section-pad">
        <div className="shell nature-intro-grid">
          <Reveal>
            <div className="eyebrow"><span className="eyebrow-index">ДОСЬЕ / 12</span><span>ЭКОЛОГИЯ БЕЗ «МОБОВ»</span></div>
            <h2>Сначала примета.<br />Потом встреча.</h2>
          </Reveal>
          <Reveal className="nature-intro-aside" delay={100}>
            <p>След, поведение и совет путнику помогают прочесть место до контакта. Изменённая фауна, Эхо и машины-руины в документации не смешаны в одну категорию; Слышимым не приписывается облик, пока вопрос остаётся открытым.</p>
            <div className="nature-principles">
              <span><Leaf size={15} /> МЕСТНАЯ ЭКОЛОГИЯ</span>
              <span><Compass size={15} /> СИГНАЛЫ ДО ВСТРЕЧИ</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="nature-catalog-section section-pad section-paper" id="field-atlas">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="01 / ПОЛЕВОЙ АТЛАС"
              eyebrow="ПОИСК · КАРТА · ТЕТРАДИ I–X"
              title="Одна читальня — весь бестиарий."
              description="231 запись о 227 видах в 21 провинции, 90 пронумерованных листов и отдельная серия Пролива Пепла. Дубли наблюдений оставлены на своих местах и не становятся новыми видами."
            />
          </Reveal>

          <Reveal delay={50}>
            <div className="nature-status-grid" aria-label="Как читать статусы материалов">
              <article className="nature-status-card nature-status-canon">
                <ArchiveTag>РЕЛИЗНЫЙ СОСТАВ v0.4</ArchiveTag>
                <h3>Статус списка — не статус сборки UE.</h3>
                <p>В прежний состав входят 15 таксонов. Для конкретных игровых акторов и границ прототипа есть отдельные метки; соседние формы и рисунки не получают их автоматически.</p>
                <a href="https://github.com/NooboGreenD/HOE_U/blob/main/docs/assets/bestiary/README.md" target="_blank" rel="noreferrer">
                  Сверить выпуски I–II <ArrowUpRight size={13} />
                </a>
              </article>
              <article className="nature-status-card nature-status-proposal">
                <ArchiveTag tone="red">ПРЕДЛОЖЕНИЕ · НА ОБСУЖДЕНИИ</ArchiveTag>
                <h3>Не утверждённый канон и не готовая механика.</h3>
                <p>212 дополнительных видов, встречи и новые провинциальные записи помечены в источнике как предложения или материалы на обсуждении. Игры и рисунки не меняют помету.</p>
                <a href={`${BESTIARY_SOURCE}12_bestiary.md`} target="_blank" rel="noreferrer">
                  Состав и статусы · документ 12 <ArrowUpRight size={13} />
                </a>
              </article>
              <article className="nature-status-card nature-status-concept">
                <ArchiveTag tone="light">КОНЦЕПТ · ПРОЛИВ ПЕПЛА</ArchiveTag>
                <h3>Отдельная морская ветка.</h3>
                <p>Десять концептов не входят в счёт 21 провинции. Это материалы отдельного района, а не подтверждение игровых существ или встреч.</p>
                <a href={`${BESTIARY_SOURCE}12_bestiary.md`} target="_blank" rel="noreferrer">
                  Морская серия · §4.22 <ArrowUpRight size={13} />
                </a>
              </article>
              <article className="nature-status-card nature-status-open">
                <ArchiveTag tone="light">ОТКРЫТЫЕ ВОПРОСЫ</ArchiveTag>
                <h3>Проверки отмечены на связанных листах.</h3>
                <p>Фильтр покажет записи с конкретными нерешёнными проверками из §6. Общие вопросы без отдельной карточки находятся в реестре читальни.</p>
                <a href={`${BESTIARY_SOURCE}12_bestiary.md#6-открытые-вопросы`} target="_blank" rel="noreferrer">
                  Открытые вопросы · §6 <ArrowUpRight size={13} />
                </a>
              </article>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="bestiary-launch-panel">
              <div className="bestiary-launch-copy">
                <div className="eyebrow"><span className="eyebrow-index">ЧИТАЛЬНЯ / I–X</span><span>ИНТЕРАКТИВНЫЙ АТЛАС</span></div>
                <h3>Откройте полевой атлас.</h3>
                <p>Ищите вид по следу, сверяйте места на карте, листайте соседние наблюдения и возвращайтесь к сохранённым закладкам. Полевые игры и морской маршрут работают прямо в браузере.</p>
                <div className="bestiary-counts" aria-label="Состав атласа">
                  <div><strong>231</strong><span>ЗАПИСЬ</span></div>
                  <div><strong>227</strong><span>ВИДОВ</span></div>
                  <div><strong>21</strong><span>ПРОВИНЦИЯ</span></div>
                  <div><strong>90 + 10</strong><span>ЛИСТОВ · МОРЕ</span></div>
                </div>
                <div className="bestiary-launch-actions">
                  <a className="button button-primary" href="#atlas-embedded">
                    Перейти к атласу на этой странице <ArrowUpRight size={15} />
                  </a>
                  <a className="bestiary-sea-link" href={`${ATLAS_PATH}#strait-route`}>
                    Открыть отдельную читальню · Пролив Пепла <Waves size={14} />
                  </a>
                </div>
              </div>
              <div className="bestiary-preview" aria-label="Примеры листов атласа">
                <figure className="bestiary-preview-main">
                  <img src="/bestiary/bt-01-brass-stag.jpg" alt="Концептуальный полевой лист 01: олень-латунник и его приметы" loading="lazy" />
                  <figcaption><span>ЛИСТ 01</span><strong>Олень-латунник</strong></figcaption>
                </figure>
                <div className="bestiary-preview-stack">
                  <figure>
                    <img src="/bestiary/bt-30-pit-organback.jpg" alt="Концептуальный полевой лист 30: трубоспин" loading="lazy" />
                    <figcaption><span>ЛИСТ 30</span><strong>Трубоспин</strong></figcaption>
                  </figure>
                  <figure>
                    <img src="/bestiary/reader/strait-97.jpg" alt="Морской концепт листа 97 из отдельной серии Пролива Пепла" loading="lazy" />
                    <figcaption><span>ПП · 97</span><strong>Морская серия</strong></figcaption>
                  </figure>
                </div>
                <p className="bestiary-preview-note">Листы и подписи — художественные материалы источника, не игровые скриншоты и не подтверждённые модели.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="bestiary-feature-grid" aria-label="Возможности интерактивного атласа">
              {atlasFeatures.map(({ icon: Icon, index, title, description }) => (
                <article className="bestiary-feature" key={index}>
                  <div className="bestiary-feature-top"><span>{index}</span><Icon size={17} strokeWidth={1.5} aria-hidden="true" /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </Reveal>

          <p className="bestiary-status-footnote">
            Статус может различаться у соседних записей: портал также использует метки «имя утверждено», «смешанный статус» и «план». Печатные PDF открываются в исходном репозитории; карты и интерактивный атлас доступны здесь.
          </p>

          <section className="nature-atlas-embed" id="atlas-embedded" aria-labelledby="nature-atlas-embed-title">
            <div className="nature-atlas-embed-heading">
              <div>
                <span className="eyebrow"><span className="eyebrow-index">ЧИТАЛЬНЯ / ВСТРОЕННЫЙ АТЛАС</span><span>ПОИСК · КАРТА · ИГРЫ</span></span>
                <h3 id="nature-atlas-embed-title">Полный атлас — прямо здесь.</h3>
                <p>Фильтруйте записи, открывайте листы, сохраняйте закладки и переходите к полевым упражнениям, не покидая природный архив. Читальня прокручивается внутри блока; отдельная версия откроется по ссылке.</p>
              </div>
              <a className="nature-atlas-standalone" href={ATLAS_PATH}>
                Открыть отдельную читальню <ArrowUpRight size={14} />
              </a>
            </div>
            <iframe
              className="nature-atlas-frame"
              src={EMBED_ATLAS_PATH}
              title="Полный интерактивный полевой атлас Оковья"
              loading="lazy"
            />
          </section>
        </div>
      </section>

      <section className="nature-ecosystem section-pad section-paper">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="02 / СРЕДЫ И РЕСУРСЫ"
              eyebrow="БИОМЫ · НАСЛЕДИЕ"
              title="Ландшафт — не приложение к бестиарию."
              description="Отдельный обзор оставляет биомы и материалы мира рядом с полевыми записями, но не подменяет ими полный каталог видов."
            />
          </Reveal>
          <Reveal delay={70}><NatureExplorer /></Reveal>
        </div>
      </section>

      <section className="nature-source-link section-pad">
        <div className="shell nature-source-link-inner">
          <div>
            <span className="eyebrow"><span className="eyebrow-index">ИСТОЧНИКИ / 12 · 08 · 41</span><span>СВЕРКА С ДОКУМЕНТАМИ</span></span>
            <p>Приметы и упражнения атласа не меняют спавн в UE; открытые решения остаются открытыми до подтверждения.</p>
          </div>
          <div className="nature-source-links">
            <a href={`${BESTIARY_SOURCE}12_bestiary.md`} target="_blank" rel="noreferrer">Бестиарий · 12 <ArrowUpRight size={14} /></a>
            <a href={`${BESTIARY_SOURCE}08_open_questions.md`} target="_blank" rel="noreferrer">Открытые вопросы · 08 <CircleHelp size={14} /></a>
          </div>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, Dot } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArchiveTag, Reveal, SEO, SectionHeading } from '../components/SiteLayout';

const resonanceStates = [
  { name: 'Покой', mark: 'I', text: 'Зона живёт привычным ритмом. Пути, животные и ремесло работают без сбоев.' },
  { name: 'Тревога', mark: 'II', text: 'Мир подаёт знаки: меняется звук, беспокоится фауна, устройства с Жилой могут дать сбой.' },
  { name: 'Явь', mark: 'III', text: 'Привычные правила отступают. Это состояние мира, а не эффект вокруг одного героя.' },
];

const homeFactions = [
  { number: '01', title: 'Держава Колёс', place: 'КОЛЫБЕЛЬ · ВОСТОК', mark: 'Колесо о восьми спицах' },
  { number: '02', title: 'Латунный Синод', place: 'МОЛЕЛЬНИ · ОСКОЛКИ', mark: 'Печать Ковчега' },
  { number: '03', title: 'Вольные Баронства', place: 'ДИКОБЕРЕЖЬЕ · ЗАПАД', mark: 'Общего знака нет' },
];

export function HomePage() {
  const [resonance, setResonance] = useState(0);
  const currentResonance = resonanceStates[resonance];

  return (
    <>
      <SEO title="Архив мира Оковья" description="HOE — официальный портал мира Оковья: два континента, история Пепла, фракции, железные дороги Колыбели и уникальный поезд-город Дикобережья." />

      <section className="home-hero" aria-labelledby="home-title">
        <img className="home-hero-image" src="/images/ashwood-overview.webp" alt="Пепельный бор на рассвете: рыжий лес, железнодорожный путь и чёрные Жилы у земли" fetchPriority="high" />
        <div className="home-hero-shade" />
        <div className="home-hero-grain" aria-hidden="true" />
        <div className="home-hero-inner shell">
          <div className="hero-overline"><span>МИР ОКОВЬЯ</span><span className="hero-overline-line" /><span>700 Л.П.</span></div>
          <div className="home-hero-content">
            <div className="hero-brand-stamp"><span>HOE</span><small>ДОСЬЕ МИРА<br />В ОТКРЫТОМ ДОСТУПЕ</small></div>
            <p className="eyebrow hero-subtitle"><span className="eyebrow-index">ЛЕТОПИСЬ · ЛИСТ 001</span><span>МИР, КОТОРЫЙ ПРОДОЛЖАЕТСЯ</span></p>
            <h1 id="home-title">Мир не ждал<br />твоего появления.</h1>
            <p className="home-hero-lead">Он жил задолго до тебя — и продолжит жить после.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/mir">Исследовать мир <ArrowUpRight size={17} /></Link>
              <Link className="button button-quiet" to="/razrabotka">О проекте <ArrowRight size={16} /></Link>
            </div>
          </div>
          <aside className="hero-field-note">
            <span className="field-note-line" />
            <span>ПЕПЕЛЬНЫЙ БОР · W05</span>
            <span>Концепт-направление<br />не игровой скриншот</span>
          </aside>
          <div className="hero-index-vertical" aria-hidden="true"><span>ОКОВЬЕ</span><i /><span>АРХИВ HOE</span></div>
          <a className="hero-scroll" href="#world-intro"><span>ЛИСТАТЬ ДАЛЬШЕ</span><ArrowDown size={15} /></a>
        </div>
      </section>

      <section className="world-intro section-pad" id="world-intro">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="01 / МИР"
              eyebrow="КОНТИНЕНТЫ · ИСТОРИЯ · ПАМЯТЬ"
              title={<>Мир больше,<br />чем тот, кто в него вошёл.</>}
              description="Оковье не строилось вокруг одного героя. Здесь живут государства, общины, мастерские и города; дороги проложены до тебя, а их история не заканчивается с твоим уходом."
            />
          </Reveal>
          <Reveal className="world-index-strip" delay={100}>
            <div className="world-index-entry"><span>01</span><strong>Два континента</strong><small>Дикобережье · Колыбель</small></div>
            <div className="world-index-entry"><span>02</span><strong>700 л.П.</strong><small>Текущий год Пепла</small></div>
            <div className="world-index-entry"><span>03</span><strong>Три состояния</strong><small>Покой · Тревога · Явь</small></div>
            <div className="world-index-link"><Link to="/mir#karta">Открыть карту <ArrowUpRight size={16} /></Link></div>
          </Reveal>
        </div>
      </section>

      <section className="continents-section section-pad section-dark" id="continents">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="02 / ГЕОГРАФИЯ"
              eyebrow="ДВА КОНТИНЕНТА · РАЗНЫЕ ИСТОРИИ"
              title={<>Запад и Восток —<br />не одно и то же.</>}
              description="На западе нет единой державы: там вольные города и Баронства. Восток держит сеть железных дорог и Держава Колёс."
            />
          </Reveal>
          <div className="continent-grid">
            <Reveal className="continent-card continent-west" delay={80}>
              <img src="/images/lilac-coast.webp" alt="Лиловая Прибрежь: вересковые холмы и вольная гавань на побережье Дикобережья" loading="lazy" />
              <div className="continent-card-shade" />
              <div className="continent-card-top"><span>ЗАПАДНЫЙ КОНТИНЕНТ</span><span>W01—W06</span></div>
              <div className="continent-card-copy">
                <ArchiveTag tone="red">ВОЛЬНЫЕ БАРОНСТВА</ArchiveTag>
                <h3>Дикобережье</h3>
                <p>Рваный берег, Осколки и поселения, которые не собрались под одной державой.</p>
                <Link to="/mir?continent=west#karta">Читать о западе <ArrowUpRight size={16} /></Link>
              </div>
              <span className="continent-card-index">КАРТА / 01</span>
            </Reveal>
            <Reveal className="continent-card continent-east" delay={180}>
              <img src="/images/misty-harbor.webp" alt="Мглистая Пристань в низине: каналы, мосты и железнодорожный путь среди тумана" loading="lazy" />
              <div className="continent-card-shade" />
              <div className="continent-card-top"><span>ВОСТОЧНЫЙ КОНТИНЕНТ</span><span>E01—E15</span></div>
              <div className="continent-card-copy">
                <ArchiveTag>ДЕРЖАВА КОЛЁС</ArchiveTag>
                <h3>Колыбель</h3>
                <p>Губернии, станции и железнодорожные линии вокруг столицы Валта и озера Око.</p>
                <Link to="/mir?continent=east">Читать о востоке <ArrowUpRight size={16} /></Link>
              </div>
              <span className="continent-card-index">КАРТА / 02</span>
            </Reveal>
          </div>
          <p className="caption-line"><Dot size={17} /> Иллюстрации — концепт-направление из материалов HOE_U, не скриншоты игры.</p>
        </div>
      </section>

      <section className="history-preview section-pad">
        <div className="shell history-preview-grid">
          <Reveal className="history-preview-copy">
            <div className="eyebrow"><span className="eyebrow-index">03 / ВРЕМЯ</span><span>ИСТОРИЯ МИРА</span></div>
            <h2>Семь веков<br />после Падения.</h2>
            <p>Ковчег упал не вчера. Средневековые королевства сменились эпохой пара, а железные дороги пережили войны и договоры.</p>
            <div className="history-preview-links">
              <Link className="text-link" to="/istoriya">Открыть хронологию <ArrowUpRight size={16} /></Link>
              <Link className="text-link" to="/bibliya">Полная летопись мира <ArrowUpRight size={16} /></Link>
            </div>
          </Reveal>
          <Reveal className="history-preview-graphic" delay={120}>
            <div className="history-current-stamp"><span>НАСТОЯЩЕЕ</span><strong>700</strong><small>ЛЕТ ПЕПЛА</small></div>
            <div className="history-mini-era"><span>0–120</span><strong>Пепел</strong><small>Падение Ковчега</small></div>
            <div className="history-mini-era"><span>120–300</span><strong>Прорастание</strong><small>Первые Жилы</small></div>
            <div className="history-mini-era"><span>300–520</span><strong>Приручение</strong><small>Пар и латунь</small></div>
            <div className="history-mini-era"><span>520–700</span><strong>Колёсный век</strong><small>Время игры</small></div>
            <div className="history-graphic-rule" aria-hidden="true" />
            <span className="history-graphic-note">ЭПОХИ ОКОВЬЯ / 02.01</span>
          </Reveal>
        </div>
      </section>

      <section className="resonance-section section-pad section-paper">
        <div className="shell resonance-layout">
          <Reveal>
            <div className="eyebrow"><span className="eyebrow-index">04 / РЕЗОНАНС</span><span>МИР ЖИВЁТ СВОИМ РИТМОМ</span></div>
            <h2>Зона просыпается.<br />Не по твоей команде.</h2>
            <p className="resonance-intro">Состояние мира влияет на фауну, погоду, добычу и устройства с Жилой. Игрок приспосабливается к Оковью, а не наоборот.</p>
            <div className="resonance-state-tabs" role="tablist" aria-label="Состояния Резонанса">
              {resonanceStates.map((state, index) => (
                <button key={state.name} role="tab" type="button" aria-selected={resonance === index} onClick={() => setResonance(index)} className={resonance === index ? 'is-active' : ''}>
                  <span>{state.mark}</span>{state.name}
                </button>
              ))}
            </div>
            <div className="resonance-state-copy" role="tabpanel" aria-live="polite" key={currentResonance.name}>
              <span className="resonance-pulse" /><strong>{currentResonance.name}</strong><p>{currentResonance.text}</p>
            </div>
          </Reveal>
          <Reveal className="resonance-visual" delay={130}>
            <img src="/images/ashwood-shard.webp" alt="Чёрные Жилы проросли сквозь лесную почву у поселения Пепельного бора" loading="lazy" />
            <div className="resonance-visual-caption"><span>НАСЛЕДИЕ / W05</span><span>Тёплый свет · холодная Жила</span></div>
            <div className="resonance-stamp" aria-hidden="true">ПОЛЕ<br />РЕЗОНАНСА</div>
          </Reveal>
        </div>
      </section>

      <section className="factions-preview section-pad section-dark">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="05 / ОБЩЕСТВО"
              eyebrow="ФРАКЦИИ И ИНТЕРЕСЫ"
              title={<>Никто не видит<br />одно и то же небо.</>}
              description="У каждой силы своя причина использовать Наследие. Документы не назначают единственную правую сторону."
            />
          </Reveal>
          <div className="faction-preview-grid">
            {homeFactions.map((faction, index) => (
              <Reveal className="faction-preview-card" delay={index * 90} key={faction.number}>
                <span className="faction-preview-index">{faction.number} / СИЛА</span>
                <span className="faction-preview-symbol">{faction.mark}</span>
                <h3>{faction.title}</h3>
                <span className="faction-preview-place">{faction.place}</span>
                <Link to="/fraktsii">Читать досье <ArrowUpRight size={15} /></Link>
              </Reveal>
            ))}
          </div>
          <div className="factions-preview-bottom"><span>7 ОПИСАННЫХ СИЛ · НИ ОДНА НЕ ВЛАДЕЕТ ВСЕЙ ИСТИНОЙ</span><Link to="/fraktsii">Все фракции <ArrowRight size={15} /></Link></div>
        </div>
      </section>

      <section className="train-feature section-pad">
        <div className="shell train-feature-grid">
          <Reveal className="train-feature-image">
            <img src="/images/eternal-train.webp" alt="Эскиз паровоза Вечного Состава: латунный котёл, красные сигнальные огни и Жила у рельсов" loading="lazy" />
            <div className="train-image-caption"><span>ДИКОБЕРЕЖЬЕ · W05</span><span>ПАСПОРТНЫЙ ЭСКИЗ / 21</span></div>
            <div className="train-art-stamp">ДОРОЖНАЯ<br />АРТЕЛЬ</div>
          </Reveal>
          <Reveal className="train-feature-copy" delay={130}>
            <div className="eyebrow"><span className="eyebrow-index">06 / ВЕЧНЫЙ СОСТАВ</span><span>УНИКАЛЬНЫЙ ГОРОД ЗАПАДА</span></div>
            <h2>Не просто путь.<br />Целый город на рельсах.</h2>
            <p>На Дикобережье движется Вечный Состав — подвижный хаб с кассой, таверной, лазаретом, мастерской и жилыми вагонами. Это уникальный объект мира, а не название железнодорожной системы Колыбели.</p>
            <div className="train-feature-stat"><span>ПАСПОРТ СОСТАВА</span><strong>Паровоз + тендер + 12 вагонов</strong><small>4 служебных · 8 жилых</small></div>
            <Link className="button button-outline" to="/transport">Узнать о путях <ArrowUpRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="ordinary-section section-pad section-paper">
        <div className="shell ordinary-grid">
          <Reveal className="ordinary-mark"><Compass size={29} strokeWidth={1.2} /><span>МЕСТО В МИРЕ<br />НЕ ДАЁТСЯ ПО ПРОРОЧЕСТВУ</span></Reveal>
          <Reveal className="ordinary-copy" delay={80}>
            <div className="eyebrow"><span className="eyebrow-index">07 / ИГРОВАЯ КОНЦЕПЦИЯ</span><span>ЧЕЛОВЕК В ОКОВЬЕ</span></div>
            <h2>Ты не избранный.<br />Ты здесь живёшь.</h2>
            <p>Ты — обычный человек, оказавшийся в чужой истории: работаешь, торгуешь, чинишь дорогу, принимаешь сторону или уходишь в экспедицию. Мир не обещает, что запомнит твоё имя. Он только отвечает на то, что ты делаешь.</p>
            <div className="ordinary-actions"><Link to="/priroda">Смотреть природу мира <ArrowUpRight size={15} /></Link><Link to="/istoriya">Вернуться к летописи <ArrowUpRight size={15} /></Link></div>
          </Reveal>
        </div>
      </section>

      <section className="art-preview section-pad section-dark">
        <div className="shell">
          <Reveal>
            <SectionHeading
              index="08 / ВИЗУАЛЬНЫЙ АРХИВ"
              eyebrow="ОБРАЗЫ ИЗ ДОКУМЕНТАЦИИ"
              title={<>Ржавчина хранит<br />следы чужой жизни.</>}
              description="Пейзажи и механизмы ниже — концепт-направление из внутренних материалов HOE_U. Они помогают понять тон мира, но не являются скриншотами игры."
            />
          </Reveal>
          <div className="home-art-strip">
            <Link to="/razrabotka#galereya" className="home-art-tile">
              <img src="/images/pristan-cranes.webp" alt="Канальный квартал Мглистой Пристани" loading="lazy" />
              <span>01 / МГЛИСТАЯ ПРИСТАНЬ</span>
            </Link>
            <Link to="/razrabotka#galereya" className="home-art-tile">
              <img src="/images/steppe-overview.webp" alt="Степная равнина Колыбели" loading="lazy" />
              <span>02 / СТЕПЬ КОЛЕСНИЦ</span>
            </Link>
            <Link to="/razrabotka#galereya" className="home-art-tile">
              <img src="/images/oko-overview.webp" alt="Окрестности озера Око" loading="lazy" />
              <span>03 / ОКОЁМ</span>
            </Link>
          </div>
          <div className="art-preview-footer"><span>ВИЗУАЛЬНОЕ НАПРАВЛЕНИЕ · ВНУТРЕННИЙ ПАКЕТ · 2026</span><Link to="/razrabotka#galereya">Вся галерея <ArrowUpRight size={15} /></Link></div>
        </div>
      </section>

      <section className="news-section section-pad" id="archive">
        <div className="shell news-layout">
          <Reveal className="news-title-block">
            <div className="eyebrow"><span className="eyebrow-index">09 / ЗАПИСИ</span><span>НОВОСТИ РАЗРАБОТКИ</span></div>
            <h2>Пишем только то,<br />что можем подтвердить.</h2>
          </Reveal>
          <Reveal className="news-empty-card" delay={100}>
            <span className="news-status"><span className="status-dot" /> АРХИВ ПУБЛИКАЦИЙ</span>
            <span className="news-empty-index">№ 000</span>
            <h3>Пока без новых записей.</h3>
            <p>Публичные новости и дневник разработки ещё не предоставлены. Мы не заменяем их вымышленными обновлениями или обещаниями даты выхода.</p>
            <Link to="/razrabotka">Открыть раздел разработки <ArrowUpRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="home-close section-pad section-paper">
        <div className="shell home-close-inner">
          <ArchiveTag>ОКОВЬЕ · 700 Л.П.</ArchiveTag>
          <h2>Дорога уже была проложена.</h2>
          <p>Теперь решать тебе — пройти по ней, свернуть или оставить свой след.</p>
          <Link className="button button-primary" to="/mir#karta">Открыть карту мира <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}

/* Editorial provenance for the reader. Status means source/document status, not game implementation. */
'use strict';

const editorialStatusDefinitions = {
  release: {
    id: 'release',
    label: 'В релизном составе v0.4',
    badge: 'РЕЛИЗ · v0.4',
    tone: 'release',
    explanation: 'Источник относит этот вид к прежнему релизному составу. Эта помета описывает место вида в документах, а не подтверждает реализацию конкретной встречи или механики в UE.',
    sourceHref: 'https://github.com/NooboGreenD/HOE_U/blob/main/docs/assets/bestiary/README.md',
    sourceLabel: 'Состав выпусков I–II · README атласа',
  },
  proposal: {
    id: 'proposal',
    label: 'Предложение · на обсуждении',
    badge: 'ПРЕДЛОЖЕНИЕ',
    tone: 'proposal',
    explanation: 'Источник называет эту встречу, вид или серию предложением/материалом на обсуждении. Наличие записи, игры или рисунка в читальне не утверждает их как канон и не подтверждает реализацию в UE.',
    sourceHref: 'https://github.com/NooboGreenD/HOE_U/blob/main/docs/12_bestiary.md',
    sourceLabel: 'Документ 12 · состав и границы предложений',
  },
  concept: {
    id: 'concept',
    label: 'Концепт · отдельная морская ветка',
    badge: 'КОНЦЕПТ',
    tone: 'concept',
    explanation: 'Морская серия описана источником как отдельная концепт-ветка. Она не входит в каталог 21 провинции и не подтверждает появление этих существ или встреч в UE.',
    sourceHref: 'https://github.com/NooboGreenD/HOE_U/blob/main/docs/12_bestiary.md',
    sourceLabel: 'Документ 12 · §4.22 и §5.1',
  },
};

const editorialSources = {
  doc12: 'https://github.com/NooboGreenD/HOE_U/blob/main/docs/12_bestiary.md',
  doc12Prototype: 'https://github.com/NooboGreenD/HOE_U/blob/main/docs/12_bestiary.md#51-от-чего-отталкиваться-в-прототипе',
  doc12Questions: 'https://github.com/NooboGreenD/HOE_U/blob/main/docs/12_bestiary.md#6-открытые-вопросы',
  readerReadme: 'https://github.com/NooboGreenD/HOE_U/blob/main/docs/assets/bestiary/README.md',
};

// The source README describes 17 plates representing 15 taxa in the preserved v0.4 roster.
// Repeated forms and portraits stay as separate records; they do not increase the taxon count.
const editorialReleaseFiles = new Set([
  'bt-01-brass-stag.jpg',
  'bt-02-ore-badger.jpg',
  'bt-03-spore-wolf.jpg',
  'bt-05-miner-crab.jpg',
  'bt-06-haystack-colony.jpg',
  'bt-07-stranger-heron.jpg',
  'bt-08-magnet-eel.jpg',
  'bt-12-marsh-shepherd.jpg',
  'bt-13-silent-rat.jpg',
  'bt-14-barrel-marmot.jpg',
  'bt-15-steppe-hound.jpg',
  'bt-17-station-bellbird.jpg',
  'bt-18-tidal-tail.jpg',
  'bt-19-fungal-sweeper.jpg',
  'bt-20-venom-matriarch.jpg',
  'ref-01-bear-calm.jpg',
  'ref-02-bear-alert.jpg',
]);

const editorialProposalFiles = new Map();
function addProposalFiles(files, explanation, sourceHref = editorialSources.doc12, sourceLabel = 'Документ 12 · предложение/обсуждение') {
  for (const file of files) editorialProposalFiles.set(file, { explanation, sourceHref, sourceLabel });
}

addProposalFiles(
  ['bt-04-candle-moth.jpg', 'bt-10-sail-saiga.jpg'],
  'В README атласа листы 04 и 10 выпуска I названы новыми видами; документ 12 помечает эти встречи знаком «+».',
  editorialSources.readerReadme,
  'Выпуск I · README атласа и пометы «+» в документе 12',
);
addProposalFiles(
  ['bt-09-blind-chimer.jpg'],
  'Добавлен как предложение из описаний Колыбели; в документе 12 встреча в Глотке отмечена знаком «+».',
  editorialSources.doc12,
  'Документ 12 · §4.9; исходное описание — документ 24 §2.1',
);
addProposalFiles(
  ['bt-11-vein-whale.jpg', 'bt-16-heather-pilot.jpg'],
  'README атласа отдельно называет этот вид одним из двух видов выпуска II, остающихся на обсуждении.',
  editorialSources.readerReadme,
  'Выпуск II · README атласа',
);
addProposalFiles(
  [
    'bt-21-snow-hound.jpg', 'bt-22-wormwood-viper.jpg', 'bt-23-fireweed-bumblebee.jpg',
    'bt-24-soot-crow.jpg', 'bt-25-silent-egret.jpg', 'bt-26-ringing-crab.jpg',
    'bt-27-ringhorn-ibex.jpg', 'bt-28-crooked-moose.jpg', 'bt-29-ochre-warmer.jpg',
    'bt-30-pit-organback.jpg',
  ],
  'Все десять видов выпуска III в README атласа прямо обозначены как предложения.',
  editorialSources.readerReadme,
  'Выпуск III · README атласа',
);
addProposalFiles(
  [
    'bt-31-glass-olm.jpg', 'bt-32-vein-leech.jpg', 'bt-33-vault-bat.jpg',
    'bt-34-potter-hermit.jpg', 'bt-35-thread-mussel.jpg', 'bt-36-pile-catfish.jpg',
    'bt-37-rime-seal.jpg', 'bt-38-ice-sawfish.jpg', 'bt-39-beacon-squid.jpg',
  ],
  'Листы 31–39 выпуска IV — девять новых видов на обсуждении. Лист 40 — не новый таксон, а старая самка вида с листа 11.',
  editorialSources.readerReadme,
  'Выпуск IV · README атласа',
);
addProposalFiles(
  ['bt-40-old-belfry.jpg'],
  'Это старая самка жилокита с листа 11, а не новый вид. Сам жилокит в README выпуска II обозначен как вид на обсуждении; лист 40 описывает предложенную встречу с конкретной особью.',
  editorialSources.readerReadme,
  'Выпуски II и IV · README атласа',
);
addProposalFiles(
  [
    'bt-41-eaves-marten.jpg', 'bt-42-smoke-owl.jpg', 'bt-43-flour-jumper.jpg',
    'bt-44-mask-otter.jpg', 'bt-45-fan-mantis.jpg', 'bt-46-sleeper-lynx.jpg',
    'bt-47-arch-gecko.jpg', 'bt-48-spoon-hedgehog.jpg', 'bt-49-lamplight-nightjar.jpg',
    'bt-50-wayside-fox.jpg',
  ],
  'README атласа прямо указывает, что все виды выпуска V — предложения.',
  editorialSources.readerReadme,
  'Выпуск V · README атласа',
);
addProposalFiles(
  ['ref-03-bear-alpha.jpg'],
  'Древняя альфа — предложенная особая форма того же вида медведя-грибника, который входит в прежний состав. Знак «+» стоит у альфы; это не шестнадцатый вид релизного списка.',
  editorialSources.doc12,
  'Документ 12 · §§4.1.2 и 4.6; один вид на листах Р01–Р03',
);
addProposalFiles(
  ['ref-04-fen-devourer.jpg'],
  'Топевой пожиратель в таблице Туманных маршей отмечен знаком «+». Это предложение встречи, не свидетельство игрового спавна.',
  editorialSources.doc12,
  'Документ 12 · §4.2',
);
addProposalFiles(
  [
    'ref-05-forest-giant.jpg', 'ref-06-cave-titan.jpg', 'ref-07-ash-fang.jpg',
    'ref-08-dusk-bellbird.jpg', 'ref-09-ash-manticore.jpg', 'ref-10-storm-wanderer.jpg',
  ],
  'Выездные записи §4.10 помечены как предложения; все эти референсы относятся к этой группе.',
  editorialSources.doc12,
  'Документ 12 · §4.10 «Выездные записи»',
);

const editorialQuestionDefinitions = {
  marsh: {
    label: 'Открытый вопрос',
    text: 'Проверить в тумане и без звука, различимы ли четыре встречи маршей по ряби и силуэту.',
    sourceHref: editorialSources.doc12Questions,
    sourceLabel: 'Документ 12 · §6, проверка маршей',
  },
  bellbirds: {
    label: 'Открытый вопрос',
    text: 'В бору проверить, отличают ли молчание станционного насеста от баса горной птицы.',
    sourceHref: editorialSources.doc12Questions,
    sourceLabel: 'Документ 12 · §6, проверка звуковой приметы',
  },
  mglitsaVisibility: {
    label: 'Открытый вопрос',
    text: 'В Мглистой Пристани проверить, видны ли с безопасных точек кольцо у сваи и отметины у маяка без приближения камеры.',
    sourceHref: editorialSources.doc12Questions,
    sourceLabel: 'Документ 12 · §6, проверка читаемости примет',
  },
  foxVisibility: {
    label: 'Открытый вопрос',
    text: 'В Бор-Пассаже проверить, различим ли край уха лисицы с безопасной части перрона при обычном поле зрения.',
    sourceHref: editorialSources.doc12Questions,
    sourceLabel: 'Документ 12 · §6, проверка читаемости приметы',
  },
  mapScale: {
    label: 'Открытый вопрос',
    text: 'Согласовать ареал и предельный размер; до проверки масштаба карты не прокладывать тропу великана или титана через транспортные пути.',
    sourceHref: editorialSources.doc12Questions,
    sourceLabel: 'Документ 12 · §6, ареалы и масштаб карты',
  },
};

const editorialQuestionsByFile = {
  'ref-04-fen-devourer.jpg': ['marsh'],
  'bt-06-haystack-colony.jpg': ['marsh'],
  'bt-07-stranger-heron.jpg': ['marsh'],
  'bt-12-marsh-shepherd.jpg': ['marsh'],
  'bt-17-station-bellbird.jpg': ['bellbirds'],
  'ref-08-dusk-bellbird.jpg': ['bellbirds'],
  'bt-08-magnet-eel.jpg': ['mglitsaVisibility'],
  'bt-40-old-belfry.jpg': ['mglitsaVisibility'],
  'bt-50-wayside-fox.jpg': ['foxVisibility'],
  'ref-05-forest-giant.jpg': ['mapScale'],
  'ref-06-cave-titan.jpg': ['mapScale'],
};

const editorialPrototypeFiles = {
  'bt-01-brass-stag.jpg': {
    id: 'confirmed',
    label: 'UE · прототип подтверждён источником',
    text: 'Документ 12 §5.1 указывает AHoeBrassStagEnemy: дикий гонный звонорог, память лобового удара и способы обхода. Это описание границ прототипа, не подтверждение всех деталей других форм латунника.',
  },
  'bt-02-ore-badger.jpg': {
    id: 'confirmed',
    label: 'UE · прототип подтверждён источником',
    text: 'Документ 12 §5.1 указывает AHoeBurrowerEnemy: защита ближней тропы и вскрытие ресурса без боя.',
  },
  'bt-17-station-bellbird.jpg': {
    id: 'confirmed',
    label: 'UE · прототип подтверждён источником',
    text: 'Документ 12 §5.1 указывает AHoeBellbirdPerch. Птицы смолкают при смене состояния; час упреждения в сцене — сюжетная постановка, а не таймер насеста.',
  },
  'ref-01-bear-calm.jpg': {
    id: 'confirmed',
    label: 'UE · прототип подтверждён источником',
    text: 'Документ 12 §5.1 указывает один актор AHoeMycoBearEnemy со сменой II → III после ранения. Художественная форма на этом листе сама по себе не является игровым скриншотом.',
  },
  'ref-02-bear-alert.jpg': {
    id: 'confirmed',
    label: 'UE · прототип подтверждён источником',
    text: 'Документ 12 §5.1 указывает один актор AHoeMycoBearEnemy со сменой II → III после ранения. Художественная форма на этом листе сама по себе не является игровым скриншотом.',
  },
  'bt-06-haystack-colony.jpg': {
    id: 'partial',
    label: 'UE · связанное событие, не эта встреча',
    text: 'AHoeManifestationSite / ColonyStack с ядром существует, но кочующая колония из §4.2 остаётся предложением; в прототипе рой заменён противниками у ядра.',
  },
  'bt-18-tidal-tail.jpg': {
    id: 'partial',
    label: 'UE · событие среды, не существо с листа',
    text: 'AHoeSandTide и сирена перед песчаным приливом описаны как существующее событие среды. Документ 12 §5.1 прямо уточняет: змея с листа 18 и позвонок в это событие не входят.',
  },
  'ref-03-bear-alpha.jpg': {
    id: 'not-in-selector',
    label: 'UE · древней альфы нет в селекторе',
    text: 'Документ 12 §5.1 описывает один актор медведя II → III и прямо говорит, что альфы IV в селекторе нет.',
  },
};

const editorialDefaultPrototype = {
  id: 'unconfirmed',
  label: 'UE · реализация этой записи не подтверждена в §5.1',
  text: 'Документ 12 §5.1 перечисляет подтверждённые элементы и границы прототипа; эта запись или описанная встреча там не названа как реализованная. Это предел указанного источника, а не утверждение, что её нигде нет в проекте.',
};

function editorialFor(record) {
  const file = record.file || '';
  const issue = record.issue || '';
  let statusId = 'proposal';
  let explanation;
  let sourceHref;
  let sourceLabel;

  if (editorialReleaseFiles.has(file)) {
    statusId = 'release';
  } else if (editorialProposalFiles.has(file)) {
    ({ explanation, sourceHref, sourceLabel } = editorialProposalFiles.get(file));
  } else if (record.id && ['VI', 'VII'].includes(issue)) {
    statusId = 'proposal';
    explanation = `Запись ${record.id} относится к провинциальным выпускам ${issue}. Документ 12 §§4.17–4.18 прямо называет эти тетради предложениями; они не меняют спавн в UE.`;
    sourceHref = `${editorialSources.doc12}#${issue === 'VI' ? '417-звери-жил' : '418-второй-след'}`;
    sourceLabel = `Документ 12 · выпуск ${issue}, провинциальные предложения`;
  } else {
    statusId = 'proposal';
    explanation = 'Для этой записи не найдено отдельной пометы в карте статусов. Она оставлена в фильтре предложений до сверки с первоисточником.';
    sourceHref = editorialSources.doc12;
    sourceLabel = 'Документ 12 · требуется редакторская сверка';
  }

  const status = editorialStatusDefinitions[statusId];
  const questions = (editorialQuestionsByFile[file] || []).map(id => editorialQuestionDefinitions[id]);
  const implementation = editorialPrototypeFiles[file] || editorialDefaultPrototype;
  const sameTaxonNote = file === 'bt-20-venom-matriarch.jpg'
    ? 'Лист 20 изображает матку того же вида Canis sporifer, что и лист 03; это не новый вид. Статус релизного вида не подтверждает реализацию матки в UE.'
    : file === 'ref-03-bear-alpha.jpg'
      ? 'Р01–Р03 показывают один вид медведя-грибника; предложена именно древняя альфа, а не новый таксон.'
      : file === 'bt-40-old-belfry.jpg'
        ? 'Звонница — индивидуально узнаваемая старая самка жилокита с листа 11, не отдельный вид.'
        : '';

  return {
    id: statusId,
    status,
    explanation: explanation || status.explanation,
    sourceHref: sourceHref || status.sourceHref,
    sourceLabel: sourceLabel || status.sourceLabel,
    implementation,
    questions,
    sameTaxonNote,
  };
}

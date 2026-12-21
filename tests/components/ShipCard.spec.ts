import { beforeEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';

import { createPinia, setActivePinia } from 'pinia';
import ShipCard from '@/components/ships/ShipCard.vue';
import { useShipsStore } from '@/stores/shipsStore';
import type { Ship } from '@/types/ships';


describe('ShipCard', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  const mockShip: Ship = {
            "level": 10,
            "name": "PRSC610_Smolensk",
            "icons": {
                "local_contour": "gui/ship_bars/PRSC610_h_bg.png",
                "contour_alive": "vehicle/contour_alive/PRSC610_7bf33b9fde664409b5db8797316be9c58c63cef4901f005bcaafcc0e2ff7834c.png",
                "medium": "vehicle/medium/PRSC610_e0fe73bb2545c53cc194f01d27612a05f7c8911d799a9e35e8b4d7dabaaf895f.png",
                "default": "vehicle/small/PRSC610_c070b9c9a3b1ca9f05515c50feea1fb0f59cb56f85d7fa50c05903b8463b6a8e.png",
                "local_small": "gui/ship_previews/PRSC610.png",
                "contour_dead": "vehicle/contour_dead/PRSC610_a8016dea48269def004c788f17594e218a638993a1c193a3c0d7b0e1b03c9944.png",
                "large": "vehicle/large/PRSC610_0561688d2b26beb3eef91cdab7c3e900acc7146d0acfe63bb6845e5e5f7c4bed.png",
                "local_contour_dead": "gui/ship_dead_icons/PRSC610.png",
                "local_contour_alive": "gui/ship_icons/PRSC610.png",
                "small": "vehicle/small/PRSC610_c070b9c9a3b1ca9f05515c50feea1fb0f59cb56f85d7fa50c05903b8463b6a8e.png",
                "contour": "vehicle/contour/PRSC610_c3e917d6e938e435d226d0897206e406f7742bc55a2e23ce404381768aadce79.png"
            },
            "tags": [
                "Cruiser",
                "ultimate",
                "uiSpecial",
                "canRent"
            ],
            "localization": {
                "shortmark": {
                    "ru": "Смоленск",
                    "fr": "Smolensk",
                    "en": "Smolensk",
                    "nl": "Smolensk",
                    "th": "Smolensk",
                    "pt_br": "Smolensk",
                    "zh_cn": "斯摩棱斯克",
                    "ko": "Smolensk",
                    "de": "Smolensk",
                    "tr": "Smolensk",
                    "it": "Smolensk",
                    "zh_sg": "斯摩棱斯克",
                    "uk": "Смоленськ",
                    "es": "Smolensk",
                    "cs": "Smolensk",
                    "es_mx": "Smolensk",
                    "ja": "Smolensk",
                    "pl": "Smolensk",
                    "zh_tw": "Smolensk"
                },
                "description": {
                    "ru": "Среди аванпроектов лёгких крейсеров, разработанных в 1950 г., был корабль, вооружённый четырьмя четырёхствольными 130-мм установками БЛ-132. Он обладал наивысшей мощью артиллерийского вооружения на 1 т водоизмещения и считался перспективным для решения поставленных задач. Загруженность предприятий и скепсис руководства насчёт постройки кораблей с неосвоенными образцами вооружения не позволили планам осуществиться.",
                    "fr": "Des avant-projets de croiseur léger développés en 1950 comprenaient un navire équipé de quatre emplacements quadruples BL-132 de 130 mm. Il disposait de la meilleure puissance de feu d'artillerie par tonne de déplacement et constituait une option prometteuse pour accomplir les tâches assignées. La lourde charge qui pesait sur les installations de production et le scepticisme des autorités vis-à-vis de la construction de navires avec des armements qui n'étaient pas encore prêts à être produits empêchèrent ces plans de voir le jour.",
                    "en": "Preliminary light cruiser projects developed in 1950 included a ship armed with four quadruple-gun 130 mm BL-132 mounts. She had the highest artillery firepower per ton of displacement and was considered a promising option to solve the assigned tasks. However, the heavy load on production facilities and the leadership's skepticism about the construction of ships with armaments that were not yet ready for production prevented these plans from coming to fruition.",
                    "nl": "De preliminaire kruiserprojecten die in 1950 werden ontwikkeld, omvatten een schip dat met vier 130 mm BL-132 vierlingtorens was uitgerust. Dit schip had de hoogste artillerievuurkracht per ton waterverplaatsing en werd als een veelbelovende optie beschouwd voor het oplossen van toegewezen taken. De zware belasting van productiefaciliteiten, en het scepticisme onder het leiderschap over de constructie van schepen met wapens die nog niet konden worden geproduceerd, voorkwamen dat deze plannen werden verwezenlijkt.",
                    "th": "โครงการเรือลาดตระเวนเบาเบื้องต้นที่พัฒนาในปี 1950 ประกอบด้วยเรือที่ติดตั้งแท่นปืนสี่กระบอกที่ใช้ปืน 130 มม. BL-132 สี่ป้อม เรือลำนี้มีอำนาจการยิงต่อตันระวางขับสูงที่สุดและถือเป็นตัวเลือกที่ดีสำหรับการปฏิบัติงานที่ได้รับมอบหมาย การวิพากย์วิจารณ์จากฝ่ายบัญชาการว่าด้วยภาระอันหนักหน่วงที่มีต่อโรงสร้างในการสร้างเรือที่มีอาวุธระดับนี้รวมไปถึงการที่โรงสร้างยังไม่พร้อมกับการผลิตทำให้แผนเหล่านี้ไม่ได้รับการอนุมัติให้ทำการสร้างขึ้น",
                    "pt_br": "Projetos preliminares de cruzadores leves desenvolvidos em 1950 incluíam um navio armado com quatro canhões quádruplos de 130 mm BL-132. Ele tinha o maior poder de fogo de artilharia por tonelada de deslocamento e foi considerado uma opção promissora para dar conta das tarefas atribuídas. A carga pesada nas instalações de produção e o ceticismo da liderança em relação à construção de navios com armamentos que ainda não estavam prontos para produção impediram que esses planos se concretizassem.",
                    "zh_cn": "1950年设计的轻巡洋舰项目包括一艘配备四门四联装130毫米BL-132火炮的战舰。她拥有每吨排水量对应的最强火力，而且有希望解决指定任务。由于造船厂工作饱和，而且领导层对尚不能大规模生产的武器装备的怀疑，这些计划未能实施。",
                    "ko": "1950년에 개발된 경순양함의 예비 기획에는 4연장 130mm BL-132 포대 4개를 장착한 군함이 포함되었다. 해당 군함은 배수량 대비 화력이 가장 높았으며 임무를 수행하는 데에 가장 적합한 군함으로 고려되었다. 하지만 생산 시설은 과부하되었고 수뇌부에서는 생산이 준비되지 않은 무장을 탑재한 군함을 건조한다는 데에 회의적인 의견이 대두되어 본 기획은 이행되지 않았다.",
                    "de": "Unter den 1950 entwickelten vorläufigen Entwürfen für einen leichten Kreuzer befand sich auch ein Schiff mit 130-mm-Geschützen BL-132 in vier Vierlingslafetten. Es hatte die größte Artilleriefeuerkraft pro Tonne Verdrängung und galt als vielversprechende Option zur Erfüllung der gestellten Aufgaben. Die hohe Auslastung der Produktionsanlagen und die Skepsis der Verantwortlichen beim Bau der Schiffe mit Bewaffnungen, die noch nicht produziert werden konnten, verhinderten die Umsetzung dieser Pläne.",
                    "tr": "1950'de geliştirilen hafif kruvazör ön projeleri arasında dört adet dört toplu 130 mm BL-132 kaidesi ile donatılmış bir gemi bulunuyordu. Deplasman tonajı başına en yüksek topçu ateşi gücüne sahipti ve verilen görevleri ifa etme konusunda umut vaat eden bir seçenekti. Üretim tesislerindeki ağır yük ve lider kadronun henüz üretime hazır olmayan silahlarla donatılmış gemiler inşa etme konusundaki kuşkuları nedeniyle planlar hayata geçirilemedi.",
                    "it": "I progetti preliminari di incrociatori leggeri sviluppati nel 1950 ne includevano uno con quattro installazioni quadrinate BL-132 da 130 mm. Questa nave disponeva del più alto rapporto tra potenza di fuoco da artiglieria e tonnellata di dislocamento, ed era considerata un'opzione promettente per affrontare gli incarichi previsti. Il sovraccarico produttivo delle industrie, unito allo scetticismo dei leader in merito alla costruzione di navi i cui armamenti non erano ancora pronti per la produzione, impedirono a questi piani di diventare realtà.",
                    "zh_sg": "1950年开发的轻型巡洋舰初步方案包括一艘配备4座130毫米四联装BL-132炮座的战舰。其每吨排水量的火力最高，被认为是解决指定任务的理想对象。建造设施带来的沉重负担和领导层对建造尚未准备好生产武器的战舰的怀疑阻止了这些方案的实施。",
                    "uk": "Серед аванпроєктів легких крейсерів, розроблених у 1950 р., був корабель, озброєний чотирма чотириствольними 130-мм установками БЛ-132. Він мав найвищу потужність артилерійського озброєння на 1 т водотоннажності та вважався перспективним для вирішення поставлених завдань. Через завантаженість підприємств і скепсис керівництва щодо будівництва кораблів із неопанованими зразками озброєння плани не були здійснені.",
                    "es": "Los proyectos preliminares de crucero ligero desarrollados en 1950 incluían un barco armado con cuatro monturas BL-132 de 130 mm de cañones cuádruples. Tenía la mayor potencia de fuego de artillería por tonelada de desplazamiento y se consideraba una opción prometedora para abordar las tareas asignadas. La alta ocupación de las instalaciones de producción y el escepticismo de los líderes frente a la construcción de barcos con armamentos que aún no estaban listos para la producción impidieron que estos planes se llevaran a cabo.",
                    "cs": "Předběžné projekty lehkých křižníků vyvinuté v roce 1950 zahrnovaly loď vyzbrojenou čtyřmi čtyřhlavňovými palebnými stanovišti 130 mm BL-132. Disponovala nejvyšší dělostřeleckou palebnou silou na tunu výtlaku a byla považována za slibnou volbu pro řešení přidělených úkolů. Těžké vytížení výrobních závodů a skepticismus ze strany vedení ohledně výstavby lodě s výzbrojí, která ještě nebyla připravena k výrobě, zabránil naplnění těchto plánů.",
                    "es_mx": "Los proyectos preliminares de cruceros ligeros desarrollados en 1950 incluían un barco armado con cuatro montajes BL-132 con cuatro cañones de 130 mm. Tenía la mayor potencia de fuego de artillería por tonelada de desplazamiento y fue considerado una opción prometedora para resolver las tareas asignadas. Sin embargo, la pesada carga sobre las instalaciones de producción y el escepticismo de los líderes sobre la construcción de barcos con armamentos que aún no estaban listos para la producción impidieron que estos planes llegaran a buen término.",
                    "ja": "1950 年に開発された各種の予備的な軽巡洋艦計画には、四連装の 130 mm BL-132 砲座を搭載した艦艇が含まれていました。本案は排水量 1 トンあたりの砲熕火力が最も高く、割り当てられた任務を遂行するための有望な選択肢と考えられていました。しかし生産施設への負担が大きく、まだ生産準備が整っていない兵装を備えた艦艇の建造に対する指導部の懐疑論が、これらの計画の実現を妨げました。これを具現化したのがこのスモレンスクです。",
                    "pl": "Wstępne projekty krążownika lekkiego, jakie opracowano w 1950 roku, zakładały budowę okrętu uzbrojonego w cztery poczwórne stanowiska BL-132 kal. 130 mm. Miały rekordowy stosunek siły ognia do tony wyporności i uznawano je za zdolne do wywiązywania się z przewidzianych zadań. Ostatecznie do budowy nie doszło przez duże obciążenie placówek produkcyjnych i sceptyczne podejście przywódców do budowy jednostek z uzbrojeniem, które nie jest jeszcze gotowe do produkcji.",
                    "zh_tw": "1950 年開發的輕型巡洋艦初始計畫，包括一艘裝備了四座 130 毫米 BL-132 四聯裝炮塔的艦艇。她每噸排水量對應的火炮火力為最高，且被視為因應獲派任務的傑出選項。然而造船設施生產負荷過重，再加上高層對採用未生產就緒武裝之艦艇的建造提出質疑，最終導致這些計畫未有成果。"
                },
                "mark": {
                    "ru": "Смоленск",
                    "fr": "Smolensk",
                    "en": "Smolensk",
                    "nl": "Smolensk",
                    "th": "Smolensk",
                    "pt_br": "Smolensk",
                    "zh_cn": "斯摩棱斯克",
                    "ko": "Smolensk",
                    "de": "Smolensk",
                    "tr": "Smolensk",
                    "it": "Smolensk",
                    "zh_sg": "斯摩棱斯克",
                    "uk": "Смоленськ",
                    "es": "Smolensk",
                    "cs": "Smolensk",
                    "es_mx": "Smolensk",
                    "ja": "Smolensk",
                    "pl": "Smolensk",
                    "zh_tw": "Smolensk"
                }
            },
            "nation": "ussr"
        };

  it('renders a translated ship and emits selection on click', async () => {
    const store = useShipsStore();

    store.mediaPath = 'https://wows-gloss-icons.wgcdn.co/icons/';
    store.shipTypes = [
        {
            "key": "Cruiser",
            "icons": {
                "default": "vehicle/types/Cruiser/standard_44b68c918edc534e1367cb6512e9e8cc4d28aa54d237db820f1bbba867266742.png",
                "elite": "vehicle/types/Cruiser/elite_127b2a5f66ce04425e45721020a88ed6d6cad202e186f39577cbcd91dd205fe3.png",
                "premium": "vehicle/types/Cruiser/premium_1114542bcd311c388080eea3a4d54a7ea6fdc8706b019fcbf16ace9951f3a000.png",
                "special": "vehicle/types/Cruiser/special_333a61069a325ba8314cbbae96c1a345c7b03ce9dd6c10cd486cc53c1855ef68.png",
                "normal": "vehicle/types/Cruiser/standard_44b68c918edc534e1367cb6512e9e8cc4d28aa54d237db820f1bbba867266742.png"
            },
            "sort_order": 3,
            "localization": {
                "shortmark": {},
                "mark": {
                    "ru": "Крейсер",
                    "fr": "Croiseur",
                    "en": "Cruiser",
                    "nl": "Kruiser",
                    "th": "เรือลาดตระเวน",
                    "pt_br": "Cruzador",
                    "zh_cn": "巡洋舰",
                    "ko": "순양함",
                    "de": "Kreuzer",
                    "tr": "Kruvazör",
                    "it": "Incrociatore",
                    "zh_sg": "巡洋舰",
                    "uk": "Крейсер",
                    "es": "Crucero",
                    "cs": "Křižník",
                    "es_mx": "Crucero",
                    "ja": "巡洋艦",
                    "pl": "Krążownik",
                    "zh_tw": "巡洋艦"
                }
            }
        },
    ];

    store.nations = [
        {
            "name": "ussr",
            "icons": {
                "large": "nation_flags/large/flag_Russia_a23dac134108e86530943971aed79d13fb6eab45748b539826c3538662bfe5d1.png",
                "default": "nation_flags/small/flag_Russia_2096a97e46c74332d0579c54e5a242a2ff4a184d227ca50a36cba5f0875d7e48.png",
                "local_large": "gui/nation_flags/big/flag_Russia.png",
                "local_tiny": "gui/nation_flags/tiny/flag_Russia.png",
                "small": "nation_flags/small/flag_Russia_2096a97e46c74332d0579c54e5a242a2ff4a184d227ca50a36cba5f0875d7e48.png",
                "local_small": "gui/nation_flags/small/flag_Russia.png",
                "tiny": "nation_flags/tiny/flag_Russia_1113e2d5311f815f1da7b80ea227d7ce57db3e1f476690cdcfc949011ff69283.png"
            },
            "color": 14764062,
            "tags": [
                "inTree"
            ],
            "localization": {
                "mark": {
                    "ru": "СССР",
                    "fr": "URSS",
                    "en": "U.S.S.R.",
                    "nl": "Sovjet-Unie",
                    "uk": "СРСР",
                    "pt_br": "U.R.S.S.",
                    "zh_cn": "S系",
                    "tr": "SSCB",
                    "de": "UdSSR",
                    "ko": "소련",
                    "it": "U.R.S.S.",
                    "pl": "Z.S.R.R.",
                    "th": "สหภาพโซเวียต",
                    "cs": "SSSR",
                    "es_mx": "U.R.S.S.",
                    "zh_sg": "苏联",
                    "ja": "ソ連",
                    "es": "URSS",
                    "zh_tw": "蘇聯"
                }
            },
            "id": 0
        },
    ];

    const wrapper = mount(ShipCard, {
      props: {
        ship: mockShip,
        mediaPath: store.mediaPath,
      },
    });

    expect(wrapper.text()).toContain('Smolensk');
    store.setLanguage('ru');
    await wrapper.vm.$nextTick();
    expect(wrapper.text()).toContain('Смоленск');
    await wrapper.get('button').trigger('click');
    expect(wrapper.emitted('select')).toHaveLength(1);
    wrapper.unmount();
  });
});
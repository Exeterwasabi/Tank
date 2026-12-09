import m1a2Img from '../assets/images/m1a2_sepv3_abrams_1796779670904.jpg';
import leopardImg from '../assets/images/leopard_2a7v_mbt_1796779670994.jpg';
import t90mImg from '../assets/images/t90m_proryv_mbt_1796779675818.jpg';
import k2Img from '../assets/images/k2_black_panther_mbt_1796779675047.jpg';
import type10Img from '../assets/images/type10_hitomaru_mbt_1796779676334.jpg';
import cr3Img from '../assets/images/challenger_3_mbt_1796779676553.jpg';

export type TankRegion = '北美' | '歐洲' | '東亞' | '中東';
export type EngineCategory = '燃氣渦輪' | '柴油引擎';
export type SilhouetteType =
  | 'abrams-angular'
  | 'western-wedge'
  | 'eastern-low'
  | 'leclerc-compact'
  | 'merkava-rear';

export interface SubsystemNode {
  id: 'gun' | 'turret' | 'fcs' | 'aps' | 'powerpack';
  label: string;
  code: string;
  x: number; // percentage 0-100 on SVG canvas
  y: number; // percentage 0-100 on SVG canvas
  summary: string;
  detail: string;
}

export interface TankUnit {
  id: string;
  designation: string;
  nameZh: string;
  country: string;
  countryCode: string;
  region: TankRegion;
  manufacturer: string;
  serviceYear: number;
  generation: string;
  crew: number;
  image: string | null;
  silhouetteType: SilhouetteType;
  specs: {
    combatWeightTons: number;
    powerHp: number;
    powerToWeight: number;
    maxRoadSpeedKmh: number;
    operationalRangeKm: number;
    mainGun: string;
    caliberMm: number;
    barrelLengthCalibers: number;
    autoloader: boolean;
    reloadSeconds: number;
    ammoCapacity: number;
    primaryRound: string;
    muzzleVelocityMs: number;
    penetration2000mMm: number;
    frontalTurretArmorRhae: number;
    frontalHullArmorRhae: number;
    hasAps: boolean;
    apsSystem: string;
    engineType: EngineCategory;
    engineModel: string;
    suspension: string;
    lengthM: number;
    widthM: number;
    heightM: number;
  };
  radarMetrics: {
    firepower: number;
    protection: number;
    mobility: number;
    fireControl: number;
    survivability: number;
    endurance: number;
  };
  subsystems: SubsystemNode[];
  dossier: {
    firepowerNotes: string;
    armorNotes: string;
    mobilityNotes: string;
    evolutionNotes: string;
    operators: string[];
  };
}

export const RADAR_AXES: Array<{
  key: keyof TankUnit['radarMetrics'];
  label: string;
  shortLabel: string;
}> = [
  { key: 'firepower', label: '主砲火力', shortLabel: '火力' },
  { key: 'protection', label: '裝甲防護', shortLabel: '防護' },
  { key: 'mobility', label: '機動推重', shortLabel: '機動' },
  { key: 'fireControl', label: '火控觀瞄', shortLabel: '火控' },
  { key: 'survivability', label: '生存主動防禦', shortLabel: '生存' },
  { key: 'endurance', label: '作戰續航', shortLabel: '續航' },
];

export const TANKS_DATABASE: TankUnit[] = [
  {
    id: 'm1a2-sepv3',
    designation: 'M1A2 SEPv3',
    nameZh: '艾布蘭主力戰車',
    country: '美國',
    countryCode: 'USA',
    region: '北美',
    manufacturer: 'General Dynamics Land Systems',
    serviceYear: 2020,
    generation: '第三代深度數位化',
    crew: 4,
    image: m1a2Img,
    silhouetteType: 'abrams-angular',
    specs: {
      combatWeightTons: 66.8,
      powerHp: 1500,
      powerToWeight: 22.5,
      maxRoadSpeedKmh: 67,
      operationalRangeKm: 426,
      mainGun: '120 mm M256 L/44 滑膛砲',
      caliberMm: 120,
      barrelLengthCalibers: 44,
      autoloader: false,
      reloadSeconds: 5.5,
      ammoCapacity: 42,
      primaryRound: 'M829A4 貧鈾翼穩脫殼穿甲彈',
      muzzleVelocityMs: 1670,
      penetration2000mMm: 790,
      frontalTurretArmorRhae: 960,
      frontalHullArmorRhae: 780,
      hasAps: true,
      apsSystem: 'Rafael Trophy HV 硬殺傷主動防禦',
      engineType: '燃氣渦輪',
      engineModel: 'Honeywell AGT1500 多燃料燃氣渦輪',
      suspension: '高強度扭力桿與旋轉減震器',
      lengthM: 9.77,
      widthM: 3.66,
      heightM: 2.44,
    },
    radarMetrics: {
      firepower: 91,
      protection: 95,
      mobility: 82,
      fireControl: 94,
      survivability: 96,
      endurance: 74,
    },
    subsystems: [
      {
        id: 'gun',
        label: '120mm M256 主砲與彈藥資料鏈',
        code: 'ARM-120',
        x: 20,
        y: 38,
        summary: 'M256 L/44 滑膛砲整合 ADL 彈藥資料鏈',
        detail:
          '支援 M829A4 貧鈾穿甲彈與 XM1147 AMP 多用途可程式引信彈藥，透過砲尾環感應器即時設定空爆引信模式。',
      },
      {
        id: 'turret',
        label: 'NGAP 貧鈾複合裝甲模組',
        code: 'SHD-NGAP',
        x: 45,
        y: 41,
        summary: '第三代劣化鈾夾層複合裝甲與砲塔尾艙洩壓板',
        detail:
          '砲塔正面採用 NGAP 世代升級裝甲包，彈藥完全隔離於砲塔尾艙防爆門後方，大幅提升乘員遇襲生還率。',
      },
      {
        id: 'fcs',
        label: 'IFLIR 第三代雙波段熱像系統',
        code: 'OPT-CROWS',
        x: 52,
        y: 25,
        summary: '車長獨立熱像儀 (CITV) 與低輪廓 CROWS-LP 遙控武器站',
        detail:
          '具備完整獵殲 (Hunter-Killer) 能力，砲手與車長鏡均升級為長波/中波雙波段紅外熱成像與高精度雷射測距。',
      },
      {
        id: 'aps',
        label: 'Trophy HV 主動防禦雷達陣列',
        code: 'APS-TRP',
        x: 61,
        y: 42,
        summary: '四面 ELM-2133 平面相位陣列雷達與 MEFP 攔截彈',
        detail:
          '提供 360 度反戰車飛彈與火箭彈偵測攔截能力，可在毫秒內計算彈道並發射定向破片攔截來襲威脅。',
      },
      {
        id: 'powerpack',
        label: 'AGT1500 渦輪動力與車下輔助發電機',
        code: 'PWR-1500',
        x: 78,
        y: 59,
        summary: '1,500 hp 燃氣渦輪引擎配載內置式 APU',
        detail:
          '引擎具極低噪音與瞬間高扭力特性，新增車體裝甲內置輔助動力單元 (APU) 供靜默待機時驅動高耗能感測器。',
      },
    ],
    dossier: {
      firepowerNotes:
        '維持 L/44 身管以確保城鎮作戰迴轉靈活度，藉由高膛壓 M829A4 貧鈾穿甲彈對抗先進雙層反應裝甲，並支援空爆多用途彈。',
      armorNotes:
        'SEPv3 針對車體與砲塔正面全面換裝 NGAP 裝甲套件，強化 IED 抗爆底盤並配備整合式 Trophy HV 主動防禦系統。',
      mobilityNotes:
        '雖然戰鬥全重逼近 67 公噸，但燃氣渦輪在低轉速下的強勁加速使越野機動仍保持高水準，唯油耗相對高昂。',
      evolutionNotes:
        '自 1980 年服役以來經歷 M1A1、M1A2 SEP 至 SEPv3，導入數位化電力管理與模組化開放電子架構，目前並持續驗證輕量化 M1E3 方案。',
      operators: ['美國陸軍', '波蘭', '澳洲', '台灣 (M1A2T 衍生構型)'],
    },
  },
  {
    id: 'leopard-2a7v',
    designation: 'Leopard 2A7V',
    nameZh: '豹二主力戰車',
    country: '德國',
    countryCode: 'DEU',
    region: '歐洲',
    manufacturer: 'KNDS Deutschland (Krauss-Maffei Wegmann)',
    serviceYear: 2021,
    generation: '第三代深度現代化',
    crew: 4,
    image: leopardImg,
    silhouetteType: 'western-wedge',
    specs: {
      combatWeightTons: 66.5,
      powerHp: 1500,
      powerToWeight: 22.6,
      maxRoadSpeedKmh: 63,
      operationalRangeKm: 450,
      mainGun: '120 mm Rh-120 L/55A1 滑膛砲',
      caliberMm: 120,
      barrelLengthCalibers: 55,
      autoloader: false,
      reloadSeconds: 5.5,
      ammoCapacity: 42,
      primaryRound: 'DM73 鎢合金翼穩脫殼穿甲彈',
      muzzleVelocityMs: 1780,
      penetration2000mMm: 815,
      frontalTurretArmorRhae: 940,
      frontalHullArmorRhae: 820,
      hasAps: false,
      apsSystem: '未標配 (2A7A1/2A8 批次整合 Trophy)',
      engineType: '柴油引擎',
      engineModel: 'MTU MB 873 Ka-501 V12 雙渦輪增壓柴油機',
      suspension: '升級型扭力桿與液壓減震器',
      lengthM: 10.97,
      widthM: 3.75,
      heightM: 2.64,
    },
    radarMetrics: {
      firepower: 96,
      protection: 93,
      mobility: 84,
      fireControl: 95,
      survivability: 87,
      endurance: 86,
    },
    subsystems: [
      {
        id: 'gun',
        label: 'Rheinmetall L/55A1 高膛壓滑膛砲',
        code: 'ARM-L55A1',
        x: 16,
        y: 38,
        summary: '6.6 公尺長身管設計，膛壓耐受提升至 700 MPa 等級',
        detail:
          '搭配溫控穩定高能發射藥的 DM73 穿甲彈，達成極高砲口初速與遠距離精準穿深，同時相容 DM11 可程式高爆彈。',
      },
      {
        id: 'turret',
        label: '楔形間隔複合裝甲與車首強化模組',
        code: 'SHD-WDG',
        x: 42,
        y: 41,
        summary: '標誌性箭鏃型砲塔附加裝甲與加厚車體首上裝甲',
        detail:
          '砲塔前端採用雙重角度空心楔形模組以偏折或斷裂來襲長桿穿甲彈，2A7V 進一步強化車體正面與底盤防雷結構。',
      },
      {
        id: 'fcs',
        label: 'PERI R17A3 與 ATTICA 第三代熱像儀',
        code: 'OPT-PERI',
        x: 54,
        y: 26,
        summary: '車長 360 度穩定周視鏡與全數位化火控計算機',
        detail:
          '砲手與車長均具備高解析第三代熱成像視野，大幅提升夜間與惡劣天候下首發命中率及行進間射擊穩定性。',
      },
      {
        id: 'aps',
        label: 'Saab Barracuda 熱訊號迷彩與 NBC 防護',
        code: 'STEALTH-NRW',
        x: 64,
        y: 44,
        summary: '整合式熱紅外線抑制作戰套件與 20 kW 輔助電力系統',
        detail:
          '配備 Steyr M12 20kW 輔助發電機與乘員艙獨立空調，並具備擴充 Trophy APS 的機械與電力預留介面（Leopard 2A8 標配）。',
      },
      {
        id: 'powerpack',
        label: 'MTU MB 873 動力包與 Renk 變速箱',
        code: 'PWR-MB873',
        x: 78,
        y: 59,
        summary: '30 分鐘內可野戰整體吊換的成熟高可靠動力總成',
        detail:
          '47.6 公升 V12 雙渦輪柴油引擎搭配 4 前進 2 後退變速箱，具備優秀倒車速度與長距離行軍續航可靠性。',
      },
    ],
    dossier: {
      firepowerNotes:
        'L/55A1 長砲管與 DM73 穿甲彈組合提供當前西方陣營頂尖的動能穿甲表現，2,000 公尺距離具備極高的裝甲穿透餘裕。',
      armorNotes:
        'A7V 型號大幅補強車體正面首上裝甲，與楔形砲塔構成均衡防護，並保留針對戰場需求快速加掛側裙裝甲的能力。',
      mobilityNotes:
        '增重至 66.5 噸後，變速箱終傳比經過調整以維持扭力輸出，配合強化扭力桿提供穩定行進射擊平台。',
      evolutionNotes:
        '為德國聯邦國防軍主力現代化標準，並直接催生整合 Trophy 主動防禦系統與 EuroTrophy 架構的 Leopard 2A8 世代。',
      operators: ['德國', '丹麥', '挪威 (2A8 構型)', '多國豹二升級體系'],
    },
  },
  {
    id: 't90m-proryv',
    designation: 'T-90M Proryv',
    nameZh: '突破主力戰車',
    country: '俄羅斯',
    countryCode: 'RUS',
    region: '歐洲',
    manufacturer: 'Uralvagonzavod',
    serviceYear: 2020,
    generation: '第三代現代化',
    crew: 3,
    image: t90mImg,
    silhouetteType: 'eastern-low',
    specs: {
      combatWeightTons: 48.0,
      powerHp: 1130,
      powerToWeight: 23.5,
      maxRoadSpeedKmh: 65,
      operationalRangeKm: 550,
      mainGun: '125 mm 2A46M-5 滑膛砲',
      caliberMm: 125,
      barrelLengthCalibers: 48,
      autoloader: true,
      reloadSeconds: 6.5,
      ammoCapacity: 40,
      primaryRound: '3BM60 Svinets-2 鎢合金穿甲彈',
      muzzleVelocityMs: 1750,
      penetration2000mMm: 710,
      frontalTurretArmorRhae: 860,
      frontalHullArmorRhae: 760,
      hasAps: false,
      apsSystem: '硬殺傷未標配 (具雷射預警與煙幕反制)',
      engineType: '柴油引擎',
      engineModel: 'V-92S2F V12 渦輪增壓柴油機',
      suspension: '扭力桿與液壓減震器',
      lengthM: 9.53,
      widthM: 3.78,
      heightM: 2.23,
    },
    radarMetrics: {
      firepower: 87,
      protection: 88,
      mobility: 85,
      fireControl: 83,
      survivability: 76,
      endurance: 90,
    },
    subsystems: [
      {
        id: 'gun',
        label: '2A46M-5 125mm 主砲與砲射飛彈',
        code: 'ARM-2A46',
        x: 20,
        y: 41,
        summary: '改進型 125mm 滑膛砲，相容 9M119M 雷射導引飛彈',
        detail:
          '可發射加長型 3BM59 / 3BM60 穿甲彈與 5 公里射程砲射反戰車飛彈，砲口配置射擊精度自動校準基準鏡。',
      },
      {
        id: 'turret',
        label: 'Relikt 雙層爆炸反應裝甲與焊接砲塔',
        code: 'ERA-RELIKT',
        x: 47,
        y: 40,
        summary: '全新焊接砲塔覆蓋 Relikt ERA 並設外置尾艙彈藥架',
        detail:
          '捨棄早期 T-72 鑄造構型，在砲塔正面、側裙與車體首上廣泛部署 Relikt 反應裝甲，並加裝格柵裝甲抗 RPG。',
      },
      {
        id: 'fcs',
        label: 'Kalina 自動化火控與遙控武器站',
        code: 'OPT-KALINA',
        x: 53,
        y: 25,
        summary: '整合車長全景熱像瞄準鏡與 12.7mm 遙控機槍塔',
        detail:
          'Sosna-U 砲手熱像瞄具搭配 Kalina 數位網路火控與自動目標追蹤功能，車內配備空調與輔助發電系統。',
      },
      {
        id: 'aps',
        label: '轉盤自動裝彈機與內部防破片襯層',
        code: 'SYS-LOADER',
        x: 56,
        y: 53,
        summary: 'AZ 轉盤式 22 發待發彈藥裝填機構與芳綸內襯',
        detail:
          '雖將 10 發備用彈移至砲塔後部外置隔艙，但主轉盤彈藥仍位於車體中央，倒車極速約 4–5 km/h 為其結構限制。',
      },
      {
        id: 'powerpack',
        label: 'V-92S2F 高效能柴油動力系統',
        code: 'PWR-V92',
        x: 78,
        y: 58,
        summary: '1,130 hp 引擎搭配 48 噸級輕巧車體提供高推重比',
        detail:
          '車重較西方同級戰車輕近 18 公噸，對橋樑載重與泥濘地形適應力優異，作戰半徑與戰略機動性出色。',
      },
    ],
    dossier: {
      firepowerNotes:
        '受限於傳統轉盤式自動裝彈機長度空間，穿甲彈長徑比略遜於西方一體式長桿彈，但仍可藉由高爆彈與砲射飛彈提供多樣火力。',
      armorNotes:
        '極低矮的車身輪廓結合 Relikt 重型反應裝甲，在正面迎彈面積與複合裝甲厚度比上極具效率，車內亦加裝防崩落內襯。',
      mobilityNotes:
        '維持 48 公噸級別使野戰通過性與鐵路運輸極具優勢，然傳統機械變速箱導致倒車速度偏慢（約 4 km/h）。',
      evolutionNotes:
        '為 T-90 家族的最高規格現代化版本，從鑄造砲塔跨入全數位火控與整合式反應裝甲體系，後續批次持續加裝軟/硬殺防護測試套件。',
      operators: ['俄羅斯聯邦武裝力量'],
    },
  },
  {
    id: 'k2-black-panther',
    designation: 'K2 Black Panther',
    nameZh: '黑豹主力戰車',
    country: '韓國',
    countryCode: 'KOR',
    region: '東亞',
    manufacturer: 'Hyundai Rotem',
    serviceYear: 2014,
    generation: '第三點五代',
    crew: 3,
    image: k2Img,
    silhouetteType: 'western-wedge',
    specs: {
      combatWeightTons: 55.0,
      powerHp: 1500,
      powerToWeight: 27.3,
      maxRoadSpeedKmh: 70,
      operationalRangeKm: 450,
      mainGun: '120 mm CN08 L/55 滑膛砲',
      caliberMm: 120,
      barrelLengthCalibers: 55,
      autoloader: true,
      reloadSeconds: 4.0,
      ammoCapacity: 40,
      primaryRound: 'K279 鎢合金翼穩脫殼穿甲彈',
      muzzleVelocityMs: 1760,
      penetration2000mMm: 800,
      frontalTurretArmorRhae: 870,
      frontalHullArmorRhae: 750,
      hasAps: true,
      apsSystem: 'VIRSS 軟殺傷系統 (K2PL/PIP 擴充 KAPS 硬殺)',
      engineType: '柴油引擎',
      engineModel: 'MTU MT 883 / HD Hyundai DV27K 1,500 hp',
      suspension: '半主動液氣壓懸吊系統 (ISU)',
      lengthM: 10.8,
      widthM: 3.6,
      heightM: 2.4,
    },
    radarMetrics: {
      firepower: 94,
      protection: 86,
      mobility: 95,
      fireControl: 95,
      survivability: 89,
      endurance: 84,
    },
    subsystems: [
      {
        id: 'gun',
        label: 'CN08 L/55 滑膛砲與尾艙自動裝彈機',
        code: 'ARM-CN08',
        x: 18,
        y: 38,
        summary: '4 秒極速自動裝填 (每分鐘高達 10–15 發)',
        detail:
          '採用類似雷克勒的砲塔尾艙帶式自動裝彈機，即使在崎嶇起伏坡道行進間仍能維持每 4 秒 1 發的穩定射速。',
      },
      {
        id: 'turret',
        label: '模組化複合裝甲與側裙反應塊',
        code: 'SHD-MOD',
        x: 45,
        y: 41,
        summary: '為山地與橋樑作戰最佳化的 55 噸級輕量化車體',
        detail:
          '車體與砲塔正面防禦足以抵禦 120mm L/55 同級穿甲彈，並採開放模組化介面以迅速替換破損裝甲塊。',
      },
      {
        id: 'fcs',
        label: '自動目標追蹤與低空直升機鎖定系統',
        code: 'OPT-KCPS',
        x: 52,
        y: 24,
        summary: '全天候熱像追蹤與ミリ波 (毫米波) 地形掃描',
        detail:
          '火控系統能自動追蹤地面高速目標及低空飛行直升機，並結合前方毫米波雷達即時調整懸吊阻尼預判地形衝擊。',
      },
      {
        id: 'aps',
        label: '雷射預警與多光譜煙幕反制 (KAPS 可選配)',
        code: 'APS-VIRSS',
        x: 64,
        y: 43,
        summary: '偵測雷射照射後自動轉向施放遮蔽紅外線煙幕',
        detail:
          '整合敵我識別 (IFF) 與雷射/雷達告警接收機，外銷波蘭的 K2PL 構型更進一步強化側甲與硬殺傷主動防禦整合。',
      },
      {
        id: 'powerpack',
        label: '1,500 hp 動力組與臂內式液氣壓懸吊',
        code: 'SUS-ISU',
        x: 78,
        y: 59,
        summary: '可自由調整車身俯仰與側傾的「跪姿」懸吊系統',
        detail:
          '高達 27.3 hp/t 的驚人推重比配合可調液氣壓懸吊，使 K2 能在險峻山地做出俯仰角延伸（俯角可達 -10° 以上），無須暴露全車即可反斜面射擊。',
      },
    ],
    dossier: {
      firepowerNotes:
        '結合 55 倍徑長身管火砲與高效能尾艙自動裝彈機，在裝甲交戰初期能以極快射速壓制多目標。',
      armorNotes:
        '雖為控制 55 噸重量而略減側面基礎裝甲，但正面複合裝甲與尾艙彈藥隔離設計仍維持高水準生存性。',
      mobilityNotes:
        '為亞洲與歐洲山地丘陵作戰的指標性設計，最高公路時速 70 km/h，並支援深度達 4.1 公尺的呼吸管潛渡能力。',
      evolutionNotes:
        '第四批次量產已換裝國產化動力與變速系統，並成功打入北約東翼市場（波蘭簽訂大規模 K2/K2PL 合約）。',
      operators: ['大韓民國陸軍', '波蘭陸軍'],
    },
  },
  {
    id: 'type-10',
    designation: 'Type 10 (10式戰車)',
    nameZh: '一〇式主力戰車',
    country: '日本',
    countryCode: 'JPN',
    region: '東亞',
    manufacturer: '三菱重工業 (Mitsubishi Heavy Industries)',
    serviceYear: 2012,
    generation: '第四代數位網路化',
    crew: 3,
    image: type10Img,
    silhouetteType: 'western-wedge',
    specs: {
      combatWeightTons: 44.0,
      powerHp: 1200,
      powerToWeight: 27.3,
      maxRoadSpeedKmh: 70,
      operationalRangeKm: 440,
      mainGun: '120 mm JSW L/44 滑膛砲',
      caliberMm: 120,
      barrelLengthCalibers: 44,
      autoloader: true,
      reloadSeconds: 3.5,
      ammoCapacity: 36,
      primaryRound: '10式專用高膛壓翼穩脫殼穿甲彈',
      muzzleVelocityMs: 1780,
      penetration2000mMm: 770,
      frontalTurretArmorRhae: 820,
      frontalHullArmorRhae: 690,
      hasAps: false,
      apsSystem: '雷射預警系統 + 自動煙幕防護 (硬殺傷研發驗證中)',
      engineType: '柴油引擎',
      engineModel: '三菱 8VA34WTK V8 渦輪柴油機',
      suspension: '全主動電子控制液氣壓懸吊',
      lengthM: 9.42,
      widthM: 3.24,
      heightM: 2.3,
    },
    radarMetrics: {
      firepower: 90,
      protection: 80,
      mobility: 97,
      fireControl: 96,
      survivability: 84,
      endurance: 82,
    },
    subsystems: [
      {
        id: 'gun',
        label: '日本製鋼所 120mm 高強度滑膛砲',
        code: 'ARM-JSW120',
        x: 20,
        y: 38,
        summary: '緊湊 L/44 砲身結合特製高能 10 式穿甲彈',
        detail:
          '雖然砲管維持 44 倍徑便於日本狹窄山路迴轉，但採用高強度砲鋼耐壓設計與高密度穿甲彈芯，威力媲美傳統 L/55 系統。',
      },
      {
        id: 'turret',
        label: '奈米晶體鋼與可拆卸模組化複合裝甲',
        code: 'SHD-NANO',
        x: 45,
        y: 41,
        summary: '基本構型僅 40 噸，全掛裝甲戰備重 44–48 噸',
        detail:
          '可依任務需求拆裝砲塔與車體側面複合裝甲模組，讓單輛戰車能由民間大型平板拖車直接跨區運輸通過日本 84% 的全國橋樑。',
      },
      {
        id: 'fcs',
        label: 'C4I 聯合作戰數據鏈與極限蛇行射擊',
        code: 'NET-C4I',
        x: 52,
        y: 24,
        summary: '全車隊即時共享目標圖像，具備高速蛇行命中能力',
        detail:
          '車隊間可透過數據鏈即時分配目標與顯示友軍位置；精密雙軸穩定系統允許在高速不規則閃避機動下精準命中移動目標。',
      },
      {
        id: 'aps',
        label: '3.5 秒高速砲塔尾艙裝彈機',
        code: 'SYS-AUTO10',
        x: 68,
        y: 39,
        summary: '高速自動裝填與獨立防爆隔艙設計',
        detail:
          '三人乘員配置縮小車體體積，尾艙自動裝彈機具備極低故障率與快速補充能力，並配備全向雷射偵測器。',
      },
      {
        id: 'powerpack',
        label: 'HMT 無段變速箱與主動液氣壓懸吊',
        code: 'PWR-HMT',
        x: 78,
        y: 59,
        summary: '前進與後退均能達成 70 km/h 同等極速',
        detail:
          '採用液壓機械無段變速系統 (HMT)，動力傳遞線性無換檔頓挫，且倒車極速與前進完全相同（70 km/h），大幅強化打帶跑脫離能力。',
      },
    ],
    dossier: {
      firepowerNotes:
        '專屬 10 式穿甲彈以較短身管達成優異穿深表現，並配合自動裝彈機達成業界頂尖的實戰連射節奏。',
      armorNotes:
        '應用奈米晶體超高強度鋼材達成極高的單位重量防護比，雖然總裝甲厚度受限於 44 噸級體積，但正面關鍵區域依然堅實。',
      mobilityNotes:
        'HMT 無段變速讓前後雙向最高速度皆達 70 km/h，結合全主動液氣壓懸吊姿勢調整，是專為島嶼與複雜山地地形打造的機動標竿。',
      evolutionNotes:
        '陸上自衛隊目前的核心數位主力，近年持續測試加裝 30mm 無人武器站與國產主動防禦感測器以應對無人機威脅。',
      operators: ['日本陸上自衛隊'],
    },
  },
  {
    id: 'challenger-3',
    designation: 'Challenger 3',
    nameZh: '挑戰者三式主力戰車',
    country: '英國',
    countryCode: 'GBR',
    region: '歐洲',
    manufacturer: 'Rheinmetall BAE Systems Land (RBSL)',
    serviceYear: 2027,
    generation: '第三點五代數位化',
    crew: 4,
    image: cr3Img,
    silhouetteType: 'western-wedge',
    specs: {
      combatWeightTons: 66.0,
      powerHp: 1500,
      powerToWeight: 22.7,
      maxRoadSpeedKmh: 60,
      operationalRangeKm: 500,
      mainGun: '120 mm Rh-120 L/55A1 滑膛砲',
      caliberMm: 120,
      barrelLengthCalibers: 55,
      autoloader: false,
      reloadSeconds: 5.5,
      ammoCapacity: 38,
      primaryRound: 'DM73 / 先進動能與可程式多用途彈',
      muzzleVelocityMs: 1780,
      penetration2000mMm: 815,
      frontalTurretArmorRhae: 980,
      frontalHullArmorRhae: 830,
      hasAps: true,
      apsSystem: 'Rafael Trophy MV 主動防禦系統',
      engineType: '柴油引擎',
      engineModel: 'Perkins CV12-9A V12 升級型動力組',
      suspension: '第三代液氣壓懸吊 (Hydrogas)',
      lengthM: 10.7,
      widthM: 3.55,
      heightM: 2.5,
    },
    radarMetrics: {
      firepower: 96,
      protection: 97,
      mobility: 79,
      fireControl: 95,
      survivability: 96,
      endurance: 83,
    },
    subsystems: [
      {
        id: 'gun',
        label: '告別線膛砲：換裝北約標準 L/55A1 滑膛砲',
        code: 'ARM-NATO120',
        x: 16,
        y: 38,
        summary: '徹底取代傳統 120mm L30A1 線膛分裝彈藥體系',
        detail:
          '全新數位化砲塔導入北約通用一體式 120mm 彈藥，並使後勤與盟軍完全互通，砲口動能與穿深獲得跨世代躍升。',
      },
      {
        id: 'turret',
        label: '全新數位砲塔與 Epsom / Farnham 複合裝甲',
        code: 'SHD-FARNHAM',
        x: 45,
        y: 41,
        summary: '新一代模組化英國裝甲套件取代傳統 Dorchester',
        detail:
          '完全重新設計的焊接砲塔殼體搭配模組化 Farnham 裝甲，並將彈藥全數集中於具防爆洩壓門的砲塔尾艙。',
      },
      {
        id: 'fcs',
        label: 'Thales Orion 雙重獨立熱像火控架構',
        code: 'OPT-ORION',
        x: 54,
        y: 24,
        summary: '全數位開放式電子骨幹與自動目標偵測追蹤',
        detail:
          '車長與砲手瞄準系統全數升級為最新廣角熱成像光學模組，與英國陸軍數位戰場指揮網路原生整合。',
      },
      {
        id: 'aps',
        label: '整合式 Trophy MV 主動硬殺傷系統',
        code: 'APS-TROPHY',
        x: 64,
        y: 43,
        summary: '直接內嵌於新砲塔構型的雷達與攔截彈發射器',
        detail:
          '提供全方位無人機、遊蕩彈藥與反戰車飛彈硬殺傷防禦，並搭配雷射警告系統構成多層防護網。',
      },
      {
        id: 'powerpack',
        label: 'HAAIP 動力升級與第 3 代液氣壓懸吊',
        code: 'PWR-CV12',
        x: 78,
        y: 59,
        summary: '強化的冷卻系統與第三代 Hydrogas 懸吊減震',
        detail:
          '透過重型裝甲車體動力升級計畫提升輸出效率與極端氣候冷卻裕度，在 66 噸高防護重量下仍保持平穩越野射擊手感。',
      },
    ],
    dossier: {
      firepowerNotes:
        '換裝德國萊茵金屬 L/55A1 滑膛砲是英軍裝甲兵數十年來最關鍵的火力革新，完全克服過去線膛分裝彈藥穿深不足的瓶頸。',
      armorNotes:
        '延續英國坦克重視極限防護的傳統，以新世代複合裝甲配合 Trophy APS 與隔離彈藥艙，公認為防護密度最高的西方戰車之一。',
      mobilityNotes:
        '動力總成翻新並搭配升級版液氣壓懸吊，極速雖非同級最高，但越野穩定性與懸吊濾震表現極佳。',
      evolutionNotes:
        '由現有 Challenger 2 車體深度翻修換裝全新數位砲塔而成，預計服役至 2040 年代以後。',
      operators: ['英國陸軍 (148 輛換裝計畫)'],
    },
  },
  {
    id: 'leclerc-xlr',
    designation: 'Leclerc XLR',
    nameZh: '雷克勒現代化主力戰車',
    country: '法國',
    countryCode: 'FRA',
    region: '歐洲',
    manufacturer: 'KNDS France (Nexter)',
    serviceYear: 2023,
    generation: '第三點五代聯合作戰',
    crew: 3,
    image: null, // Uses bespoke SVG tactical engineering blueprint
    silhouetteType: 'leclerc-compact',
    specs: {
      combatWeightTons: 57.4,
      powerHp: 1500,
      powerToWeight: 26.1,
      maxRoadSpeedKmh: 72,
      operationalRangeKm: 550,
      mainGun: '120 mm CN120-26 L/52 滑膛砲',
      caliberMm: 120,
      barrelLengthCalibers: 52,
      autoloader: true,
      reloadSeconds: 5.0,
      ammoCapacity: 40,
      primaryRound: 'OFL 120 F1B / SHARD 次世代穿甲彈',
      muzzleVelocityMs: 1790,
      penetration2000mMm: 785,
      frontalTurretArmorRhae: 860,
      frontalHullArmorRhae: 730,
      hasAps: false,
      apsSystem: 'GALIX 多頻譜軟殺傷反制 + BARAGE 干擾',
      engineType: '柴油引擎',
      engineModel: 'SACM V8X 1500 Hyperbar 超高增壓柴油機',
      suspension: '獨立液氣壓懸吊系統',
      lengthM: 9.87,
      widthM: 3.71,
      heightM: 2.53,
    },
    radarMetrics: {
      firepower: 92,
      protection: 85,
      mobility: 94,
      fireControl: 94,
      survivability: 87,
      endurance: 88,
    },
    subsystems: [
      {
        id: 'gun',
        label: 'CN120-26 52 倍徑高初速主砲',
        code: 'ARM-CN52',
        x: 18,
        y: 38,
        summary: '高強度 52 倍徑滑膛砲支援可程式空爆彈',
        detail:
          'XLR 升級火控界面以發射 M3M 可程式引信高爆彈及新一代 SHARD 長桿穿甲彈，對裝甲與掩體皆具高度殺傷力。',
      },
      {
        id: 'turret',
        label: '模組化鈦鎢複合裝甲與 IED 強化套件',
        code: 'SHD-AZUR',
        x: 46,
        y: 41,
        summary: '輕量化高強度模組甲片結合反 RPG 格柵套件',
        detail:
          '透過 XLR 計畫加裝車底抗雷板、側面反應/複合附加甲塊及車尾格柵，有效抵禦城鎮環境多角度伏擊。',
      },
      {
        id: 'fcs',
        label: 'SICS 天蠍計畫戰場數位骨幹與 7.62mm 遙控槍塔',
        code: 'NET-SCORPION',
        x: 54,
        y: 24,
        summary: '與法軍新型裝甲車共用 Scorpion 聯合協同作戰網路',
        detail:
          '整合 PASEO 與現代化火控電腦，能與 Griffon、Jaguar 裝甲偵察車即時分享目標座標，形成自動化聯合作戰網。',
      },
      {
        id: 'aps',
        label: '22 發電動帶式尾艙自動裝彈機與反無人機套件',
        code: 'SYS-AUTO22',
        x: 68,
        y: 38,
        summary: '每分鐘穩定射擊 12 發並自動辨識彈種條碼',
        detail:
          '車頂配置 FN 7.62mm 遙控武器站與 BARAGE 反 IED 寬頻干擾器，彈藥倉獨立隔離於砲塔尾艙。',
      },
      {
        id: 'powerpack',
        label: 'V8X-1500 Hyperbar 超高增壓複合渦輪柴油機',
        code: 'PWR-HYPB',
        x: 78,
        y: 59,
        summary: '結合燃氣渦輪輔助增壓的超高響應動力包',
        detail:
          '渦輪可獨立作為 APU 使用，極端加速性能優於傳統柴油機，從靜止加速至 32 km/h 僅約 5.5 秒，公路極速達 72 km/h。',
      },
    ],
    dossier: {
      firepowerNotes:
        '早於 1990 年代即採用 52 倍徑主砲與自動裝彈機的先進構型，XLR 升級重點在於開放彈藥可程式引信能力與全新火控計算機。',
      armorNotes:
        '維持較輕盈的基礎體積同時換取高敏捷度，並透過外掛 Azur 城市戰附加裝甲與底盤防雷強化補齊近代戰場需求。',
      mobilityNotes:
        'Hyperbar 超增壓引擎提供接近燃氣渦輪的加速反應與柴油機的續航效率，推重比高達 26.1 hp/t。',
      evolutionNotes:
        '為法軍「天蠍計畫」(Scorpion) 的核心重裝甲節點，預計作為銜接未來歐洲 MGCS 主力地面作戰系統的骨幹。',
      operators: ['法國陸軍', '阿聯酋 (衍生構型)', '約旦'],
    },
  },
  {
    id: 'merkava-mk4m-barak',
    designation: 'Merkava Mk.4M Barak',
    nameZh: '馳車四型・閃電戰車',
    country: '以色列',
    countryCode: 'ISR',
    region: '中東',
    manufacturer: 'MANTAK (以色列國防部戰車局)',
    serviceYear: 2023,
    generation: '第四代 AI 感測數位戰車',
    crew: 4,
    image: null, // Uses bespoke SVG tactical engineering blueprint
    silhouetteType: 'merkava-rear',
    specs: {
      combatWeightTons: 65.0,
      powerHp: 1500,
      powerToWeight: 23.1,
      maxRoadSpeedKmh: 64,
      operationalRangeKm: 500,
      mainGun: '120 mm IMI MG253 L/44 滑膛砲',
      caliberMm: 120,
      barrelLengthCalibers: 44,
      autoloader: false,
      reloadSeconds: 6.0,
      ammoCapacity: 48,
      primaryRound: 'M338 APFSDS / LAHAT 雷射導引砲射飛彈',
      muzzleVelocityMs: 1700,
      penetration2000mMm: 740,
      frontalTurretArmorRhae: 930,
      frontalHullArmorRhae: 860,
      hasAps: true,
      apsSystem: 'Trophy (Meil Ruach) 實戰驗證主動防禦',
      engineType: '柴油引擎',
      engineModel: 'GD883 (MTU MT 883) V12 1,500 hp',
      suspension: '獨立螺旋彈簧加液壓減震器',
      lengthM: 9.04,
      widthM: 3.72,
      heightM: 2.66,
    },
    radarMetrics: {
      firepower: 88,
      protection: 96,
      mobility: 81,
      fireControl: 98,
      survivability: 99,
      endurance: 85,
    },
    subsystems: [
      {
        id: 'gun',
        label: 'IMI MG253 滑膛砲與 10 發半自動旋轉彈鼓',
        code: 'ARM-MG253',
        x: 20,
        y: 38,
        summary: '相容 LAHAT 反戰車飛彈與 Kalanit 多用途空爆彈',
        detail:
          '裝填手協助半自動選彈旋轉彈鼓運作，彈藥皆放置於獨立防火防爆膠囊盒內，大幅降低殉爆風險。',
      },
      {
        id: 'turret',
        label: '前置引擎結構與大斜角模組化砲塔',
        code: 'SHD-FRONT',
        x: 47,
        y: 41,
        summary: '獨樹一格的「引擎前置」佈局與車尾步兵/傷患撤離艙門',
        detail:
          '1,500 hp 引擎、變速箱與前置複合裝甲共同充當乘員的正面物理盾牌；車尾雙開艙門可安全撤離人員或運輸彈藥。',
      },
      {
        id: 'fcs',
        label: 'Iron Vision 頭盔顯示器與 AI 輔助偵測',
        code: 'OPT-BARAK',
        x: 53,
        y: 23,
        summary: '「穿透裝甲」360 度 VR 戰術頭盔視野與自動鎖敵',
        detail:
          'Barak (Mk.5) 批次導入 Elbit Iron Vision 戰術頭盔，車長閉艙狀態下轉頭即可透視車體外部 360 度即時合成影像並自動標記威脅。',
      },
      {
        id: 'aps',
        label: 'Trophy 主動防禦系統 (Meil Ruach)',
        code: 'APS-MEIL',
        x: 62,
        y: 43,
        summary: '全球實戰攔截紀錄最多的主動硬殺傷系統',
        detail:
          '不僅能攔截 ATGM 與 RPG，系統並即時將敵方射手發射方位座標傳回火控螢幕與友軍網路，完成瞬間反制射擊。',
      },
      {
        id: 'powerpack',
        label: '前置 GD883 動力艙與高承載獨立懸吊',
        code: 'PWR-FRONT',
        x: 29,
        y: 58,
        summary: '置於車體前方的 1,500 hp 動力組兼作正面緩衝防護',
        detail:
          '專為戈蘭高地玄武岩崎嶇地形與城鎮瓦礫設計的彈簧阻尼懸吊，具備優秀爬坡、涉水與惡劣路況耐久力。',
      },
    ],
    dossier: {
      firepowerNotes:
        '專精複雜戰場環境的多樣彈藥運用，可發射高精準空爆彈清除建築掩體目標與遙控反戰車飛彈。',
      armorNotes:
        '以「乘員零陣亡」為最高設計哲學，將動力組設於車頭充當最後一層護盾，砲塔模組化裝甲塊與全車覆蓋的 Trophy APS 構成頂級生存堡壘。',
      mobilityNotes:
        '車重雖達 65 噸，但前置 1,500 hp 引擎提供充分扭力，懸吊針對岩石與瓦礫越野耐久最佳化。',
      evolutionNotes:
        'Barak 批次（亦稱 Merkava Mk.5）將人工智慧目標辨識、360 度透視頭盔與跨軍種數位網格帶入主力戰車領域。',
      operators: ['以色列國防軍'],
    },
  },
];

export interface BallisticPoint {
  distanceM: number;
  penetrationMm: number;
}

/**
 * Models APFSDS kinetic energy penetration decay over range and obliquity angle.
 * Uses realistic long-rod penetrator velocity attenuation (~4.5% - 6% per 1000m)
 * and slope-adjusted line-of-sight thickness compensation.
 */
export function calculatePenetrationAtRange(
  penetration2000m: number,
  distanceM: number,
  impactAngleDeg: number
): number {
  // Estimate 0m point-blank baseline (~9.5% higher than 2000m)
  const base0m = penetration2000m / 0.905;
  const decayFactor = Math.exp(-0.00005 * distanceM);
  const rawPenetration = base0m * decayFactor;

  // Obliquity reduction (cosine-based approximation for modern long-rod APFSDS)
  const radians = (impactAngleDeg * Math.PI) / 180;
  const effectivePenetration = rawPenetration * Math.pow(Math.cos(radians), 0.72);
  return Math.round(effectivePenetration);
}

export function generatePenetrationCurve(
  penetration2000m: number,
  impactAngleDeg: number
): BallisticPoint[] {
  const distances = [500, 1000, 1500, 2000, 2500, 3000, 3500, 4000];
  return distances.map((d) => ({
    distanceM: d,
    penetrationMm: calculatePenetrationAtRange(penetration2000m, d, impactAngleDeg),
  }));
}

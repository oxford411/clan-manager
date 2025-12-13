import { Boss, UserRole, UserStatus } from "./types";

export const ATTRIBUTES = {
  STR: '힘',
  AGI: '민첩',
  INT: '지능'
};

// 데이터 구조를 객체 맵핑(Key: ClassName) 형태로 변경했습니다.
export const CLASS_DATA: Record<string, Record<string, { type: string, imageUrl: string }>> = {
  [ATTRIBUTES.STR]: {
    "기사": { type: "딜러", imageUrl: "/class_icons/Knight.png" },
    "랜서": { type: "딜러", imageUrl: "/class_icons/Lancer.png" },
    "다크나이트": { type: "딜러", imageUrl: "/class_icons/Dark Knight.png" },
    "팔라딘": { type: "보조", imageUrl: "/class_icons/Paladin.png" },
    "광전사": { type: "딜러", imageUrl: "/class_icons/Berserker.png" },
    "성전사": { type: "딜러", imageUrl: "/class_icons/Crusader.png" },
    "행상인": { type: "보조", imageUrl: "/class_icons/Merchant.png" },
    "격투가": { type: "딜러", imageUrl: "/class_icons/Fighter.png" },
    "라이트시커": { type: "딜러", imageUrl: "/class_icons/Lightseeker.png" },
    "블래스터": { type: "딜러", imageUrl: "/class_icons/Blaster.png" },
    "마검사": { type: "딜러", imageUrl: "/class_icons/SwordSaint.png" }
  },
  [ATTRIBUTES.AGI]: {
    "보우마스터": { type: "딜러", imageUrl: "/class_icons/Bow Master.png" },
    "어쌔신": { type: "딜러", imageUrl: "/class_icons/Assassin.png" },
    "검사": { type: "딜러", imageUrl: "/class_icons/Swordsman.png" },
    "검호": { type: "딜러", imageUrl: "/class_icons/Phantom Blade.png" },
    "썬더러": { type: "딜러", imageUrl: "/class_icons/Thunderer.png" },
    "무도가": { type: "딜러", imageUrl: "/class_icons/Martial Artist.png" },
    "스나이퍼": { type: "딜러", imageUrl: "/class_icons/Sniper.png" },
    "슈터": { type: "보조", imageUrl: "/class_icons/Shooter.png" },
    "거너": { type: "딜러", imageUrl: "/class_icons/Gunner.png" },
    "소드 인챈터": { type: "딜러", imageUrl: "/class_icons/Sword Enchanter.png" },
    "트릭스터": { type: "딜러", imageUrl: "/class_icons/Trickster.png" },
    "리퍼": { type: "딜러", imageUrl: "/class_icons/Reaper.png" },
    "허밋": { type: "보조", imageUrl: "/class_icons/Hermit.png" }
  },
  [ATTRIBUTES.INT]: {
    "연금술사": { type: "딜러", imageUrl: "/class_icons/Alchemist.png" },
    "마법사(마도)": { type: "딜러", imageUrl: "/class_icons/Arcane Mage.png" },
    "마법사(불)": { type: "딜러", imageUrl: "/class_icons/Fire Mage.png" },
    "마법사(번개)": { type: "딜러", imageUrl: "/class_icons/Lightning Mage.png" },
    "마법사(물)": { type: "딜러", imageUrl: "/class_icons/Water Mage.png" },
    "마법사(바람)": { type: "보조", imageUrl: "/class_icons/Wind Mage.png" },
    "프리스트": { type: "보조", imageUrl: "/class_icons/Priest.png" },
    "블러드위버": { type: "딜러", imageUrl: "/class_icons/Blood Weaver.png" },
    "흑마법사": { type: "딜러", imageUrl: "/class_icons/Warlock.png" },
    "위치": { type: "딜러", imageUrl: "/class_icons/Witch.png" },
    "정령사": { type: "보조", imageUrl: "/class_icons/Elementalist.png" },
    "무녀": { type: "딜러", imageUrl: "/class_icons/Shrine Priestess.png" },
    "소울위버": { type: "보조", imageUrl: "/class_icons/Soul Weaver.png" }
  }
};

// 데이터 구조 변경에 따른 평탄화 로직 수정
export const JOB_CLASSES = Object.values(CLASS_DATA).flatMap(attrGroup => Object.keys(attrGroup));

// 직업 이름으로 정보를 쉽게 찾기 위한 맵 (Flattened)
export const CLASS_DETAILS = Object.values(CLASS_DATA).reduce((acc, cur) => ({ ...acc, ...cur }), {} as Record<string, { type: string, imageUrl: string }>);

export const MOCK_BOSSES: Boss[] = [
  {
    id: "boss_1",
    name: "화염 군주",
    difficulty: "어려움",
    imageUrl: "https://picsum.photos/id/10/200/200",
    drops: [
      { id: "item_1", name: "화염의 검", pointCost: 50, imageUrl: "https://picsum.photos/id/11/50/50" },
      { id: "item_2", name: "잉걸불 방패", pointCost: 40, imageUrl: "https://picsum.photos/id/12/50/50" }
    ]
  },
  {
    id: "boss_2",
    name: "얼음 여왕",
    difficulty: "보통",
    imageUrl: "https://picsum.photos/id/13/200/200",
    drops: [
      { id: "item_3", name: "서리 마법봉", pointCost: 45, imageUrl: "https://picsum.photos/id/14/50/50" },
      { id: "item_4", name: "얼어붙은 왕관", pointCost: 60, imageUrl: "https://picsum.photos/id/15/50/50" }
    ]
  }
];

export const INITIAL_ADMIN = {
  id: 'admin_01',
  jnId: 'admin',
  email: 'admin@clanmanager.com',
  role: UserRole.ADMIN,
  status: UserStatus.APPROVED,
  points: 1000,
  lastLogin: new Date(),
  characters: [{ id: 'char_1', name: 'AdminChar', jobClass: '기사' }]
};

export const INITIAL_USER = {
  id: 'user_01',
  jnId: 'user',
  email: 'user@clanmanager.com',
  role: UserRole.USER,
  status: UserStatus.APPROVED,
  points: 150,
  lastLogin: new Date(),
  characters: [{ id: 'char_2', name: 'UserChar', jobClass: '마법사(불)' }]
};
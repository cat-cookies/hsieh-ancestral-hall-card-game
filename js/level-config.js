/* Hsieh Ancestral Hall card-game level configuration v1.1.2 */
(() => {
  "use strict";
  const L1_CARDS = [
    "gatehouse","forecourt","frontHall","courtyard","rearHall","leftWing","rightWing","huatai",
    "fiveElements","dougongPainting","maleLamp","femaleLamp","sterculiaTree",
    "baoshutang","rootSource","frontCouplet","ancestralTablets","hallInscription","banquet",
    "literatureCrosscheck"
  ];
  const L2_ADD = [
    "study","ritualHall","landDragon","heavenIncense","swallowTail","longevityBrick",
    "ridgeCouplet","springAutumn","ancestorSociety","fieldSurvey"
  ];
  const L3_ADD = [
    "threeSuccesses","harvestPattern","phoenixEye","stepBeam","beamBlock",
    "rearBracketPainting","plainBackPainting","rearCouplet","familyAssembly","childhoodPlay","fruitPicking",
    "oralHistory","repairRecord","digitalModel","respectSite"
  ];

  const L1_COMBOS = [
    "gate-court","hall-courtyard","root-source-pair","paired-wings","five-elements-pair","paired-lamps","treasure-tree"
  ];
  const L2_ADD_COMBOS = [
    "front-craft","gate-name","banquet-court","study-teaching","ancestral-pair","five-elements-guard","ritual-order","two-halls-two-wings"
  ];
  const L3_ADD_COMBOS = [
    "court-front","courtyard-rear","fruit-memory","entrance-identity","central-axis-lite","teaching-lineage"
  ];
  const L4_ADD_COMBOS = [
    "rear-huatai","childhood-court","rear-order-detail","front-text-teaching","harvest-banquet","phoenix-rear-craft",
    "plain-beam-detail","brick-front-text","craft-order","modest-craft","living-memory","festival-rite","roof-splendor"
  ];

  const unique = (values) => [...new Set(values)];
  const levels = {
    1: {
      id: 1,
      labelZh: "等級一：入門",
      labelEn: "Level 1: Introductory",
      cardIds: unique(L1_CARDS),
      comboIds: unique(L1_COMBOS),
      openingHand: 8,
      initialMulligan: 2,
      roundDraw: 2,
      roundMulligan: 1,
      openingTargets: { space: 3, decoration: 2, text: 2, effect: 1 },
      maxOpeningEffects: 1,
      guaranteedSimpleCombos: 2,
      hintMode: "full",
      aiDifficulty: "easy",
      autoTutorial: true
    },
    2: {
      id: 2,
      labelZh: "等級二：熟悉",
      labelEn: "Level 2: Familiarisation",
      cardIds: unique([...L1_CARDS, ...L2_ADD]),
      comboIds: unique([...L1_COMBOS, ...L2_ADD_COMBOS]),
      openingHand: 10,
      twoHallsTwoWingsChance: 0.4,
      initialMulligan: 3,
      roundDraw: 2,
      roundMulligan: 1,
      openingTargets: { space: 3, decoration: 3, text: 3, effect: 1 },
      maxOpeningEffects: 1,
      guaranteedSimpleCombos: 2,
      hintMode: "partial",
      aiDifficulty: "normal",
      autoTutorial: false
    },
    3: {
      id: 3,
      labelZh: "等級三：完整卡牌",
      labelEn: "Level 3: Full Card Pool",
      cardIds: unique([...L1_CARDS, ...L2_ADD, ...L3_ADD]),
      comboIds: unique([...L1_COMBOS, ...L2_ADD_COMBOS, ...L3_ADD_COMBOS]),
      openingHand: 12,
      twoHallsTwoWingsChance: 0.4,
      initialMulligan: 4,
      roundDraw: 2,
      roundMulligan: 1,
      openingTargets: { space: 4, decoration: 4, text: 3, effect: 1 },
      maxOpeningEffects: 1,
      guaranteedSimpleCombos: 2,
      hintMode: "none",
      aiDifficulty: "normal",
      autoTutorial: false
    },
    4: {
      id: 4,
      labelZh: "等級四：進階挑戰",
      labelEn: "Level 4: Advanced Challenge",
      cardIds: unique([...L1_CARDS, ...L2_ADD, ...L3_ADD]),
      comboIds: unique([...L1_COMBOS, ...L2_ADD_COMBOS, ...L3_ADD_COMBOS, ...L4_ADD_COMBOS]),
      openingHand: 12,
      twoHallsTwoWingsChance: 0.4,
      initialMulligan: 4,
      roundDraw: 2,
      roundMulligan: 1,
      openingTargets: { space: 4, decoration: 4, text: 3, effect: 1 },
      maxOpeningEffects: 1,
      guaranteedSimpleCombos: 2,
      hintMode: "none",
      aiDifficulty: "hard",
      autoTutorial: false
    }
  };

  window.GAME_LEVEL_CONFIGS = Object.freeze(Object.fromEntries(
    Object.entries(levels).map(([key, value]) => [key, Object.freeze({
      ...value,
      cardIds: Object.freeze([...value.cardIds]),
      comboIds: Object.freeze([...value.comboIds]),
      openingTargets: Object.freeze({ ...value.openingTargets })
    })])
  ));
})();

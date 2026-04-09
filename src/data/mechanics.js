export const mechanicsPageSummary = {
  title: "机制",
  description: "把 CS2 里最容易混在一起的基础能力拆开整理，方便分别做训练、内容扩展和搜索优化。",
};

export const mechanicsCategories = [
  {
    id: "aiming",
    title: "枪法",
    english: "Aiming",
    description: "不只是对枪，而是所有和命中率、开枪节奏、瞄准方式直接相关的内容。",
    topics: [
      {
        title: "急停（counter-strafe）",
        description: "通过反方向轻点移动键快速把速度归零，让第一枪更快回到可控精度，是枪法训练里的基础动作。",
      },
      {
        title: "准星扩散（accuracy）",
        description: "角色移动、连发与不同武器都会影响准度，理解扩散是判断什么时候该停枪、什么时候该连射的前提。",
      },
      {
        title: "Spray / Burst / Tap",
        description: "连续压枪、短点射和单点分别适合不同距离与节奏，核心在于根据武器和交火距离切换开火方式。",
      },
      {
        title: "预瞄（pre-aim）",
        description: "在转角前就把准星提前放到敌人最可能出现的位置，减少见人后再大幅拉枪的时间损耗。",
      },
      {
        title: "Peek 技巧（wide / jiggle）",
        description: "不同拉枪方式会影响对手信息获取与开枪节奏，wide peek 更适合强行对枪，jiggle 更偏探信息和骗枪。",
      },
    ],
  },
  {
    id: "movement",
    title: "移动",
    english: "Movement",
    description: "把所有与移动方式、节奏控制和身位处理相关的内容单独拆开，避免和枪法混在一起。",
    topics: [
      {
        title: "Strafing",
        description: "左右横移不仅影响自身命中率，也决定你在对手视角里的出现轨迹，是所有移动基础里的核心。",
      },
      {
        title: "Bhop",
        description: "连续跳跃配合节奏控制可以提升移动流畅度，但更重要的是理解起跳、落地和速度保持的关系。",
      },
      {
        title: "跳投（jump throw）",
        description: "通过固定起跳时机让投掷物轨迹更加稳定，常用于烟雾弹和需要高度一致性的道具点位。",
      },
      {
        title: "Peek movement",
        description: "探身、收身、假拉和同步拉枪都属于 peek movement 的一部分，核心目标是控制出现在枪线里的时间和角度。",
      },
    ],
  },
  {
    id: "audio",
    title: "声音",
    english: "Audio",
    description: "声音是实战判断的重要信息源，很多对局优势都来自比对手更早、更准地识别声音线索。",
    topics: [
      {
        title: "脚步声音",
        description: "脚步是最直观的位置暴露来源，不同材质与距离会影响对方获取信息的时机和清晰度。",
      },
      {
        title: "投掷物声音",
        description: "拔道具、投掷、弹跳与落地的声音都会传递信息，很多默认和假打都建立在对这些声音的利用上。",
      },
      {
        title: "假脚步",
        description: "通过短暂制造移动声音再停下，可以诱导对手误判你的位置或推进节奏，是常见的残局欺骗手段。",
      },
      {
        title: "声音判断位置",
        description: "听到声音后要结合地图结构判断高低差、远近和可行动路线，声音本身只是线索，不是完整答案。",
      },
    ],
  },
  {
    id: "core-mechanics",
    title: "游戏机制",
    english: "Core Mechanics",
    description: "这是连接实战体验和底层规则的核心部分，也是机制页最值得继续深挖的模块。",
    topics: [
      {
        title: "CS2 subtick",
        description: "CS2 在输入记录方式上引入 subtick 逻辑，目的是更精细地处理开枪、移动和投掷行为发生的先后顺序。",
      },
      {
        title: "Tickrate（对比 CSGO）",
        description: "理解 tickrate 与 subtick 的区别，有助于你分清服务器刷新频率和行为记录方式并不是同一件事。",
      },
      {
        title: "穿墙（wallbang）",
        description: "子弹能否穿透、穿透后还剩多少伤害，取决于武器穿透属性、材质和厚度等多种因素。",
      },
      {
        title: "Hitbox / Damage",
        description: "不同部位命中会造成不同伤害，护甲、距离和武器本身的数据也会共同影响最终结算结果。",
      },
      {
        title: "击杀判定",
        description: "玩家感受到的击杀快慢，往往同时受到命中部位、同步延迟、服务器处理和客户端反馈的共同影响。",
      },
    ],
  },
];

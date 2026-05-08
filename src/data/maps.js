function createSingleLayer(src, label = "默认层") {
  return [{ id: "default", label, src }];
}

export const activeDutyMaps = [
  {
    slug: "dust2",
    name: "炙热沙城 II",
    image:
      "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/screenshots/720p/de_dust2_png.png?image=q_auto:good,f_png,w_1200",
    logo: "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/map_icon_de_dust2.svg",
    minimapLayers: createSingleLayer(
      "https://s-stats-platform-cdn.op.gg/cs2/images/overheadmaps/de_dust2_radar_psd.png",
    ),
    side: "中路博弈",
    description: "经典三线地图，围绕中路争夺、A 小配合与 B 洞压制展开攻防。",
    tags: ["中路控制", "A 小", "B 洞"],
    overview:
      "Dust2 节奏直接、信息交换频繁，进攻方更依赖中路压力和边路爆发，防守方则需要在抢信息和保站位之间取得平衡。",
    highlights: [
      "优先建立中路与 A 小的联动压力。",
      "B 区防守依赖道具拖延和快速补防。",
      "残局里长箱与狗洞附近的站位选择很关键。",
    ],
  },
  {
    slug: "mirage",
    name: "荒漠迷城",
    image:
      "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/screenshots/720p/de_mirage_png.png?image=q_auto:good,f_png,w_1200",
    logo: "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/map_icon_de_mirage.svg",
    minimapLayers: createSingleLayer(
      "https://s-stats-platform-cdn.op.gg/cs2/images/overheadmaps/de_mirage_radar_psd.png",
    ),
    side: "默认控图",
    description: "围绕中路、A 二楼和 B 小的默认站位，建立进攻方常见的控图框架。",
    tags: ["中路控制", "默认", "转点"],
    overview:
      "Mirage 是默认打法最丰富的地图之一，控制中路后可以快速转 A、夹 B，守方则高度依赖中路信息与连接补位。",
    highlights: [
      "中路控制决定整张图的大部分主动权。",
      "A 区更考验烟闪配合和二楼同步时机。",
      "守方需要在 B 小压力和中路侦察之间保持平衡。",
    ],
  },
  {
    slug: "inferno",
    name: "炼狱小镇",
    image:
      "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/screenshots/720p/de_inferno_png.png?image=q_auto:good,f_png,w_1200",
    logo: "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/map_icon_de_inferno.svg",
    minimapLayers: createSingleLayer(
      "https://s-stats-platform-cdn.op.gg/cs2/images/overheadmaps/de_inferno_radar_psd.png",
    ),
    side: "防守轮转",
    description: "从香蕉道资源分配到 A 点补防时机，帮助你更快理解守方节奏。",
    tags: ["香蕉道", "补防", "道具交换"],
    overview:
      "Inferno 对资源交换和补防时机要求很高，尤其是香蕉道的争夺，经常决定一整回合的节奏走向。",
    highlights: [
      "香蕉道的道具交换是前期核心。",
      "A 点守方需要快速识别二楼、书房和连接的压力来源。",
      "残局中烟火控制和绕后路径价值很高。",
    ],
  },
  {
    slug: "nuke",
    name: "核子危机",
    image:
      "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/screenshots/720p/de_nuke_png.png?image=q_auto:good,f_png,w_1200",
    logo: "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/map_icon_de_nuke.svg",
    minimapLayers: [
      {
        id: "upper",
        label: "一层",
        src: "https://s-stats-platform-cdn.op.gg/cs2/images/overheadmaps/de_nuke_radar_psd.png",
      },
      {
        id: "lower",
        label: "负一层",
        src: "https://s-stats-platform-cdn.op.gg/cs2/images/overheadmaps/de_nuke_lower_radar_psd.png",
      },
    ],
    side: "立体转点",
    description: "外场、铁板与上下层之间的立体空间，让进攻与防守都更依赖信息判断。",
    tags: ["外场", "上下层", "信息差"],
    overview:
      "Nuke 的强项在于立体转点和信息误导，外场是否被控制、铁板是否安全，都会直接影响双方的整体布局。",
    highlights: [
      "外场压力会牵动地下和 B 包点的防守重心。",
      "守方常通过前顶和交叉站位获取额外信息。",
      "进攻方需要把假打与真正下层推进配合起来。",
    ],
  },
  {
    slug: "ancient",
    name: "远古遗迹",
    image:
      "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/screenshots/720p/de_ancient_png.png?image=q_auto:good,f_png,w_1200",
    logo: "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/map_icon_de_ancient.svg",
    minimapLayers: createSingleLayer(
      "https://s-stats-platform-cdn.op.gg/cs2/images/overheadmaps/de_ancient_radar_psd.png",
    ),
    side: "点位理解",
    description: "梳理 A 厅、B 坡与中路的空间关系，为后续战术和道具打法做准备。",
    tags: ["点位名称", "空间感", "默认路线"],
    overview:
      "Ancient 更强调局部空间控制与点位细节，A 厅和中路的争夺会不断影响 B 区的轮转效率。",
    highlights: [
      "A 厅的前压与反清会显著改变回合节奏。",
      "中路空间小，信息和枪位都更集中。",
      "B 坡推进很依赖烟闪节奏和侧翼保护。",
    ],
  },
  {
    slug: "overpass",
    name: "死亡游乐园",
    image:
      "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/screenshots/720p/de_overpass_png.png?image=q_auto:good,f_png,w_1200",
    logo: "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/map_icon_de_overpass.svg",
    minimapLayers: createSingleLayer(
      "https://s-stats-platform-cdn.op.gg/cs2/images/overheadmaps/de_overpass_radar_psd.png",
    ),
    side: "控图拉扯",
    description: "厕所、公园、下水道与工地的拉扯空间很大，适合打信息和地图控制。",
    tags: ["厕所", "工地", "下水道"],
    overview:
      "Overpass 强调默认控图与多区域联动，谁能更早拿到公园和下水道信息，谁就更容易掌握主动。",
    highlights: [
      "A 区厕所和公园是节奏核心。",
      "B 区工地和短管常常决定进攻展开方式。",
      "防守方的前顶侦察能显著影响地图压缩效率。",
    ],
  },
  {
    slug: "anubis",
    name: "阿努比斯",
    image:
      "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/screenshots/720p/de_anubis_png.png?image=q_auto:good,f_png,w_1200",
    logo: "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/map_icon_de_anubis.svg",
    minimapLayers: createSingleLayer(
      "https://s-stats-platform-cdn.op.gg/cs2/images/overheadmaps/de_anubis_radar_psd.png",
    ),
    side: "水路协同",
    description: "中路与水路的联动让整张图非常强调同步推进与分段控图。",
    tags: ["水路", "中路", "同步进攻"],
    overview:
      "Anubis 的路线密集且进攻角度多，水路和中路的同步压力经常让守方难以同时兼顾两侧。",
    highlights: [
      "水路前顶与反清会快速改变 B 区安全性。",
      "中路与 A 区烟闪联动是重要进攻起点。",
      "守方更需要清晰的轮转信号和补位纪律。",
    ],
  },
  {
    slug: "vertigo",
    name: "殒命大厦",
    image:
      "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/screenshots/720p/de_vertigo_png.png?image=q_auto:good,f_png,w_1200",
    logo: "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/map_icon_de_vertigo.svg",
    minimapLayers: [
      {
        id: "upper",
        label: "上层",
        src: "https://s-stats-platform-cdn.op.gg/cs2/images/overheadmaps/de_vertigo_radar_psd.png",
      },
      {
        id: "lower",
        label: "下层",
        src: "https://s-stats-platform-cdn.op.gg/cs2/images/overheadmaps/de_vertigo_lower_radar_psd.png",
      },
    ],
    side: "高低差对枪",
    description: "围绕斜坡、脚手架和中路高低差展开推进，节奏上更强调争抢身位。",
    tags: ["A 坡", "脚手架", "高低差"],
    overview:
      "Vertigo 的对抗建立在有限空间和高低差上，拿到关键身位后，进攻方会更容易压缩守方的退路。",
    highlights: [
      "A 坡和脚手架是最常见的前期拉扯区域。",
      "中路争抢更看重预瞄和同步补枪。",
      "守方若失去高点控制，回防压力会迅速变大。",
    ],
  },
];

export const mapCards = activeDutyMaps.slice(0, 3);

export const mapGlossaryEntries = [
  {
    slug: "forklift",
    name: "叉车",
    image:
      "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/screenshots/720p/de_cache_png.png?image=q_auto:good,f_png,w_1200",
    logo: "https://s-stats-platform-cdn.op.gg/cs2/images/map_icons/map_icon_de_cache.svg",
    minimapLayers: createSingleLayer(
      "https://s-stats-platform-cdn.op.gg/cs2/images/overheadmaps/de_cache_radar_psd.png",
    ),
    side: "常见报点",
    description: "常见于老图语境的点位别名，通常指以叉车为掩体或参照物的报点位置。",
    tags: ["老图术语", "报点", "掩体"],
    overview:
      "“叉车”更像是玩家之间的常用报点，而不是正式地图名称。最常见的语境来自 Cache A 包点附近，用来快速说明敌人站位、搜点顺序或掩体后有人。",
    highlights: [
      "通常是报点用语，不是正式地图名称。",
      "多用于快速报敌人站位、掩体后位置或搜点顺序。",
      "如果后续补更多老图内容，这类点位别名适合单独整理成术语表。",
    ],
  },
];

export const mapsDirectory = [...activeDutyMaps, ...mapGlossaryEntries];

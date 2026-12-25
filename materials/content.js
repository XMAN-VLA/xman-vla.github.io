const translations = {
  labAffiliation: '智元 X-Lab',
  skip: '跳到正文',
  navOverview: '概览',
  navDemo: '演示',
  navMethod: '方法',
  navSimulator: '仿真器',
  navReal: '实地部署',
  heroTitle: '面向日常操作的人形机器人',
  heroStudy: '训练与执行方案',
  heroDescription:
    'XMan-VLA 通过三阶段方案将预训练 VLA 适配到灵犀 X2，已在中国超过四座城市的零售点投入使用。',
  readPaper: '阅读论文',
  explore: '探索系统',
  team: 'X-Man 团队',
  heroBottom: '以系统视角研究人形机器人操作',
  scroll: '向下探索',
  demoSetting: '零售舱实拍',
  demoPlay: '播放演示',
  demoTitle: 'X2 接单、取货并交付饮品',
  demoFormat: '1080p / 英文字幕',
  overviewLabel: '研究出发点',
  overviewTitle: '策略模型，<br>只是起点。',
  overviewLead: '如何将预训练 VLA 真正变成可用的人形机器人操作系统？',
  overviewBody:
    '从其他机器人学到的运动先验迁移到灵犀 X2 时，需要适应不同的运动学和动作接口。策略还要根据指令识别目标，并在延迟、动作不连续和执行失败时保持可靠。',
  axisSuccess: '任务成功率',
  axisInstruction: '指令遵循',
  axisTempo: '执行节奏',
  methodLabel: '三阶段方案',
  methodTitle: '三个阶段，<br>一个完整系统。',
  methodIntro:
    '跟随数据流，查看动作如何映射到 X2、视觉信息如何引导抓取，以及策略如何在真机上执行。',
  stage1Name: '运动对齐',
  stage2Name: '有效监督',
  stage3Name: '部署与反馈',
  fullArchitecture: '查看论文完整架构图',
  attentionLabel: '方法细节',
  attentionTitle: 'X2 在关注<br>哪瓶饮料？',
  attentionLead: '语言指令应当改变策略关注的视觉内容。',
  attentionBody:
    '物体区域监督将视觉注意力引向任务相关区域。通过论文中的头部与腕部相机示例，对比基线和引导后的注意力分布。',
  headCamera: '头部相机',
  wristCamera: '腕部相机',
  attentionNote: '对照同一幅图像中两种策略的注意力分布。',
  guided: '引导后',
  baseline: '基线',
  dragCompare: '拖动滑块对比',
  simLabel: '交互引擎',
  simTitle: '扎根真实，<br>面向规模化学习。',
  simIntro: '自研高保真仿真器将重建场景、接触动力学与 X2 执行接口接入策略学习环路。',
  simMediaCaption: '重建的冷柜场景',
  simFeature1: '物理交互',
  simFeature1Body: '接触动力学、商品资产与弹簧推板货道。',
  simFeature2: '统一接口',
  simFeature2Body: '头部与腕部 RGB、X2 动作块及共享 RTC 执行约定。',
  simFeature3: '可重复练习',
  simFeature3Body: '独立世界、带种子的初始化与状态保存和恢复。',
  parallelTitle: '从一个世界到多个世界。',
  parallelDescription: '探索拟议的并行采样与学习架构。',
  replay: '共享经验池',
  learner: 'Actor + Critics',
  snapshots: '阶段间向采样进程同步 Actor 快照',
  parallelNote: '图中展示拟议的并行架构。多进程在线 RL 与吞吐量测量仍属于计划扩展。',
  criticalPhase: '关键阶段接管',
  rltBody:
    '进入抓取等关键阶段时，轻量 Actor 接管执行。它使用压缩后的视觉 token、机器人状态和 VLA 参考动作块生成动作。VLA 和 token 编码器保持冻结，独立学习进程利用执行经验更新 Actor，当前阶段使用固定的 Actor 快照。',
  realLabel: '回到物理世界',
  realTitle: '三种场景，<br>同一真机平台。',
  realIntro:
    'X2 在不同尺寸的冷柜和开放货架上取物。前挡板、分隔板和可用空间决定了夹爪接近、提起和回撤的路径。',
  paperLabel: '论文',
  paperTitle: 'XMan-VLA：面向日常操作的人形机器人训练与执行方案',
  workingDraft: '预印本 · 2026',
  downloadPaper: '打开完整论文',
  citationLabel: '引用 · BibTeX',
  copy: '复制',
  backTop: '返回顶部',
};

// Each frame names the incoming data, the operation and the resulting signal.
// Labels and descriptions are paired in English and Chinese.
const stages = [
  {
    name: ['Motion alignment', '动作对齐'],
    steps: [
      {
        title: ['Map motion to X2', '将动作映射到 X2'],
        text: [
          'We combine 250 hours of human motion, 30 hours from other robots and 20 hours of simulation. Retargeting puts all three sources in the same X2 coordinates.',
          '将 250 小时人体动作、30 小时跨机器人动作与 20 小时仿真动作统一映射到 X2 的全身坐标。',
        ],
        flow: [
          ['corpus', '300 h of motion', '300 小时动作'],
          ['human', 'Retarget', '动作重定向'],
          ['x2', '39D pose', '39 维姿态'],
        ],
      },
      {
        title: ['Describe the motion', '描述重定向后的动作'],
        text: [
          'Captions describe what X2 actually does after retargeting. A 50-frame window at 30 Hz pairs the instruction with the next whole-body configurations.',
          '按照重定向后 X2 实际执行的动作重新标注文本。在 30 Hz 轨迹上截取 50 帧窗口，将指令与后续全身姿态配对。',
        ],
        flow: [
          ['x2', 'X2 at 30 Hz', 'X2 · 30 Hz'],
          ['windows', '50 frames', '50 帧窗口'],
          ['caption', 'Motion + text', '动作与文本'],
        ],
      },
      {
        title: ['Train without images', '屏蔽图像输入'],
        text: [
          'With the vision encoder frozen and image tokens masked, the language model and action expert predict motion from the instruction and body state alone.',
          '冻结视觉编码器，屏蔽图像 token。语言模型和动作专家仅根据指令和身体状态，预测接下来的全身动作。',
        ],
        flow: [
          ['caption', 'Text + state', '文本与状态'],
          ['policy', 'Action expert', '动作专家'],
          ['wave', 'Motion chunk', '动作块'],
        ],
      },
      {
        title: ['Test the instruction', '对比正确与空指令'],
        text: [
          'The same motion is scored with its caption and with an empty instruction. A counterfactual loss rewards lower prediction error for the matching caption.',
          '对同一段动作分别输入正确指令和空指令。反事实损失鼓励模型在指令与动作匹配时给出更低的预测误差。',
        ],
        flow: [
          ['pair', 'Paired inputs', '成对输入'],
          ['loss', 'Compare losses', '比较损失'],
          ['policy', 'Stage I policy', '阶段 I 策略'],
        ],
      },
    ],
  },
  {
    name: ['Effective supervision', '有效监督'],
    steps: [
      {
        title: ['Locate the request', '定位指定商品'],
        text: [
          'The physical X2 uses online product matching to locate the requested item in the head and wrist views. X-sim supplies ground-truth boxes.',
          '真机通过在线商品匹配，在头部和双腕视图中定位指定商品。X-sim 直接提供真值框。',
        ],
        flow: [
          ['views', '3 RGB views', '3 路 RGB'],
          ['match', 'Product match', '商品匹配'],
          ['box', 'Target region', '目标区域'],
        ],
      },
      {
        title: ['Guide attention', '引导动作查询'],
        text: [
          'The target box maps to patches on a 16 × 16 grid. An auxiliary loss encourages action queries to attend to these patches during training.',
          '将目标框映射到 16 × 16 网格上。训练时，辅助损失引导动作查询关注落在目标区域内的图像块。',
        ],
        flow: [
          ['box', 'Target region', '目标区域'],
          ['patch', '16 × 16 grid', '16 × 16 网格'],
          ['heat', 'Guided attention', '引导后注意力'],
        ],
      },
      {
        title: ['Add spatial cues', '补充空间信息'],
        text: [
          'The action expert combines visual and language features with DA3 depth features. Forward kinematics supplies hand poses from the robot state.',
          '动作专家融合视觉语言特征和 DA3 深度特征。正向运动学从机器人状态计算出末端位姿，提供手部位置与朝向。',
        ],
        flow: [
          ['views', 'RGB + state', '图像与状态'],
          ['depth', 'DA3 + FK', 'DA3 与正运动学'],
          ['policy', 'Action expert', '动作专家'],
        ],
      },
      {
        title: ['Supervise the hands', '约束手部运动'],
        text: [
          'Time–channel masks keep valid targets in partially missing frames. A Jacobian loss penalizes hand-motion error. For retrieval, each prediction covers 50 steps of 19 upper-body targets.',
          '按时刻和通道保留有效监督，利用雅可比损失约束手部运动误差。取物策略每次预测 50 步，每步包含 19 个上身控制目标。',
        ],
        flow: [
          ['mask', 'Valid targets', '有效目标'],
          ['arm', 'Jacobian loss', '雅可比损失'],
          ['chunk', '50 × 19 actions', '50 × 19 动作块'],
        ],
      },
    ],
  },
  {
    name: ['Execution & feedback', '执行与反馈'],
    steps: [
      {
        title: ['Align each update', '对齐观测与指令'],
        text: [
          'In X-sim the policy replans at 2 Hz while commands run at 30 Hz. Real-time chunking (RTC) keeps submitted and reserved commands, then appends the new prediction.',
          'X-sim 中控制频率为 30 Hz，策略以 2 Hz 重规划。实时动作分块（RTC）保留已提交与预留指令，将新预测接在该前缀之后。',
        ],
        flow: [
          ['views', 'Observation', '当前观测'],
          ['queue', 'RTC prefix', 'RTC 前缀'],
          ['wave', '30 Hz control', '30 Hz 控制'],
        ],
      },
      {
        title: ['Recover from contact', '接触后恢复'],
        text: [
          'The monitor detects interference with the freezer barrier. X2 can move clear and resume the retrieval within the same trial.',
          '监控模块检测夹爪与冷柜挡板的意外接触。X2 避开障碍后继续取物，恢复和重试的时间计入同一次试验。',
        ],
        flow: [
          ['reach', 'Approach', '接近货架'],
          ['contact', 'Contact check', '接触检测'],
          ['retry', 'Recovery', '恢复执行'],
        ],
      },
      {
        title: ['Learn from corrections', '从人工纠偏中学习'],
        text: [
          'During data collection an expert takes over after an anomaly. DAgger adds the corrections to the demonstration set, then updates the policy using the Stage II objective.',
          '数据采集时，专家在异常发生后接管操作。DAgger 将纠偏片段与原有示范汇总，再使用阶段 II 的目标函数更新策略。',
        ],
        flow: [
          ['retry', 'Correction', '专家纠偏'],
          ['merge', 'DAgger', 'DAgger'],
          ['policy', 'Updated VLA', '更新后的 VLA'],
        ],
      },
      {
        title: ['Hand off the grasp', '切换抓取控制'],
        text: [
          'At grasp height, the RLT actor takes over the open gripper. It uses compressed visual features and robot state to control the grasp until retraction begins.',
          '张开的夹爪到达抓取高度后，RLT 策略接管控制。它依据压缩后的视觉特征和机器人本体状态完成抓取，直至回撤开始。',
        ],
        flow: [
          ['grasp-height', 'Grasp height', '抓取高度'],
          ['actor', 'RLT actor', 'RLT 策略'],
          ['lift', 'Lift → retract', '提起与回撤'],
        ],
      },
    ],
  },
];

// Table 2. Each triple is [retrieval success (%), IF (%), time (s)].
const models = [
  {
    name: 'LingBot-VLA 2.0',
    values: [
      [41, 42, 26.0],
      [53, 57, 23.3],
      [73, 91, 21.5],
      [96, 97, 14.1],
    ],
  },
  {
    name: 'GR00T N1.7',
    values: [
      [37, 40, 23.8],
      [52, 56, 23.5],
      [70, 90, 22.0],
      [95, 96, 14.3],
    ],
  },
  {
    name: 'π₀.₅',
    values: [
      [40, 42, 24.0],
      [55, 59, 20.5],
      [72, 90, 19.0],
      [98, 99, 12.6],
    ],
  },
];
const metrics = [
  {
    name: ['Success rate', '取出成功率'],
    gain: ['+55–58 pp', '+55–58 个百分点'],
    definition: [
      'Share of trials that end with the requested drink held steadily outside the freezer. Higher is better.',
      '成功取出指定饮料并在柜外稳定持握的试验占比，越高越好。',
    ],
    insight: [
      'Across all three backbones, success rises from 37–41% with direct fine-tuning to 95–98% with all three stages. Execution and feedback contribute the largest increase.',
      '三个模型的成功率均从直接微调的 37–41% 升至完整流程的 95–98%。阶段 III 的执行与反馈带来最大增幅。',
    ],
  },
  {
    name: ['First choice (IF)', '首次选对 (IF)'],
    gain: ['+31–34 pp', '+31–34 个百分点'],
    definition: [
      'IF is the percentage of trials in which X2 selects the requested drink on its first attempt. Retries do not change the score. Higher is better.',
      'IF 统计首次尝试选对指定饮料的回合占比，后续重试不改变评分，越高越好。',
    ],
    insight: [
      'Stage II accounts for more than half the total gain in IF on every backbone. After this stage X2 selects the requested drink on its first attempt in 90–91 out of 100 trials.',
      '三个模型超过一半的 IF 增益来自阶段 II。加入有效监督后，X2 在每 100 次试验中有 90–91 次在首次尝试时选对饮料。',
    ],
  },
  {
    name: ['Time', '用时'],
    gain: ['9.5–11.9 s faster', '缩短 9.5–11.9 秒'],
    definition: [
      'Mean simulation time on successful trials, including recovery and retries. Lower is better.',
      '仅统计成功试验的平均仿真用时，包括恢复和重试，越低越好。',
    ],
    insight: [
      'Compared with direct fine-tuning, the full recipe cuts mean retrieval time on all three backbones. Stage III alone saves 6.4–7.7 seconds.',
      '与直接微调相比，三阶段方案均缩短了成功取物的平均时间。仅阶段 III 就节省了 6.4–7.7 秒。',
    ],
  },
];
// Figure 7, in order of addition. Keep these separate from the controls below.
const cumulative = [
  ['Direct fine-tuning', '直接微调', 'A0', 40, 42, 24.0],
  ['Motion alignment', '动作对齐', 'A1', 55, 59, 20.5],
  ['Target-region attention loss', '目标区域注意力损失', 'II', 64, 79, 20.4],
  ['DA3 depth features', 'DA3 深度特征', 'II', 66, 80, 20.4],
  ['Validity masks', '有效性掩码', 'II', 70, 85, 20.0],
  ['Kinematic inputs', '运动学输入', 'II', 71, 86, 19.5],
  ['Jacobian loss', '雅可比损失', 'A2', 72, 90, 19.0],
  ['RTC and recovery', 'RTC 与运行时恢复', 'III', 78, 94, 13.3],
  ['DAgger updates', 'DAgger 纠偏更新', 'G0', 96, 99, 13.6],
  ['RLT grasp expert', 'RLT 抓取专家', 'A3', 98, 99, 12.6],
];
// Table 1, blocks B–D. Reference is A3 unless specified in column 6.
const controls = [
  [
    ['No motion training', '跳过动作训练', 83, 82, 16.1],
    ['Original motion captions', '使用原始动作描述', 92, 95, 14.2],
    ['No counterfactual loss', '去掉反事实损失', 85, 91, 15.7],
    ['Mismatched negative instruction', '使用不匹配的负指令', 95, 97, 13.4],
  ],
  [
    ['No ground-truth box overlay', '去掉真值框提示', 81, 83, 13.1],
    ['No target-region attention loss', '去掉目标区域注意力损失', 75, 78, 13.2],
    ['No random swap', '去掉随机左右交换', 94, 97, 12.9],
    ['No DA3 depth features', '去掉 DA3 深度特征', 92, 95, 13.0],
    ['Reject entire frames', '整帧丢弃', 96, 98, 12.7],
    ['No anomaly filtering or validity masks', '去掉异常过滤与有效性掩码', 90, 94, 13.1],
    ['No extra kinematic inputs', '去掉额外运动学输入', 93, 96, 14.5],
    ['No Jacobian loss', '去掉雅可比损失', 95, 96, 14.3],
    ['Random fusion initialization', '随机初始化融合层', 94, 96, 12.7],
  ],
  [
    ['No conditioning on submitted commands', '不使用已提交指令作为条件', 96, 98, 13.6],
    ['Synchronous execution', '同步执行', 97, 98, 18.3],
    ['Asynchronous merging', '异步合并', 97, 98, 14.5],
    ['No runtime monitoring or recovery', '去掉运行时监控与恢复', 92, 96, 12.0],
    ['No DAgger updates', '去掉 DAgger 更新', 83, 89, 12.3],
    ['G0 · VLA grasps without RLT', 'G0 · VLA 抓取，不使用 RLT', 96, 99, 13.6],
    ['G1 · RLT takeover (A3)', 'G1 · RLT 接管（A3）', 98, 99, 12.6, 'G0'],
    ['No first-, second-, or third-order residual penalties', '去掉残差的一、二、三阶差分惩罚', 97, 99, 13.2, 'G1'],
  ],
];

const sites = [
  {
    name: ['Kiosk freezer', '零售舱冷柜'],
    title: ['Behind the front rail', '越过冷柜前挡板'],
    text: [
      'At the kiosk, X2 closes the gripper around a bottle, lifts the base above the freezer rail and draws it out.',
      '在零售点，X2 夹住瓶身，抬起瓶底越过冷柜前挡板，再将饮料向外取出。',
    ],
  },
  {
    name: ['Refrigerated cabinet', '冷藏陈列柜'],
    title: ['Inside a stocked cabinet', '在密集陈列中取物'],
    text: [
      'A different cabinet changes the available clearance. The wrist view follows X2 as it reaches into a crowded row and lifts one drink clear of its neighbors.',
      '不同尺寸的冷藏柜改变了抓取空间。腕部画面记录了夹爪伸入密集排列的饮料之间，提起目标并避开相邻商品的过程。',
    ],
  },
  {
    name: ['Open shelf', '开放货架'],
    title: ['Between shelf dividers', '从分隔板之间抽出'],
    text: [
      'On the open shelf, X2 reaches between the dividers, closes on the carton and pulls it forward.',
      '面对开放货架，X2 将夹爪伸入分隔板之间，夹住纸盒，再沿货架通道向前抽出。',
    ],
  },
];
const authors = [
  ['Guodong Zhang', '1,2,*'],
  ['Fangyu Sun', '1,2,*'],
  ['Ao Shen', '1,*'],
  ['Tengyu Hou', '1,2'],
  ['Zhongyuan Liu', '1'],
  ['Zhengyuan Xie', '1'],
  ['Yilong Chen', '1,3'],
  ['Haonan Li', '1'],
  ['Yeyan Zhang', '1'],
  ['Siyuan He', '1'],
  ['Shoujing Zhu', '1,4'],
  ['Zhihui Peng', '1,†'],
  ['Chengcheng Xu', '1,✉'],
];

// Each step can highlight several regions in the source WebP.
// Rectangles use the original image's pixel coordinates [left, top, right, bottom].
const regions = [
  {
    width: 2550,
    height: 603,
    steps: [
      [[24, 12, 580, 389]], // Motion sources through "Retarget to X2"
      [[18, 389, 586, 480]], // Matched caption only
      [[590, 12, 1555, 595]], // Shared pretrained VLA
      [
        [1560, 12, 2031, 357], // Stage I loss
        [18, 389, 586, 584], // Matched and empty instructions
      ],
    ],
  },
  {
    width: 2550,
    height: 603,
    steps: [
      [[16, 12, 478, 430]], // Head image, object cue and request
      [[1430, 12, 1997, 237]], // Visual loss, target and attention
      [
        [494, 12, 1427, 595], // DA3, vision-language model and action expert
        [16, 430, 478, 595], // Robot state and forward kinematics
      ],
      [
        [1430, 237, 1997, 581], // Kinematic loss, action mask and chunk
        [2038, 12, 2520, 331], // 19D upper-body interface
      ],
    ],
  },
  {
    width: 2550,
    height: 999,
    steps: [
      [[26, 16, 1220, 393]], // RTC
      [[1330, 16, 2524, 393]], // Runtime monitoring
      [[517, 469, 2506, 611]], // DAgger
      [[517, 622, 2506, 970]], // RLT
    ],
  },
];

/**
 * 占位数据 — 正式汇报前请替换为真实素材。
 * 标记 [REPLACE] 的字段需要用户提供。
 */

export type ChapterId = 'cover' | 'rules' | 'videos' | 'results' | 'appendix'

export const chapters: { id: ChapterId; label: string; index: string }[] = [
  { id: 'cover', label: '封面', index: '00' },
  { id: 'rules', label: '评测规则', index: '01' },
  { id: 'videos', label: '视频对比', index: '02' },
  { id: 'results', label: '评测结果', index: '03' },
  { id: 'appendix', label: '附录', index: '04' },
]

export const meta = {
  brand: '对照',
  brandEn: 'CONTRAST',
  title: '视频生成模型评测',
  // [REPLACE] 汇报场次信息
  edition: '内部评测样例 · Prototype',
  date: '2026.03',
  audience: '规则 → 样例对比 → 结果。适合投影与分享链接。',
  replaceNote: '当前为占位原型：规则、视频与分数均可替换。',
}

export type RuleSection = {
  id: string
  title: string
  body: string[]
  replace?: boolean
}

export const rulesDoc: {
  docTitle: string
  version: string
  replaceHint: string
  sections: RuleSection[]
} = {
  // [REPLACE] 替换为真实「模型评测规则文档」标题与正文
  docTitle: '多模型视频生成评测规则',
  version: '文档版本 v0.1 · 待替换',
  replaceHint: '将完整规则 PDF / Markdown / 内部文档替换到此处',
  sections: [
    {
      id: 'scope',
      title: '评测范围',
      replace: true,
      body: [
        '本轮覆盖若干文生视频 / 图生视频模型，在同一提示词集与同一镜头约束下的输出质量。',
        '占位：替换为真实评测范围、模型清单与排除项。',
      ],
    },
    {
      id: 'prompt',
      title: '提示词与输入约束',
      replace: true,
      body: [
        '所有模型使用同一套种子提示词；不允许二次润色；分辨率与时长按统一规格截取。',
        '占位：补充真实提示词模板、时长、分辨率、帧率与负面提示策略。',
      ],
    },
    {
      id: 'dims',
      title: '评分维度',
      replace: true,
      body: [
        '主观：语义对齐、运动连贯、画面稳定、美学观感、伪影控制。',
        '客观：时序一致性抽检、黑帧 / 卡顿计数、分辨率达标率。',
        '占位：替换为实际量尺、权重与打分表。',
      ],
    },
    {
      id: 'process',
      title: '流程与盲评',
      replace: true,
      body: [
        '评测员先阅读规则，再按任务 ID 盲评视频；模型名称在汇总阶段解盲。',
        '占位：补充评测员人数、轮次、争议仲裁规则。',
      ],
    },
  ],
}

export type ModelVideo = {
  id: string
  name: string
  tag: string
  src: string
  prompt: string
  note: string
  isPlaceholder: boolean
}

/** 公共示例片源，仅作播放器联调；正式环境请换成各模型真实生成视频 */
const PLACEHOLDER_CLIP =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'

export const videoTasks: {
  taskId: string
  title: string
  prompt: string
  replaceHint: string
  models: ModelVideo[]
}[] = [
  {
    taskId: 'T-01',
    title: '样例任务 A · 慢推镜头',
    prompt: '清晨薄雾中的林间小路，镜头缓慢前推，光斑透过枝叶。（占位提示词）',
    replaceHint: '替换为真实任务提示词，并为每个模型挂载对应生成视频',
    models: [
      {
        id: 'm-alpha',
        name: '模型 Alpha',
        tag: '占位',
        src: PLACEHOLDER_CLIP,
        prompt: '同上',
        note: '演示片源，非真实输出',
        isPlaceholder: true,
      },
      {
        id: 'm-beta',
        name: '模型 Beta',
        tag: '占位',
        src: PLACEHOLDER_CLIP,
        prompt: '同上',
        note: '演示片源，非真实输出',
        isPlaceholder: true,
      },
      {
        id: 'm-gamma',
        name: '模型 Gamma',
        tag: '占位',
        src: PLACEHOLDER_CLIP,
        prompt: '同上',
        note: '演示片源，非真实输出',
        isPlaceholder: true,
      },
    ],
  },
  {
    taskId: 'T-02',
    title: '样例任务 B · 人物动作',
    prompt: '一位舞者在空旷展厅中旋转，衣袂随动，镜头环绕半圈。（占位提示词）',
    replaceHint: '替换为真实任务与各模型视频',
    models: [
      {
        id: 'm-alpha',
        name: '模型 Alpha',
        tag: '占位',
        src: PLACEHOLDER_CLIP,
        prompt: '同上',
        note: '演示片源',
        isPlaceholder: true,
      },
      {
        id: 'm-beta',
        name: '模型 Beta',
        tag: '占位',
        src: PLACEHOLDER_CLIP,
        prompt: '同上',
        note: '演示片源',
        isPlaceholder: true,
      },
      {
        id: 'm-gamma',
        name: '模型 Gamma',
        tag: '占位',
        src: PLACEHOLDER_CLIP,
        prompt: '同上',
        note: '演示片源',
        isPlaceholder: true,
      },
    ],
  },
]

export type ScoreRow = {
  model: string
  semantic: number
  motion: number
  stability: number
  aesthetics: number
  artifact: number
  total: number
  replace?: boolean
}

export const results = {
  headline: '本轮综合排序',
  summary:
    '占位结论：Beta 在运动与稳定性上领先；Alpha 语义对齐更好；Gamma 美学突出但伪影控制偏弱。请替换为真实统计。',
  replaceHint: '替换为真实评测报告 / 表格 / 图表',
  scores: [
    {
      model: '模型 Alpha',
      semantic: 4.4,
      motion: 3.8,
      stability: 4.0,
      aesthetics: 3.9,
      artifact: 4.1,
      total: 4.04,
      replace: true,
    },
    {
      model: '模型 Beta',
      semantic: 4.1,
      motion: 4.5,
      stability: 4.4,
      aesthetics: 4.0,
      artifact: 4.2,
      total: 4.24,
      replace: true,
    },
    {
      model: '模型 Gamma',
      semantic: 3.9,
      motion: 4.0,
      stability: 3.6,
      aesthetics: 4.6,
      artifact: 3.4,
      total: 3.9,
      replace: true,
    },
  ] as ScoreRow[],
  findings: [
    {
      title: '运动质量分化明显',
      body: '占位：长镜头与快速人物动作任务上，模型间分差最大。',
      replace: true,
    },
    {
      title: '语义与美学不完全同向',
      body: '占位：美学高分模型未必在提示词对齐上领先。',
      replace: true,
    },
    {
      title: '伪影仍是关键否决项',
      body: '占位：局部形变与闪烁在盲评中被频繁标记。',
      replace: true,
    },
  ],
}

export const appendix = {
  items: [
    { label: '规则原文', detail: '[REPLACE] 上传 PDF / 文档链接' },
    { label: '完整视频包', detail: '[REPLACE] 对象存储或网盘目录' },
    { label: '打分表原始数据', detail: '[REPLACE] 表格或导出文件' },
    { label: '正式评测报告', detail: '[REPLACE] 完整报告链接或嵌入' },
  ],
}

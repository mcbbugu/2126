# NarrativeFn · 小说创作高阶函数契约

NS 0.4 · 2026-12-12。继承 PTS 0.5.4 / RMW / CCP 2.0，固定上游 main a79334cc4a3803e3922909016d8df8263faa9534。作者要求先搭建并验收架构，再将每次实际创作作为完整函数调用。本文件为统一执行契约，不是已实现的自动小说生成软件。配套 [gate.mjs](gate.mjs) 只检查申报的结构条件，不能替代真实研究、文学判断或远端验收。

## 1. 继承与模式

继承 [ThoughtUnit 五级函数](https://github.com/mcbbugu/explorability-of-existence/blob/a79334cc4a3803e3922909016d8df8263faa9534/thought-system/structure-functions.md) 的统一抽象、ContinuityFn、KA/ODC、CYM/EEM、RMW、RER/ERR/RCRM/CER/RCC、母语校准、MTR、AR、PER、CCP 与持久化；不再建立一套平行治理层。NarrativeFn 是 ThoughtUnit 的文学领域适配及交付编排，不是第六级尺度。

| 上游机制 | 小说中的转换 |
|---|---|
| KA / ODC | 文学KA、时代KA、科学与其他艺术的开放研究；将发现转化为创作方法，而非书目 |
| 论证、逻辑与证据 | 物理、历史、社会、行为及叙述因果；区分人物所信、所知与世界事实 |
| CYM / EEM | 认识、情感、审美、想象、沉浸、幽默、休息等阅读体验；不以信息增量或强制高潮验收 |
| RER / ERR / 母语校准 | 语言声音、语感、叙述距离、节奏、结构同质化和文体完整性；不做机械末端润色 |
| RCRM / RCC | 人物、历史、世界、情感与意象的长期累积及重新唤起，控制无职责的阅读负担 |
| RMW / 涌现式大纲 | 段落、场景、章、部、书的双向递归；局部发现能修正上层，不能强制人物符合预设大纲 |
| CCP / PER / AR | 真实恢复、有限工作单元、原子提交、远端复验、迁移、作者权限、架构收益及成本 |

模式：architecture 搭建与验收架构；research 仅研究或明确标记的非正文实验；compose 创作；review/revise 审查/修订指定候选或已获授权的历史正文；adopt 作者明确采纳指定候选，非正式出版。

NS 0.4 在设计终验后，作者针对明确启用请求回复“好的，继续”，据相邻上下文确认启用并启动首次 compose 试行；当前活动模式和权限以 RESUME 的最新决定为准。此决定不等于采纳具体稿件或发布。架构建设阶段此前的“好的好的，开始吧”仅授权搭建的历史边界保留。正常后续创作继承此授权，不强制每批重新确认；暂停、否决、重大变更或权限冲突冻结相关范围。作者一句“继续”恢复 RESUME 的活动任务，不绕过模式约束。架构可在后续真实失败处演化。

## 2. 输入、版本和输出

```ts
// 统一编排伪代码
NarrativeFn({
  mode, scope, unitId, parentDuty,
  baseline: {repoHead, ptsVersion, narrativeVersion, authorDecisions},
  context: {textAnchors, worldState, characters, storyTime, discourseTime,
            readingStructure, unresolvedDependencies, relevantResearch},
  intent, rawMaterial, optionalDraft,
  constraints: {permissions, literaryPreferences, historicalAnchor, delivery}
}) -> {
  status, reviewedCandidate?, stateDelta?, evidence?, review?, feedback?,
  verifiedCommit?, nextAction, outstanding, coverage
}
```

rawMaterial 可为空、设想、草稿、研究或作者反馈。只有真实读取的原文及可追溯状态进入输入；被否决的作品只作为反例，不能成为世界事实。固定正文范围、上下游版本与作者约束；来源变化重审受影响依赖，不机械重读全书。恢复失败返回 repair 或 handoff。

输出区分 research_due（缺必要研究）、repair（有阻断性缺陷）、blocked（权限或依赖阻断）、review_due（候选待验）、ready_to_checkpoint（内部审查通过但未持久化）、reviewed_candidate（精确稿件已远端复验，未采纳）、adopted（作者已指定采纳）、handoff（交接）及 architecture_or_research_result（非正文）。单元成熟状态 open / provisional / review_due / closure_candidate 与运行结果独立。不能以版本号、模型自评或检查表形式证明文学质量。

## 3. 函数的完整执行回路

```text
NarrativeFn(request):
  ContinuityFn:
    restore(actual HEAD, necessary text, state, decisions)
    verify(mode, authority, scope, versions)
    ensure recoverable checkpoint before risky work
    if architecture/research:
        execute bounded non-manuscript task; checkpoint and verify; return

    prepare:
      recover narrative duty and adjacent text
      conduct/reuse relevant Literary KA and Temporal KA
      compare meaningful creative approaches when material to the decision
      select provisional intent, viewpoint, time scale, knowledge boundaries
      if essential evidence or authority absent: return research_due/blocked

    explore + generate internal candidates
    select / combine / discard based on literary purpose

    repeat as needed:
      inspect structure, causality, character agency, knowledge, world
      revise or re-conceive before surface polishing if necessary
      inspect Chinese prose, voice, rhythm, aesthetic, reader experience
      revise or regenerate; re-check affected dependencies
      read the exact revised version against original problem and neighbors
      check current scale and parent/sibling effects
      if blocking issue:
        return to research / conception / creation / revision
      if no justified improvement path or resource boundary:
        checkpoint partial work; return research_due/repair/review_due
      if bounded internal literary judgment is justified: exit

    freeze exact candidate version and review coverage
    reconcile proposed world/character/dependency changes with text
    recheck HEAD; atomic checkpoint; verify remote files and resume
    decide continue / narrow / handoff per CCP §3.1
    return reviewed_candidate only after verification
```

研究和修订可以在生成过程任意必要位置递归重入，不是死板流水线。初稿是中间产物；不得边生成边向作者展示未经审查的小说。明确要求比较实验时可旁置样本，标明非正文、非既成历史、非验收通过。每个有效单元落盘，不强制每段提交；大单元可分阶段恢复。未过审只返回问题、已获研究及下一步，不用粗稿填满回复。已经采纳的历史改动须另行授权。

## 4. 前置研究如何进入创作（不可跳过）

Literary KA 继承 [0.2 文学与时代KA](README.md) 及 LKA-01。开篇、新叙述方式、重要时代转换、真实文学瓶颈须扩展原作阅读、叙事与文体研究，并在构思中比较不同机制（不是同一情节的几种同义改写）。对齐条目至少能回指实际读到的原文或摘要，说明其承担的文学职责、可迁移机制、反例或局限；由此产生创作选择。已经核验且适用的父层知识可引用复用，不每段检索。重要空缺不允许用书名、摘要冒充原文、空泛评价填补。

Temporal KA 核故事的历史起点和人物时点、现实资料的事件/发表时点与证据等级。重大的变化须研究技术依赖、制造及实验、能源、成本、制度、扩散和失败路径，检查纵向历程与横向连锁后果。现实已证、现实假设、有据推演、小说已发生的候选/采纳历史、未来情景分离；人物所知另记。2026开篇不预知之后实际研究，2126为逐步抵达的时间锚。没有必要立刻决定所有未来，允许有明确边界的想象。关联著作只读，未证观点不当世界公理。

构思输入至少明确当前有作用的局部职责、历史条件、可能的人物欲望与认识边界、候选叙述方式及尚开放事项。可以先写氛围、探索性的关系或意象，毋须每场有矛盾、悬念、转折或结论。构思不是固定剧情；在重大选择中保留竞争方案及为什么选择。过不了前置条件时，返回所缺的具体研究/选择，不交付小说。


### 研究向创作的实际转化（NS 0.4 · AR有界试行）

重大构思、开篇、真实文体/叙事瓶颈或需要高影响修订时，把现有 KA 与 RER 连成可追溯的转换链：实际来源的具体文本/研究定位 → 所见文学机制及与其他解释的区别 → 可迁移条件与不适用处 → 此次创作中选择/舍弃/改造的方式及理由 → 交付前回到最终版本检查是否实际实现相关文学职责。来源可以启发多个竞争方案；不得规定文学作品必须具有某种结构。仅研究过某作家、重复其外观、列出文学技法或生成大量同构草稿，都不能视作方法已经转化。可在既有研究/审查记录中按需保存关键依据，普通连续段落复用已经核实的选择，不新增日志、步骤层或配额。见[LKA-02](../research/LKA-02.md)。

## 5. 实际文本审查：文学与一致性必须分别成立

审查以固定文本和真实问题为对象，至少区分：

- 硬约束：作者要求、时间起点、语言与发布权限、已采纳历史；不合格直接退回。不能用审美优点抵消。
- 一致性：物理与历史因果、时代依赖、人物行为与知识、时空、叙述者权限、跨段章事实及后果。区分有意的不可靠叙述、矛盾人物和真实连续性错误。核具体原文锚点与状态，不凭摘要判定。
- 文学性：从读者经验评估具体叙述，而非看信息是否正确。考察声音、句群、选择细节、情绪变化、叙述时间与距离、人物内在生活及关系、想象力、结构与审美价值。发现流水账、功能性对白、科技议题化人物、模板情节时定位句段与结构原因；尝试删、移、换视角、改叙述尺度、重构事件或重新想象，而非只加修辞。保留有功能的平实、慢节奏、安静、重复、含混及长程铺垫。
- 阅读体验与多尺度：局部语句好读不代表全章有价值；观察当前文字如何组织读者的认识、感情、注意与期待，前文的投入是否可能在后文获得回报。允许无即时信息增量。不给统一分数，不虚构读者反应，不把新奇、悬念或句长指标当文学标准。

各审查视图可以同一次完成，但应分别得出有具体依据的判断；重大矛盾及实质缺陷不能仅登记后放行。文学失败须重构、重写、缩小范围或停止；不能将自评过关视为作者认可。没有独立评价的稿件明确为内部审查候选。必要的未决事项可非阻断地保留（比如未来人物命运），但对当前成篇有实质影响的未知不能假装解决。修订使稿件版本变化后，旧审查只作历史证据；重验影响范围，最终稿须有对应审查。使用精确前后文本定位，不机械强制多稿或修订次数。


### 有依据的修订与保留

文学审查的实际单位是文本效果与叙述职责，不是词频或修改量。对真实缺陷可用局部删减、对照构思、叙述距离/时间变化、整体重构等适合的操作，判断修订解决了什么、失去什么、是否引入新问题及何处仍未知。保留有职责的原句或开放选择同样是有效结果；不得因一项文学方法已对齐就强制在正文留下它的痕迹。若关键问题在当前尺度无法处理则返回对应父层或研究，不以换词掩盖。记录与最终文本匹配的必要锚点，未经独立读者不得宣称审美改善已实测。非正文对照不得污染活动状态。

## 6. 递归尺度函数

```text
ParagraphFn = NarrativeFn(paragraphConfig)
SectionFn   = NarrativeFn(sceneConfig, ParagraphFn)
ChapterFn   = NarrativeFn(chapterConfig, SectionFn)
PartFn      = NarrativeFn(partConfig, ChapterFn)
BookFn      = NarrativeFn(bookConfig, PartFn)
```

| 尺度 | 本层特有职责 | 自然边界 |
|---|---|---|
| 段落 | 声音、视角、信息与感知组织、句群节拍、母语表现力及衔接 | 局部表达职责完成；不强制一段一事 |
| 场景/小节 | 人物与情境的相互塑造、行动与内在变化、氛围、时空和选择后果 | 形成有文学价值的体验单元，或有意识的未闭合 |
| 章节 | 组合而非摘要；阅读节奏、情绪累积、叙述变化、事件及人物发展、相邻章职责 | 自然阅读边界，允许缓慢、悬置与多场景 |
| 部 | 时代/地域/代际/人物群及文学形式变化，跨章因果、差异、伏笔及意义变迁 | 已出现更高层叙事结构，不预定多少部 |
| 全书 | 从2026走向2126的百年历史连续性、世界尺度、人物命运、整体审美与未决问题 | 具有充分依据的文学自然边界与作者确认，而非字数 |

父层传递当前职责和限制；子层返回发现、状态变化和修改请求。组合审查发现新矛盾必须重开受影响单元。重大历史转折、视角转换、人物阶段变化、长程回报或真正文学瓶颈触发相应父层审查，不每批机械重审全书。父问题与分支返回继承PTS：支撑探索有明确返回条件，发现更重要路径可据实际作品重定而非无限旁支。交付批次、正式章节、Git 提交与会话边界相互独立。

## 7. 持久化、候选、交付与恢复

使用原目录而不制造空档案：novel/candidates/ 未采纳候选；正式正文仅在作者采纳后进入阅读清单；archive/ 被否决/历史替代稿；world/ 五类状态、依赖、时间线的实际新增；characters/ 人物与认识边界；research/ 来源与职责；RESUME 当前模式、已验收范围、实际断点和下一步；有必要时保存版本化审查锚点。以正文为事实源，状态索引应与精确版本一致。未采纳候选可用于连续创作，但其变化标明候选；否决后撤销其活动状态。

最终交付顺序：实际检查完成 → 冻结候选及审查 → 核对正文/状态/研究/恢复入口 → 非强制原子提交 → 读取远端HEAD、blob及必要链接 → 输出正文候选与必要限制。发生并发、写入失败、证据缺失、版本变化或作者否决，先核实际状态，不显示为已审作品。当前普通聊天没有真正运行的自动文学引擎，执行者必须按契约主动执行；gate 只是结构辅助。所有工作记录按需，不因每段生成长审查表。CCP §3.1 的 continue/narrow/handoff 为实际调度，不能伪报容量。

## 8. 架构准备完成的条件

作者要求架构先行。设计验收应证明继承接口完整、关键文学/世界职责有执行位置、失败能返回对应环节、未过审不能作为候选交付、旧稿/新稿/状态/授权及恢复可区分；用真实失败作为反例并做有界判例测试。不得把结构测试当文学效果或外部验收。本轮见 [AR-NS03](reviews/AR-NS03.md)。准备条件尚缺时继续 architecture/research；作者确认启用后从2026开始正式创作。文学KA持续研究而非等所有知识完备；每次重要创作前实质研究与每次输出前实质审查不可因启用架构而取消。未来真正发现重复管理成本或漏审时在AR中简化或修正，保留必要硬约束。


NS 0.4 设计终验：[AR-NS04](reviews/AR-NS04.md)。初始契约、文学转化试验与结构回归已具备有界启用条件；尚未完成首个正式小说创作或独立文学验收。原终验时保持 architecture_locked；随后作者已明确同意启用并开始，解除对 compose 的阶段性锁。继续研究指令本身不自动授权启动新作品或采纳稿件。后续试行以实际文学效果为AR依据，非无限扩展架构。

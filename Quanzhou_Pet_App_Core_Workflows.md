# 全奏宠物 (Quanzhou Pet App) 核心业务协同与闭环流程图

本文档基于 Mermaid 语法，展示了【全奏宠物】三大核心模块（魔法测试站、情绪羁绊屋、宠物视界）之间如何通过“双代币经济系统”和“极速 Onboarding”实现用户的引流、留存与商业变现的闭环协同。

---

## 1. 四大底部导航模块 (Tab Bar) 协同全景图

基于“测试与工具”、“宠物游戏（原羁绊屋）”、“宠物视界”、“我的”四个一级入口，构建“引流 -> 留存 -> 社交 -> 变现”的超级闭环。

```mermaid
graph TD
    %% 核心角色与入口
    User((用户)) --> |App 启动| T[Tab 1: 测试与工具\n(引流入口)]
    User --> |日常打卡| G[Tab 2: 宠物游戏\n(留存大厅)]
    
    %% 闭环 1: 测试驱动游戏 (引流到留存)
    subgraph 闭环一: 属性赋能 (引流 ➡️ 留存)
        T --> |参与八维测试矩阵| Tag[获得 性格/运势 标签]
        Tag --> |标签转化为 Buff| Buff[游戏隐藏增益\n如: 探索稀有物概率+]
        Buff --> |刺激日常活跃| G
        G -.-> |每日先做测试| T
    end
    
    %% Tab 2 内部循环: 情绪与多巴胺
    subgraph Tab2 游戏内生循环: 情绪价值
        G --> |物理反馈| L[疯狂撸宠 Haptic震动]
        G --> |ASMR视听| F[沉浸式喂食]
        G --> |反向情绪| M[作死闯祸机制\n(打碎花瓶等)]
        G --> |AIGC交互| C[有记忆的连续对话]
        
        L & F & M & C --> |累积性格参数| End[每周生成 动态养成结局\n(如:赛博傲娇猫)]
        
        G --> |宠物许愿| Wish[提出小额打赏愿望]
        Wish --> |打赏1-3元| Box[触发 盲盒式惊喜]
        Box --> |随机解锁| E[专属语音/彩蛋动作]
        E --> |满足收集癖| Dex[点亮 隐藏图鉴]
    end
    
    %% 闭环 2: 游戏反哺社交 (留存 ➡️ 传播)
    subgraph 闭环二: 社交裂变 (留存 ➡️ 传播)
        T --> |生成社交名片\n附带梗化标签| Match[宠物每日代投\n3张异步明信片]
        Match --> |贴邮票/写寄语\n无压力慢社交| Chat[互加好友]
        Chat --> |好友串门| Visit[在宠物游戏中互相串门]
        Visit --> |产生互动截图| UGC[生成搞笑 罪证照]
        UGC --> |站外裂变| Share[分享至 微信/小红书]
        UGC --> |站内流转| V[Tab 3: 宠物视界]
    end
    
    %% 闭环 3: 宠物视界中枢 (变现与循环)
    subgraph 闭环三: 种草与变现 (传播 ➡️ 变现)
        T --> |生成 AI 视频| Wait[耗时排队]
        Wait --> |强制引流杀时间| V
        
        UGC & T --> |一键发布| V_Pool[混合内容池\nUGC + AIGC]
        V_Pool --> |LLM 标签提取\n+ 时序热度规则| V
        
        V --> |刷沉浸式视频流| See[看到别人家的绝美Cosplay\n或高级动态背景]
        See --> |被种草| Click[点击左下角 ✨ 拍同款]
        Click --> |携带参数跳转| Pay[极速回流至 测试生成\n或 游戏装扮商城 消费]
    end
    
    %% 样式定义
    classDef flow fill:#e3f2fd,stroke:#0288d1,stroke-width:2px;
    classDef asset fill:#fff9c4,stroke:#fbc02d,stroke-width:2px;
    classDef premium fill:#e1bee7,stroke:#8e24aa,stroke-width:2px;
    
    class T,G,V flow;
    class Tag,Buff,Match,Chat,Visit,UGC asset;
    class Click,Pay premium;
```

---

## 2. 关键路径：极速 Onboarding 与 资产合并流

该图重点说明“价值前置”的设计：如何通过 Device ID 先让用户爽，再在关键节点（如保存去水印或充值时）逼定注册。

```mermaid
sequenceDiagram
    participant U as 用户 (User)
    participant F as 前端 (App Client)
    participant B as 后端服务 (Backend)
    participant DB as 数据库 (Database)

    U->>F: 首次打开 App
    F->>F: 跳过注册页，生成 Device ID
    F->>B: 申请静默登录 (携带 Device ID)
    B->>DB: 创建临时账户，下发初始奖励 (如: 1次免费额度)
    B-->>F: 返回 Token (Guest 身份)
    F-->>U: 直接进入【魔法测试站】或【羁绊屋】

    U->>F: 体验核心功能 (生成测评梗图)
    F->>B: 消耗临时账户免费额度
    B-->>F: 生成成功 (带水印)

    U->>F: 点击「保存无水印高清图」或「充值」
    F->>U: 拦截弹窗：“绑定手机号解锁特权，永久保存宠物数据”
    U->>F: 输入手机号 + 验证码
    F->>B: 发起绑定请求 (Device ID + Phone)
    
    B->>DB: 校验手机号是否已注册
    alt 是新手机号
        B->>DB: 将临时账户升级为正式账户
    else 是老手机号
        B->>DB: 将临时账户资产(梗图/金币)合并至老账户
    end
    
    B-->>F: 返回 Token (Registered 身份)
    F-->>U: 解锁成功，发放「拉新专属奖励」
```

---

## 3. 关键路径：AI 视频生成与优雅降级流

该图重点说明大模型生成视频时耗时过长（排队）的痛点，如何通过前端的“伪悬浮 Toast”和“兜底策略”保障体验。

```mermaid
sequenceDiagram
    participant U as 用户
    participant F as 前端 (App Client)
    participant GW as AI 生成网关 (Backend)
    participant Worker as 异步任务队列 (Celery/MQ)
    participant AI as 第三方大模型 API

    U->>F: 浏览视频流，点击「✨ 一键拍同款」
    F->>GW: 扣除算力水晶，提交生成任务
    GW->>Worker: 投递任务 (状态: Pending)
    GW-->>F: 扣费成功，返回 Task ID
    
    F-->>U: 按钮变为胶囊「⏳ 导演排戏中...」，悬浮右下角
    U->>F: (用户离开当前页面，去羁绊屋打赏)
    
    loop 每 3-5 秒轮询
        F->>GW: 查询 Task ID 状态
        Worker->>AI: 调用生图/视频 API
        
        alt API 超时/限流/欠费
            Worker-->>GW: 标记任务失败 (Failed)
            GW-->>F: 状态: 失败
            F-->>U: 弹窗：“导演排戏太累睡着了，水晶已退回，请稍后再试”
        else API 正常返回
            AI-->>Worker: 返回视频 URL
            Worker-->>GW: 标记任务成功 (Success)
            GW-->>F: 状态: 成功 + URL
            F-->>U: 触发全屏撒花特效：“大片出炉啦！快去看看”
        end
    end
```
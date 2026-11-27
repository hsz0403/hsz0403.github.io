# R08 独立视觉复核

R08对移液器握柄/指托、传感器线端及低粉盒表面有可见变化；相同机位下，线端原缺陷可以接受，移液器与包装仍只部分改善。26旧ID完整保留，18 accepted、8 partial、0 open、0 uncertain。没有足够证据新增独立R08问题ID。主要残差仍是绿架轮廓、管体重复、移液器局部厚度、包装与模糊面板及浏览器细纹。额外低角端点检查看到了紫盒透明叠层的疑似间隙，但不足以把它写成确定新增几何错误，列C待核查。独立吸头已通过真实页面点选归属，撤回把该白影当成移液器断杆的推断。未发现新的明显缺项或严重穿插。不给分，不因循环次数提高评价。

## 比较范围与证据

- 先打开真实0、2、6.875秒帧，写独立清单；静态位置只用0秒。人物、双手和左右机械臂按要求隐藏，不计缺项。
- 实际打开14个主机位、两盖6张端点/初始图、4张补充盖口图及4张页面点选图，共28张R08图；另打开20张R07关键图和4张已有真实帧裁切。
- 主机位为11个严格复用机位加3个独立新低角/后侧；又增加2个盖口局部机位。复用相机position/quaternion/fov/aspect差值均0，灯光类型与强度记录一致。
- 所有图是实际浏览器llvmpipe软件WebGL截图，1600×1000；不能称GPU高清渲染。
- 初次服务连接失败无图，不算模型错误。后续无页面脚本错误，无被遮挡空图用于通过。
- 流程披露：未打开构建代码或builder修复报告；等待时团队状态工具自动带出其他agent完成摘要，未将其用于判定。每项结论均来自本轮实际图像和浏览器操作。

## 本轮可确认变化

R00-009的传感器游离线端已回到机身，转为accepted。移液器形状和指托真实改变，低粉盒也新增源图色纹，但仍有轮廓和贴图残差，保留partial。其他原已接受缺陷未见回退。没有根据新视角、贴图增加或亮度变化宣称几何修复。

移液器旁白影的四次真实点击都选中`disposable_tip_4`。可见[选择框证据](ownership_960_540.png)与[浏览器记录](audit_capture.json)，不能把这段白影称为移液器断杆。

## 旧ID逐项复核

| ID | 优先级 | 类别 | R07 → R08 | 对象 |
|---|---|---|---|---|
| R00-001 | P1 | A | partial → partial | 右侧绿色空试管架 |
| R00-002 | P1 | A | accepted → accepted | 左侧开放纸托与黄橙小架 |
| R00-003 | P1 | A | accepted → accepted | 右前透明肋纹盒 |
| R00-004 | P1 | A | accepted → accepted | 锥形塑料杯主要轮廓 |
| R00-005 | P2 | A | accepted → accepted | 前景微量管架器材类型与装载区 |
| R00-006 | P2 | A | partial → partial | 橙架与锥底离心管 |
| R00-007 | P1 | A | accepted → accepted | 白色挡板与电脑区域 |
| R00-008 | P2 | A | partial → partial | 后部盒塔及低粉色盒 |
| R00-009 | P2 | A | partial → accepted | 线缆可见路由与终点 |
| R00-010 | P2 | A | accepted → accepted | 加热器原黑屏与悬浮补片 |
| R00-011 | P2 | A | partial → partial | 三支移液器比例及顶部差异 |
| R00-012 | P2 | A | partial → partial | 搁板用品与墙阀 |
| R00-013 | P2 | B | partial → partial | 浏览器光照与阴影 |
| R00-014 | P3 | A | partial → partial | 台面与主屏外观 |
| R01-001 | P1 | A | accepted → accepted | 绿架与橙架原穿插 |
| R02-001 | P2 | A | accepted → accepted | 微量管架顶面与白色管口规整度 |
| R03-001 | P2 | A | accepted → accepted | 微量管翻盖与露出轮廓 |
| R03-002 | P2 | A | accepted → accepted | 加热器孔块与通风槽网格 |
| R03-003 | P1 | A | accepted → accepted | 低粉盒与绿架原穿插 |
| R03-004 | P3 | A | accepted → accepted | 可见键盘键色与排布 |
| R03-005 | P2 | A | accepted → accepted | 前景绿色架源视角投影尺寸 |
| R04-001 | P2 | A | partial → partial | 加热器液晶屏宽高与显示外观 |
| R04-002 | P2 | B | accepted → accepted | 塑料杯乳白透光观感 |
| R05-001 | P1 | B | accepted → accepted | 台面整体颜色回退 |
| R05-002 | P2 | A | accepted → accepted | 加热器重建后的主体与孔块比例 |
| R05-003 | P2 | A | accepted → accepted | 后墙中部电源插座面板轮廓 |

### R00-001 · 右侧绿色空试管架 · partial

R08与R07固定源位、右俯视和后侧图中，绿色架外形没有可确认变化。新左后低角能看到宽实端板、较高窗口和贯通格梁。源0秒的绿色器材更低矮，前侧有窄带与分层轮廓，当前外轮廓、端板横带及占地比例仍不对应。保留partial；不是因缺少观察角度而关闭。

修改建议：继续按0秒固定源位校正外轮廓宽深和高度，再调整端板横带、开口与上下层框缘；不要根据不可见部分硬定分件数。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[fresh_right_top.png](fresh_right_top.png)、[r05_pink_rear_gap.png](r05_pink_rear_gap.png)、[r08_rack_left_rear.png](r08_rack_left_rear.png)。

R07对照：[source.png](../../round07/critic/source.png)、[fresh_right_top.png](../../round07/critic/fresh_right_top.png)、[r05_pink_rear_gap.png](../../round07/critic/r05_pink_rear_gap.png)。

### R00-002 · 左侧开放纸托与黄橙小架 · accepted

开放棕色纸托以及黄色、橙色小架仍可在源位、加热器右侧及左低角辨认，未发现旧缺项回归。接受范围为物件补齐及开放纸托，不代表被机械臂遮挡细节已精确恢复。

修改建议：保持开放纸托与两色小架的布局，隐藏侧继续注明近似。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[r03_heater_right.png](r03_heater_right.png)、[r06_heater_left_low.png](r06_heater_left_low.png)。

R07对照：[source.png](../../round07/critic/source.png)、[r03_heater_right.png](../../round07/critic/r03_heater_right.png)、[r06_heater_left_low.png](../../round07/critic/r06_heater_left_low.png)。

### R00-003 · 右前透明肋纹盒 · accepted

右前透明肋纹盒、可连接翻盖保留。通过真实控件取得initial/min/max并实际打开，初始及min为开盖，max盖回盒口；未见旧白板替代、缺盖、端点穿桌或穿橙架回归。

修改建议：保持可见盖口连接与周边间距；本项只针对原缺项，未验证完整运动轨迹碰撞。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[fresh_right_top.png](fresh_right_top.png)、[joint_clear_box_initial.png](joint_clear_box_initial.png)、[joint_clear_box_min.png](joint_clear_box_min.png)、[joint_clear_box_max.png](joint_clear_box_max.png)。

R07对照：[fresh_right_top.png](../../round07/critic/fresh_right_top.png)、[joint_clear_box_initial.png](../../round07/critic/joint_clear_box_initial.png)、[joint_clear_box_min.png](../../round07/critic/joint_clear_box_min.png)、[joint_clear_box_max.png](../../round07/critic/joint_clear_box_max.png)。

### R00-004 · 锥形塑料杯主要轮廓 · accepted

源位、中央近景和新后侧仍能看到上宽下窄的杯壁、开放口缘及倒口，原过高直圆柱/缺嘴问题没有回归。源中边缘薄膜的细部没有由此获得认证。

修改建议：保持杯的锥度、开口与倒口；只依据源可辨边缘处理衬膜或褶皱。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[central_close.png](central_close.png)、[r08_central_rear.png](r08_central_rear.png)。

R07对照：[source.png](../../round07/critic/source.png)、[central_close.png](../../round07/critic/central_close.png)。

### R00-005 · 前景微量管架器材类型与装载区 · accepted

中央前景仍是青绿色圆孔块，白色小管集中在后部两排，前部保留大量空孔。R08与R07同位关系稳定，没有退回方格细杆架或装载区颠倒。

修改建议：保持圆孔块、后部两排装载关系和前部空孔区。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[central_close.png](central_close.png)、[r08_central_rear.png](r08_central_rear.png)。

R07对照：[source.png](../../round07/critic/source.png)、[central_close.png](../../round07/critic/central_close.png)。

### R00-006 · 橙架与锥底离心管 · partial

橙架、锥底透明管和蓝橙盖区分均保留，没有皱缩回退；与R07固定右俯视图基本一致。新左后低角再次显示多数盖近乎同高、同径，直立管身重复，液体及标签只有少数简单色块。源里可见的不同管径、倾斜和标签分布尚未充分对应。

修改建议：按源可见个体修盖径、盖高、倾斜及标签/液体色块；保持锥底，不推断隐藏装载总数。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[fresh_right_top.png](fresh_right_top.png)、[r05_pink_rear_gap.png](r05_pink_rear_gap.png)、[r08_rack_left_rear.png](r08_rack_left_rear.png)。

R07对照：[fresh_right_top.png](../../round07/critic/fresh_right_top.png)、[r05_pink_rear_gap.png](../../round07/critic/r05_pink_rear_gap.png)。

### R00-007 · 白色挡板与电脑区域 · accepted

白色隔板、单一主显示器和隔板外侧深色键盘保持，未见旧额外笔记本屏幕回归。源位和电脑近景能判断这些空间关系。

修改建议：保持隔板、主屏数量和键盘位置关系。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[r05_keyboard_top.png](r05_keyboard_top.png)、[joint_clear_box_max.png](joint_clear_box_max.png)。

R07对照：[source.png](../../round07/critic/source.png)、[r05_keyboard_top.png](../../round07/critic/r05_keyboard_top.png)、[joint_clear_box_max.png](../../round07/critic/joint_clear_box_max.png)。

### R00-008 · 后部盒塔及低粉色盒 · partial

蓝/粉/透明盒塔、低粉盒均保留，没有重复堆叠。与R07同位图相比，低粉盒上新增了大块源图色纹，改善了原纯色面，但近景可清楚看到矩形图像边界、模糊图案与偏厚的统一盖缘；盒塔的平直通用轮廓变化不明显。贴图增加不能记成几何校正。

修改建议：对齐可见层高、盖缘与外壳轮廓，令图像覆盖和底色连续；不尝试辨造模糊文字。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[fresh_right_top.png](fresh_right_top.png)、[r05_pink_rear_gap.png](r05_pink_rear_gap.png)、[r08_rack_left_rear.png](r08_rack_left_rear.png)。

R07对照：[source.png](../../round07/critic/source.png)、[fresh_right_top.png](../../round07/critic/fresh_right_top.png)、[r05_pink_rear_gap.png](../../round07/critic/r05_pink_rear_gap.png)。

### R00-009 · 线缆可见路由与终点 · accepted

与R07相同墙面机位对照，横向传感器上方的游离黑线端已收至机身上沿，源位和墙面近景均没有可见断开的空白间隔。屏前线帘、白线穿粉盖也未回归。本次接受针对这些明确线端/遮挡缺陷；右侧线缆路由仍为近似，不认证隐藏端口。

修改建议：保持线端落在设备连接/遮挡处和主屏可读性；继续细化可见弧线时以源轮廓为准。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[r06_wall_front.png](r06_wall_front.png)、[r05_keyboard_top.png](r05_keyboard_top.png)。

R07对照：[source.png](../../round07/critic/source.png)、[r06_wall_front.png](../../round07/critic/r06_wall_front.png)、[r05_keyboard_top.png](../../round07/critic/r05_keyboard_top.png)。

### R00-010 · 加热器原黑屏与悬浮补片 · accepted

蓝色屏区仍贴在加热器前脸，正面及左右低角没有旧悬浮补片或底板外伸。面板图像很模糊，但这是R04-001，不能重复计成原黑屏或悬浮缺陷。

修改建议：保持贴合前脸和连续底缘，清晰度另按R04-001处理。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[r02_heater_front.png](r02_heater_front.png)、[r03_heater_right.png](r03_heater_right.png)、[r06_heater_left_low.png](r06_heater_left_low.png)。

R07对照：[r02_heater_front.png](../../round07/critic/r02_heater_front.png)、[r03_heater_right.png](../../round07/critic/r03_heater_right.png)、[r06_heater_left_low.png](../../round07/critic/r06_heater_left_low.png)。

### R00-011 · 三支移液器比例及顶部差异 · partial

R08同位图明确出现起伏白色握柄、长灰侧面、加宽指托与侧置黄/黑按钮，较R07重复圆筒和短弯钩有真实几何改善。低侧显示主杆连续；旁边细白影已在真实页面4次点选，均为独立disposable_tip_4，不能再称断杆。残差是指托末端仍偏厚、方块状，握柄及下段过渡比源可见轮廓更鼓，三支除配色外仍高度重复，因此保留partial。

修改建议：用源0秒各支轮廓收细指托末端和握柄下端过渡，并保留现有静态方向和长度；不要把独立吸头并入移液器或据白影重修断杆。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[central_close.png](central_close.png)、[r06_pipette_profile.png](r06_pipette_profile.png)、[r08_pipette_left_low.png](r08_pipette_left_low.png)、[ownership_960_540.png](ownership_960_540.png)。

R07对照：[source.png](../../round07/critic/source.png)、[central_close.png](../../round07/critic/central_close.png)、[r06_pipette_profile.png](../../round07/critic/r06_pipette_profile.png)。

### R00-012 · 搁板用品与墙阀 · partial

R08上架物和墙阀与R07同位图未见可确认变化。粉色圆润物与彩色阀柄保留，但其余包装仍以规则大盒/平面配局部图像为主，源的透明用品、软包装和不规则覆盖比例未充分恢复。

修改建议：先校正源可见包装的大轮廓、覆盖与前后关系，再修阀柄与出管关系；避免靠小标签增加细节感。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[r03_shelf_close.png](r03_shelf_close.png)、[r03_heater_right.png](r03_heater_right.png)。

R07对照：[source.png](../../round07/critic/source.png)、[r03_shelf_close.png](../../round07/critic/r03_shelf_close.png)、[r03_heater_right.png](../../round07/critic/r03_heater_right.png)、[r06_wall_front.png](../../round07/critic/r06_wall_front.png)。

### R00-013 · 浏览器光照与阴影 · partial

R08墙面、台面和仪器侧面的细斜纹/均匀纹路仍在，方向性投影也与R07相近，没有可确认的新阴影修复。相机参数完全一致且灯光类型/强度记录一致，此项仍单列为浏览器渲染问题。

修改建议：在冻结几何和灰度的条件下处理细斜纹与阴影采样，保留柔和接触暗部；不要把曝光变化称作几何修复。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[r06_wall_front.png](r06_wall_front.png)、[r02_heater_front.png](r02_heater_front.png)、[r06_pipette_profile.png](r06_pipette_profile.png)。

R07对照：[source.png](../../round07/critic/source.png)、[r06_wall_front.png](../../round07/critic/r06_wall_front.png)、[r02_heater_front.png](../../round07/critic/r02_heater_front.png)。

### R00-014 · 台面与主屏外观 · partial

主屏继续使用密集界面图像，没有退回几根粗线。台面浅灰保持，但近景仍有均匀细纹，缺少源中零散、不均匀的轻微使用痕迹；屏幕近景仍模糊。R08与R07同位图未见明显新改善。

修改建议：维持台面灰度，依据源补轻微非均匀痕迹；屏幕处理图像映射与有效清晰度，不编造文字。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[central_close.png](central_close.png)、[r05_keyboard_top.png](r05_keyboard_top.png)。

R07对照：[source.png](../../round07/critic/source.png)、[central_close.png](../../round07/critic/central_close.png)、[r05_keyboard_top.png](../../round07/critic/r05_keyboard_top.png)。

### R01-001 · 绿架与橙架原穿插 · accepted

右俯视、后侧间隙和新左后低角都能区分绿架与橙架，未看到原横梁伸入橙架的穿插。低侧投影有重叠，但没有据此判实体相交。

修改建议：继续修改绿架比例时保持与橙架的可见间距，并从低侧复看。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[fresh_right_top.png](fresh_right_top.png)、[r05_pink_rear_gap.png](r05_pink_rear_gap.png)、[r08_rack_left_rear.png](r08_rack_left_rear.png)。

R07对照：[fresh_right_top.png](../../round07/critic/fresh_right_top.png)、[r05_pink_rear_gap.png](../../round07/critic/r05_pink_rear_gap.png)。

### R02-001 · 微量管架顶面与白色管口规整度 · accepted

前景圆孔板和小管口保持规则，中央近景及新后侧没有旧起伏、斜缝、孔缘塌缩或大块皱缩回归。

修改建议：保持连续孔板及规则孔缘。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[central_close.png](central_close.png)、[r08_central_rear.png](r08_central_rear.png)。

R07对照：[central_close.png](../../round07/critic/central_close.png)、[r06_pipette_profile.png](../../round07/critic/r06_pipette_profile.png)。

### R03-001 · 微量管翻盖与露出轮廓 · accepted

低露出量小管口及侧连翻盖保持，中央和后侧图能看到口盖关系，未回到无盖的高白套筒。个体姿态与精确管数仍是近似。

修改建议：保持低口部和侧连翻盖，只按源可辨差异调整个体姿态。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[central_close.png](central_close.png)、[r08_central_rear.png](r08_central_rear.png)。

R07对照：[central_close.png](../../round07/critic/central_close.png)、[joint_tipbox_lavender_max.png](../../round07/critic/joint_tipbox_lavender_max.png)。

### R03-002 · 加热器孔块与通风槽网格 · accepted

加热器顶部孔块、孔缘和侧面通风槽均维持规整，固定正面及左右角度未见旧三角凹陷和皱缩网格。接受范围不包括孔数、型号或槽深。

修改建议：保持孔块平面、圆孔和清晰槽缘。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[r02_heater_front.png](r02_heater_front.png)、[r03_heater_right.png](r03_heater_right.png)、[r06_heater_left_low.png](r06_heater_left_low.png)。

R07对照：[r02_heater_front.png](../../round07/critic/r02_heater_front.png)、[r03_heater_right.png](../../round07/critic/r03_heater_right.png)、[r06_heater_left_low.png](../../round07/critic/r06_heater_left_low.png)。

### R03-003 · 低粉盒与绿架原穿插 · accepted

R08低粉盒的表面外观改变后，后侧图与新左后低角仍能分辨粉盒/绿架边界及间距，没有看到旧横梁穿过盒底座和盖缘的回归。

修改建议：后续更改低粉盒或绿架时继续保持此间隙。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[r05_pink_rear_gap.png](r05_pink_rear_gap.png)、[r08_rack_left_rear.png](r08_rack_left_rear.png)。

R07对照：[fresh_right_top.png](../../round07/critic/fresh_right_top.png)、[r05_pink_rear_gap.png](../../round07/critic/r05_pink_rear_gap.png)。

### R03-004 · 可见键盘键色与排布 · accepted

深色键帽、浅色小标记和不同宽度的功能键保留；键盘近景与右前盖端点图没有旧浅灰等大键阵回退。

修改建议：保持可见键色与长键排布，不认证不可读键标。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[r05_keyboard_top.png](r05_keyboard_top.png)、[joint_clear_box_max.png](joint_clear_box_max.png)。

R07对照：[r05_keyboard_top.png](../../round07/critic/r05_keyboard_top.png)、[joint_clear_box_max.png](../../round07/critic/joint_clear_box_max.png)。

### R03-005 · 前景绿色架源视角投影尺寸 · accepted

固定源位下，前景绿微管架与R07投影保持一致，宽深相对紫盒和三支移液器合理，未见此前整体过小回退。没有将新机位的透视变化记作改善。

修改建议：维持源位投影及与紫盒、移液器的间距。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[central_close.png](central_close.png)。

R07对照：[source.png](../../round07/critic/source.png)、[central_close.png](../../round07/critic/central_close.png)、[r06_pipette_profile.png](../../round07/critic/r06_pipette_profile.png)。

### R04-001 · 加热器液晶屏宽高与显示外观 · partial

蓝屏宽高和分区仍可辨，但正面及左右低角的整块控制面板依然是模糊矩形图像，底色边界清楚、按钮细部扁平，与R07无可见新改善。

修改建议：先做源面板透视与边缘色匹配、提高有效清晰度，再只对可辨按钮轮廓加结构；不补造数字。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[r02_heater_front.png](r02_heater_front.png)、[r03_heater_right.png](r03_heater_right.png)、[r06_heater_left_low.png](r06_heater_left_low.png)。

R07对照：[source.png](../../round07/critic/source.png)、[r02_heater_front.png](../../round07/critic/r02_heater_front.png)、[r03_heater_right.png](../../round07/critic/r03_heater_right.png)、[r06_heater_left_low.png](../../round07/critic/r06_heater_left_low.png)。

### R04-002 · 塑料杯乳白透光观感 · accepted

杯体在中央、低侧与后侧保持乳白薄塑料观感，后方物体没有像清玻璃一样锐利透出，原过透明材质问题未回归。

修改建议：保持乳白透光、开放口缘与内部深浅关系。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[central_close.png](central_close.png)、[r06_pipette_profile.png](r06_pipette_profile.png)、[r08_central_rear.png](r08_central_rear.png)。

R07对照：[central_close.png](../../round07/critic/central_close.png)、[r06_pipette_profile.png](../../round07/critic/r06_pipette_profile.png)。

### R05-001 · 台面整体颜色回退 · accepted

固定源位和近景台面仍是浅中性灰，未回到R05炭黑。相机和记录的灯光强度一致，接受的是颜色保持，不是新增几何改善。

修改建议：保留浅灰基调，纹理与光照分开固定比较。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[central_close.png](central_close.png)、[fresh_right_top.png](fresh_right_top.png)。

R07对照：[source.png](../../round07/critic/source.png)、[central_close.png](../../round07/critic/central_close.png)、[fresh_right_top.png](../../round07/critic/fresh_right_top.png)。

### R05-002 · 加热器重建后的主体与孔块比例 · accepted

加热器圆润连续外壳、相对较薄的顶部孔块与R07保持，正面和左右低角没有过厚顶块、硬折分层板状外壳回归。

修改建议：保持薄孔块和连续壳体，前面板问题独立处理。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[r02_heater_front.png](r02_heater_front.png)、[r03_heater_right.png](r03_heater_right.png)、[r06_heater_left_low.png](r06_heater_left_low.png)。

R07对照：[source.png](../../round07/critic/source.png)、[r02_heater_front.png](../../round07/critic/r02_heater_front.png)、[r03_heater_right.png](../../round07/critic/r03_heater_right.png)、[r06_heater_left_low.png](../../round07/critic/r06_heater_left_low.png)。

### R05-003 · 后墙中部电源插座面板轮廓 · accepted

后墙中部的成对白色圆面与左部矩形插座仍分别可辨，固定源位和墙面正视图没有统一矩形板回退。

修改建议：保持源支持的圆面与矩形面轮廓区别。

参考：0.000秒静态基准，2.000秒和6.875秒仅补外观。

R08证据：[source.png](source.png)、[r06_wall_front.png](r06_wall_front.png)。

R07对照：[source.png](../../round07/critic/source.png)、[r06_wall_front.png](../../round07/critic/r06_wall_front.png)。

## 两盖操作及证据界限

- **tipbox_lavender**：通过真实object下拉及#joint-node的input事件操作。初始图与max外观一致，min盖竖起且连接关系保留；未见端点穿桌。新增低前/侧端点图仍有透明盖裙和盒口叠层的分离观感，无法可靠判定实际闭合缝隙，故不认证贴合精度，也不把零角度作为视觉通过。只验证端点操作，不认证整条轨迹碰撞。

  [joint_tipbox_lavender_initial.png](joint_tipbox_lavender_initial.png)、[joint_tipbox_lavender_min.png](joint_tipbox_lavender_min.png)、[joint_tipbox_lavender_max.png](joint_tipbox_lavender_max.png)、[r08_lavender_side_max.png](r08_lavender_side_max.png)、[r08_lavender_side_min.png](r08_lavender_side_min.png)、[r08_lavender_front_max.png](r08_lavender_front_max.png)、[r08_lavender_front_min.png](r08_lavender_front_min.png)

- **clear_box**：通过真实object下拉及range input事件操作。初始与min为开盖，max回落覆盖盒口，盖与盒保持连接；未见端点穿桌、橙架或隔板。完整运动轨迹及实际壁厚没有得到验证。

  [joint_clear_box_initial.png](joint_clear_box_initial.png)、[joint_clear_box_min.png](joint_clear_box_min.png)、[joint_clear_box_max.png](joint_clear_box_max.png)

## C类未确认事项

- 人物、双手、左右机械臂按用户要求隐藏，不是缺项；其遮挡处、桌下、器材背面等缺乏完整真实帧证据。
- 三帧单目不能确定毫米尺度、壁厚、隐藏件数、隐藏装载、精确材质参数、隐蔽线路端口及不可读标签。
- 紫盒max与initial一致，新增低前/侧端点图仍见疑似盖口分离，但透明盖裙、孔板及远处灰盒重叠使精确贴合判断不可靠。此项未通过也未被当成确定错误；后续应在保留原视图的条件下作盖口局部可辨检查，不能仅用关节数值关闭。
- 两个盖子仅检查初始及极限端点，未验证全轨迹碰撞、动力学或真实限位。
- 新增低角与后侧用于结构自洽检查，不能把视频未显示的背面称作精确复原。物体归属的网页选择仅用来排除误指认，不作为外观相似度证据。

## 下一步优先级

- R00-001：先校正绿架源位宽深、高度、端板横带与开口比例，保持与粉盒和橙架间距。
- R00-011/R00-006：收细移液器指托末端及握柄过渡；逐支校正可见离心管盖径、倾斜及标签差异。独立吸头不要误并入移液器。
- R00-008/R00-012：恢复盒盖轮廓和包装层次，清理矩形贴图边界，改善大块覆盖而非堆小字。
- R04-001：加热器面板仍需透视、底色连续及有效清晰度处理。
- R00-013/R00-014：单独处理细条纹、投影和轻微使用痕迹，不记成几何改善；紫盒贴合不确定项另保留。

## 文件

[机器反馈](feedback.json) · [主机位](cameras.json) · [局部机位](audit_cameras.json) · [主捕获记录](capture.json) · [相机对照](camera_comparison.json) · [端点记录](joints_capture.json) · [额外检查与归属记录](audit_capture.json) · [独立源清单](reference_inventory.md)

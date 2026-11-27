# R07 独立视觉复核

R07在固定相机下有可确认的绿架、前景小管架位置、粉色上架物和墙阀轮廓变化，但绿架的端板/比例及上架包装仍未充分对应源图。26旧ID全部保留，独立复判为17 accepted、9 partial、0 open、0 uncertain，本轮没有足够证据新增独立问题ID。未见新的明显缺项、严重器材穿插或大范围形体退化。两个盒盖真实输入控件可改变端点，初始状态保持；这不代表全程碰撞或精确视觉复原通过。剩余问题主要是绿架与移液器形状、线缆端点、管体/包装外观、面板贴图及渲染纹理。不给分，不以循环次数证明效果。

## 范围与证据

先逐张实际打开3张源帧并保存独立清单，随后等待MODEL_READY，才读取R06反馈及网页。未读builder代码或构建解释。原样沿用统一prompt，实际打开15张相机截图（14有效、1被隔板遮挡）、6张盖子截图和16张R06对照图。11个复用机位的实际position/quaternion/fov/aspect差值为0。26个旧ID逐项独立复判，accepted只针对对应原缺陷。

ANGLE (Mesa, llvmpipe (LLVM 21.1.8 256 bits), OpenGL 4.5)，实际网页浏览器软件WebGL截图，不是GPU渲染。

静态布局采用0.000秒；2.000秒和6.875秒只补外观。人物、双手和机械臂按要求隐藏。统一提示词见 `prompt_zh.txt`，源帧独立清单见 `reference_inventory.md`。

源位对比： [源视频0秒](../../reference/source_000.png) · [R06源位](../../round06/critic/source.png) · [R07源位](source.png)。

新增有效视角： [中央后侧](r07_central_rear_side.png) · [台面低角](r07_table_low_cross.png) · [架子前低侧](r07_rack_front_low.png)。[被隔板遮挡的尝试](r07_rack_low_side.png) 已排除，不计作有效观察。

## 本轮判断

- 绿架真实变窄、变高、端板开口扩大，但源支持的外轮廓和层次仍不够一致，保留 R00-001 partial。
- 前景微量管架源位位置更接近0秒；小管翻盖、规则孔板以及既有器材间隙保持。
- 上层粉色物由直硬盒变成圆润轮廓，墙阀变圆角，属于真实改动；其余包装、移液器、线端、面板等仍有误差。
- 灰台面与阴影和R06基本一致，未把新机位或颜色观感算作几何提升。没有足够证据另立R07新问题。

## 问题总表

| ID | 严重度 | 类别 | R06 → R07 | 对象 |
|---|---|---|---|---|
| R00-001 | P1 | A | partial → partial | 右侧绿色空试管架 |
| R00-002 | P1 | A | accepted → accepted | 左侧开放纸托与黄橙小架 |
| R00-003 | P1 | A | accepted → accepted | 右前透明肋纹盒 |
| R00-004 | P1 | A | accepted → accepted | 锥形塑料杯主要轮廓 |
| R00-005 | P2 | A | accepted → accepted | 前景微量管架器材类型与装载区 |
| R00-006 | P2 | A | partial → partial | 橙架与锥底离心管 |
| R00-007 | P1 | A | accepted → accepted | 白色挡板与电脑区域 |
| R00-008 | P2 | A | partial → partial | 后部盒塔及低粉色盒 |
| R00-009 | P2 | A | partial → partial | 线缆可见路由与终点 |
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

A为可见物体/几何及原登记外观项，B为渲染/相机项，C为源未显示或证据不足的区域。R00-014和R04-001虽沿用旧A分类，本轮剩余主要是纹理/映射，未据此声称几何错误。accepted仅关闭该编号原缺陷。

## 逐项复判

### R00-001 · 右侧绿色空试管架 · partial

R07同位图中绿架确实变窄、变高，颜色更鲜绿，端板下部开口扩大，属于可见几何与配色变化。但源0秒的前侧带状框缘、低矮层次和占地比例仍未对应；当前是宽实横带配高窗的规则框架。新增无遮挡低侧图确认了真实结构，不能因为更立体就关闭。

建议：固定源位重新对齐外轮廓宽高及端板横带/开口比例，再调上下层框缘；不凭三帧猜分件总数。

证据：[source.png](source.png) · [fresh_right_top.png](fresh_right_top.png) · [r05_pink_rear_gap.png](r05_pink_rear_gap.png) · [r07_rack_front_low.png](r07_rack_front_low.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R00-002 · 左侧开放纸托与黄橙小架 · accepted

开放棕色纸托以及分开的黄色、橙色小架仍齐全，源位与加热器右侧图均能辨认。低左视角可见托盒侧边，没有旧缺项回退。关闭范围仅为该缺项，不认证被机械臂遮住的细节。

建议：保持已补齐物件及开放纸托轮廓，隐藏侧仍作为近似。

证据：[source.png](source.png) · [r03_heater_right.png](r03_heater_right.png) · [r06_heater_left_low.png](r06_heater_left_low.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R00-003 · 右前透明肋纹盒 · accepted

右前肋纹透明盒和连接翻盖保持。通过真实输入控件分别捕获初始、最小、最大端点，初始仍为敞开状态，闭合端点盖回到盒口；未见盖脱离、穿桌或穿橙架。原白板替代和缺盖问题未回归。

建议：保持盖与盒口连接及邻物间距；本项不代表全程碰撞和准确壁厚已验证。

证据：[fresh_right_top.png](fresh_right_top.png) · [joint_clear_box_initial.png](joint_clear_box_initial.png) · [joint_clear_box_min.png](joint_clear_box_min.png) · [joint_clear_box_max.png](joint_clear_box_max.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R00-004 · 锥形塑料杯主要轮廓 · accepted

杯仍为上宽下窄的薄壁轮廓，左侧倒口可辨。源位、中央近景与新增后侧图均支持原直圆柱和缺嘴问题已消除。没有据此认证袋缘褶皱或不可见底部结构。

建议：保持锥度和倒口，若补衬袋仅依据可见边缘。

证据：[source.png](source.png) · [central_close.png](central_close.png) · [r07_central_rear_side.png](r07_central_rear_side.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R00-005 · 前景微量管架器材类型与装载区 · accepted

前景仍是绿色圆孔块，白色小管集中在后部两排，前部为空孔。R07位置向后、向右调整后未破坏装载关系，没有退回方格细杆架。

建议：保持圆孔块和后部装载区，勿用源中不可数清的孔数作精度承诺。

证据：[source.png](source.png) · [central_close.png](central_close.png) · [r07_table_low_cross.png](r07_table_low_cross.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R00-006 · 橙架与锥底离心管 · partial

橙架的规则框架、锥形管底和蓝橙盖分区保留，未见皱缩回退；R07与R06同位管体外观基本相同。新增低侧图显示管盖近乎同高、管身重复且标签/液体色块简单，源中可见的大小、倾斜与个体差异仍未对应。

建议：按源能辨认的每支管校正盖色、盖径/盖高及标签色块，维持锥底，不猜隐藏装载总数。

证据：[fresh_right_top.png](fresh_right_top.png) · [r05_pink_rear_gap.png](r05_pink_rear_gap.png) · [r07_rack_front_low.png](r07_rack_front_low.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R00-007 · 白色挡板与电脑区域 · accepted

白色隔板、单一主显示器及隔板外侧键盘关系保持，源无法支持的额外笔记本屏幕没有回归。低角图中隔板遮挡是真实相机遮挡，不是缺件。

建议：保持隔板、屏幕数量与键盘位置关系。

证据：[source.png](source.png) · [r05_keyboard_top.png](r05_keyboard_top.png) · [joint_clear_box_max.png](joint_clear_box_max.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R00-008 · 后部盒塔及低粉色盒 · partial

蓝/粉/透明盒塔和低粉盒仍在，旧重复堆叠未出现。同位图的盖缘、统一硬直侧面和纯色色块与R06基本相同，低粉盒上源可见的大块印记仍缺失，包装轮廓尚过于通用。

建议：对齐源可见盒盖轮廓、层高和大块包装印记，不编造模糊文字。

证据：[source.png](source.png) · [fresh_right_top.png](fresh_right_top.png) · [r05_pink_rear_gap.png](r05_pink_rear_gap.png) · [r07_rack_front_low.png](r07_rack_front_low.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R00-009 · 线缆可见路由与终点 · partial

R07墙面近景与R06相同，横向传感器上方黑线有清楚可见的游离端，仍未接到传感器或被其遮住。屏前线帘和白线穿粉盖未回归，但源中右侧可见弧线仍过于简化。

建议：先修传感器上方游离端，再恢复源可见右侧弯曲路由，连接可落在物体背后合理遮挡处，不虚构隐藏接口。

证据：[source.png](source.png) · [r06_wall_front.png](r06_wall_front.png) · [r05_keyboard_top.png](r05_keyboard_top.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R00-010 · 加热器原黑屏与悬浮补片 · accepted

加热器正面屏区有贴合外壳的蓝色显示区域，正面与左右低角均未见旧悬浮补片或底板外伸。当前模糊矩形图像仍属于R04-001，不能混为原黑屏/悬浮问题。

建议：保持连续底缘与贴合面板，贴图清晰度按R04-001单独处理。

证据：[r02_heater_front.png](r02_heater_front.png) · [r03_heater_right.png](r03_heater_right.png) · [r06_heater_left_low.png](r06_heater_left_low.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R00-011 · 三支移液器比例及顶部差异 · partial

三支数量和黄/深色顶端区分保留；与R06同位相比握柄、指托、分段杆未见可确认变化。源中宽翼式指托与起伏握柄在模型中仍被重复圆筒和短弯钩替代，低侧还可见侧细杆局部读作脱离主体。

建议：分别依三支源轮廓修握柄截面、指托宽度与弯曲形状、下杆长度；从低角复核侧杆连接与接触支撑。

证据：[source.png](source.png) · [central_close.png](central_close.png) · [r06_pipette_profile.png](r06_pipette_profile.png) · [r07_table_low_cross.png](r07_table_low_cross.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R00-012 · 搁板用品与墙阀 · partial

同位对照可见粉色上架物由高直硬盒变为圆角较低轮廓，橙黄阀柄由尖三角改成圆角轮廓，这是实际形体变化。上层其余用品仍多为平直大盒配小块图像，源中透明用品和软包装的堆叠/覆盖比例未还原；墙阀仍是简化形。

建议：保留已改善的圆润轮廓，继续按源可见大外形调整包装堆叠、贴图覆盖与阀柄/出管关系，勿猜不可读标签。

证据：[source.png](source.png) · [r03_shelf_close.png](r03_shelf_close.png) · [r03_heater_right.png](r03_heater_right.png) · [r06_wall_front.png](r06_wall_front.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R00-013 · 浏览器光照与阴影 · partial

R07墙面近景、器材投影与R06近乎一致，仍有低对比度细斜纹和定向块影。整体影子已较柔，未回归此前强硬暗影，但本轮没有可见的新渲染修复。该项单独归为光照/阴影，不记作几何进展。

建议：冻结已修几何和台面底色，消除细斜纹并继续柔化方向性阴影，保留自然接触暗部。

证据：[source.png](source.png) · [r06_wall_front.png](r06_wall_front.png) · [r02_heater_front.png](r02_heater_front.png) · [r07_table_low_cross.png](r07_table_low_cross.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R00-014 · 台面与主屏外观 · partial

主屏保留密集界面图像，没有回到粗线替代。台面继续为浅灰，但近景仍有均匀细条纹，缺少源中零散、不均匀的轻微磨损；主屏近景仍模糊。此处主要是纹理与映射误差，未用它推断几何错误。

建议：保持灰度，仅加入源支持的轻微非均匀痕迹；屏幕保留源布局，不猜不可读文字。

证据：[source.png](source.png) · [central_close.png](central_close.png) · [r05_keyboard_top.png](r05_keyboard_top.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R01-001 · 绿架与橙架原穿插 · accepted

绿架本轮变高变窄后，右上、后侧和新增低侧图仍可辨认其与橙架之间的边界及间隙，未见原横梁穿入橙架的回退。低角投影重叠没有被误判为实体相交。

建议：继续调整绿架轮廓时保留两架间距，并从后侧和低侧再看。

证据：[fresh_right_top.png](fresh_right_top.png) · [r05_pink_rear_gap.png](r05_pink_rear_gap.png) · [r07_rack_front_low.png](r07_rack_front_low.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R02-001 · 微量管架顶面与白色管口规整度 · accepted

前景绿孔板在新位置上保持连续平面和规则圆孔；新增横向低角能清楚看见孔口及小管口，没有旧周期斜缝、塌缩或大尺度皱缩。

建议：保持连续孔板与规则孔缘。

证据：[central_close.png](central_close.png) · [r06_pipette_profile.png](r06_pipette_profile.png) · [r07_table_low_cross.png](r07_table_low_cross.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R03-001 · 微量管翻盖与露出轮廓 · accepted

两排小管保留低露出量口部与侧连翻盖，新增低角可见连接关系，未退回无盖高白套筒。现有单管高度和翻盖姿态仍是近似，不作为整件器材精确匹配。

建议：保持低露出量和侧连盖，只依据源可辨差异修个体姿态。

证据：[central_close.png](central_close.png) · [r07_table_low_cross.png](r07_table_low_cross.png) · [joint_tipbox_lavender_max.png](joint_tipbox_lavender_max.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R03-002 · 加热器孔块与通风槽网格 · accepted

加热器孔块平面与圆孔仍规则，正面和右侧同位图均未见旧三角凹陷、皱缩边或破碎通风槽。此结论只涉及规整度，不能扩展为孔数或型号正确。

建议：保持孔块平面与干净孔槽边缘。

证据：[r02_heater_front.png](r02_heater_front.png) · [r03_heater_right.png](r03_heater_right.png) · [r06_heater_left_low.png](r06_heater_left_low.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R03-003 · 低粉盒与绿架原穿插 · accepted

绿架变化后，无遮挡后侧图仍可见低粉盒与绿架的独立边界，新增前低侧也未见横梁穿过粉盒底座。保持原穿插缺陷关闭。

建议：后续绿架或盒盖调整保留此间隙。

证据：[fresh_right_top.png](fresh_right_top.png) · [r05_pink_rear_gap.png](r05_pink_rear_gap.png) · [r07_rack_front_low.png](r07_rack_front_low.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R03-004 · 可见键盘键色与排布 · accepted

键盘维持深色键帽、浅色小标记与不同宽度键，键盘近景和盖端点图没有显示浅灰等大键阵回退。型号和不可读键标仍未认证。

建议：保持可见键色与长键排布。

证据：[r05_keyboard_top.png](r05_keyboard_top.png) · [joint_clear_box_max.png](joint_clear_box_max.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R03-005 · 前景绿色架源视角投影尺寸 · accepted

源机位下绿微量管架的位置较R06向后、向右微调，其外轮廓现与0秒前景架更接近；相对紫盒和三支移液器仍保持合理宽深关系，没有旧过小回退。这是位置变化，不由相机变化造成。

建议：保持当前源位投影，后续修改同时对照紫盒与移液器间距。

证据：[source.png](source.png) · [central_close.png](central_close.png) · [r06_pipette_profile.png](r06_pipette_profile.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R04-001 · 加热器液晶屏宽高与显示外观 · partial

加热器同位近景与R06一致：蓝屏分区和宽高已可辨，但整块控制面板仍是明显模糊矩形贴图，底色边界可见，按钮细部扁平。远景相似不能关闭近景贴图问题。

建议：对源面板做透视校正和边缘色匹配，提高有效图像清晰度；仅对可辨轮廓增加立体细节，不猜数字。

证据：[source.png](source.png) · [r02_heater_front.png](r02_heater_front.png) · [r03_heater_right.png](r03_heater_right.png) · [r06_heater_left_low.png](r06_heater_left_low.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R04-002 · 塑料杯乳白透光观感 · accepted

杯壁在侧前和后侧图中保持乳白薄塑料观感，后方器材未像清玻璃一样锐利透出。没有旧过透明回退；这只是材料外观缺陷关闭，不宣称物理材料参数准确。

建议：保持乳白透光关系和开放口缘。

证据：[central_close.png](central_close.png) · [r06_pipette_profile.png](r06_pipette_profile.png) · [r07_central_rear_side.png](r07_central_rear_side.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R05-001 · 台面整体颜色回退 · accepted

源位及中央、右上同位图的台面仍为浅中性灰，没有恢复R05大面积炭黑回退。R06/R07相机完全相同，此关闭是颜色保持，不是几何变化。

建议：保留浅灰基调，纹理修改与灯光固定比较。

证据：[source.png](source.png) · [central_close.png](central_close.png) · [fresh_right_top.png](fresh_right_top.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R05-002 · 加热器重建后的主体与孔块比例 · accepted

加热器整体、圆角连续外壳和较薄孔块与R06保持一致，正面和左右低角没有旧过大厚顶块及硬折层板回退。源位投影仍合理，局部孔数和标识不属于本项通过范围。

建议：保留整体比例、薄孔块和连续壳体，面板误差归R04-001。

证据：[source.png](source.png) · [r02_heater_front.png](r02_heater_front.png) · [r03_heater_right.png](r03_heater_right.png) · [r06_heater_left_low.png](r06_heater_left_low.png)。源参考为0秒，2秒和6.875秒辅助外观。

### R05-003 · 后墙中部电源插座面板轮廓 · accepted

后墙中部成对白色圆面及左侧矩形面继续保留，源位和墙面正视图可辨，没有统一矩形面板回退。插头和隐藏线路未由本项认证。

建议：保持源支持的圆形/矩形外轮廓区分。

证据：[source.png](source.png) · [r06_wall_front.png](r06_wall_front.png)。源参考为0秒，2秒和6.875秒辅助外观。

## 两个盖子

- **tipbox_lavender**：通过页面真实object下拉与range input事件保存并逐张打开initial/min/max。初始图与闭合端点图外观一致，另一端盖竖起且连接保持，未见脱离或穿桌。透明叠层会造成抬盖观感，现有截图不足以确定额外闭合间隙缺陷，未以关节数值为外观证明；不认证全程碰撞或真实限位。
  [joint_tipbox_lavender_initial.png](joint_tipbox_lavender_initial.png) · [joint_tipbox_lavender_min.png](joint_tipbox_lavender_min.png) · [joint_tipbox_lavender_max.png](joint_tipbox_lavender_max.png)
- **clear_box**：通过页面真实object下拉与range input事件保存并逐张打开initial/min/max。初始与最小端点为开盖，最大端点闭合，盖边与盒口连接保持，未见明显穿桌、橙架或隔板。只检验端点，不认证全轨迹碰撞。
  [joint_clear_box_initial.png](joint_clear_box_initial.png) · [joint_clear_box_min.png](joint_clear_box_min.png) · [joint_clear_box_max.png](joint_clear_box_max.png)

## 未确认区域

- 人物、双手和左右机械臂按用户要求隐藏，不算缺项。被它们遮住的区域、桌底及设备背面没有足够源证据。
- 单目三帧不足以确定绿色组件准确分件数、隐藏装载数、毫米尺度、壁厚、材质参数、隐蔽线缆端口或不可读标签。
- 紫盒透明叠层在低侧有抬盖观感，但初始与闭合端点一致，现有证据不足以单列确定盖缝错误；没有以零角度代替视觉验收。
- 只检查两个盖子的初始及两个端点，未作完整运动轨迹碰撞或动力学验证。
- 新增后侧和低角只能支持结构自洽检查，源未见背面无法被称为精确复原。没有读取builder代码或用文件大小、几何计数作视觉通过证据。

## 优先修复

- R00-001优先按源0秒校正绿空架宽高、端板横带和开口层次；保留与粉盒、橙架的间隙。
- R00-011分别修三支移液器握柄和指托，低侧确认细杆连接；R00-006按可见个体修管盖/管身差异。
- R00-009处理传感器上方游离线端与右侧可见弧线路由。
- R00-008/R00-012继续修包装整体轮廓、层高、覆盖与大块印记，而非只添加小纹理。
- R04-001改善模糊面板及矩形边界；R00-013/R00-014的条纹、光照和使用痕迹单独处理，不记作几何修复。

## 捕获记录

14机位首次捕获成功，其中1个视角被隔板挡住，另补1个无遮挡低侧。盖子第一次因隐藏下拉的可见性等待超时，第二次浏览器关闭；最终单独运行真实控件流程成功取得6张图且pageerror为空。失败的捕获流程不算模型错误。11复用机位实际相机参数差值均0，见camera_comparison.json。

成功捕获的页面错误列表为空。软件渲染器、机位请求与实际姿态见 `capture.json`，端点图见 `joints_capture.json`。报告只基于实际打开的PNG和源帧，不基于builder解释、模型大小或几何数量。

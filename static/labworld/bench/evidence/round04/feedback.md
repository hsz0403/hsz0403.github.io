# R04 独立视觉复核

R04有真实局部修复，仍不能称高保真或精确复原。粉盒与绿架的P1穿插已消除，孔板周期接缝消失，小管补回翻盖且露出降低，这三项可按原缺陷范围关闭。绿架宽侧壁和低粉盒薄盘有改进，但源可见结构仍有差异。加热器孔块皱缩、键盘灰方键、前景管架投影偏小、移液器长尖锥、架上物资和光照仍需修。保留全部21个旧ID，新增2个此前存在但未单列的可见差异；不以新增问题掩盖旧改善，也不提高虚构分数。accepted只针对对应缺陷，不代表整个资产或隐藏区域通过。

## 范围与证据

实际查看源0、2、6.875秒三帧后独立列清单，静态摆放仅以0秒为准。人物、手和左右机械臂是有意删除。统一prompt逐字复制为prompt_zh.txt。未读取构建者代码或自评。

已确认实际页面manifest.round为round04，浏览器使用llvmpipe软件WebGL。共20个常规机位截图，包含上一轮16个完全相同机位、3个有效自主机位及1个被遮挡的尝试；另检查两只盒盖的4个端点。全部24张截图已打开，图片平铺保存在本目录。r04_right_reverse.png完全被表面遮挡，不作为通过证据，已补r04_back_left.png。

状态统计：accepted 10，partial 8，open 5，uncertain 0，总计 23。保留旧21个ID，新增R04-001、R04-002。无综合分数。

## 优先处理

- R00-001：右绿色架侧壁／开口比例仍需依据源复核。
- R03-005：前景绿色架在固定源机位仍偏小。
- R03-002：加热器孔块皱缩及孔缘破碎未修。
- R00-011：移液器下段仍是长连续尖锥，需重分段。
- R00-012、R00-013：架上包装／墙阀与较硬阴影仍有大面积视觉差异。

## 本轮明确修复

- R03-003：粉盒与绿架穿插消除，见r03_pink_rack_side.png与fresh_right_top.png。
- R02-001：绿色孔板周期斜黑缝消失，见r02_microtube_top.png与r03_microtube_low.png。
- R03-001：小管补回相连翻盖且露出高度降低，见r03_microtube_low.png。

## 全部稳定问题

### R00-001 · P1 · A · partial · 右侧绿色空试管架

原问题：第二个绿色空架曾缺失；R01补件的器材结构仍与源图不符。

本轮复核：本轮宽侧壁和矩形槽已替代R03的均匀梁格笼架，同低侧视确认是实际几何变化。源裁切中的宽侧板／开口层次仍与当前近乎整圈实壁、底部小槽的箱套轮廓不同，不能仅凭变厚就认定逐件匹配。右侧绿色区域的多层梁不能独立证明有两只架，本项不再追加未经确认的数量要求。

修改建议：固定源机位，继续调整可见宽侧板的高度、开口比例及上下层关系；保留已存在的绿／橙架及粉盒间隙。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观；source_right_crop.png，0.000 s裁切放大

本轮截图：[source.png](source.png)、[fresh_right_top.png](fresh_right_top.png)、[r03_pink_rack_side.png](r03_pink_rack_side.png)、[r04_back_left.png](r04_back_left.png)

前轮同机位：[source.png](../../round03/critic/source.png)、[fresh_right_top.png](../../round03/critic/fresh_right_top.png)、[r03_pink_rack_side.png](../../round03/critic/r03_pink_rack_side.png)

### R00-002 · P1 · A · accepted · 左侧开放纸托与黄橙小架

原问题：左侧开放纸托盒及黄/橙色小架曾缺失。

本轮复核：源位、低左及加热器右侧视中，开放纸托和分开的黄色、橙色小架仍可见，旧缺项没有回归。仅关闭可见物件缺失，不把黄色架近景凹凸、被机械臂遮挡的完整轮廓和精确尺寸纳入通过范围。

修改建议：保留已补齐的开放纸托与两色小架；后续精细化应另按源可见部分复核。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观

本轮截图：[source.png](source.png)、[heater_low_left.png](heater_low_left.png)、[r03_heater_right.png](r03_heater_right.png)

前轮同机位：[source.png](../../round03/critic/source.png)、[r03_heater_right.png](../../round03/critic/r03_heater_right.png)

### R00-003 · P1 · A · accepted · 右前透明肋纹盒

原问题：右前方开放透明盒曾被白色板替代。

本轮复核：本轮右前仍为带薄壁竖肋的透明盒和相连翻盖，未退回白板。两个端点均实际截图并打开，盖在盒边连接，未见穿桌或穿橙架。接受范围仅为原器材类型与盖缺失问题，未验证全运动轨迹或真实限位。

修改建议：保留盒体与翻盖连接关系；修改邻物时复查端点，不把示意角度当成真实机械量测。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观

本轮截图：[right_cluster.png](right_cluster.png)、[fresh_right_top.png](fresh_right_top.png)、[joint_clear_box_min.png](joint_clear_box_min.png)、[joint_clear_box_max.png](joint_clear_box_max.png)

前轮同机位：[fresh_right_top.png](../../round03/critic/fresh_right_top.png)

### R00-004 · P1 · A · accepted · 锥形塑料杯主要轮廓

原问题：烧杯曾过高且为直圆柱，缺少倾倒口。

本轮复核：源位、斜近景及自主反向视角都看见上宽下窄杯壁与倒口，原直圆柱和缺嘴的轮廓缺陷未回归。此项仅验收轮廓，杯壁过透的渲染差异新列R04-002，不以旧accepted覆盖材质。

修改建议：保留杯体锥度与倒口，按R04-002独立改善乳白透光观感。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观；source_center_crop.png，0.000 s裁切放大

本轮截图：[central_close.png](central_close.png)、[fresh_tipbox_side.png](fresh_tipbox_side.png)、[r04_back_left.png](r04_back_left.png)

前轮同机位：[source.png](../../round03/critic/source.png)

### R00-005 · P2 · A · accepted · 前景微量管架器材类型与装载区

原问题：前景架的白管装载排位置错误；R01又变成不符源图的方格细杆架。

本轮复核：当前仍是绿色圆孔块，后侧两排装管和前方空孔区可见，旧方格细杆架未回归。只关闭器材大类及装载区关系。整体投影尺寸依旧偏小，由R03-005继续追踪；新补翻盖不等于尺寸修复。

修改建议：保持圆孔块和装载区关系，优先核对R03-005外轮廓尺寸，不用增加管数替代放大器材。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观；source_center_crop.png，0.000 s裁切放大

本轮截图：[source.png](source.png)、[r02_microtube_top.png](r02_microtube_top.png)、[r03_microtube_low.png](r03_microtube_low.png)、[r04_front_low.png](r04_front_low.png)

前轮同机位：[source.png](../../round03/critic/source.png)、[r02_microtube_top.png](../../round03/critic/r02_microtube_top.png)、[r03_microtube_low.png](../../round03/critic/r03_microtube_low.png)

### R00-006 · P2 · A · partial · 橙架与锥底离心管

原问题：橙架和管盖曾皱缩变形，橙盖分布随意。

本轮复核：盖仍是规整平顶蓝／橙短柱，旧皱缩未回归。源裁切有明显深浅管体、局部深色或粉色内容和标签，当前各管仍近乎相同白透管体，缺少可辨深浅差异；橙盖仍是规则局部组。自主后左视也未显示源中的差异。不能用运行时列有标签部件代替肉眼可见效果。

修改建议：按源可见管身补低对比标签、深浅和局部内容差异，并核对盖色位置；保持平整管盖，不推测遮挡总数。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观；source_right_crop.png，0.000 s裁切放大

本轮截图：[source.png](source.png)、[right_cluster.png](right_cluster.png)、[fresh_right_top.png](fresh_right_top.png)、[r04_back_left.png](r04_back_left.png)、[joint_clear_box_min.png](joint_clear_box_min.png)

前轮同机位：[fresh_right_top.png](../../round03/critic/fresh_right_top.png)、[r03_rear_boxes_side.png](../../round03/critic/r03_rear_boxes_side.png)

### R00-007 · P1 · A · accepted · 白色挡板与电脑区域

原问题：白色挡板缺失，并出现源图不能支持的额外直立笔记本屏幕。

本轮复核：右侧白色竖挡板仍在，未重现旧的额外直立笔记本屏幕，源位及右近景可验证。仅关闭这两个旧缺陷。可见键盘问题仍由R03-004记录，背后看不见的完整电脑结构不认证。

修改建议：保留挡板与已纠正屏幕数量，继续修键盘可见外观。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观

本轮截图：[source.png](source.png)、[right_cluster.png](right_cluster.png)、[joint_clear_box_min.png](joint_clear_box_min.png)

前轮同机位：[source.png](../../round03/critic/source.png)

### R00-008 · P2 · A · partial · 后部盒塔及低粉色盒

原问题：后方曾有重叠重复盒塔及缺少低矮粉色盒。

本轮复核：同机位对比，低粉盒已由皱缩厚实粉盖／白底座变为规整孔盘、薄边及半透明粉壁，并移到绿架后方，有实质改善。单塔和薄盖仍保留。但盒塔各层仍过于同尺寸、透明且规整，源蓝主体更实、下层高度不同；低粉盒和后粉盒仍缺源可见浅色文字及层次。器材数量修复不等于外观完成。

修改建议：保留低粉盒薄盘与单塔，逐层校正蓝／粉／灰的层高和透光度，在源能辨认范围内补包装大标记。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观；source_right_crop.png，0.000 s裁切放大

本轮截图：[source.png](source.png)、[r03_rear_boxes_side.png](r03_rear_boxes_side.png)、[r03_pink_rack_side.png](r03_pink_rack_side.png)、[fresh_right_top.png](fresh_right_top.png)

前轮同机位：[source.png](../../round03/critic/source.png)、[r03_rear_boxes_side.png](../../round03/critic/r03_rear_boxes_side.png)、[r03_pink_rack_side.png](../../round03/critic/r03_pink_rack_side.png)

### R00-009 · P2 · A · partial · 线缆可见路由与终点

原问题：平行线缆遮挡主屏，白线端头悬空；R01白线视觉上插入粉盒盖。

本轮复核：白线没有重新插入粉盒盖，屏前平行线帘也没有回归。电脑后的几根黑线仍近乎等距平行下落，源中是不同弧度的交叠。白线隐藏终点仍不可确认。未观察到本轮对路由的实质改善。

修改建议：依源重画可见黑线弧度与交叠，端点应进入合理设备或遮挡；隐藏接口继续标为未知。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观

本轮截图：[source.png](source.png)、[wall_and_shelf.png](wall_and_shelf.png)、[right_cluster.png](right_cluster.png)、[r03_rear_boxes_side.png](r03_rear_boxes_side.png)

前轮同机位：[source.png](../../round03/critic/source.png)、[r03_rear_boxes_side.png](../../round03/critic/r03_rear_boxes_side.png)

### R00-010 · P2 · A · accepted · 加热器原黑屏与悬浮补片

原问题：加热器LCD全黑并有底部白板突出；R01蓝色补片悬浮于屏面前。

本轮复核：低左、正面近景和右侧视仍显示蓝屏贴在控制斜面，无悬浮蓝片或突出底部白板。旧黑屏／浮片缺陷未回归。当前蓝屏本身是过扁的空蓝条，另以R04-001记录；顶部皱缩由R03-002跟踪，因此不认可整台仪器。

修改建议：保持屏面贴合，分别修R04-001面板外观和R03-002顶部孔块。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观；source_heater_crop.png，0.000 s裁切放大

本轮截图：[heater_low_left.png](heater_low_left.png)、[r02_heater_front.png](r02_heater_front.png)、[r03_heater_right.png](r03_heater_right.png)、[r04_heater_top.png](r04_heater_top.png)

前轮同机位：[r03_heater_right.png](../../round03/critic/r03_heater_right.png)

### R00-011 · P2 · A · partial · 三支移液器比例及顶部差异

原问题：三根移液器顶部都相同黄色，细长下段偏金属针状；R01另有悬浮黑片。

本轮复核：中间黑／灰按钮和两侧黄按钮仍有区分，旧黑浮片未回归。但三支仍是简单圆筒握柄加长连续尖锥，下段没有源中明显的短粗肩、较细近等宽白杆及较短末尖。指托与源带起伏的造型也不同。新增桌前低角与同斜近景都能看见，不是源机位遮挡造成。

修改建议：按源0秒三支各自轮廓分配握柄、短肩、细杆和末尖长度，恢复指托轮廓；保留中间深色与两侧黄色区别。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观；source_center_crop.png，0.000 s裁切放大

本轮截图：[source.png](source.png)、[central_close.png](central_close.png)、[r03_pipette_oblique.png](r03_pipette_oblique.png)、[r04_front_low.png](r04_front_low.png)

前轮同机位：[source.png](../../round03/critic/source.png)、[fresh_right_top.png](../../round03/critic/fresh_right_top.png)

### R00-012 · P2 · A · partial · 搁板用品与墙阀

原问题：架上物资为通用薄片盒，墙上阀门被简化为球形旋钮和细杆。

本轮复核：阀门仍是统一三角彩柄、金属筒与斜细管，源则可见更圆／多瓣的彩柄和不同支管关系。上架仍由纯色薄盒、大白盒、透明矩形板堆组成，缺少源明显的透明瓶组、软包、软袋和大块包装印记。R04未见这部分新增改善，不能因有正确色块就关闭。

修改建议：先匹配源中显著用品轮廓与阀柄形状，再补可辨大标记；未知背面保持近似。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观

本轮截图：[source.png](source.png)、[wall_and_shelf.png](wall_and_shelf.png)、[r03_shelf_close.png](r03_shelf_close.png)、[r03_heater_right.png](r03_heater_right.png)

前轮同机位：[source.png](../../round03/critic/source.png)、[r03_heater_right.png](../../round03/critic/r03_heater_right.png)

### R00-013 · P2 · B · partial · 浏览器光照与阴影

原问题：墙上导轨和线缆的定向影子过强过硬。

本轮复核：后壁轨道、阀门和白适配器仍投出强定向阴影，新增低角度可见墙面细斜条纹，源的环境光更柔和。桌面接触阴影偏弱，与墙上较强阴影不协调。没有观察到独立于几何改变的灯光修复。

修改建议：固定源机位和几何，降低阴影硬度与对比、排查偏移造成的斜条纹，并保留适度接触暗部，不关闭全部阴影。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观

本轮截图：[source.png](source.png)、[wall_and_shelf.png](wall_and_shelf.png)、[heater_low_left.png](heater_low_left.png)、[r03_pink_rack_side.png](r03_pink_rack_side.png)、[r04_front_low.png](r04_front_low.png)

前轮同机位：[source.png](../../round03/critic/source.png)、[r03_pink_rack_side.png](../../round03/critic/r03_pink_rack_side.png)

### R00-014 · P3 · A · partial · 台面与主屏外观

原问题：台面均匀空白，屏幕原先由少数粗线替代源内容。

本轮复核：主屏仍有密集界面图像，原粗线问题未回归，但近景明显模糊，不能认证文字。台面仍均匀灰色，缺少源可见的少量使用痕迹和局部深浅，R04没有实质变化。

修改建议：保持真实可见屏幕构图并按显示区域比例映射；台面仅加源支持的轻微变化，避免随机强噪声。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观

本轮截图：[source.png](source.png)、[right_cluster.png](right_cluster.png)、[r04_back_left.png](r04_back_left.png)、[joint_clear_box_min.png](joint_clear_box_min.png)

前轮同机位：[source.png](../../round03/critic/source.png)

### R01-001 · P1 · A · accepted · 绿架与橙架原穿插

原问题：R01新加绿架横梁直接穿过橙架。

本轮复核：新的宽侧板仍与橙架分开，同俯视、低侧和自主后左视可见间隙，旧绿横梁穿入橙架未回归。此项仅关闭这两个物体的穿插，不认证绿架整体产品形状。

修改建议：保持绿／橙间距，后续改侧壁尺寸时复查低侧与俯视。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观；source_right_crop.png，0.000 s裁切放大

本轮截图：[fresh_right_top.png](fresh_right_top.png)、[r02_rack_gap.png](r02_rack_gap.png)、[r03_pink_rack_side.png](r03_pink_rack_side.png)、[r04_back_left.png](r04_back_left.png)

前轮同机位：[fresh_right_top.png](../../round03/critic/fresh_right_top.png)、[r03_pink_rack_side.png](../../round03/critic/r03_pink_rack_side.png)

### R02-001 · P2 · A · accepted · 微量管架顶面与白色管口规整度

原问题：恢复圆孔块后，近景可见绿孔板表面明显起伏，孔缘和白色管口不规则多边形、局部塌缩。

本轮复核：R03同俯拍和低侧视可见的周期斜黑缝在R04消失，当前孔间表面连续平整，圆孔与白管口保持规则；新桌前低角也未见原大尺度皱缩。按可见接缝／失圆缺陷范围关闭，不代表材料粗糙度或整架尺寸已验真。

修改建议：保留平整连续顶面、规则圆口与已补翻盖，后续放大管架时检查接缝不回归。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观；source_center_crop.png，0.000 s裁切放大

本轮截图：[r02_microtube_top.png](r02_microtube_top.png)、[r03_microtube_low.png](r03_microtube_low.png)、[r04_front_low.png](r04_front_low.png)、[joint_tipbox_lavender_min.png](joint_tipbox_lavender_min.png)

前轮同机位：[r02_microtube_top.png](../../round03/critic/r02_microtube_top.png)、[r03_microtube_low.png](../../round03/critic/r03_microtube_low.png)

### R03-001 · P2 · A · accepted · 微量管翻盖与露出轮廓

原问题：新圆管口修复后，前景两排小管被简化为相同的高白色开口套筒，源可见的侧连翻盖与低矮、不完全相同的口部轮廓缺失。

本轮复核：同俯拍及同低侧视确认每个可见管口旁新增相连小盖，露出白套筒已明显降低，R03只有高白套筒的缺陷消除。关闭范围为缺翻盖和明显过高轮廓；各盖姿态仍较整齐，不宣称逐管姿态和铰链尺寸与源精确一致。

修改建议：保留侧连翻盖与较低露出高度；如继续细化，仅按源可辨差异改变盖姿态。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观；source_center_crop.png，0.000 s裁切放大

本轮截图：[r02_microtube_top.png](r02_microtube_top.png)、[r03_microtube_low.png](r03_microtube_low.png)、[fresh_tipbox_side.png](fresh_tipbox_side.png)、[joint_tipbox_lavender_min.png](joint_tipbox_lavender_min.png)

前轮同机位：[r02_microtube_top.png](../../round03/critic/r02_microtube_top.png)、[r03_microtube_low.png](../../round03/critic/r03_microtube_low.png)

### R03-002 · P2 · A · open · 加热器孔块与通风槽网格

原问题：加热器顶部孔块的侧面和孔缘大尺度皱缩/三角凹陷，侧面通风孔边缘也不规整，与源可见模塑平面不符。

本轮复核：同一右侧近景与R03对照，孔块侧面的三角凹陷、揉皱感以及孔缘不规则黑斑均仍存在，通风槽边缘也不规整。新增俯视同样看到孔内外的多边形破碎感。源孔块为平整台阶和规则孔，本项没有可见修复。

修改建议：重建顶部规则孔块和台阶，平整侧面与通风槽边缘，保留主体斜面和已贴合屏；用右侧、正面和俯视交叉复核。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观；source_heater_crop.png，0.000 s裁切放大

本轮截图：[r03_heater_right.png](r03_heater_right.png)、[r02_heater_front.png](r02_heater_front.png)、[r04_heater_top.png](r04_heater_top.png)

前轮同机位：[r03_heater_right.png](../../round03/critic/r03_heater_right.png)

### R03-003 · P1 · A · accepted · 低粉盒与绿架原穿插

原问题：绿色空架后部横梁和下层梁伸入低粉盒的白色底座及盖沿，两个独立器材发生穿插。

本轮复核：R03同低侧图中的绿杆穿进白盒壁已消失。R04同低侧、俯视和自主后左视显示粉盒在绿架后方并有间隙，上下梁与盒壁互不穿入。此项可明确关闭，修复来自位置／几何变化而非换机位或透明度。

修改建议：保留当前粉盒与绿架间隙，修改粉盒盖或侧壁时继续复用同低侧视检查。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观；source_right_crop.png，0.000 s裁切放大

本轮截图：[r03_pink_rack_side.png](r03_pink_rack_side.png)、[r03_rear_boxes_side.png](r03_rear_boxes_side.png)、[fresh_right_top.png](fresh_right_top.png)、[r04_back_left.png](r04_back_left.png)

前轮同机位：[r03_pink_rack_side.png](../../round03/critic/r03_pink_rack_side.png)、[r03_rear_boxes_side.png](../../round03/critic/r03_rear_boxes_side.png)、[fresh_right_top.png](../../round03/critic/fresh_right_top.png)

### R03-004 · P3 · A · open · 可见键盘键色与排布

原问题：键盘被表现为大面积浅灰等尺寸方键，源可见的键盘是深色键帽、细浅色标记及不同宽度功能键。

本轮复核：右侧近景和透明盒端点图仍是浅灰同尺寸方键阵列，源中可见区域为深色键帽和小浅色字符，并有宽键。该差异未修复。只要求源可见区域，不推断机械臂遮挡的完整键区。

修改建议：将可见键区改为深色低反光键帽与低对比小字符，加入可见宽键关系。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观

本轮截图：[right_cluster.png](right_cluster.png)、[fresh_right_top.png](fresh_right_top.png)、[joint_clear_box_min.png](joint_clear_box_min.png)、[joint_clear_box_max.png](joint_clear_box_max.png)

前轮同机位：[source.png](../../round03/critic/source.png)、[fresh_right_top.png](../../round03/critic/fresh_right_top.png)

### R03-005 · P2 · A · open · 前景绿色架源视角投影尺寸

原问题：原视频机位下，前景绿色微量管架整体投影偏小，宽度和前后深度相对邻近器材不符。

本轮复核：R04源位的前景架外框与R03几乎相同，仍约130×85像素；源0秒同比缩至1600×1000约160×100像素。紫盒、杯和移液器的相对比例也支持它偏小。这里是人工图像边界近似判断，不能换算成毫米真值；小管变矮和加盖未解决整架大小。

修改建议：锁定源相机和邻物，先扩大并对齐前景架的宽度、深度及后缘，再保持孔排与装载关系。

源证据：source_000.png，0.000 s静态位置与可见结构；source_200.png，2.000 s仅补外观；source_688.png，6.875 s仅补外观；source_center_crop.png，0.000 s裁切放大

本轮截图：[source.png](source.png)、[central_close.png](central_close.png)、[r02_microtube_top.png](r02_microtube_top.png)

前轮同机位：[source.png](../../round03/critic/source.png)、[r02_microtube_top.png](../../round03/critic/r02_microtube_top.png)

### R04-001 · P2 · A · open · 加热器液晶屏宽高与显示外观

原问题：仪器前面的蓝屏被重建成过扁、近乎空白的蓝色长条，缺少源可见的较高蓝屏区域和分区显示。

本轮复核：源加热器裁切中屏幕有清楚的蓝色矩形高度及深浅信息，当前正面近景为低矮细条，内部还出现裂纹般纹理。此问题此前已有，本轮新登记，并非R04新回退。R00-010只关闭原黑屏、浮片和底部突出白板。

修改建议：依据源面板裁切重新校正蓝屏宽高及其相对按钮位置，使用源支持的分区深浅恢复显示观感；保留屏面贴合，不虚构不可读数字。

源证据：source_000.png，0.000 s左侧仪器；source_heater_crop.png

本轮截图：[r02_heater_front.png](r02_heater_front.png)、[heater_low_left.png](heater_low_left.png)、[r04_heater_top.png](r04_heater_top.png)

前轮同机位：[r03_heater_right.png](../../round03/critic/r03_heater_right.png)

### R04-002 · P2 · B · open · 塑料杯乳白透光观感

原问题：杯壁过于透明、接近清玻璃，后方盒壁和线条能清楚穿透，与源中的乳白薄塑料观感有差距。

本轮复核：源0秒和6.875秒杯下半部均明显乳白，模型斜近景和反向视角能清楚看见背后的粉盒及黑线，壁色主要靠细轮廓线体现。本项区分于R00-004已修好的锥度和倒口。只判断可见渲染观感，不根据单目帧反推精确材质参数或壁厚。

修改建议：固定照明、源相机和杯轮廓，适度增加乳白散射／不透明观感、弱化透过杯壁的背景对比，再同时检查杯口与杯底，不改成实心白柱。

源证据：source_000.png，0.000 s中央杯；source_688.png，6.875 s杯外观；source_center_crop.png

本轮截图：[fresh_tipbox_side.png](fresh_tipbox_side.png)、[r04_front_low.png](r04_front_low.png)、[r04_back_left.png](r04_back_left.png)、[joint_tipbox_lavender_min.png](joint_tipbox_lavender_min.png)

## 关节端点

- tipbox_lavender：沿用R03完全相同相机，两端均实际打开。翻盖保持边缘连接，未见穿桌；透明叠层使闭合缝仍不明显。只检查端点，不认证密封或真实最大角。 证据：joint_tipbox_lavender_min.png、joint_tipbox_lavender_max.png
- clear_box：沿用R03相同相机，开／合端点均实际打开，盖没有脱离或穿桌，未见与橙架相交。不等于全运动区间碰撞检查。 证据：joint_clear_box_min.png、joint_clear_box_max.png

## C类未知与限制

- 人物、手及两只机械臂有意删除；其遮挡区域、桌下、设备背面与底面没有足够源证据，不要求填成确定结构。
- 隐藏线缆终点、管架完整装载总数和屏幕不可辨文字不能猜成事实。
- 单目三帧不足以确定毫米级尺寸、壁厚、真实材质参数、真实关节限位和全部支撑接触。
- 本轮只检查两个盖的两端，没有全运动区间碰撞或动力学模拟；也未要求物理模拟。
- 右侧绿色组件初看似多个架，源裁切仍不足以独立确定分件数，评审改以可见层次与侧壁轮廓为依据，独立清单已保留此修正说明。
- 左前黑色轨道／夹持部件与应删机械臂的连接边界受到遮挡，未把其删除或补造列作确定缺项。

accepted仅关闭对应可见缺陷，不是整个资产、精确物理尺寸、不可见结构或真实机构的验收。所有结论来自已打开的源帧和实际浏览器截图，模型文件存在、部件名和网格数量不构成视觉通过。

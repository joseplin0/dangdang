-- MySQL dump 10.13  Distrib 5.5.8, for Win32 (x86)
--
-- Host: localhost    Database: dangdang
-- ------------------------------------------------------
-- Server version	5.5.8-log

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `miaosha`
--

DROP TABLE IF EXISTS `miaosha`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `miaosha` (
  `src` varchar(200) NOT NULL,
  `title` varchar(200) NOT NULL,
  `miaosha` varchar(10) NOT NULL,
  `price` varchar(5) NOT NULL,
  `priceold` varchar(5) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `miaosha`
--

LOCK TABLES `miaosha` WRITE;
/*!40000 ALTER TABLE `miaosha` DISABLE KEYS */;
INSERT INTO `miaosha` VALUES ('http://img3x5.ddimg.cn/54/27/1108049535-1_l_3.jpg','森马男装 夏装 短袖衬衫男士韩版休闲拼接棉格子衬衣潮流','已秒杀55%','29.9','29.9'),('http://img3x5.ddimg.cn/8/33/1099837835-1_l_2.jpg','森马夏季  男士短袖t恤衫男装韩版休闲字母印花T打底衫','已秒杀84%','19.9','19.9'),('http://img3x0.ddimg.cn/22/35/1033625560-1_l_1.jpg','Kindle Paperwhite3亚马逊电子书阅读器电纸书','已秒杀45%','939','948'),('http://img3x2.ddimg.cn/88/32/1257352162-1_l_3.jpg','【小狗电器旗舰店】小狗(PUPPY)小型手持床铺除螨机除螨仪家用吸尘器D-607','已秒杀27%','278','279'),('http://img3x8.ddimg.cn/31/3/60618028-1_l_1.jpg','【当当自营】 利仁（Liven） LR-D3009电饼铛/煎烤机','已秒杀24%','168','199'),('http://img3x7.ddimg.cn/86/27/60597887-1_l_2.jpg','[当当自营] 奥妙 99超效洗衣皂 118g*4','已秒杀25%','8.8','15.6'),('http://img3x1.ddimg.cn/67/35/1142172571-1_l_16.jpg','顶诺(DNUO) 亲子牛排8片套餐 （菲力4儿童4） 1.22kg 原切腌制','已秒杀24%','186','198'),('http://img3x0.ddimg.cn/32/10/1315977530-1_l_13.jpg','透真玻尿酸多效保湿蚕丝面膜贴20片 补水保湿面膜 紧致滋润 保湿亮肤面膜面贴膜','已秒杀25%','69','99'),('http://img3x5.ddimg.cn/2/2/1026779195-1_l_5.jpg','【臻御鼠】500g枣夹核桃仁 独立小包装 和田5星大红枣 阿克苏薄皮核桃仁 新疆特产','已秒杀22%','39.8','89.8'),('http://img3x8.ddimg.cn/48/6/1221334338-1_l_5.jpg','【秒杀包邮】红豆男士针织全棉运动打底T恤背心 黑白灰三色装','已秒杀54%','39','49.8');
/*!40000 ALTER TABLE `miaosha` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shop`
--

DROP TABLE IF EXISTS `shop`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `shop` (
  `shopid` int(3) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(200) NOT NULL,
  `src` varchar(200) NOT NULL,
  `price` varchar(6) NOT NULL,
  PRIMARY KEY (`shopid`)
) ENGINE=InnoDB AUTO_INCREMENT=61 DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shop`
--

LOCK TABLES `shop` WRITE;
/*!40000 ALTER TABLE `shop` DISABLE KEYS */;
INSERT INTO `shop` VALUES (1,'日本唐风书法精选 精研三笔三迹 墨迹技法 金墨 主编 空海*澄橘 橘','http://img3x2.ddimg.cn/45/23/1109175552-1_h_1.jpg','¥48.00'),(2,'中国书法：167个练习','http://img3x1.ddimg.cn/52/24/20999041-1_h_1.jpg','¥37.40'),(3,'吴昌硕篆刻及其章法','http://img3x4.ddimg.cn/64/31/8807104-1_h_1.jpg','¥14.50'),(4,'线性代数附册 学习辅导与习题全解 同济 第六版','http://img3x4.ddimg.cn/20/31/23735864-1_h_1.jpg','¥17.60'),(5,'城南旧事（中小学生必读丛书--教育部新课标推荐书目) 133000多名读','http://img3x3.ddimg.cn/75/27/20418033-1_h_1.jpg','¥13.20'),(6,'童年（中小学生必读丛书--教育部新课标推荐书目) 106000多名读者热','http://img3x7.ddimg.cn/58/32/20713927-1_h_1.jpg','¥13.20'),(7,'投资学（原书第9版）（全美顶尖商学院和管理学院的首选投资学教材','http://img3x3.ddimg.cn/37/8/22822903-1_h_1.jpg','¥73.50'),(8,'笠翁对韵 中华经典儿童启蒙  注音+注释+典故 每日诵读十分钟 打好','http://img3x7.ddimg.cn/46/22/23630257-1_h_1.jpg','¥10.40'),(9,'经济学原理 （第7版）(套装微观经济学分册+宏观经济学分册 曼昆）','http://img3x3.ddimg.cn/48/15/23697183-1_h_1.jpg','¥89.60'),(10,'三国演义 （新课标青少版）','http://img3x2.ddimg.cn/89/25/23486552-1_h_1.jpg','¥21.00'),(11,'新世纪高等学校教材 心理学基础课系列教材:普通心理学(第4版)','http://img3x4.ddimg.cn/41/23/22862804-1_h_1.jpg','¥42.70'),(12,' 成语接龙(上下册)(注音)（新版赠贴纸）（全国推动读书十大人物韩','http://img3x6.ddimg.cn/34/7/24156826-1_h_1.jpg','¥32.10'),(13,'概率论与数理统计 （第四版）','http://img3x2.ddimg.cn/49/8/23760742-1_h_1.jpg','¥32.10'),(14,'2018李永乐考研数学复习全书 李永乐王式安唯一考研数学系列 数1（','http://img3x1.ddimg.cn/82/13/24170041-1_h_1.jpg','¥45.40'),(15,'2018李永乐考研数学复习全书 李永乐王式安唯一考研数学系列 数3（','http://img3x7.ddimg.cn/28/15/24171967-1_h_1.jpg','¥45.40'),(16,'2018李永乐·王式安考研数学系列数学基础过关660题　数学1·金榜图','http://img3x2.ddimg.cn/81/26/24166872-1_h_1.jpg','¥38.90'),(17,'文都教育 何凯文 2018考研英语必考词汇突破全书','http://img3x9.ddimg.cn/37/21/23980609-1_h_1.jpg','¥26.00'),(18,'2018李永乐·王式安考研数学历年真题权威解析 数3·金榜图书','http://img3x4.ddimg.cn/86/15/24173114-1_h_1.jpg','¥38.90'),(19,'蒲公英·英语拼读王（全12册+9CD＋6DVD光盘）','http://img3x4.ddimg.cn/54/4/22732434-1_h_1.jpg','¥104.0'),(20,'美国经典专注力培养大书 （全8册）','http://img3x6.ddimg.cn/90/4/20948886-1_h_1.jpg','¥80.00'),(21,'解忧杂货店','http://img3x8.ddimg.cn/92/3/23464478-1_h_1.jpg','¥27.30'),(22,'追风筝的人','http://img3x8.ddimg.cn/35/10/23274638-1_h_1.jpg','¥20.20'),(23,'杨红樱淘气包马小跳典藏版一辑（共10册）','http://img3x1.ddimg.cn/60/1/23162001-1_h_1.jpg','¥79.00'),(24,'从你的全世界路过','http://img3x2.ddimg.cn/34/15/23353342-1_h_1.jpg','¥18.00'),(25,'2017.6大学英语四级真题 新题型笔试+口试 听力强化版 四级考试 星','http://img3x1.ddimg.cn/90/16/24164901-1_h_1.jpg','¥29.80'),(26,'三生三世枕上书全集（三生三世枕上书 三生三世枕上书·终篇)','http://img3x4.ddimg.cn/36/16/23349384-1_h_1.jpg','¥33.50'),(27,'红岩','http://img3x2.ddimg.cn/0/29/20495772-1_h_1.jpg','¥19.10'),(28,'神奇校车·图画书版（全11册）','http://img3x3.ddimg.cn/49/18/21005473-1_h_1.jpg','¥66.00'),(29,'小王子（畅销200万册，官方认证简体中文版）','http://img3x3.ddimg.cn/81/7/23055003-1_h_1.jpg','¥18.00'),(30,'活着（余华经典著作）','http://img3x0.ddimg.cn/49/26/22864990-1_h_1.jpg','¥9.90'),(31,'颜真卿书法集 手工线装 大','http://img3x5.ddimg.cn/77/13/1312477925-1_h_1.jpg','¥128.0'),(32,'赵孟頫手札精选 赵孟頫书法','http://img3x2.ddimg.cn/30/11/1474480092-1_h_2.jpg','¥380.0'),(33,'三希堂法帖 16开精装4册','http://img3x5.ddimg.cn/77/33/1096806425-1_h_1.jpg','¥180.0'),(34,'芥子园画传  芥子园画谱 康熙版原寸原色','http://img3x9.ddimg.cn/86/15/1231003409-1_h.jpg','¥419.0'),(35,'中国历代仕女画 手工线装 ','http://img3x5.ddimg.cn/58/7/1312723525-1_h_1.jpg','¥118.0'),(36,'草字汇（精装）草书 书法字','http://img3x5.ddimg.cn/78/6/1309636725-1_h.jpg','¥39.80'),(37,'五体书法字典（32开精装）','http://img3x5.ddimg.cn/51/34/1309594425-1_h.jpg','¥39.80'),(38,'王铎书法字典王铎书法临习临','http://img3x5.ddimg.cn/75/31/1309458225-1_h.jpg','¥39.80'),(39,'王羲之书法字典 精装 书法','http://img3x5.ddimg.cn/30/9/1309384425-1_h_1.jpg','¥39.80'),(40,'线装藏书馆 三希堂法帖 手','http://img3x5.ddimg.cn/31/28/1125620725-1_h_1.jpg','¥69.00'),(41,'中华书法全集 精装16开4册 中国华侨','http://img3x8.ddimg.cn/79/32/1177369558-1_h_1.jpg','¥78.00'),(42,'三国演义连环画小人书全套12册 大图大字 三','http://img3x9.ddimg.cn/79/28/1073093749-1_h_1.jpg','¥48.00'),(43,'水墨金庸——李志清画集（增订本）','http://img3x9.ddimg.cn/50/14/24190799-1_h.jpg','¥174.4'),(44,'三希堂法帖 套装全6册 绸','http://img3x7.ddimg.cn/68/35/1029513047-1_h_2.jpg','¥98.00'),(45,'正版包邮 国学精装四册三希','http://img3x7.ddimg.cn/19/1/1075077847-1_h_1.jpg','¥68.00'),(46,'美国纽约摄影学院摄影教材教','http://img3x7.ddimg.cn/93/36/1059839247-1_h_1.jpg','¥166.0'),(47,'包邮 文玩手串的材质、收藏与把玩 王大鸣','http://img3x6.ddimg.cn/61/2/1467695356-1_h_2.jpg','¥52.00'),(48,'当当优品 加厚保暖可水洗粘贴式马桶垫','http://img3x0.ddimg.cn/13/8/60635830-1_h_2.jpg','¥62.90'),(49,'当当优品 双层拉链可拆卸全荞麦枕','http://img3x0.ddimg.cn/18/9/60565050-1_h_3.jpg','¥89.00'),(50,'当当优品 蜂巢羽丝枕 可水洗枕芯枕头','http://img3x5.ddimg.cn/20/11/60605345-1_h_9.jpg','¥89.00'),(51,'卡蒙1-3岁小孩大檐遮阳帽儿童渔夫帽','http://img3x7.ddimg.cn/51/12/1182159447-1_h_1.jpg','¥158.0'),(52,'熊猫果缘 新疆和田骏枣五星180g包邮','http://img3x8.ddimg.cn/45/36/1097256348-1_h_2.jpg','¥9.90'),(53,'熊猫果缘 新疆特色无籽休闲葡萄干180g包邮','http://img3x8.ddimg.cn/46/25/1097256448-1_h_2.jpg','¥9.90'),(54,'熊猫果缘新疆若羌灰枣五星180g包邮','http://img3x8.ddimg.cn/48/3/1097256648-1_h_2.jpg','¥9.90'),(55,'熊猫果缘 新疆特产 若羌灰枣 360g包邮','http://img3x8.ddimg.cn/50/18/1097256848-1_h_2.jpg','¥33.90'),(56,'新疆特产 熊猫果缘坚果大礼包1550g包邮','http://img3x8.ddimg.cn/5/5/1103042858-1_h.jpg','¥160.0'),(57,'【包邮】珍视明通用型护眼贴15片','http://img3x8.ddimg.cn/32/20/1196991608-1_h_35.jpg','¥35.00'),(58,'韩婵蜂胶水莹净肤黑面膜5片盒装 滋养嫩白','http://img3x3.ddimg.cn/27/28/60633963-2_h_2.jpg','¥62.00'),(59,'小洋甘菊经典滋润护手霜75g/秋冬季保湿必备','http://img3x6.ddimg.cn/65/33/60631526-2_h_2.jpg','¥59.90'),(60,'韩婵蜂胶嫩肤滋养面膜5片/保湿滋润收缩毛孔','http://img3x7.ddimg.cn/11/12/60633947-1_h_5.jpg','¥59.90');
/*!40000 ALTER TABLE `shop` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `user` (
  `id` int(100) unsigned NOT NULL AUTO_INCREMENT,
  `user` varchar(200) NOT NULL,
  `password` varchar(200) NOT NULL,
  `regdate` date NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (8,'461276106@qq.com','1a05cb27dff71731dbfb2a899aa57253','2017-03-13'),(9,'18650495418','1a05cb27dff71731dbfb2a899aa57253','2017-03-13');
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2017-03-17 13:56:00

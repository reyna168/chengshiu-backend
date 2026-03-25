-- --------------------------------------------------------
-- 主機:                           127.0.0.1
-- 伺服器版本:                        10.6.0-MariaDB - mariadb.org binary distribution
-- 伺服器作業系統:                      Win64
-- HeidiSQL 版本:                  11.2.0.6213
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

-- 傾印  資料表 aa2.品項 結構
CREATE TABLE IF NOT EXISTS `品項` (
  `index` bigint(20) NOT NULL DEFAULT 0 COMMENT '項次',
  `order` int(11) DEFAULT NULL,
  `id` text NOT NULL COMMENT '代號',
  `name` text NOT NULL COMMENT '名稱',
  `source` text DEFAULT NULL COMMENT '來源',
  `type` text DEFAULT NULL COMMENT '類型',
  `spec` text DEFAULT NULL COMMENT '規格',
  `manage_type` text DEFAULT NULL COMMENT '管理屬性',
  `unit` text DEFAULT NULL COMMENT '單位',
  `note` text DEFAULT NULL COMMENT '備註',
  `status` text DEFAULT NULL COMMENT '狀態',
  `minstock` int(11) NOT NULL DEFAULT 0 COMMENT '安全庫存量',
  `last_update` datetime DEFAULT NULL COMMENT '更新日期',
  KEY `索引 1` (`index`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- 正在傾印表格  aa2.品項 的資料：~4 rows (近似值)
/*!40000 ALTER TABLE `品項` DISABLE KEYS */;
INSERT INTO `品項` (`index`, `order`, `id`, `name`, `source`, `type`, `spec`, `manage_type`, `unit`, `note`, `status`, `minstock`, `last_update`) VALUES
	(3, 2, 'IT-A03', '8C住戶盒', '廠商A', '住戶盒', '8C', '工程耗材', '個', '', '停用', 0, NULL),
	(1, NULL, 'IT-A01', '4C住戶盒', '廠商A', '住戶盒', '4C', '工程耗材', '個', '*', '啟用', 0, NULL),
	(4, NULL, 'IT-A04', '8C住戶盒', '廠商B', '住戶盒', '8C', '工程耗材', '個', '', '停用', 0, NULL),
	(2, 1, 'IT-A02', '4C住戶盒', '廠商B', '住戶盒', '4C', '工程耗材', '個', '123', '停用', 0, NULL);
/*!40000 ALTER TABLE `品項` ENABLE KEYS */;

/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;

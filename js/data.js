// biome-ignore-all lint/correctness/noUnusedVariables: cross-file globals via <script> tags
const rawData = [
	{
		id: "Sapporo Turf 2600m (Long) Right Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10001/10105.png",
	},
	{
		id: "Sapporo Turf 2000m (Medium) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10001/10104.png",
	},
	{
		id: "Sapporo Turf 1800m (Mile) Right Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10001/10103.png",
	},
	{
		id: "Sapporo Turf 1500m (Mile) Right Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10001/10102.png",
	},
	{
		id: "Sapporo Turf 1200m (Sprint) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10001/10101.png",
	},
	{
		id: "Sapporo Dirt 1700m (Mile) Right Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10001/10107.png",
	},
	{
		id: "Hakodate Turf 2600m (Long) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10002/10205.png",
	},
	{
		id: "Hakodate Turf 2000m (Medium) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10002/10204.png",
	},
	{
		id: "Hakodate Turf 1800m (Mile) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10002/10203.png",
	},
	{
		id: "Hakodate Turf 1200m (Sprint) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10002/10202.png",
	},
	{
		id: "Hakodate Turf 1000m (Sprint) Right Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10002/10201.png",
	},
	{
		id: "Hakodate Dirt 1700m (Mile) Right Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10002/10207.png",
	},
	{
		id: "Fukushima Turf 2600m (Long) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10004/10404.png",
	},
	{
		id: "Fukushima Turf 2000m (Medium) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10004/10403.png",
	},
	{
		id: "Fukushima Turf 1800m (Mile) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10004/10402.png",
	},
	{
		id: "Fukushima Turf 1200m (Sprint) Right Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10004/10401.png",
	},
	{
		id: "Fukushima Dirt 1700m (Mile) Right Max Runners:15",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10004/10406.png",
	},
	{
		id: "Fukushima Dirt 1150m (Sprint) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10004/10405.png",
	},
	{
		id: "Niigata Turf 2400m (Medium) Left/Inner Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10003/10309.png",
	},
	{
		id: "Niigata Turf 2200m (Medium) Left/Inner Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10003/10308.png",
	},
	{
		id: "Niigata Turf 2000m (Medium) Left/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10003/10307.png",
	},
	{
		id: "Niigata Turf 2000m (Medium) Left/Inner Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10003/10306.png",
	},
	{
		id: "Niigata Turf 1800m (Mile) Left/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10003/10305.png",
	},
	{
		id: "Niigata Turf 1600m (Mile) Left/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10003/10304.png",
	},
	{
		id: "Niigata Turf 1400m (Sprint) Left/Inner Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10003/10303.png",
	},
	{
		id: "Niigata Turf 1200m (Sprint) Left/Inner Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10003/10302.png",
	},
	{
		id: "Niigata Turf 1000m (Sprint) Stretch Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10003/10301.png",
	},
	{
		id: "Niigata Dirt 1800m (Mile) Left Max Runners:15",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10003/10311.png",
	},
	{
		id: "Niigata Dirt 1200m (Sprint) Left Max Runners:15",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10003/10310.png",
	},
	{
		id: "Tokyo Turf 3400m (Long) Left Max Runners: 18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10006/10608.png",
	},
	{
		id: "Tokyo Turf 2500m (Long) Left Max Runners: 18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10006/10607.png",
	},
	{
		id: "Tokyo Turf 2400m (Medium) Left Max Runners: 18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10006/10606.png",
	},
	{
		id: "Tokyo Turf 2300m (Medium) Left Max Runners: 18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10006/10605.png",
	},
	{
		id: "Tokyo Turf 2000m (Medium) Left Max Runners: 18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10006/10604.png",
	},
	{
		id: "Tokyo Turf 1800m (Mile) Left Max Runners: 18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10006/10603.png",
	},
	{
		id: "Tokyo Turf 1600m (Mile) Left Max Runners: 18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10006/10602.png",
	},
	{
		id: "Tokyo Turf 1400m (Sprint) Left Max Runners: 18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10006/10601.png",
	},
	{
		id: "Tokyo Dirt 2100m (Medium) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10006/10612.png",
	},
	{
		id: "Tokyo Dirt 1600m (Mile) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10006/10611.png",
	},
	{
		id: "Tokyo Dirt 1400m (Sprint) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10006/10610.png",
	},
	{
		id: "Tokyo Dirt 1300m (Sprint) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10006/10609.png",
	},
	{
		id: "Nakayama Turf 3600m (Long) Right/Inner Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10005/10507.png",
	},
	{
		id: "Nakayama Turf 2500m (Long) Right/Inner Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10005/10506.png",
	},
	{
		id: "Nakayama Turf 2200m (Medium) Right/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10005/10505.png",
	},
	{
		id: "Nakayama Turf 2000m (Medium) Right/Inner Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10005/10504.png",
	},
	{
		id: "Nakayama Turf 1800m (Mile) Right/Inner Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10005/10503.png",
	},
	{
		id: "Nakayama Turf 1600m (Mile) Right/Outer Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10005/10502.png",
	},
	{
		id: "Nakayama Turf 1200m (Sprint) Right/Outer Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10005/10501.png",
	},
	{
		id: "Nakayama Dirt 1800m (Mile) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10005/10509.png",
	},
	{
		id: "Nakayama Dirt 1200m (Sprint) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10005/10508.png",
	},
	{
		id: "Chukyo Turf 2200m (Medium) Left Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10007/10705.png",
	},
	{
		id: "Chukyo Turf 2000m (Medium) Left Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10007/10704.png",
	},
	{
		id: "Chukyo Turf 1600m (Mile) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10007/10703.png",
	},
	{
		id: "Chukyo Turf 1400m (Sprint) Left Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10007/10702.png",
	},
	{
		id: "Chukyo Turf 1200m (Sprint) Left Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10007/10701.png",
	},
	{
		id: "Chukyo Dirt 1800m (Mile) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10007/10708.png",
	},
	{
		id: "Chukyo Dirt 1400m (Sprint) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10007/10707.png",
	},
	{
		id: "Kyoto Turf 3200m (Long) Right/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10811.png",
	},
	{
		id: "Kyoto Turf 3000m (Long) Right/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10810.png",
	},
	{
		id: "Kyoto Turf 2400m (Medium) Right/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10809.png",
	},
	{
		id: "Kyoto Turf 2200m (Medium) Right/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10808.png",
	},
	{
		id: "Kyoto Turf 2000m (Medium) Right/Inner Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10807.png",
	},
	{
		id: "Kyoto Turf 1800m (Mile) Right/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10806.png",
	},
	{
		id: "Kyoto Turf 1600m (Mile) Right/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10805.png",
	},
	{
		id: "Kyoto Turf 1600m (Mile) Right/Inner Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10804.png",
	},
	{
		id: "Kyoto Turf 1400m (Sprint) Right/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10803.png",
	},
	{
		id: "Kyoto Turf 1400m (Sprint) Right/Inner Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10802.png",
	},
	{
		id: "Kyoto Turf 1200m (Sprint) Right/Inner Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10801.png",
	},
	{
		id: "Kyoto Dirt 1900m (Medium) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10815.png",
	},
	{
		id: "Kyoto Dirt 1800m (Mile) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10814.png",
	},
	{
		id: "Kyoto Dirt 1400m (Sprint) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10813.png",
	},
	{
		id: "Kyoto Dirt 1200m (Sprint) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10008/10812.png",
	},
	{
		id: "Hanshin Turf 3200m (Long) Right/Outer→Inner Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10914.png",
	},
	{
		id: "Hanshin Turf 3000m (Long) Right/Inner Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10909.png",
	},
	{
		id: "Hanshin Turf 2600m (Long) Right/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10908.png",
	},
	{
		id: "Hanshin Turf 2400m (Medium) Right/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10907.png",
	},
	{
		id: "Hanshin Turf 2200m (Medium) Right/Inner Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10906.png",
	},
	{
		id: "Hanshin Turf 2000m (Medium) Right/Inner Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10905.png",
	},
	{
		id: "Hanshin Turf 1800m (Mile) Right/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10904.png",
	},
	{
		id: "Hanshin Turf 1600m (Mile) Right/Outer Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10903.png",
	},
	{
		id: "Hanshin Turf 1400m (Sprint) Right/Inner Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10902.png",
	},
	{
		id: "Hanshin Turf 1200m (Sprint) Right/Inner Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10901.png",
	},
	{
		id: "Hanshin Dirt 2000m (Medium) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10913.png",
	},
	{
		id: "Hanshin Dirt 1800m (Mile) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10912.png",
	},
	{
		id: "Hanshin Dirt 1400m (Sprint) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10911.png",
	},
	{
		id: "Kokura Turf 2600m (Long) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10010/11004.png",
	},
	{
		id: "Kokura Turf 2000m (Medium) Right Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10010/11003.png",
	},
	{
		id: "Kokura Turf 1800m (Mile) Right Max Runners: 16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10010/11002.png",
	},
	{
		id: "Kokura Turf 1200m (Sprint) Right Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10010/11001.png",
	},
	{
		id: "Kokura Dirt 1700m (Mile) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10010/11006.png",
	},
	{
		id: "Oi Dirt 2000m (Medium) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10101/11103.png",
	},
	{
		id: "Oi Dirt 1800m (Mile) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10101/11102.png",
	},
	{
		id: "Oi Dirt 1200m (Sprint) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10101/11101.png",
	},
	{
		id: "Kawasaki Dirt 1400m (Sprint) Left Max Runners:12",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10103/11301.png",
	},
	{
		id: "Kawasaki Dirt 1600m (Mile) Left Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10103/11302.png",
	},
	{
		id: "Kawasaki Dirt 2100m (Medium) Left Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10103/11303.png",
	},
	{
		id: "Funabashi Dirt 1000m (Sprint) Left Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10104/11401.png",
	},
	{
		id: "Funabashi Dirt 1600m (Mile) Left Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10104/11402.png",
	},
	{
		id: "Funabashi Dirt 1800m (Mile) Left Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10104/11403.png",
	},
	{
		id: "Funabashi Dirt 2400m (Medium) Left Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10104/11404.png",
	},
	{
		id: "Morioka Dirt 1200m (Sprint) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10105/11501.png",
	},
	{
		id: "Morioka Dirt 1600m (Mile) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10105/11502.png",
	},
	{
		id: "Morioka Dirt 1800m (Mile) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10105/11503.png",
	},
	{
		id: "Morioka Dirt 2000m (Medium) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10105/11504.png",
	},
	// --- upcoming tracks (hidden by default, toggle in settings) ---
	{
		id: "Sapporo Dirt 1000m (Sprint) Right Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10001/10106.png",
		upcoming: true,
	},
	{
		id: "Sapporo Dirt 2400m (Medium) Right Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10001/10108.png",
		upcoming: true,
	},
	{
		id: "Hakodate Dirt 1000m (Sprint) Right Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10002/10206.png",
		upcoming: true,
	},
	{
		id: "Hakodate Dirt 2400m (Medium) Right Max Runners:14",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10002/10208.png",
		upcoming: true,
	},
	{
		id: "Fukushima Dirt 2400m (Medium) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10004/10407.png",
		upcoming: true,
	},
	{
		id: "Niigata Dirt 2500m (Long) Left Max Runners:15",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10003/10312.png",
		upcoming: true,
	},
	{
		id: "Nakayama Dirt 2400m (Medium) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10005/10510.png",
		upcoming: true,
	},
	{
		id: "Nakayama Dirt 2500m (Long) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10005/10511.png",
		upcoming: true,
	},
	{
		id: "Tokyo Dirt 2400m (Medium) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10006/10613.png",
		upcoming: true,
	},
	{
		id: "Chukyo Dirt 1200m (Sprint) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10007/10706.png",
		upcoming: true,
	},
	{
		id: "Chukyo Dirt 1900m (Medium) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10007/10709.png",
		upcoming: true,
	},
	{
		id: "Hanshin Dirt 1200m (Sprint) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10009/10910.png",
		upcoming: true,
	},
	{
		id: "Kokura Dirt 1000m (Sprint) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10010/11005.png",
		upcoming: true,
	},
	{
		id: "Kokura Dirt 2400m (Medium) Right Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10010/11007.png",
		upcoming: true,
	},
	{
		id: "Longchamp Turf 2400m (Medium) Right Max Runners:18",
		img: "https://media.gametora.com/umamusume/racetrack/history/pre_2nd_anni/full/en/10201/11203.png",
		upcoming: true,
	},
	{
		id: "SantaAnita Turf 2000m (Medium) Left Max Runners:16",
		img: "https://media.gametora.com/umamusume/racetrack/full/en/10202/11612.png",
		upcoming: true,
	},
];

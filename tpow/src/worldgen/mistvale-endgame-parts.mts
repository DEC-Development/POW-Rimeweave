export const caveParts = [
  // 北部的岩壳、岩台和地下河。未雕刻处保留地形生成器的原岩。
  { path: "mistvale_endgame/undercity_nw", at: [-64, 0, -112], size: [64, 80, 48] },
  { path: "mistvale_endgame/undercity_ne", at: [0, 0, -112], size: [64, 80, 48] },
  { path: "mistvale_endgame/undercity_sw", at: [-64, 0, -64], size: [64, 80, 48] },
  { path: "mistvale_endgame/undercity_se", at: [0, 0, -64], size: [64, 80, 48] },
  // 外城的岩厅和建筑随地标一起切片。中间留出原城与守卫洞窟的整个矩形。
  { path: "mistvale_endgame/city_west_00", at: [-200, 0, -152], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_west_01", at: [-152, 0, -152], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_west_02", at: [-104, 0, -152], size: [40, 96, 60] },
  { path: "mistvale_endgame/city_west_10", at: [-200, 0, -92], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_west_11", at: [-152, 0, -92], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_west_12", at: [-104, 0, -92], size: [40, 96, 60] },
  { path: "mistvale_endgame/city_west_20", at: [-200, 0, -32], size: [48, 96, 64] },
  { path: "mistvale_endgame/city_west_21", at: [-152, 0, -32], size: [48, 96, 64] },
  { path: "mistvale_endgame/city_west_22", at: [-104, 0, -32], size: [40, 96, 64] },
  { path: "mistvale_endgame/city_west_30", at: [-200, 0, 32], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_west_31", at: [-152, 0, 32], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_west_32", at: [-104, 0, 32], size: [40, 96, 60] },
  { path: "mistvale_endgame/city_west_40", at: [-200, 0, 92], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_west_41", at: [-152, 0, 92], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_west_42", at: [-104, 0, 92], size: [40, 96, 60] },
  { path: "mistvale_endgame/city_east_00", at: [64, 0, -152], size: [40, 96, 60] },
  { path: "mistvale_endgame/city_east_01", at: [104, 0, -152], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_east_02", at: [152, 0, -152], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_east_10", at: [64, 0, -92], size: [40, 96, 60] },
  { path: "mistvale_endgame/city_east_11", at: [104, 0, -92], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_east_12", at: [152, 0, -92], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_east_20", at: [64, 0, -32], size: [40, 96, 64] },
  { path: "mistvale_endgame/city_east_21", at: [104, 0, -32], size: [48, 96, 64] },
  { path: "mistvale_endgame/city_east_22", at: [152, 0, -32], size: [48, 96, 64] },
  { path: "mistvale_endgame/city_east_30", at: [64, 0, 32], size: [40, 96, 60] },
  { path: "mistvale_endgame/city_east_31", at: [104, 0, 32], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_east_32", at: [152, 0, 32], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_east_40", at: [64, 0, 92], size: [40, 96, 60] },
  { path: "mistvale_endgame/city_east_41", at: [104, 0, 92], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_east_42", at: [152, 0, 92], size: [48, 96, 60] },
  { path: "mistvale_endgame/city_north_00", at: [-64, 0, -152], size: [64, 96, 40] },
  { path: "mistvale_endgame/city_north_01", at: [0, 0, -152], size: [64, 96, 40] },
  { path: "mistvale_endgame/city_south_00", at: [-64, 0, 112], size: [64, 96, 40] },
  { path: "mistvale_endgame/city_south_01", at: [0, 0, 112], size: [64, 96, 40] },
  // 原洞窟整体向南平移三块，不改变四份原始结构的拼接和刷怪笼数据。
  { path: "mistvale_endgame/cave_0", at: [-64, 0, -16], size: [64, 80, 64] },
  { path: "mistvale_endgame/cave_1", at: [0, 0, -16], size: [64, 80, 64] },
  { path: "mistvale_endgame/cave_2", at: [-64, 0, 48], size: [64, 80, 64] },
  { path: "mistvale_endgame/cave_3", at: [0, 0, 48], size: [64, 80, 64] },
] as const;

export const ancientParts = [
  { path: "mistvale_endgame/ancient_0", at: [-64, 0, -64], size: [64, 64, 64] },
  { path: "mistvale_endgame/ancient_1", at: [0, 0, -64], size: [64, 64, 64] },
  { path: "mistvale_endgame/ancient_2", at: [-64, 0, 0], size: [64, 64, 64] },
  { path: "mistvale_endgame/ancient_3", at: [0, 0, 0], size: [64, 64, 64] },
] as const;

export const mindParts = [
  { path: "mistvale_endgame/mind_0", at: [-64, 0, -64], size: [64, 90, 64] },
  { path: "mistvale_endgame/mind_1", at: [0, 0, -64], size: [64, 90, 64] },
  { path: "mistvale_endgame/mind_2", at: [-64, 0, 0], size: [64, 90, 64] },
  { path: "mistvale_endgame/mind_3", at: [0, 0, 0], size: [64, 90, 64] },
] as const;

export const guardParts = [
  { path: "mistvale_endgame/guard_0", at: [-64, 0, -64], size: [64, 40, 64] },
  { path: "mistvale_endgame/guard_1", at: [0, 0, -64], size: [64, 40, 64] },
  { path: "mistvale_endgame/guard_2", at: [-64, 0, 0], size: [64, 40, 64] },
  { path: "mistvale_endgame/guard_3", at: [0, 0, 0], size: [64, 40, 64] },
] as const;

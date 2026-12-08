// Complete factory catalog data verified directly against 民主样本PPT.pptx
// Slides 13–14, 16–17, 24–30, 32, 34, 41–47.

export const bitzerCompatibleSeries = [
  // 2-Cylinder (Slides 24–25)
  { model: '2DC-2.2', subseries: '2-Cyl', hpKw: '2 / 1.5', cylinders: 2, boreMm: 50, disp50: 13.42, maxCurrentA: 6.9, maxPowerKw: 3.9, lra: '50 / 29', discharge: '5/8" (16mm)', suction: '7/8" (22mm)', dimsMm: '398×253×300', footMm: '223×198', oilL: 1.5, weightKg: 68 },
  { model: '2DC-3.2', subseries: '2-Cyl', hpKw: '3 / 2.2', cylinders: 2, boreMm: 50, disp50: 13.42, maxCurrentA: 7.8, maxPowerKw: 4.5, lra: '61 / 35', discharge: '5/8" (16mm)', suction: '7/8" (22mm)', dimsMm: '398×253×300', footMm: '223×198', oilL: 1.5, weightKg: 71 },
  { model: '2CC-3.2', subseries: '2-Cyl', hpKw: '3 / 2.2', cylinders: 2, boreMm: 55, disp50: 16.24, maxCurrentA: 8.5, maxPowerKw: 5.0, lra: '61 / 35', discharge: '5/8" (16mm)', suction: '7/8" (22mm)', dimsMm: '398×253×300', footMm: '223×198', oilL: 1.5, weightKg: 70 },
  { model: '2CC-4.2', subseries: '2-Cyl', hpKw: '4 / 3.0', cylinders: 2, boreMm: 55, disp50: 16.24, maxCurrentA: 9.4, maxPowerKw: 5.6, lra: '74 / 43', discharge: '5/8" (16mm)', suction: '7/8" (22mm)', dimsMm: '398×253×300', footMm: '223×198', oilL: 1.5, weightKg: 70 },

  // Small 4-Cylinder (Slides 24–25)
  { model: '4FC-3.2', subseries: 'Small 4-Cyl', hpKw: '3 / 2.2', cylinders: 4, boreMm: 41, disp50: 18.1, maxCurrentA: 9.2, maxPowerKw: 5.4, lra: '76 / 44', discharge: '5/8" (16mm)', suction: '7/8" (22mm)', dimsMm: '432×304×350', footMm: '293×198', oilL: 2.0, weightKg: 82 },
  { model: '4FC-5.2', subseries: 'Small 4-Cyl', hpKw: '5 / 3.7', cylinders: 4, boreMm: 41, disp50: 18.1, maxCurrentA: 10.8, maxPowerKw: 6.2, lra: '107 / 62', discharge: '5/8" (16mm)', suction: '7/8" (22mm)', dimsMm: '432×304×350', footMm: '293×198', oilL: 2.0, weightKg: 86 },
  { model: '4EC-4.2', subseries: 'Small 4-Cyl', hpKw: '4 / 3.0', cylinders: 4, boreMm: 46, disp50: 22.7, maxCurrentA: 10.7, maxPowerKw: 6.4, lra: '93 / 53', discharge: '5/8" (16mm)', suction: '1-1/8" (28mm)', dimsMm: '432×304×353', footMm: '293×198', oilL: 2.0, weightKg: 84 },
  { model: '4EC-6.2', subseries: 'Small 4-Cyl', hpKw: '6 / 3.7', cylinders: 4, boreMm: 46, disp50: 22.7, maxCurrentA: 13.2, maxPowerKw: 7.9, lra: '107 / 62', discharge: '5/8" (16mm)', suction: '1-1/8" (28mm)', dimsMm: '432×304×353', footMm: '293×198', oilL: 2.0, weightKg: 87 },
  { model: '4DC-5.2', subseries: 'Small 4-Cyl', hpKw: '5 / 3.7', cylinders: 4, boreMm: 50, disp50: 26.8, maxCurrentA: 13.5, maxPowerKw: 8.1, lra: '107 / 62', discharge: '7/8" (22mm)', suction: '1-1/8" (28mm)', dimsMm: '432×304×353', footMm: '293×198', oilL: 2.0, weightKg: 86, detailSlug: '4dc-5-2-compatible-compressor' },
  { model: '4DC-7.2', subseries: 'Small 4-Cyl', hpKw: '7 / 4.5', cylinders: 4, boreMm: 50, disp50: 26.8, maxCurrentA: 15.9, maxPowerKw: 9.1, lra: '143 / 82', discharge: '7/8" (22mm)', suction: '1-1/8" (28mm)', dimsMm: '458×304×353', footMm: '293×198', oilL: 2.0, weightKg: 88 },
  { model: '4CC-6.2', subseries: 'Small 4-Cyl', hpKw: '6 / 4.5', cylinders: 4, boreMm: 55, disp50: 32.5, maxCurrentA: 15.9, maxPowerKw: 9.1, lra: '143 / 82', discharge: '7/8" (22mm)', suction: '1-1/8" (28mm)', dimsMm: '458×304×353', footMm: '293×198', oilL: 2.0, weightKg: 91 },
  { model: '4CC-9.2', subseries: 'Small 4-Cyl', hpKw: '9 / 5.6', cylinders: 4, boreMm: 55, disp50: 32.5, maxCurrentA: 20.0, maxPowerKw: 11.6, lra: '143 / 82', discharge: '7/8" (22mm)', suction: '1-1/8" (28mm)', dimsMm: '458×304×353', footMm: '293×198', oilL: 2.0, weightKg: 91 },

  // Medium 4-Cylinder (Slides 24–25)
  { model: '4VCS-6.2', subseries: 'Med 4-Cyl', hpKw: '6 / 5.5', cylinders: 4, boreMm: 55, disp50: 34.7, maxCurrentA: 14.0, maxPowerKw: 8.1, lra: '39 / 68', discharge: '7/8" (22mm)', suction: '1-1/8" (28mm)', dimsMm: '649×306×385', footMm: '367×256', oilL: 2.6, weightKg: 129 },
  { model: '4VCS-10.2', subseries: 'Med 4-Cyl', hpKw: '10 / 7.4', cylinders: 4, boreMm: 55, disp50: 34.7, maxCurrentA: 21.0, maxPowerKw: 11.3, lra: '59 / 99', discharge: '7/8" (22mm)', suction: '1-1/8" (28mm)', dimsMm: '649×306×385', footMm: '367×256', oilL: 2.6, weightKg: 139 },
  { model: '4TCS-8.2', subseries: 'Med 4-Cyl', hpKw: '8 / 5.5', cylinders: 4, boreMm: 60, disp50: 41.3, maxCurrentA: 17.0, maxPowerKw: 9.4, lra: '49 / 81', discharge: '1-1/8" (28mm)', suction: '1-3/8" (35mm)', dimsMm: '649×306×385', footMm: '367×256', oilL: 2.6, weightKg: 134, detailSlug: '4tcs-8-2-compatible-compressor' },
  { model: '4TCS-12.2', subseries: 'Med 4-Cyl', hpKw: '12 / 9.3', cylinders: 4, boreMm: 60, disp50: 41.3, maxCurrentA: 24.0, maxPowerKw: 13.8, lra: '69 / 113', discharge: '1-1/8" (28mm)', suction: '1-3/8" (35mm)', dimsMm: '649×306×385', footMm: '367×256', oilL: 2.6, weightKg: 141 },
  { model: '4PCS-10.2', subseries: 'Med 4-Cyl', hpKw: '10 / 7.4', cylinders: 4, boreMm: 65, disp50: 48.5, maxCurrentA: 21.0, maxPowerKw: 11.7, lra: '59 / 99', discharge: '1-1/8" (28mm)', suction: '1-3/8" (35mm)', dimsMm: '649×306×385', footMm: '367×256', oilL: 2.6, weightKg: 139, detailSlug: '4pcs-10-2-compatible-compressor' },
  { model: '4PCS-15.2', subseries: 'Med 4-Cyl', hpKw: '15 / 11.0', cylinders: 4, boreMm: 65, disp50: 48.5, maxCurrentA: 31.0, maxPowerKw: 16.3, lra: '81 / 132', discharge: '1-1/8" (28mm)', suction: '1-5/8" (42mm)', dimsMm: '670×306×385', footMm: '367×256', oilL: 2.6, weightKg: 147, detailSlug: '4pcs-15-2-compatible-compressor' },
  { model: '4NCS-12.2', subseries: 'Med 4-Cyl', hpKw: '12 / 9.3', cylinders: 4, boreMm: 70, disp50: 56.2, maxCurrentA: 24.0, maxPowerKw: 14.1, lra: '69 / 113', discharge: '1-1/8" (28mm)', suction: '1-3/8" (35mm)', dimsMm: '649×306×385', footMm: '367×256', oilL: 2.6, weightKg: 143 },
  { model: '4NCS-20.2', subseries: 'Med 4-Cyl', hpKw: '20 / 15.0', cylinders: 4, boreMm: 70, disp50: 56.2, maxCurrentA: 37.0, maxPowerKw: 19.5, lra: '97 / 158', discharge: '1-1/8" (28mm)', suction: '1-5/8" (42mm)', dimsMm: '670×306×385', footMm: '367×256', oilL: 2.6, weightKg: 152 },

  // Large 4-Cylinder (Slides 26–27)
  { model: '4H-15.2', subseries: 'Large 4-Cyl', hpKw: '15 / 11.0', cylinders: 4, boreMm: 70, disp50: 73.6, maxCurrentA: 31.0, maxPowerKw: 18.1, lra: '81 / 132', discharge: '1-1/8" (28mm)', suction: '1-5/8" (42mm)', dimsMm: '639×417×453', footMm: '381×305', oilL: 4.5, weightKg: 184 },
  { model: '4H-25.2', subseries: 'Large 4-Cyl', hpKw: '25 / 19.0', cylinders: 4, boreMm: 70, disp50: 73.6, maxCurrentA: 45.0, maxPowerKw: 24.9, lra: '116 / 193', discharge: '1-1/8" (28mm)', suction: '2-1/8" (54mm)', dimsMm: '639×417×453', footMm: '381×305', oilL: 4.5, weightKg: 204 },
  { model: '4G-20.2', subseries: 'Large 4-Cyl', hpKw: '20 / 15.0', cylinders: 4, boreMm: 75, disp50: 84.5, maxCurrentA: 37.0, maxPowerKw: 21.5, lra: '97 / 158', discharge: '1-1/8" (28mm)', suction: '2-1/8" (54mm)', dimsMm: '639×417×453', footMm: '381×305', oilL: 4.5, weightKg: 195, detailSlug: '4g-20-2-compatible-compressor' },
  { model: '4G-30.2', subseries: 'Large 4-Cyl', hpKw: '30 / 22.0', cylinders: 4, boreMm: 75, disp50: 84.5, maxCurrentA: 53.0, maxPowerKw: 30.1, lra: '135 / 220', discharge: '1-1/8" (28mm)', suction: '2-1/8" (54mm)', dimsMm: '741×417×453', footMm: '381×305', oilL: 4.5, weightKg: 206 },
  { model: '6J-22.2', subseries: '6-Cyl', hpKw: '25 / 19.0', cylinders: 4, boreMm: 82, disp50: 101.1, maxCurrentA: 45.0, maxPowerKw: 27.2, lra: '116 / 193', discharge: '1-3/8" (35mm)', suction: '2-1/8" (54mm)', dimsMm: '639×417×453', footMm: '381×305', oilL: 4.5, weightKg: 210 },

  // Heavy 6-Cylinder (Slides 26–27)
  { model: '6H-25.2', subseries: '6-Cyl', hpKw: '25 / 19.0', cylinders: 6, boreMm: 70, disp50: 110.5, maxCurrentA: 45.0, maxPowerKw: 27.2, lra: '116 / 193', discharge: '1-3/8" (35mm)', suction: '2-1/8" (54mm)', dimsMm: '765×452×445', footMm: '381×305', oilL: 4.75, weightKg: 223 },
  { model: '6H-35.2', subseries: '6-Cyl', hpKw: '35 / 26.0', cylinders: 6, boreMm: 70, disp50: 110.5, maxCurrentA: 61.0, maxPowerKw: 37.4, lra: '147 / 262', discharge: '1-3/8" (35mm)', suction: '2-1/8" (54mm)', dimsMm: '795×452×445', footMm: '381×305', oilL: 4.75, weightKg: 236 },
  { model: '6G-30.2', subseries: '6-Cyl', hpKw: '30 / 22.0', cylinders: 6, boreMm: 75, disp50: 126.8, maxCurrentA: 53.0, maxPowerKw: 31.9, lra: '125 / 220', discharge: '1-3/8" (35mm)', suction: '2-1/8" (54mm)', dimsMm: '765×452×445', footMm: '381×305', oilL: 4.75, weightKg: 229, detailSlug: '6g-30-2-compatible-compressor' },
  { model: '6G-40.2', subseries: '6-Cyl', hpKw: '40 / 30.0', cylinders: 6, boreMm: 75, disp50: 126.8, maxCurrentA: 78.0, maxPowerKw: 45.1, lra: '180 / 323', discharge: '1-3/8" (35mm)', suction: '2-1/8" (54mm)', dimsMm: '795×452×445', footMm: '381×305', oilL: 4.75, weightKg: 236 },
  { model: '6F-40.2', subseries: '6-Cyl', hpKw: '40 / 30.0', cylinders: 6, boreMm: 82, disp50: 151.6, maxCurrentA: 78.0, maxPowerKw: 38.6, lra: '180 / 323', discharge: '1-5/8" (42mm)', suction: '2-1/8" (54mm)', dimsMm: '795×452×445', footMm: '381×305', oilL: 4.75, weightKg: 240, detailSlug: '6f-40-2-compatible-compressor' },
  { model: '6F-50.2', subseries: '6-Cyl', hpKw: '50 / 37.0', cylinders: 6, boreMm: 82, disp50: 151.6, maxCurrentA: 92.0, maxPowerKw: 53.2, lra: '226 / 404', discharge: '1-5/8" (42mm)', suction: '2-1/8" (54mm)', dimsMm: '795×452×445', footMm: '381×305', oilL: 4.75, weightKg: 242 },
];

export const twoStageSeries = [
  // Two-stage S-series (Slides 28–29)
  { model: 'S4G-12.2', family: 'Two-Stage S', hpKw: '12 / 9.3', cylinders: 4, dispLpHp: '42.3 / 27.0', maxCurrentA: '24', maxPowerKw: '13.8', lra: '69 / 113', ports: '28 / 35 mm', dimsMm: '674×491×492', footMm: '381×305', oilL: 4.5, weightKg: 179 },
  { model: 'S6H-20.2', family: 'Two-Stage S', hpKw: '20 / 15.0', cylinders: 6, dispLpHp: '73.6 / 36.9', maxCurrentA: '37', maxPowerKw: '21.5', lra: '97 / 158', ports: '35 / 42 mm', dimsMm: '850×545×528', footMm: '381×305', oilL: 4.75, weightKg: 221 },
  { model: 'S6G-25.2', family: 'Two-Stage S', hpKw: '25 / 19.0', cylinders: 6, dispLpHp: '84.5 / 42.3', maxCurrentA: '45', maxPowerKw: '24.9', lra: '116 / 193', ports: '35 / 42(54) mm', dimsMm: '850×545×528', footMm: '381×305', oilL: 4.75, weightKg: 234 },
  { model: 'S6F-30.2', family: 'Two-Stage S', hpKw: '30 / 22.0', cylinders: 6, dispLpHp: '101.1 / 50.5', maxCurrentA: '53', maxPowerKw: '30.1', lra: '135 / 220', ports: '35 / 42(54) mm', dimsMm: '850×545×528', footMm: '381×305', oilL: 4.75, weightKg: 235 },
  // Two-stage 6T-series (Slide 34)
  { model: '6TAW-150E', family: 'Two-Stage 6T', hpKw: '15 HP', cylinders: 6, dispLpHp: '56.0 m³/h', maxCurrentA: '28.8 / 29.4', maxPowerKw: '-', lra: '173', ports: '1-3/8" / 1-5/8"', dimsMm: '755×585×575', footMm: '381×305', oilL: 4.3, weightKg: 224 },
  { model: '6THW-200E', family: 'Two-Stage 6T', hpKw: '20 HP', cylinders: 6, dispLpHp: '70.8 m³/h', maxCurrentA: '40.9 / 42.5', maxPowerKw: '-', lra: '173', ports: '1-3/8" / 1-5/8"', dimsMm: '755×585×575', footMm: '381×305', oilL: 4.3, weightKg: 227 },
  { model: '6TJW-250E', family: 'Two-Stage 6T', hpKw: '25 HP', cylinders: 6, dispLpHp: '84.7 m³/h', maxCurrentA: '42.1 / 44.6', maxPowerKw: '-', lra: '197', ports: '1-3/8" / 1-5/8"', dimsMm: '755×585×630', footMm: '381×305', oilL: 7.4, weightKg: 247 },
  { model: '6TKW-300E', family: 'Two-Stage 6T', hpKw: '30 HP', cylinders: 6, dispLpHp: '101.2 m³/h', maxCurrentA: '48.2 / 53.8', maxPowerKw: '-', lra: '304', ports: '1-3/8" / 1-5/8"', dimsMm: '962×612×619', footMm: '381×305', oilL: 6.8, weightKg: 268 },
];

export const series4S6S = [
  // Exact technical + R404A 50Hz EN capacity from Slides 13–14 & 16–17
  { model: '4SLW-150E', hp: 15, cylinders: 4, disp50_60: '70.8 / 85.1', ports: '1-1/8" / 1-5/8"', dimsMm: '680×485×495', footMm: '381×305', oilL: 3.4, weightKg: 180, r404a_c40_e10: '38.20 / 16.50', r404a_c40_e25: '20.10 / 11.80', r404a_c50_e25: '15.90 / 12.40' },
  { model: '4STW-200E', hp: 20, cylinders: 4, disp50_60: '84.8 / 101.6', ports: '1-3/8" / 2-1/8"', dimsMm: '725×490×495', footMm: '381×305', oilL: 3.4, weightKg: 192, r404a_c40_e10: '46.90 / 19.10', r404a_c40_e25: '23.60 / 13.70', r404a_c50_e25: '18.60 / 14.20' },
  { model: '4SHH-250E', hp: 25, cylinders: 4, disp50_60: '70.8 / 85.1', ports: '1-1/8" / 2-1/8"', dimsMm: '670×490×495', footMm: '381×305', oilL: 3.8, weightKg: 194, r404a_c40_e10: '37.65 / 17.00', r404a_c40_e25: '19.00 / 11.40', r404a_c50_e25: '14.98 / 12.10' },
  { model: '4STW-300E', hp: 30, cylinders: 4, disp50_60: '84.8 / 101.6', ports: '1-3/8" / 2-1/8"', dimsMm: '690×515×495', footMm: '381×305', oilL: 3.8, weightKg: 210, r404a_c40_e10: '45.88 / 18.90', r404a_c40_e25: '22.96 / 13.20', r404a_c50_e25: '17.87 / 13.70' },
  { model: '6SLW-250E', hp: 25, cylinders: 6, disp50_60: '106.0 / 127.1', ports: '1-3/8" / 2-1/8"', dimsMm: '740×540×490', footMm: '381×305', oilL: 3.4, weightKg: 210, r404a_c40_e10: '56.60 / 24.70', r404a_c40_e25: '30.00 / 17.60', r404a_c50_e25: '23.60 / 18.30' },
  { model: '6SHH-350E', hp: 35, cylinders: 6, disp50_60: '106.0 / 127.1', ports: '1-3/8" / 2-1/8"', dimsMm: '740×540×490', footMm: '381×305', oilL: 4.0, weightKg: 224, r404a_c40_e10: '56.20 / 24.50', r404a_c40_e25: '27.90 / 17.20', r404a_c50_e25: '22.10 / 17.80' },
  { model: '6STW-320E', hp: 32, cylinders: 6, disp50_60: '127.0 / 152.4', ports: '1-3/8" / 2-1/8"', dimsMm: '740×540×545', footMm: '381×305', oilL: 6.8, weightKg: 234, r404a_c40_e10: '66.90 / 29.40', r404a_c40_e25: '34.90 / 20.40', r404a_c50_e25: '27.20 / 21.10' },
  { model: '6SUW-400E', hp: 40, cylinders: 6, disp50_60: '127.0 / 152.4', ports: '1-3/8" / 2-1/8"', dimsMm: '760×565×545', footMm: '381×305', oilL: 6.8, weightKg: 252, r404a_c40_e10: '80.90 / 34.00', r404a_c40_e25: '41.80 / 24.60', r404a_c50_e25: '33.20 / 25.00' },
  { model: '6SJH-400E', hp: 40, cylinders: 6, disp50_60: '151.8 / 182.2', ports: '1-5/8" / 2-5/8"', dimsMm: '771×570×540', footMm: '381×305', oilL: 6.8, weightKg: 265, r404a_c40_e10: '65.42 / 30.30', r404a_c40_e25: '32.28 / 19.80', r404a_c50_e25: '26.00 / 20.70' },
  { model: '6SKH-500E', hp: 50, cylinders: 6, disp50_60: '151.8 / 182.2', ports: '1-5/8" / 2-5/8"', dimsMm: '771×570×540', footMm: '381×305', oilL: 6.8, weightKg: 268, r404a_c40_e10: '79.20 / 32.90', r404a_c40_e25: '38.92 / 22.80', r404a_c50_e25: '30.20 / 23.10' },
];

export const screwSeries = [
  // Semi-Hermetic Screw Series (Slides 30 & 32)
  { model: 'HSN5343-20', hpKw: '20 / 15.0', capacitySteps: '100 / 90 / 55%', dispM3h: '84 (50Hz)', maxCurrentA: 48, maxPowerKw: 29, lra: '129 / 201', group: 'HS53–64' },
  { model: 'HSK5343-30', hpKw: '30 / 22.0', capacitySteps: '100 / 90 / 70%', dispM3h: '101 (60Hz)', maxCurrentA: 52, maxPowerKw: 33, lra: '126 / 218', group: 'HS53–64' },
  { model: 'HSN5353-25', hpKw: '25 / 19.0', capacitySteps: '100 / 80 / 50%', dispM3h: '100 (50Hz)', maxCurrentA: 52, maxPowerKw: 33, lra: '126 / 218', group: 'HS53–64' },
  { model: 'HSK5353-35', hpKw: '35 / 26.0', capacitySteps: '100 / 85 / 60%', dispM3h: '121 (60Hz)', maxCurrentA: 58, maxPowerKw: 37, lra: '153 / 266', group: 'HS53–64' },
  { model: 'HSN5363-30', hpKw: '30 / 22.0', capacitySteps: '100 / 75 / 45%', dispM3h: '118 (50Hz)', maxCurrentA: 58, maxPowerKw: 37, lra: '153 / 266', group: 'HS53–64' },
  { model: 'HSK5363-40', hpKw: '40 / 30.0', capacitySteps: '100 / 80 / 55%', dispM3h: '142 (60Hz)', maxCurrentA: 66, maxPowerKw: 42, lra: '182 / 311', group: 'HS53–64' },
  { model: 'HSN6451-40', hpKw: '40 / 30.0', capacitySteps: '100 / 75 / 50%', dispM3h: '140 (50Hz)', maxCurrentA: 65, maxPowerKw: 40, lra: '187 / 313', group: 'HS53–64' },
  { model: 'HSK6451-50', hpKw: '50 / 37.0', capacitySteps: '100 / 85 / 60%', dispM3h: '168 (60Hz)', maxCurrentA: 79, maxPowerKw: 50, lra: '206 / 355', group: 'HS53–64' },
  { model: 'HSN6461-50', hpKw: '50 / 37.0', capacitySteps: '100 / 75 / 45%', dispM3h: '165 (50Hz)', maxCurrentA: 79, maxPowerKw: 50, lra: '206 / 355', group: 'HS53–64' },
  { model: 'HSK6461-60', hpKw: '60 / 45.0', capacitySteps: '100 / 80 / 55%', dispM3h: '198 (60Hz)', maxCurrentA: 98, maxPowerKw: 65, lra: '267 / 499', group: 'HS53–64' },
  { model: 'HSN7451-60', hpKw: '60 / 45.0', capacitySteps: '100 / 80 / 65%', dispM3h: '192 (50Hz)', maxCurrentA: 98, maxPowerKw: 65, lra: '267 / 499', group: 'HS74–85' },
  { model: 'HSK7451-70', hpKw: '70 / 53.0', capacitySteps: '100 / 75 / 45%', dispM3h: '232 (60Hz)', maxCurrentA: 124, maxPowerKw: 75, lra: '290 / 485', group: 'HS74–85' },
  { model: 'HSN7461-70', hpKw: '70 / 53.0', capacitySteps: '100 / 75 / 60%', dispM3h: '220 (50Hz)', maxCurrentA: 124, maxPowerKw: 75, lra: '290 / 485', group: 'HS74–85' },
  { model: 'HSK7461-80', hpKw: '80 / 60.0', capacitySteps: '100 / 70 / 40%', dispM3h: '266 (60Hz)', maxCurrentA: 144, maxPowerKw: 85, lra: '350 / 585', group: 'HS74–85' },
  { model: 'HSN7471-75', hpKw: '80 / 60.0', capacitySteps: '100 / 75 / 55%', dispM3h: '250 (50Hz)', maxCurrentA: 144, maxPowerKw: 85, lra: '350 / 585', group: 'HS74–85' },
  { model: 'HSK7471-90', hpKw: '90 / 68.0', capacitySteps: '100 / 60 / 40%', dispM3h: '302 (60Hz)', maxCurrentA: 162, maxPowerKw: 92, lra: '423 / 686', group: 'HS74–85' },
  { model: 'HSK8551-110', hpKw: '110 / 82.5', capacitySteps: '100 / 75 / 50%', dispM3h: '315 / 380', maxCurrentA: 180, maxPowerKw: 110, lra: '520 / 801', group: 'HS74–85' },
  { model: 'HSK8561-125', hpKw: '125 / 94.0', capacitySteps: '100 / 75 / 50%', dispM3h: '359 / 433', maxCurrentA: 216, maxPowerKw: 130, lra: '612 / 943', group: 'HS74–85' },
  { model: 'HSN8571-125', hpKw: '125 / 94.0', capacitySteps: '100 / 75 / 50%', dispM3h: '410 (50Hz)', maxCurrentA: 216, maxPowerKw: 130, lra: '612 / 943', group: 'HS74–85' },
  { model: 'HSK8571-140', hpKw: '140 / 105.0', capacitySteps: '100 / 75 / 50%', dispM3h: '495 (60Hz)', maxCurrentA: 246, maxPowerKw: 150, lra: '665 / 1023', group: 'HS74–85' },
  { model: 'HSN8591-160', hpKw: '160 / 120.0', capacitySteps: '100 / 75 / 50%', dispM3h: '535 (50Hz)', maxCurrentA: 260, maxPowerKw: 170, lra: '729 / 1114', group: 'HS74–85' },
  { model: 'HSK8591-180', hpKw: '180 / 135.0', capacitySteps: '100 / 75 / 50%', dispM3h: '646 (60Hz)', maxCurrentA: 330, maxPowerKw: 181, lra: '757 / 1181', group: 'HS74–85' },
];

// =========================================================================
// GRANT HUB CORE ENGINE & RENDERER (app.js)
// =========================================================================

const AGENCIES_DATA = window.AGENCIES_DATA = window.AGENCIES_DATA || [];
const ADHOC_AGENCIES_DATA = window.ADHOC_AGENCIES_DATA = window.ADHOC_AGENCIES_DATA || [];

const M12_TEMPLATES = {
  nia_regional: [
    { step: '1. กิจกรรมประชาสัมพันธ์ทุน (เอกสาร: การเปิดรับข้อเสนอโครงการ)', months: [1] },
    { step: '2. ลงทะเบียนและยื่นข้อเสนอโครงการผ่านระบบออนไลน์ NIA MIS', months: [1, 2] },
    { step: '3. นำเสนอข้อเสนอโครงการเชิงหลักการ (Conceptual Proposal & PPT)', months: [2] },
    { step: '4. ประกาศผลรายชื่อผู้ผ่านเข้ารอบแรก', months: [2] },
    { step: '5. พัฒนาข้อเสนอโครงการฉบับสมบูรณ์ (Full Proposal ตามแบบฟอร์ม)', months: [2, 3] },
    { step: '6. นำเสนอโครงการต่อคณะทำงาน (Peer Committee: Full Proposal & PPT)', months: [3] },
    { step: '7. นำเสนอโครงการต่อคณะอนุกรรมการกลั่นกรอง (Sub-Committee)', months: [3, 4] },
    { step: '8. ลงนามสัญญากับ สนช. และเริ่มดำเนินโครงการตามแผน', months: [4, 5, 6, 7, 8, 9, 10, 11, 12] }
  ],
  nia_thematic: [
    { step: '1. กิจกรรมประชาสัมพันธ์ทุน (เอกสาร: การเปิดรับข้อเสนอโครงการมุ่งเป้า)', months: [1, 2, 3] },
    { step: '2. ลงทะเบียนและยื่นข้อเสนอโครงการผ่านระบบออนไลน์ NIA MIS', months: [1, 2, 3] },
    { step: '3. นำเสนอข้อเสนอโครงการเชิงหลักการ (Conceptual Proposal & PPT)', months: [2, 3, 4] },
    { step: '4. ประกาศผลรายชื่อผู้ผ่านเข้ารอบแรก', months: [3, 4] },
    { step: '5. พัฒนาข้อเสนอโครงการฉบับสมบูรณ์ (Full Proposal ตามแบบฟอร์ม)', months: [4, 5] },
    { step: '6. นำเสนอโครงการต่อคณะทำงาน (Peer Committee: Full Proposal & PPT)', months: [4, 5] },
    { step: '7. นำเสนอโครงการต่อคณะอนุกรรมการกลั่นกรอง (Sub-Committee)', months: [4, 5, 6] },
    { step: '8. ลงนามสัญญากับ สนช. และเริ่มดำเนินโครงการตามแผน', months: [6, 7, 8, 9, 10, 11, 12] }
  ],
  nia_mandatory_std: [
    { step: '1. กิจกรรมประชาสัมพันธ์ทุนและเปิดรับสมัครตามรอบปีงบประมาณ', months: [1, 2] },
    { step: '2. ลงทะเบียนและยื่นข้อเสนอโครงการผ่านระบบออนไลน์ NIA MIS', months: [1, 2] },
    { step: '3. นำเสนอข้อเสนอโครงการเชิงหลักการ (Conceptual Proposal & PPT)', months: [2, 3] },
    { step: '4. ประกาศผลรายชื่อผู้ผ่านเข้ารอบแรก', months: [3] },
    { step: '5. พัฒนาข้อเสนอโครงการฉบับสมบูรณ์ (Full Proposal และแผนดำเนินงาน)', months: [3, 4] },
    { step: '6. นำเสนอโครงการต่อคณะทำงาน (Peer Committee)', months: [4] },
    { step: '7. นำเสนอโครงการต่อคณะอนุกรรมการกลั่นกรอง (Sub-Committee)', months: [4, 5] },
    { step: '8. ลงนามสัญญากับ สนช. และดำเนินงานตามเป้าหมายโครงการ', months: [5, 6, 7, 8, 9, 10, 11, 12] }
  ],
  depa_startup: [
    { step: '1. ประกาศเปิดรับข้อเสนอโครงการและยื่นใบสมัครผ่านระบบออนไลน์ depa', months: [1, 2] },
    { step: '2. ตรวจสอบคุณสมบัติเบื้องต้นและคัดกรองเอกสารนิติบุคคล (บอจ.5 / อายุบริษัท)', months: [2] },
    { step: '3. นำเสนอแผนธุรกิจและต้นแบบ (Pitching ต่อคณะทำงานกลั่นกรอง)', months: [3] },
    { step: '4. พิจารณาอนุมัติโดยคณะอนุกรรมการและจัดทำสัญญาการรับทุน', months: [4] },
    { step: '5. พัฒนาผลิตภัณฑ์ดิจิทัล ทดสอบตลาด และส่งรายงานความก้าวหน้างวดกลาง', months: [5, 6, 7, 8, 9] },
    { step: '6. ตรวจรับผลงานตามตัวชี้วัด (KPI) สรุปผลลัพธ์เชิงพาณิชย์ และปิดโครงการ', months: [10, 11, 12] }
  ],
  depa_voucher: [
    { step: '1. ยื่นคำขอรับการอุดหนุนคูปองมาตรฐานพร้อมใบเสนอราคาหน่วยตรวจรับรอง', months: [1, 2] },
    { step: '2. พิจารณาตรวจสอบคุณสมบัติและอนุมัติสิทธิ์อุดหนุนตามหลักเกณฑ์ depa', months: [2, 3] },
    { step: '3. ลงนามข้อตกลงและดำเนินกระบวนการปรับปรุงมาตรฐาน (เช่น ISO/IEC 29110)', months: [3, 4, 5, 6, 7, 8] },
    { step: '4. เข้ารับการตรวจประเมิน (Audit / ทดสอบความปลอดภัยและฟังก์ชัน dSURE)', months: [8, 9, 10] },
    { step: '5. ออกใบรับรองมาตรฐานและยื่นเบิกจ่ายเงินอุดหนุนตามจริงหลังเกิดค่าใช้จ่าย', months: [11, 12] }
  ],
  depa_cloud_local: [
    { step: '1. เตรียมสินค้า SaaS + Cloud ที่ผ่านการขึ้นทะเบียน Thailand Digital Catalog และสมัครสมาชิก depa', months: [1] },
    { step: '2. ยื่นข้อเสนอโครงการพร้อม Fact Sheet (A4 1 หน้า/รายการ) ผ่าน short.depa.or.th/GNxds', months: [1] },
    { step: '3. สำนักงานฯ พิจารณาคัดเลือกและประกาศผลรายเดือน (อย่างน้อยเดือนละ 1 ครั้ง แบบมาก่อนได้ก่อน)', months: [1, 2] },
    { step: '4. ติดตั้งระบบ SaaS ร่วมกับบริการ Cloud ให้แก่หน่วยงานภาครัฐท้องถิ่นภายใน 90 วันหลังได้รับอนุมัติ', months: [2, 3, 4] },
    { step: '5. ทดสอบระบบและลงนามเอกสารตรวจรับ (UAT) พร้อมรูปภาพก่อน-หลังติดตั้ง ร่วมกับภาครัฐท้องถิ่น', months: [4] },
    { step: '6. ยื่นเอกสารขออนุมัติเบิกจ่ายเงินอุดหนุนย้อนหลัง (≤60% สูงสุด 200,000 บาท) และนำส่งใบเสร็จรับเงิน', months: [4, 5] },
    { step: '7. ให้สิทธิการใช้งานระบบ SaaS + Cloud และดูแลบริการหลังการขายแก่ภาครัฐท้องถิ่นต่อเนื่องไม่น้อยกว่า 12 เดือน', months: [4, 5, 6, 7, 8, 9, 10, 11, 12] }
  ],
  ted_standard: [
    { step: '1. ประกาศเปิดรับข้อเสนอโครงการและลงทะเบียนยื่นใบสมัครผ่านระบบออนไลน์ TED Fund', months: [1, 2] },
    { step: '2. คัดกรองคุณสมบัติเบื้องต้นและเอกสารนิติบุคคล/เครือข่าย TED Fellow (ถ้ามี)', months: [2] },
    { step: '3. นำเสนอโครงการต่อคณะทำงานกลั่นกรอง (Pitching & Technical Screening)', months: [3] },
    { step: '4. ประกาศผลอนุมัติโดยคณะกรรมการบริหารกองทุนและจัดทำสัญญารับทุน', months: [4] },
    { step: '5. พัฒนาผลิตภัณฑ์/ขยายตลาดตามแผนงาน และส่งรายงานความก้าวหน้างวดกลาง', months: [5, 6, 7, 8, 9] },
    { step: '6. ตรวจรับผลงานตามตัวชี้วัด (KPI) สรุปรายได้/ผลทดสอบตลาด และปิดโครงการ', months: [10, 11, 12] }
  ],
  tsp_itap: [
    { step: '1. ติดต่อที่ปรึกษาเทคโนโลยี (ITA) ประจำ สวทช. เพื่อวิเคราะห์โจทย์เบื้องต้น (ไม่มีค่าใช้จ่าย)', months: [1] },
    { step: '2. สรรหาผู้เชี่ยวชาญเทคนิคและจัดทำข้อเสนอโครงการพัฒนาเทคโนโลยีร่วมกัน', months: [1, 2] },
    { step: '3. พิจารณาอนุมัติข้อเสนอโครงการและลงนามสัญญาการสนับสนุนกับ iTAP', months: [2, 3] },
    { step: '4. ดำเนินงานวิจัย พัฒนาต้นแบบ (Prototype) และถ่ายทอดเทคโนโลยีร่วมกับผู้เชี่ยวชาญ', months: [3, 4, 5, 6, 7, 8, 9] },
    { step: '5. ทดสอบประสิทธิภาพต้นแบบ สรุปผลลัพธ์โครงการ และตรวจรับผลงาน', months: [9, 10, 11] },
    { step: '6. ยื่นเอกสารค่าใช้จ่ายตามจริงเพื่อเบิกเงินอุดหนุน (สูงสุด 50%) และปิดโครงการ', months: [11, 12] }
  ],
  tsp_rd: [
    { step: '1. จัดทำข้อเสนอโครงการวิจัยและพัฒนา (R&D Proposal) หรือคำขอรับบริการทดสอบมาตรฐาน', months: [1, 2] },
    { step: '2. ยื่นคำขอรับรองโครงการวิจัยต่อคณะกรรมการ สวทช. (RDC) หรือลงทะเบียนเข้าโปรแกรม TSP', months: [2, 3] },
    { step: '3. ตรวจสอบรายละเอียดทางเทคนิค ชี้แจงเพิ่มเติม และพิจารณาอนุมัติรับรองโครงการ', months: [3, 4, 5] },
    { step: '4. ดำเนินกิจกรรมวิจัย/ทดสอบในห้องปฏิบัติการ หรือเข้าร่วมกิจกรรมจับคู่ตลาด Scale X', months: [5, 6, 7, 8, 9, 10] },
    { step: '5. ออกหนังสือรับรองผลทดสอบ/หนังสือรับรองโครงการวิจัย เพื่อใช้สิทธิประโยชน์ทางภาษี', months: [11, 12] }
  ],
  edtech_reactive: [
    { step: '1. ประกาศเปิดรับข้อเสนอโครงการเชิงรับและยื่นคำขอผ่านระบบออนไลน์ (ปิดระบบ 16.30 น.)', months: [1] },
    { step: '2. สำนักงานเลขานุการกองทุนฯ ตรวจสอบความครบถ้วนของเอกสารและหนังสือมอบอำนาจ', months: [1, 2] },
    { step: '3. คณะอนุกรรมการกลั่นกรองพิจารณาข้อเสนอโครงการและชี้แจงรายละเอียด (Pitching)', months: [2, 3] },
    { step: '4. คณะกรรมการบริหารกองทุนฯ อนุมัติ ประกาศผล และจัดทำสัญญารับทุนพร้อมหลักประกัน', months: [3, 4] },
    { step: '5. ดำเนินงานวิจัย/พัฒนาสื่อและเทคโนโลยีดิจิทัลเพื่อการศึกษาตามแผนงวดงาน', months: [4, 5, 6, 7, 8, 9] },
    { step: '6. ทดลองนำไปใช้งานจริงกับกลุ่มผู้เรียน/สถานศึกษา และส่งรายงานความก้าวหน้างวดกลาง', months: [8, 9, 10] },
    { step: '7. ประเมินผลสัมฤทธิ์ทางการศึกษา ส่งมอบผลงาน/ซอร์สโค้ดตามสัญญา และปิดโครงการ', months: [11, 12] }
  ],
  edtech_proactive: [
    { step: '1. เปิดรับข้อเสนอโครงการเชิงรุกผ่านกองทุนฯ เพื่อรวบรวมเสนอขอรับงบสนับสนุนจาก กสทช.', months: [1] },
    { step: '2. คัดกรองและกลั่นกรองโครงการระดับกองทุนฯ (สป.ศธ.) ก่อนส่งคำขอตั้งงบไปยัง กสทช.', months: [2, 3] },
    { step: '3. คณะกรรมการฝั่ง กสทช. พิจารณาให้ความเห็นชอบกรอบโครงการและจัดสรรงบประมาณ', months: [3, 4, 5] },
    { step: '4. ประกาศผลอนุมัติ ลงนามสัญญารับทุน และเริ่มดำเนินงานพัฒนาเทคโนโลยีการศึกษา', months: [5, 6, 7, 8, 9, 10] },
    { step: '5. ทดสอบขยายผลในสถานศึกษาเป้าหมาย ประเมินผลสัมฤทธิ์ และส่งรายงานฉบับสมบูรณ์', months: [10, 11, 12] }
  ],
  dtam_research: [
    { step: '1. เข้าร่วมงานชี้แจงกรอบทุน (Open House) และศึกษากรอบโจทย์วิจัยมุ่งเป้าประจำปี', months: [1] },
    { step: '2. พัฒนาข้อเสนอโครงการวิจัย เตรียมเอกสารจริยธรรมการวิจัย (EC) และออกหนังสือนำส่งต้นสังกัด', months: [1, 2] },
    { step: '3. ยื่นข้อเสนอโครงการตามช่องทางและกำหนดเวลาของสำนักงานบริหารกองทุนฯ', months: [2, 3] },
    { step: '4. ผู้ทรงคุณวุฒิและคณะอนุกรรมการกลั่นกรองพิจารณาข้อเสนอโครงการและปรับแก้ตามข้อเสนอแนะ', months: [3, 4] },
    { step: '5. ประกาศผลอนุมัติ จัดทำสัญญารับทุน และเบิกจ่ายงวดแรก', months: [5] },
    { step: '6. ดำเนินงานวิจัย พัฒนาระบบ/นวัตกรรม เก็บข้อมูล และส่งรายงานความก้าวหน้างวดกลาง', months: [5, 6, 7, 8, 9, 10] },
    { step: '7. สรุปผลวิจัยฉบับสมบูรณ์ ตรวจรับผลงาน และส่งมอบตามเงื่อนไขกองทุนฯ', months: [11, 12] }
  ],
  dtam_project: [
    { step: '1. ประกาศเปิดรับข้อเสนอโครงการสนับสนุนด้านภูมิปัญญาการแพทย์แผนไทยและจัดทำหนังสือนำส่ง', months: [1, 2] },
    { step: '2. สำนักงานบริหารกองทุนฯ ตรวจสอบคุณสมบัติและเสนอคณะอนุกรรมการกลั่นกรองพิจารณา', months: [2, 3] },
    { step: '3. คณะกรรมการบริหารกองทุนฯ อนุมัติงบประมาณและลงนามข้อตกลง/สัญญารับทุน', months: [4] },
    { step: '4. ดำเนินกิจกรรมคุ้มครอง ส่งเสริม หรือพัฒนาระบบฐานข้อมูล/สื่อภูมิปัญญาตามแผนงาน', months: [4, 5, 6, 7, 8, 9, 10] },
    { step: '5. ประเมินผลสัมฤทธิ์โครงการ สรุปรายงานการเงิน และส่งรายงานฉบับสมบูรณ์ปิดโครงการ', months: [11, 12] }
  ],
  depa_inter_innoex: [
    { step: '1. ยื่นใบสมัครพร้อมแผนเดินทาง/แผนจับคู่ธุรกิจผ่าน LINE @depathailand และชำระค่าธรรมเนียม (30/50 บาท)', months: [1] },
    { step: '2. สำนักงานฯ ตรวจสอบคุณสมบัติและพิจารณาคัดเลือกข้อเสนอโครงการ (โควตา 12 ราย)', months: [2] },
    { step: '3. ประกาศผลการพิจารณาทาง www.depa.or.th และเตรียมนัดหมายจับคู่ธุรกิจล่วงหน้า', months: [3, 4] },
    { step: '4. เดินทางเข้าร่วมงานแสดงเทคโนโลยีในต่างประเทศ (เช่น InnoEX 2027 ฮ่องกง 13–16 เม.ย. 70)', months: [5] },
    { step: '5. สรุปรายงานความสำเร็จเชิงรูปธรรมและส่งหลักฐานค่าใช้จ่ายจริงเพื่อเบิกเงินอุดหนุนย้อนหลัง (≤70%)', months: [5, 6] },
    { step: '6. ให้ความร่วมมือติดตามและรายงานผลเจรจาจับคู่ธุรกิจ/ความร่วมมือ/รายได้ ต่อเนื่องหลังจบงาน 1 ปี', months: [6, 7, 8, 9, 10, 11, 12] }
  ],
  nia_global_scaleup: [
    { step: '1. เปิดรับสมัครออนไลน์ประจำปี (สายฮ่องกง ธ.ค. / สายอาเซียน Gateway to ASEAN ธ.ค.–15 ม.ค.)', months: [1, 2] },
    { step: '2. คัดกรองใบสมัครและนำเสนอแผนขยายตลาดต่อคณะกรรมการคัดเลือก (Shortlisted Pitching)', months: [2] },
    { step: '3. ประกาศรายชื่อผู้ผ่านการคัดเลือกและยืนยันสิทธิ์เข้าร่วมกิจกรรม', months: [2, 3] },
    { step: '4. อบรมเตรียมความพร้อมบุกตลาดต่างประเทศ (Market Readiness) และจับคู่พาร์ทเนอร์ล่วงหน้า', months: [3, 4] },
    { step: '5. เดินทางออกบูธนิทรรศการ (ฮ่องกง) หรือเข้าร่วม Roadshow & Roundtable Sessions (6 ประเทศอาเซียน)', months: [4, 5, 6, 7] },
    { step: '6. เบิกจ่ายสิทธิ์สนับสนุนตามเงื่อนไขแต่ละสาย (เช่น ค่าเดินทาง depa สายฮ่องกง / ที่พัก 2 คืนสายอาเซียน)', months: [5, 6, 7, 8] },
    { step: '7. ติดตามผลความร่วมมือทางธุรกิจ ยอดขายต่างประเทศ และสรุปผลโครงการต่อเนื่องหลังจบกิจกรรม', months: [7, 8, 9, 10, 11, 12] }
  ],
  depa_digital_content: [
    { step: '1. สมัครผ่าน LINE @depathailand แนบคลิป Pitching 2 นาที + Pitch Deck (ภาษาอังกฤษ) และชำระค่าธรรมเนียม', months: [1] },
    { step: '2. คัดกรองด่านที่ 1 (Elevator Pitch จากคลิปและสไลด์) และด่านที่ 2 (Investor Pitch แบบ Online Pitching)', months: [2] },
    { step: '3. พิจารณาโดยคณะทำงาน Startup Fund และอนุมัติขั้นสุดท้ายโดยคณะอนุกรรมการส่งเสริมฯ', months: [2, 3] },
    { step: '4. ประกาศผลทาง www.depa.or.th จดจัดตั้งบริษัทจำกัด (กรณียื่นบุคคลธรรมดา S2) และลงนามสัญญา', months: [3, 4] },
    { step: '5. พัฒนาผลงานดิจิทัลคอนเทนต์และส่งเอกสารเบิกจ่ายตามงวด (CM-01, CM-03, CM-04, CM-05 พร้อมใบเสร็จ)', months: [4, 5, 6, 7, 8, 9, 10, 11] },
    { step: '6. ส่งหนังสือขอปิดโครงการ (CM-09/10) และดำเนินการตามเงื่อนไข Exit Plan (คืนเงินอุดหนุนหรือแปลงหุ้น)', months: [12] }
  ],
  scse_taipei_track: [
    { step: '1. ยื่นใบสมัครผ่านช่องทางออนไลน์ของ TDPK / TCA ภายในกำหนดเวลา (SSP ปิด 8 ม.ค. / VIP ปิด 29 ม.ค. 70)', months: [1] },
    { step: '2. คัดกรองคุณสมบัติ ยืนยันรายชื่อผู้เข้าร่วมคณะ และลงทะเบียนนัดหมาย 1-on-1 Matchmaking ล่วงหน้า', months: [2] },
    { step: '3. เตรียมสื่อเดโมผลิตภัณฑ์ / Pitch Deck ภาษาอังกฤษ และจองตั๋วเครื่องบินเดินทางสู่กรุงไทเป', months: [2, 3] },
    { step: '4. เข้าร่วมงาน Smart City Summit & Expo (SCSE) 2027 ณ TaiNEX 2 กรุงไทเป (16–19 มี.ค. 2570)', months: [3, 4] },
    { step: '5. ส่งเอกสารหลักฐานเข้าร่วมกิจกรรมครบตามเงื่อนไขเพื่อรับสิทธิ์ที่พัก/เบิกค่าตั๋วเครื่องบิน', months: [4, 5] },
    { step: '6. ติดตามผลเจรจาจับคู่ธุรกิจ (Follow-up) ร่วมกับพาร์ทเนอร์ต่างประเทศและเครือข่าย TDPK', months: [5, 6, 7, 8, 9, 10, 11, 12] }
  ]
};

const MONTHS_FISCAL = [
  { idx: 10, label: 'ต.ค.' }, { idx: 11, label: 'พ.ย.' }, { idx: 12, label: 'ธ.ค.' },
  { idx: 1, label: 'ม.ค.' }, { idx: 2, label: 'ก.พ.' }, { idx: 3, label: 'มี.ค.' },
  { idx: 4, label: 'เม.ย.' }, { idx: 5, label: 'พ.ค.' }, { idx: 6, label: 'มิ.ย.' },
  { idx: 7, label: 'ก.ค.' }, { idx: 8, label: 'ส.ค.' }, { idx: 9, label: 'ก.ย.' }
];
const MONTHS_CAL = [
  { idx: 1, label: 'ม.ค.' }, { idx: 2, label: 'ก.พ.' }, { idx: 3, label: 'มี.ค.' },
  { idx: 4, label: 'เม.ย.' }, { idx: 5, label: 'พ.ค.' }, { idx: 6, label: 'มิ.ย.' },
  { idx: 7, label: 'ก.ค.' }, { idx: 8, label: 'ส.ค.' }, { idx: 9, label: 'ก.ย.' },
  { idx: 10, label: 'ต.ค.' }, { idx: 11, label: 'พ.ย.' }, { idx: 12, label: 'ธ.ค.' }
];

const THAI_SHORT_MONTHS = ['', 'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const NOW_DATE = new Date();
const NOW_MONTH = NOW_DATE.getMonth() + 1;
const NOW_THAI_YEAR = NOW_DATE.getFullYear() + 543;
const NOW_COL_TITLE = `เดือนปัจจุบัน (${THAI_SHORT_MONTHS[NOW_MONTH]} ${NOW_THAI_YEAR})`;

let currentView = 'map';
let currentAgencyId = 'NIA';
let currentAdhocId = 'EdTech';
let timelineAxis = 'cal';
let masterAxis = 'cal';
let adhocAxis = 'cal';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderMonthHeaderCells(monthsList) {
  return monthsList.map(m => {
    const isNow = m.idx === NOW_MONTH;
    return `<th class="col-month ${isNow ? 'col-now' : ''}" title="${isNow ? esc(NOW_COL_TITLE) : ''}">${m.label}</th>`;
  }).join('');
}

function renderM12Table(m12Key, customSteps) {
  const rows = (Array.isArray(customSteps) && customSteps.length > 0)
    ? customSteps
    : (M12_TEMPLATES[m12Key] || []);
  let html = `<div class="table-scroll"><table class="doc-table"><thead><tr><th class="left" style="width:42%;">กิจกรรม</th>`;
  for (let m = 1; m <= 12; m++) {
    html += `<th style="width:4.8%;">${m}</th>`;
  }
  html += `</tr></thead><tbody>`;
  rows.forEach(r => {
    html += `<tr><td class="left">${esc(r.step)}</td>`;
    for (let m = 1; m <= 12; m++) {
      const active = (r.months || []).includes(m);
      html += `<td class="${active ? 'cell-active' : ''}"></td>`;
    }
    html += `</tr>`;
  });
  html += `</tbody></table></div>`;
  return html;
}

function renderCurrentScheduleBlock(g) {
  if (!Array.isArray(g.currentSchedule) || g.currentSchedule.length === 0) return '';
  return `
    <h4 class="sub-head">Timeline รอบปัจจุบันที่กำลังเปิดรับสมัคร / กำหนดการสำคัญ</h4>
    <div class="table-scroll" style="margin-bottom:16px;">
      <table class="doc-table" style="min-width:680px;">
        <thead>
          <tr>
            <th class="left" style="width:28%;">กำหนดเวลาจริง</th>
            <th class="left" style="width:72%;">ขั้นตอนการดำเนินงานตามประกาศ</th>
          </tr>
        </thead>
        <tbody>
          ${g.currentSchedule.map((cs, csIdx) => `
            <tr style="${csIdx === 0 ? 'background:var(--peach-soft);' : ''}">
              <td class="left"><strong>${esc(cs.period)}</strong></td>
              <td class="left">${esc(cs.activity)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function switchMainView(view, skipScroll = false) {
  currentView = view;
  document.getElementById('tabBtnMap').classList.toggle('active', view === 'map');
  document.getElementById('tabBtnTimeline').classList.toggle('active', view === 'timeline');
  document.getElementById('tabBtnGrants').classList.toggle('active', view === 'grants');
  document.getElementById('tabBtnAdhoc').classList.toggle('active', view === 'adhoc');
  document.getElementById('viewMap').classList.toggle('active', view === 'map');
  document.getElementById('viewMasterTimeline').classList.toggle('active', view === 'timeline');
  document.getElementById('viewGrants').classList.toggle('active', view === 'grants');
  document.getElementById('viewAdhoc').classList.toggle('active', view === 'adhoc');
  document.getElementById('agencySubBar').classList.toggle('visible', view === 'grants');
  document.getElementById('adhocSubBar').classList.toggle('visible', view === 'adhoc');

  if (view === 'timeline') {
    populateMasterAgencyFilter();
    renderMasterTimeline();
  } else if (view === 'grants') {
    renderAgencyButtons();
    renderCurrentAgency();
  } else if (view === 'adhoc') {
    renderAdhocButtons();
    renderCurrentAdhocAgency();
  }
  if (!skipScroll) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function openAgencyFromMap(agencyId) {
  currentAgencyId = agencyId;
  switchMainView('grants');
}

function openGrantFromMaster(agencyId, code) {
  currentAgencyId = agencyId;
  switchMainView('grants', true);
  setTimeout(() => { scrollToGrant(code); }, 60);
}

function openAdhocGrantFromMaster(adhocId, code) {
  currentAdhocId = adhocId;
  switchMainView('adhoc', true);
  setTimeout(() => { scrollToGrant(code); }, 60);
}

function scrollToGrant(code) {
  const el = document.getElementById('grant-' + code);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// =========================================================================
// TAB 2: MASTER TIMELINE RENDERER
// =========================================================================
function setMasterAxis(axis) {
  masterAxis = axis;
  document.getElementById('masterAxisFiscal').classList.toggle('active', axis === 'fiscal');
  document.getElementById('masterAxisCal').classList.toggle('active', axis === 'cal');
  renderMasterTimeline();
}

function populateMasterAgencyFilter() {
  const sel = document.getElementById('masterFilterAgency');
  if (!sel) return;
  const prev = sel.value || 'ALL';
  let opts = '<option value="ALL">ทุกหน่วยงานทั้งหมด</option>';
  AGENCIES_DATA.filter(a => a.ready).forEach(ag => {
    opts += `<option value="${esc(ag.id)}">${esc(ag.shortName)} — ${esc(ag.fullName)}</option>`;
  });
  sel.innerHTML = opts;
  if ([...sel.options].some(o => o.value === prev)) sel.value = prev;
}

function renderMasterTimeline() {
  const wrap = document.getElementById('masterTimelineTableWrap');
  if (!wrap) return;
  if (AGENCIES_DATA.length === 0) {
    wrap.innerHTML = `<div class="pending-box">ไม่พบไฟล์ข้อมูลหน่วยงาน (กรุณาตรวจสอบว่าวางไฟล์ data-*.js ครบในโฟลเดอร์เดียวกันแล้ว)</div>`;
    return;
  }

  const filterAg = document.getElementById('masterFilterAgency').value;
  const filterReady = document.getElementById('masterFilterReady').value;
  const monthsList = masterAxis === 'fiscal' ? MONTHS_FISCAL : MONTHS_CAL;
  const agencies = AGENCIES_DATA.filter(ag => ag.ready && (filterAg === 'ALL' || ag.id === filterAg));
  let hasAnyRow = false;

  let html = `
    <div class="table-scroll">
      <table class="doc-table">
        <thead>
          <tr>
            <th class="left" style="width:27%; min-width:260px;">โครงการทุนย่อย (คลิกเพื่อดูเกณฑ์เชิงลึก)</th>
            <th style="width:74px; min-width:74px;">ความพร้อม</th>
            ${renderMonthHeaderCells(monthsList)}
            <th class="left" style="width:23%; min-width:230px;">กรอบเวลาอ้างอิงจากประกาศ</th>
          </tr>
        </thead>
        <tbody>
  `;

  agencies.forEach(ag => {
    const matchedGrants = (ag.grants || []).filter(g => filterReady === 'ALL' || g.readinessType === filterReady);
    if (matchedGrants.length === 0) return;
    hasAnyRow = true;

    html += `
      <tr class="agency-group-row">
        <td colspan="15">${esc(ag.fullName)} <span style="font-weight:400; font-size:13px; color:#3b5278;">(${esc(ag.upstream)})</span></td>
      </tr>
    `;

    matchedGrants.forEach(g => {
      const dotClass = g.readinessType === 'green' ? 'dot-green' : (g.readinessType === 'amber' ? 'dot-amber' : 'dot-red');
      const dotHtml = `<span class="status-dot ${dotClass}" title="${esc(g.readinessLabel)}" aria-label="${esc(g.readinessLabel)}"></span>`;

      html += `
        <tr>
          <td class="left">
            <button type="button" class="table-jump-btn" onclick="openGrantFromMaster('${esc(ag.id)}', '${esc(g.code)}')">
              [${esc(ag.shortName)}] ${esc(g.name)}
            </button>
          </td>
          <td>${dotHtml}</td>
          ${monthsList.map(m => {
            if (g.yearRound) return `<td class="cell-year-round">ตลอดปี</td>`;
            const isOpen = (g.openMonths || []).includes(m.idx);
            return `<td class="${isOpen ? 'cell-active' : ''}">${isOpen ? 'เปิดรับ' : ''}</td>`;
          }).join('')}
          <td class="left" style="font-size:13px; color:var(--ink-sec); line-height:1.45;">${esc(g.roundNote)}</td>
        </tr>
      `;
    });
  });

  if (!hasAnyRow) {
    html += `<tr><td colspan="15" style="padding:28px; color:var(--muted);">ไม่พบโครงการทุนที่ตรงกับตัวกรองที่เลือก</td></tr>`;
  }

  html += `</tbody></table></div>`;
  wrap.innerHTML = html;
}

// =========================================================================
// TAB 3: MAIN FOCUS AGENCIES RENDERER
// =========================================================================
function renderAgencyButtons() {
  const wrap = document.getElementById('agencyButtonsContainer');
  if (!wrap) return;
  let html = '<span class="agency-bar-label">เลือกหน่วยงาน:</span>';
  AGENCIES_DATA.forEach(ag => {
    const isActive = ag.id === currentAgencyId ? 'active' : '';
    html += `<button type="button" class="agency-pill ${isActive}" onclick="selectAgency('${esc(ag.id)}')">${esc(ag.shortName)}</button>`;
  });
  wrap.innerHTML = html;
}

function selectAgency(agencyId) {
  currentAgencyId = agencyId;
  renderAgencyButtons();
  renderCurrentAgency();
}

function setAxis(axis) {
  timelineAxis = axis;
  renderCurrentAgency();
}

function renderCurrentAgency() {
  const container = document.getElementById('agencyContentContainer');
  if (!container) return;
  const ag = AGENCIES_DATA.find(x => x.id === currentAgencyId) || AGENCIES_DATA[0];
  if (!ag) {
    container.innerHTML = `<div class="pending-box">ไม่พบข้อมูลหน่วยงาน กรุณาตรวจสอบไฟล์ data-*.js</div>`;
    return;
  }

  let html = `
    <div class="agency-banner">
      <div>
        <h2>${esc(ag.fullName)}</h2>
        <p>สรุปปฏิทินเปิดรับสมัคร คุณสมบัติกลาง และรายละเอียดเชิงลึกของแต่ละทุนย่อย</p>
      </div>
      <div class="upstream-chip">${esc(ag.upstream)}</div>
    </div>
  `;

  if (!ag.ready) {
    html += `
      <div class="pending-box">
        <h3 style="margin:0 0 8px; color:var(--navy);">เตรียมบรรจุข้อมูลของ ${esc(ag.shortName)}</h3>
        <p style="margin:0;">โครงสร้างปุ่มและหน้าเพจของ <strong>${esc(ag.fullName)}</strong> พร้อมรองรับแล้ว</p>
      </div>
    `;
    container.innerHTML = html;
    return;
  }

  const monthsList = timelineAxis === 'fiscal' ? MONTHS_FISCAL : MONTHS_CAL;

  html += `
    <div class="card">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px;">
        <div>
          <h3 class="section-heading">ส่วนที่ 1: Timeline ช่วงเวลาที่เปิดรับสมัครของ ${esc(ag.shortName)} (คาดการณ์รายปี)</h3>
          <p class="section-sub" style="margin-bottom:0;">แสดงเฉพาะช่วงเปิดรับยื่นข้อเสนอถึงวันปิดรับสมัคร อ้างอิงจากสถิติประกาศย้อนหลังและปีงบประมาณล่าสุด</p>
        </div>
        <div class="axis-toggle">
          <button type="button" class="axis-btn ${timelineAxis === 'cal' ? 'active' : ''}" onclick="setAxis('cal')">ปีปฏิทิน (ม.ค. – ธ.ค.)</button>
          <button type="button" class="axis-btn ${timelineAxis === 'fiscal' ? 'active' : ''}" onclick="setAxis('fiscal')">ปีงบประมาณ (ต.ค. – ก.ย.)</button>
        </div>
      </div>

      <div class="legend-bar" aria-label="คำอธิบายสัญลักษณ์ความพร้อม">
        <span class="legend-title">สัญลักษณ์ความพร้อม:</span>
        <span class="legend-item"><span class="status-dot dot-green"></span> ยื่นได้ในนามบริษัทเดิมทันที</span>
        <span class="legend-item"><span class="status-dot dot-amber"></span> ต้องใช้เงื่อนไขเสริม (เช่น เปิดบริษัทใหม่ / Digital Provider)</span>
        <span class="legend-item"><span class="status-dot dot-red"></span> รอผลิตภัณฑ์สมบูรณ์พร้อมขาย (TRL 7–9 / มียอดขายแล้ว)</span>
      </div>

      <div class="table-scroll">
        <table class="doc-table">
          <thead>
            <tr>
              <th class="left" style="width:27%; min-width:250px;">โครงการทุนย่อย</th>
              <th style="width:74px; min-width:74px;">ความพร้อม</th>
              ${renderMonthHeaderCells(monthsList)}
              <th class="left" style="width:23%; min-width:230px;">กรอบเวลาอ้างอิงจากประกาศ</th>
            </tr>
          </thead>
          <tbody>
            ${ag.grants.map(g => {
              const dotClass = g.readinessType === 'green' ? 'dot-green' : (g.readinessType === 'amber' ? 'dot-amber' : 'dot-red');
              const dotHtml = `<span class="status-dot ${dotClass}" title="${esc(g.readinessLabel)}" aria-label="${esc(g.readinessLabel)}"></span>`;
              return `
                <tr>
                  <td class="left">
                    <button type="button" class="table-jump-btn" onclick="scrollToGrant('${esc(g.code)}')">${esc(g.name)}</button>
                  </td>
                  <td>${dotHtml}</td>
                  ${monthsList.map(m => {
                    if (g.yearRound) return `<td class="cell-year-round">ตลอดปี</td>`;
                    const isOpen = (g.openMonths || []).includes(m.idx);
                    return `<td class="${isOpen ? 'cell-active' : ''}">${isOpen ? 'เปิดรับ' : ''}</td>`;
                  }).join('')}
                  <td class="left" style="font-size:13px; color:var(--ink-sec); line-height:1.45;">${esc(g.roundNote)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3 class="section-heading">ส่วนที่ 2: ข้อมูลพื้นฐานและคุณสมบัติกลางของผู้ขอรับทุน (${esc(ag.shortName)})</h3>
      <p class="section-sub">หลักเกณฑ์พื้นฐานที่ใช้ร่วมกันสำหรับทุกกลไกทุนภายใต้ ${esc(ag.fullName)}</p>
      <ul class="info-list">
        ${(ag.baseInfo || []).map(item => `<li>${item}</li>`).join('')}
      </ul>
      ${Array.isArray(ag.operationalGuide) && ag.operationalGuide.length > 0 ? `
        <h4 class="sub-head" style="margin-top:22px;">รายละเอียดขั้นตอนการสมัคร กระบวนการพิจารณา การเบิกจ่าย และเงื่อนไข Exit Plan (${esc(ag.shortName)})</h4>
        <div class="guide-grid">
          ${ag.operationalGuide.map(box => `
            <div class="guide-box">
              <h4>${esc(box.title)}</h4>
              ${box.ordered
                ? `<ol>${box.items.map(it => `<li>${it}</li>`).join('')}</ol>`
                : `<ul>${box.items.map(it => `<li>${it}</li>`).join('')}</ul>`
              }
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>

    <div class="card" style="background:transparent; border:none; box-shadow:none; padding:0;">
      <h3 class="section-heading">ส่วนที่ 3: ข้อมูลเฉพาะของแต่ละทุนย่อย (${esc(ag.shortName)})</h3>
      <p class="section-sub">คลิกชื่อทุนในแถบด้านล่างเพื่อข้ามไปยังรายละเอียดของแต่ละโครงการ</p>

      <div class="jump-bar">
        ${ag.grants.map(g => `
          <button type="button" class="jump-link" onclick="scrollToGrant('${esc(g.code)}')">${esc(g.name)}</button>
        `).join('')}
      </div>

      ${ag.grants.map(g => {
        const badgeClass = g.readinessType === 'green' ? 'ready-green' : (g.readinessType === 'amber' ? 'ready-amber' : 'ready-red');
        return `
          <article id="grant-${esc(g.code)}" class="grant-card">
            <div class="grant-card-head">
              <h3>${esc(g.name)}</h3>
              <span class="readiness-badge ${badgeClass}">${esc(g.readinessLabel)}</span>
            </div>
            <div class="grant-card-body">
              <h4 class="sub-head">สรุปข้อมูลพื้นฐานของทุน</h4>
              <div class="summary-grid">
                <div class="summary-item"><strong>1) ประเภททุน</strong>${esc(g.summary.type)}</div>
                <div class="summary-item"><strong>2) สัดส่วนและวงเงินสนับสนุน</strong>${esc(g.summary.funding)}</div>
                <div class="summary-item"><strong>3) ระยะเวลาดำเนินโครงการ</strong>${esc(g.summary.duration)}</div>
                <div class="summary-item"><strong>4) คุณสมบัติผู้สมัคร</strong>${esc(g.summary.eligibility)}</div>
                <div class="summary-item"><strong>5) หมวดค่าใช้จ่ายที่สนับสนุน</strong>${esc(g.summary.expenses)}</div>
                <div class="summary-item"><strong>6) เงื่อนไขผูกพันหลังจบโครงการ / การคืนเงิน</strong>${esc(g.summary.obligation)}</div>
              </div>

              ${renderCurrentScheduleBlock(g)}

              <h4 class="sub-head">Timeline การขอรับทุนและการดำเนินโครงการ (ลำดับเดือนที่ 1 – 12)</h4>
              <p style="margin:0 0 10px; font-size:14px; color:var(--ink-sec);"><strong>ช่วงเปิดรับสมัครอ้างอิง:</strong> ${esc(g.roundNote)}</p>
              ${renderM12Table(g.m12Key, g.m12Steps)}

              <h4 class="sub-head">สิ่งที่ต้องเตรียม</h4>
              <ul class="info-list">
                ${(g.prepItems || []).map(x => `<li>${esc(x)}</li>`).join('')}
              </ul>

              <h4 class="sub-head">KPI ที่ใช้ในการวัด</h4>
              <ul class="info-list">
                ${(g.kpis || []).map(x => `<li>${esc(x)}</li>`).join('')}
              </ul>

              <h4 class="sub-head">การวิเคราะห์ข้อจำกัดและแนวทางแก้ไข (อ้างอิงบริบท Software House ปี 2563: กลุ่ม PoC และกลุ่มที่มี Prototype)</h4>
              <div class="limitation-box">
                <ul>
                  ${(g.limitations || []).map(x => `<li>${x}</li>`).join('')}
                </ul>
              </div>

              <h4 class="sub-head">แหล่งข้อมูลอ้างอิงทางการ</h4>
              <ul class="ref-list">
                ${(g.refs || []).map(r => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}</a></li>`).join('')}
              </ul>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;

  container.innerHTML = html;
}

// =========================================================================
// TAB 4: ADHOC / SPECIALIZED GRANTS RENDERER
// =========================================================================
function renderAdhocButtons() {
  const wrap = document.getElementById('adhocButtonsContainer');
  if (!wrap) return;
  let html = '<span class="agency-bar-label">เลือกกองทุนเฉพาะกิจ (นอกกลุ่มหลัก):</span>';
  ADHOC_AGENCIES_DATA.forEach(ag => {
    const isActive = ag.id === currentAdhocId ? 'active' : '';
    html += `<button type="button" class="agency-pill ${isActive}" onclick="selectAdhocAgency('${esc(ag.id)}')">${esc(ag.shortName)}</button>`;
  });
  wrap.innerHTML = html;
}

function selectAdhocAgency(id) {
  currentAdhocId = id;
  renderAdhocButtons();
  renderCurrentAdhocAgency();
}

function setAdhocAxis(axis) {
  adhocAxis = axis;
  renderCurrentAdhocAgency();
}

function renderCurrentAdhocAgency() {
  const container = document.getElementById('adhocContentContainer');
  if (!container) return;
  const ag = ADHOC_AGENCIES_DATA.find(x => x.id === currentAdhocId) || ADHOC_AGENCIES_DATA[0];
  if (!ag) {
    container.innerHTML = `<div class="pending-box">ไม่พบข้อมูลทุนเฉพาะกิจ กรุณาตรวจสอบไฟล์ data-adhoc.js</div>`;
    return;
  }
  const monthsList = adhocAxis === 'fiscal' ? MONTHS_FISCAL : MONTHS_CAL;
  const hasHistory = Array.isArray(ag.historyRows) && ag.historyRows.length > 0;

  let html = `
    <div class="agency-banner" style="background: linear-gradient(135deg, #3b2d54 0%, #1F3864 100%);">
      <div>
        <h2>${esc(ag.fullName)}</h2>
        <p>หมวดทุนเฉพาะกิจนอกกลุ่มโฟกัสหลัก — รวบรวมปฏิทินจังหวะดักยื่นเชิงรุกและรายละเอียดเกณฑ์ทุนครบทุกส่วน</p>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
        <span class="upstream-chip">${esc(ag.upstream)}</span>
        ${ag.officialSite ? `<a href="${esc(ag.officialSite)}" target="_blank" rel="noopener" style="background:#ffffff; color:var(--navy); font-weight:700; font-size:13px; padding:6px 14px; border-radius:999px;">เว็บไซต์ทางการ ↗</a>` : ''}
      </div>
    </div>

    <div class="card">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px;">
        <div>
          <h3 class="section-heading">ส่วนที่ 1: ปฏิทินคาดการณ์ช่วงเปิดรับสมัคร${hasHistory ? ' &amp; สถิติย้อนหลัง' : ''}</h3>
          <p class="section-sub" style="margin-bottom:0;">แยกแสดงระหว่าง "ช่วงเปิดรับรอบหลักประจำปี" (ที่ควรวางแผนดักเชิงรุก) กับ "รอบเสริมเก็บตก" (ถ้ามี)</p>
        </div>
        <div class="axis-toggle">
          <button type="button" class="axis-btn ${adhocAxis === 'cal' ? 'active' : ''}" onclick="setAdhocAxis('cal')">ปีปฏิทิน (ม.ค. – ธ.ค.)</button>
          <button type="button" class="axis-btn ${adhocAxis === 'fiscal' ? 'active' : ''}" onclick="setAdhocAxis('fiscal')">ปีงบประมาณ (ต.ค. – ก.ย.)</button>
        </div>
      </div>

      <div class="legend-bar" aria-label="คำอธิบายสัญลักษณ์ตารางทุนเฉพาะกิจ">
        <span class="legend-title">คำอธิบายสัญลักษณ์:</span>
        <span class="legend-item"><span class="status-dot dot-green"></span> ยื่นได้ทันที</span>
        <span class="legend-item"><span class="status-dot dot-amber"></span> มีเงื่อนไขเชิงกลยุทธ์ (เช่น จับคู่พาร์ทเนอร์ / ระวัง IP / เงื่อนไขค่าเดินทาง)</span>
        <span class="legend-item"><span style="display:inline-block; width:18px; height:14px; background:var(--peach); border:1px solid var(--border); border-radius:3px;"></span> <strong>เปิดรับ</strong> = รอบหลักประจำปี</span>
        <span class="legend-item"><span style="display:inline-block; width:18px; height:14px; background:#fff8e6; border:1px dashed #b57b00; border-radius:3px;"></span> <strong>รอบเสริม*</strong> = รอบเก็บตกงบเหลือ (ไม่แน่นอน)</span>
      </div>

      <div class="table-scroll" style="${hasHistory ? 'margin-bottom:20px;' : ''}">
        <table class="doc-table">
          <thead>
            <tr>
              <th class="left" style="width:27%; min-width:250px;">ประเภททุนย่อย (คลิกเพื่อดูรายละเอียด)</th>
              <th style="width:74px; min-width:74px;">ความพร้อม</th>
              ${renderMonthHeaderCells(monthsList)}
              <th class="left" style="width:23%; min-width:230px;">จังหวะเปิดรับอ้างอิง</th>
            </tr>
          </thead>
          <tbody>
            ${ag.grants.map(g => {
              const dotClass = g.readinessType === 'green' ? 'dot-green' : (g.readinessType === 'amber' ? 'dot-amber' : 'dot-red');
              const dotHtml = `<span class="status-dot ${dotClass}" title="${esc(g.readinessLabel)}" aria-label="${esc(g.readinessLabel)}"></span>`;
              return `
                <tr>
                  <td class="left">
                    <button type="button" class="table-jump-btn" onclick="scrollToGrant('${esc(g.code)}')">${esc(g.name)}</button>
                  </td>
                  <td>${dotHtml}</td>
                  ${monthsList.map(m => {
                    if (g.yearRound) return `<td class="cell-year-round">ตลอดปี</td>`;
                    const isMain = (g.openMonths || []).includes(m.idx);
                    const isExtra = (g.extraMonths || []).includes(m.idx);
                    if (isMain) return `<td class="cell-active">เปิดรับ</td>`;
                    if (isExtra) return `<td class="cell-adhoc-extra">รอบเสริม*</td>`;
                    return `<td></td>`;
                  }).join('')}
                  <td class="left" style="font-size:13px; color:var(--ink-sec); line-height:1.45;">${esc(g.roundNote)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>

      ${hasHistory ? `
        <h4 class="sub-head" style="margin-top:6px;">${esc(ag.historyTitle || 'บันทึกสถิติการเปิดรับสมัครย้อนหลังและกรอบเวลาเพื่อใช้วางแผนล่วงหน้า')}</h4>
        <div class="table-scroll">
          <table class="doc-table" style="min-width:860px;">
            <thead>
              <tr>
                ${(ag.historyHeaders || []).map(h => `<th class="left" style="width:${esc(h.width)};">${esc(h.label)}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${ag.historyRows.map((cells, idx, arr) => `
                <tr style="${idx === arr.length - 1 ? 'background:#eef4ff; font-weight:600;' : ''}">
                  ${cells.map((c, cIdx) => cIdx === 0
                    ? `<td class="left"><strong>${esc(c)}</strong></td>`
                    : `<td class="left">${esc(c)}</td>`
                  ).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : ''}
    </div>

    <div class="card">
      <h3 class="section-heading">ส่วนที่ 2: ข้อมูลพื้นฐาน คุณสมบัติกลาง และเงื่อนไขสำคัญ (${esc(ag.shortName)})</h3>
      <p class="section-sub">หลักเกณฑ์พื้นฐานและข้อกำหนดสำคัญที่ใช้ร่วมกันภายใต้ ${esc(ag.fullName)}</p>
      <ul class="info-list">
        ${(ag.baseInfo || []).map(item => `<li>${item}</li>`).join('')}
      </ul>
    </div>

    <div class="card" style="background:transparent; border:none; box-shadow:none; padding:0;">
      <h3 class="section-heading">ส่วนที่ 3: ข้อมูลเฉพาะของแต่ละประเภททุนย่อย (${esc(ag.shortName)})</h3>
      <p class="section-sub">รายละเอียดครบทั้ง 6 หัวข้อสรุป ตารางขั้นตอนเดือนที่ 1–12 สิ่งที่ต้องเตรียม KPI และกลยุทธ์เข้าทำเชิงรุก</p>

      <div class="jump-bar">
        ${ag.grants.map(g => `
          <button type="button" class="jump-link" onclick="scrollToGrant('${esc(g.code)}')">${esc(g.name)}</button>
        `).join('')}
      </div>

      ${ag.grants.map(g => {
        const badgeClass = g.readinessType === 'green' ? 'ready-green' : (g.readinessType === 'amber' ? 'ready-amber' : 'ready-red');
        return `
          <article id="grant-${esc(g.code)}" class="grant-card">
            <div class="grant-card-head">
              <h3>${esc(g.name)}</h3>
              <span class="readiness-badge ${badgeClass}">${esc(g.readinessLabel)}</span>
            </div>
            <div class="grant-card-body">
              <h4 class="sub-head">สรุปข้อมูลพื้นฐานของทุน</h4>
              <div class="summary-grid">
                <div class="summary-item"><strong>1) ประเภททุน</strong>${esc(g.summary.type)}</div>
                <div class="summary-item"><strong>2) สัดส่วนและวงเงินสนับสนุน</strong>${esc(g.summary.funding)}</div>
                <div class="summary-item"><strong>3) ระยะเวลาดำเนินโครงการ</strong>${esc(g.summary.duration)}</div>
                <div class="summary-item"><strong>4) คุณสมบัติผู้สมัคร</strong>${esc(g.summary.eligibility)}</div>
                <div class="summary-item"><strong>5) หมวดค่าใช้จ่ายที่สนับสนุน</strong>${esc(g.summary.expenses)}</div>
                <div class="summary-item"><strong>6) เงื่อนไขผูกพัน / กรรมสิทธิ์ IP</strong>${esc(g.summary.obligation)}</div>
              </div>

              ${renderCurrentScheduleBlock(g)}

              <h4 class="sub-head">Timeline การขอรับทุนและการดำเนินโครงการ (ลำดับเดือนที่ 1 – 12)</h4>
              <p style="margin:0 0 10px; font-size:14px; color:var(--ink-sec);"><strong>ช่วงเปิดรับสมัครอ้างอิง:</strong> ${esc(g.roundNote)}</p>
              ${renderM12Table(g.m12Key, g.m12Steps)}

              <h4 class="sub-head">สิ่งที่ต้องเตรียม</h4>
              <ul class="info-list">
                ${(g.prepItems || []).map(x => `<li>${esc(x)}</li>`).join('')}
              </ul>

              <h4 class="sub-head">KPI ที่ใช้ในการวัด</h4>
              <ul class="info-list">
                ${(g.kpis || []).map(x => `<li>${esc(x)}</li>`).join('')}
              </ul>

              <h4 class="sub-head">การวิเคราะห์ข้อจำกัดและแนวทางเข้าทำเชิงรุก (อ้างอิงบริบท Software House ปี 2563)</h4>
              <div class="limitation-box">
                <ul>
                  ${(g.limitations || []).map(x => `<li>${x}</li>`).join('')}
                </ul>
              </div>

              <h4 class="sub-head">แหล่งข้อมูลอ้างอิงทางการ</h4>
              <ul class="ref-list">
                ${(g.refs || []).map(r => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}</a></li>`).join('')}
              </ul>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;

  container.innerHTML = html;
}

// =========================================================================
// READ-ONLY GOOGLE SHEETS SYNC & ADMIN PIN ('000')
// =========================================================================
const DEFAULT_SHEET_READ_URL = '';
const SHEET_URL_STORAGE_KEY = 'grant_db_readonly_sheet_url_v1';

function getReadOnlyGasCode() {
  return `const SPREADSHEET_ID = '17cpFkOi2Z0iXL7_FT5WWlQgMqb3LujzuLjDE2_jvpCs';

function doGet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sh = ss.getSheetByName('1_TopDown_Grants');
  if (!sh || sh.getLastRow() < 2) {
    return ContentService.createTextOutput(JSON.stringify({ ok: true, grants: [] }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  const rows = sh.getDataRange().getValues();
  const headers = rows[0];
  const grants = rows.slice(1)
    .filter(r => r.some(c => String(c).trim() !== ''))
    .map(r => {
      const obj = {};
      headers.forEach((h, i) => { obj[h] = r[i]; });
      return obj;
    });
  return ContentService.createTextOutput(JSON.stringify({ ok: true, grants: grants }))
    .setMimeType(ContentService.MimeType.JSON);
}`;
}

function togglePinBox() {
  const box = document.getElementById('pinBox');
  const inp = document.getElementById('sheetPinInput');
  if (!box || !inp) return;
  const willOpen = !box.classList.contains('open');
  box.classList.toggle('open', willOpen);
  inp.value = '';
  inp.classList.remove('pin-error');
  if (willOpen) {
    setTimeout(() => inp.focus(), 30);
  }
}

function closePinBox() {
  const box = document.getElementById('pinBox');
  const inp = document.getElementById('sheetPinInput');
  if (box) box.classList.remove('open');
  if (inp) {
    inp.value = '';
    inp.classList.remove('pin-error');
  }
}

function handlePinInput(inp) {
  inp.classList.remove('pin-error');
  const val = String(inp.value || '').trim();
  if (val.length < 3) return;
  if (val === '000') {
    closePinBox();
    document.getElementById('pinTriggerBtn').style.display = 'none';
    document.getElementById('sheetUnlockedGroup').classList.add('unlocked');
  } else {
    inp.classList.add('pin-error');
    setTimeout(() => {
      inp.value = '';
      inp.classList.remove('pin-error');
    }, 350);
  }
}

function lockSheetMenu() {
  document.getElementById('sheetUnlockedGroup').classList.remove('unlocked');
  document.getElementById('pinTriggerBtn').style.display = 'inline-flex';
  closePinBox();
}

function openSheetModal() {
  let saved = DEFAULT_SHEET_READ_URL;
  try { saved = localStorage.getItem(SHEET_URL_STORAGE_KEY) || DEFAULT_SHEET_READ_URL; } catch (e) {}
  document.getElementById('sheetReadUrlInput').value = saved;
  document.getElementById('gasReadSnippet').textContent = getReadOnlyGasCode();
  document.getElementById('sheetModal').classList.add('open');
}

function closeSheetModal() {
  document.getElementById('sheetModal').classList.remove('open');
}

function copyGasReadCode() {
  const txt = document.getElementById('gasReadSnippet').textContent;
  navigator.clipboard.writeText(txt).then(() => {
    document.getElementById('sheetSyncMsg').textContent = 'คัดลอกโค้ด Apps Script เรียบร้อยแล้ว';
  }).catch(() => {});
}

function parseThaiMonths(str) {
  const map = { 'ม.ค.':1,'ก.พ.':2,'มี.ค.':3,'เม.ย.':4,'พ.ค.':5,'มิ.ย.':6,'ก.ค.':7,'ส.ค.':8,'ก.ย.':9,'ต.ค.':10,'พ.ย.':11,'ธ.ค.':12 };
  const s = String(str || '');
  if (s.includes('ตลอดปี')) return { yearRound: true, months: [1,2,3,4,5,6,7,8,9,10,11,12] };
  const found = [];
  Object.keys(map).forEach(k => { if (s.includes(k)) found.push(map[k]); });
  return { yearRound: false, months: found };
}

async function saveAndPullSheet(silent = false) {
  const inputEl = document.getElementById('sheetReadUrlInput');
  const msgEl = document.getElementById('sheetSyncMsg');
  let url = inputEl ? inputEl.value.trim() : DEFAULT_SHEET_READ_URL;
  if (!url) {
    try { url = localStorage.getItem(SHEET_URL_STORAGE_KEY) || ''; } catch (e) {}
  }
  if (!url) {
    if (!silent && msgEl) msgEl.textContent = 'กรุณาวางลิงก์ Web App URL ก่อนกดดึงข้อมูล';
    return;
  }
  try { localStorage.setItem(SHEET_URL_STORAGE_KEY, url); } catch (e) {}
  if (!silent && msgEl) msgEl.textContent = 'กำลังดึงข้อมูลจาก Google Sheets...';

  try {
    const res = await fetch(url);
    const json = await res.json();
    if (json && json.ok && Array.isArray(json.grants)) {
      let addedCount = 0;
      json.grants.forEach((row, idx) => {
        const agName = String(row.Agency || '').trim();
        const gName = String(row.Grant_Name || '').trim();
        if (!agName || !gName) return;

        let ag = AGENCIES_DATA.find(a => a.id.toLowerCase() === agName.toLowerCase());
        if (!ag) {
          ag = {
            id: agName,
            shortName: agName,
            fullName: agName,
            upstream: 'ต้นน้ำ: ' + (row.Ministry_Source || 'ข้อมูลเพิ่มเติมจาก Google Sheets'),
            ready: true,
            baseInfo: ['ข้อมูลโครงการที่ดึงเพิ่มเติมจากไฟล์ Google Sheets (แท็บ 1_TopDown_Grants)'],
            grants: []
          };
          AGENCIES_DATA.push(ag);
        }
        const exists = ag.grants.some(g => g.name.includes(gName) || (row.Grant_ID && g.code === row.Grant_ID));
        if (!exists) {
          const mInfo = parseThaiMonths(row.Open_Months);
          ag.grants.push({
            code: row.Grant_ID || ('SH-' + (idx + 1)),
            name: gName,
            readinessType: 'amber',
            readinessLabel: '🟡 ข้อมูลเพิ่มเติมจาก Google Sheets (ตรวจสอบเกณฑ์เฉพาะรอบประกาศ)',
            openMonths: mInfo.months,
            yearRound: mInfo.yearRound,
            roundNote: (row.Rounds_Per_Year ? row.Rounds_Per_Year + ' | ' : '') + (row.Open_Months || 'ตามประกาศ'),
            summary: {
              type: row.Platform_Category || '-',
              funding: (row.Max_Funding || '-') + (row.CoPay_Condition ? ' (' + row.CoPay_Condition + ')' : ''),
              duration: 'ตามกรอบประกาศของโครงการ',
              eligibility: row.Key_Requirements || 'ตามเกณฑ์ของหน่วยงาน',
              expenses: 'ตามหมวดค่าใช้จ่ายในประกาศทางการ',
              obligation: row.CoPay_Condition || 'ตรวจสอบเงื่อนไขในประกาศทางการ'
            },
            m12Key: 'nia_mandatory_std',
            prepItems: [row.Key_Requirements || 'เอกสารนิติบุคคลและข้อเสนอโครงการตามแบบฟอร์มหน่วยงาน'],
            kpis: [row.Target_Focus || 'ผลลัพธ์ตามตัวชี้วัดของโครงการ'],
            limitations: ['ข้อมูลนำเข้าเพิ่มเติมจาก Google Sheets — ตรวจสอบระดับความพร้อม (PoC / Prototype) และอายุนิติบุคคลเทียบกับประกาศรอบล่าสุด'],
            refs: (row.Official_URL && /^https?:\/\//i.test(row.Official_URL))
              ? [{ label: 'หน้าประกาศอ้างอิงจากชีต', url: row.Official_URL }]
              : []
          });
          addedCount++;
        }
      });
      renderAgencyButtons();
      populateMasterAgencyFilter();
      if (currentView === 'timeline') renderMasterTimeline();
      if (currentView === 'grants') renderCurrentAgency();
      if (!silent && msgEl) {
        msgEl.textContent = addedCount > 0
          ? `ดึงข้อมูลสำเร็จ เพิ่มรายการทุนใหม่จากชีต ${addedCount} รายการแล้ว`
          : 'เชื่อมต่อชีตสำเร็จ (ข้อมูลในหน้าเว็บเป็นชุดล่าสุดครบถ้วนแล้ว)';
      }
    }
  } catch (err) {
    if (!silent && msgEl) msgEl.textContent = 'ไม่สามารถเชื่อมต่อลิงก์ได้ กรุณาตรวจสอบสิทธิ์ Anyone ของ Web App URL';
  }
}

// Initial boot
renderAgencyButtons();
renderAdhocButtons();
if (DEFAULT_SHEET_READ_URL) {
  saveAndPullSheet(true);
}

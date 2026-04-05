const month = (m: number) =>
  m === 0 ? 'มกราคม' :
  m === 1 ? 'กุมภาพันธ์' :
  m === 2 ? 'มีนาคม' :
  m === 3 ? 'เมษายน' :
  m === 4 ? 'พฤษภาคม' :
  m === 5 ? 'มิถุนายน' :
  m === 6 ? 'กรกฎาคม' :
  m === 7 ? 'สิงหาคม' :
  m === 8 ? 'กันยายน' :
  m === 9 ? 'ตุลาคม' :
  m === 10 ? 'พฤศจิกายน' :
  'ธันวาคม';

const toThaiDate = (d: Date) =>
  `${d.getDate()} ${month(d.getMonth())} ${d.getFullYear() + 543}`;

export { toThaiDate };
class Course {
  constructor(
    public title: string,
    public content: string,
    public declare: Date,
    public important: number,
    public expire: Date
  ) {}
}

const courses = [
  new Course('R', 'R Programming', new Date(2025, 2, 2), 3, new Date(2027, 0, 10)),
  new Course('TS', 'TS Programming', new Date(2025, 0, 30), 2, new Date(2027, 1, 15)),
  new Course('JS', 'JavaScript Programming', new Date(2025, 1, 14), 1, new Date(2027, 2, 20)),
  new Course('KT', 'Kotlin Programming', new Date(2025, 3, 8), 2, new Date(2027, 3, 25)),
  new Course('PY', 'Python Programming', new Date(2025, 4, 12), 3, new Date(2027, 4, 30)),
  new Course('GO', 'Go Programming', new Date(2025, 5, 18), 2, new Date(2027, 5, 10)),
  new Course('JV', 'Java Programming', new Date(2025, 6, 5), 1, new Date(2027, 6, 12)),
  new Course('RB', 'React Basics', new Date(2025, 7, 22), 2, new Date(2027, 7, 18)),
];

export { courses };
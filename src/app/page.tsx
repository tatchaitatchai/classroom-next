import { courses } from './mock/courses';
import { toThaiDate } from './utils/date';

export default function Home() {
  const activeCourses = courses.filter((i) => i.expire.getTime() > Date.now());

  return (
    <div className="m-6">
      <h3 className="text-center">Started Learning IT</h3>
      <ul>
        {activeCourses.map((v, i) => (
          <li key={i}>
            <div className={v.important === 3 ? 'important' : ''}>{v.content} Date: {toThaiDate(v.declare)}</div>
          </li>
        ))}
      </ul>
      <p className="right">มีวิชาแจ้ง:{activeCourses.length}</p>
    </div>
  );
}
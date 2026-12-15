const Header = (props) => {
  return <h2>{props.coursename}</h2>;
};

const Part = ({ part }) => {
  return (
    <p>
      {part.name} {part.exercises}
    </p>
  );
};

const Content = ({ parts }) => {
  return (
    <>
      {parts.map((part) => (
        <Part key={part.id} part={part} />
      ))}
    </>
  );
};

const Course = ({ course }) => {
  const total = course.parts.reduce((s, n) => {
    return s + n.exercises;
  }, 0);

  return (
    <div>
      <Header coursename={course.name} />
      <Content parts={course.parts} />
      <p>
        <b>total of {total} exercises</b>
      </p>
    </div>
  );
};

export default Course;

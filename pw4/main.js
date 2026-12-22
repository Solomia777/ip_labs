// =====================================
// Спільний прототип Person (для Teacher та Student)
// =====================================
function Person(name) {
  this.name = name;
  this.courses = [];
}

Person.prototype.getInfo = function () {
  return `Користувач: ${this.name}`;
};

Person.prototype.viewCourses = function () {
  if (this.courses.length === 0) {
    return `${this.name} ще не має жодного курсу.`;
  }
  const titles = this.courses.map((c) => c.title).join(", ");
  return `Курси (${this.name}): ${titles}`;
};

// =====================================
// 1. Course (назва курсу, список студентів, методи додавання)
// =====================================
function Course(title) {
  this.title = title;
  this.students = [];
}

Course.prototype.addStudent = function (student) {
  if (!this.students.includes(student)) {
    this.students.push(student);
    student.courses.push(this); // автоматично додаємо курс студенту
  }
};

Course.prototype.listStudents = function () {
  if (this.students.length === 0) {
    return `На курсі "${this.title}" ще немає студентів.`;
  }
  const names = this.students.map((s) => s.name).join(", ");
  return `Студенти курсу "${this.title}": ${names}`;
};

// =====================================
// 2. Teacher (успадковує від Person)
// =====================================
function Teacher(name) {
  Person.call(this, name);
}
Teacher.prototype = Object.create(Person.prototype);
Teacher.prototype.constructor = Teacher;

Teacher.prototype.addCourse = function (course) {
  if (!this.courses.includes(course)) {
    this.courses.push(course);
  }
};

// =====================================
// 3. Student (успадковує від Person)
// =====================================
function Student(name) {
  Person.call(this, name);
}
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

// =====================================
// Демонстрація роботи об'єктів
// =====================================
function runDemo() {
  const logs = [];

  // Створюємо курси
  const jsCourse = new Course("JavaScript Basics");
  const webCourse = new Course("Програмування в Internet");

  // Створюємо викладача та додаємо йому курси
  const teacher = new Teacher("Ігор Тупичак");
  teacher.addCourse(jsCourse);
  teacher.addCourse(webCourse);

  // Створюємо студентів
  const student1 = new Student("Соломія");
  const student2 = new Student("Олег");

  // Записуємо студентів на курси
  jsCourse.addStudent(student1);
  jsCourse.addStudent(student2);
  webCourse.addStudent(student1);

  // Перевірка спільних та власних методів
  logs.push("=== ВИКЛАДАЧ ===");
  logs.push(teacher.getInfo());
  logs.push(teacher.viewCourses());

  logs.push("\n=== СТУДЕНТИ ===");
  logs.push(student1.getInfo());
  logs.push(student1.viewCourses());
  logs.push(student2.getInfo());
  logs.push(student2.viewCourses());

  logs.push("\n=== КУРСИ ===");
  logs.push(jsCourse.listStudents());
  logs.push(webCourse.listStudents());

  logs.push("\n=== ПЕРЕВІРКА ПРОТОТИПНОГО НАСЛІДУВАННЯ ===");
  logs.push("student1 instanceof Person: " + (student1 instanceof Person));
  logs.push("teacher instanceof Person: " + (teacher instanceof Person));

  const outputText = logs.join("\n");
  console.log(outputText);
  document.getElementById("output").textContent = outputText;
}

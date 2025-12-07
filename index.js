 // var , let , const

 //Типы данных
 // string //number
 //boolean(true/false)

 const name1 = "Nurtilek";
 let age1 = 12;
 let isStudent = false;

 console.log(typeof name);
 console.log(typeof age);
 console.log(typeof isStudent);
 
 const name2  = "Nurtilek";
 let age2 = 12;
 
 console.log(typeof name);
 console.log(typeof age);

 let user = {
    // key: value;
    name3: "Nurtilek",
    age3: 12,
    isStudent: true,
 };

 console.log(user)
 console.log(user.name3)
 console.log(user.age3)
 console.log(user.isStudent)

 let phone  = {
    brend: "Samsung",
    mode1: "Galaxy S24",
    price: 50000,
 };

 console.log(phone)
 console.log(`Телефон: ${phone.brend} ${phone.mode1}, цена: ${phone.price} сом`)

 let book1  = {
    title: "Манас",
    author: "Нуртилек",
    year: 2025,
 };

 console.log(book1)
 console.log(`book1: ${book1.title}, ${book1.author}, ${book1.year}`)

 let Student = {
   name4: "Нуртилек",
   grade: "Получил 5",
   subject: "предмету русского языка",
 };

 console.log(Student)
 console.log(`Student: ${Student.name4} ${Student.grade} ${Student.subject}`)

 let Car = {
   brend: "Mercedes-Benz",
   model1: "w210",
   year: 1995,
   owner: 4850,
   name5: "Стив Маттин Бруно Сакко",
   age5: 92
 };

 console.log(Car)
 console.log(`Car: ${Car.brend}, ${Car.model1}, ${Car.year}, ${Car.owner}, ${Car.name5}, ${Car.age5} `)

 let book2 = {
   строка: "Серебрянные-сказки",
   число: "144-страниц",
   boolien: "доступна в библиотеке",
 };

 console.log(book2)
 console.log(`book2: ${book2.строка}, ${book2.число}, ${book2.boolien}.`)

 let city = {
   name7: "london",
   countri2: "Велекобритания",
   population: "благодаря престижным университетам богатой истории и культуре а также  как центр международного бизнеса",
 };

 console.log(city)
 console.log(`city: ${city.name7}, ${city.countri2}, ${city.population}`)

 let movie = {
  title: "Поезд пусан",
  year: "Вышла 2016-году",                                                     
  gande: "дорама",
  rating: "4/5",
countri3: "Корея"
 };

 console.log(movie)
 console.log(`movie: ${movie.title}, ${movie.year}, ${movie.gande}, ${movie.rating}, ${movie.countri3}`)

 let actor1 = {
   name6: "Руслан Курманалиев",
   age2: 53,
   moviesCount: 83,
   countri1: "Кыргызстан",
   awards: "Сертификат",
   ActiveYears: "29-лет",
 };

 console.log(actor1)
 console.log(`actor1: ${actor1.name6}, ${actor1.age2}, ${actor1.moviesCount}, ${actor1.countri}, ${actor1.awards}, ${actor1.ActiveYears}.`)
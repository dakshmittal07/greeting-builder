const fx=createGreeting(firstname,lastname,time){
  return `Good ${time}, ${firstname} ${lastname}`;
}
console.log(createGreeting('Ava', 'Stone', 'morning'));
console.log(createGreeting('Noah', 'Kim', 'evening'));
console.log(createGreeting('Mina', 'Patel', 'afternoon'));

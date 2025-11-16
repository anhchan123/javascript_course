import { Customer } from "./Person.mjs";

const c1 = new Customer(1, "Nguyen Van A", "a@gmail.com", "0123456789");

c1.displayInfo();
c1.updateEmail("hello@gmail.com");
c1.displayInfo();

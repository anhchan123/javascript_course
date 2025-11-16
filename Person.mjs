export class Customer {
  constructor(id, name, email, phone) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.phone = phone;
  }

  displayInfo() {
    console.log("----- CUSTOMER INFO -----");
    console.log("ID:", this.id);
    console.log("Name:", this.name);
    console.log("Email:", this.email);
    console.log("Phone:", this.phone);
  }

  updateEmail(newEmail) {
    this.email = newEmail;
  }
}

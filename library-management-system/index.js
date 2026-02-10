import registerMember from "./src/member.js";
import borrowBooks from "./src/borrowRecord.js";
import book from "./src/book.js";


console.log(registerMember("101","Tarang Gupta","normal"));
console.log(book("1001","Something I never Told You","500"));
console.log(borrowBooks("Tarang","Something I never Told You"));

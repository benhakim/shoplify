import { createAdmin } from "../lib/createAdmin";

createAdmin()
.then(() => {
    console.log("Admin created successfully");
    process.exit(0);
})
.catch((error) => {
    console.log(error);
    process.exit(1);
}); 
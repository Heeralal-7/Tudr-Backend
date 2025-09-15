const express = require("express");

require("dotenv").config()
require("./DB/db")
const cors = require('cors')
const app = express();
const  port = process.env.port
const IP = process.env.IP
const bodyParser = require("body-parser");
app.use(express.static("./Uploads"));
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('/uploads'));



////////////////////////  admin start /////////////////////
app.use("/admin",require("./Routes/Admin/login"))
app.use("/service",require("./Routes/Admin/Services"))
app.use("/guidline",require("./Routes/guidline/Guidline"))
app.use("/aboutus",require("./Routes/aboutUs/aboutUs"))
app.use("/consult-service",require("./Routes/Admin/ServiceforConsultationR"))
app.use("/contactus",require("./Routes/Contactus/contact"))
app.use("/mover-service",require("./Routes/Admin/PackerMoverService/MoverService"))
app.use("/admin/rental-agreements", require("./Routes/Admin/RentalAgreement/RentalAgreement"));
app.use("/list-packages", require("./Routes/Admin/list-packages/ListPackages"));
////////////////////////admin-End//////////////////////////



////////////////////////  user /////////////////////
app.use("/togouser",require("./Routes/user"))
app.use("/contact",require("./Routes/Contactus/contact"))
app.use("/userguidline",require("./Routes/user/guidline"))
app.use("/about",require("./Routes/aboutUs/aboutUs"))
app.use("/consultation-booking",require("./Routes/legal-services/Legalservice"))
app.use("/digital-signature",require("./Routes/Digital-Signature/signatureRoutes"))
app.use("/api/rental-agreements",require("./Routes/user/rentalAgreementRoutes"));
app.use("/cities",require("./Routes/city/City"))
app.use("/testimonial",require("./Routes/testimonial/Testimonials"))

////////////////////////End//////////////////////////


////////////////////Property/////////////////////
app.use("/property",require("./Routes/UserProperty/Property"))
///////////////////////End///////////////////////


app.listen(port,IP, ()=>{
    console.log(`server is runing on ${IP}:${port}`)
})   
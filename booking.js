// ========================================
// URL se doctor ka naam lena
// ========================================

const params =
    new URLSearchParams(window.location.search);

const doctorName =
    params.get("doctor");


// ========================================
// Doctors ka data
// ========================================

const doctors = {

    sarah: {
        name: "Dr. Sarah Ahmed",
        speciality: "Cardiologist",
        fee: "Rs. 1500",
        location: "Karachi, Pakistan",
        rating: "⭐ 4.9",
        image: "images/dr1.avif"
    },

    ali: {
        name: "Dr. Ali Khan",
        speciality: "Dentist",
        fee: "Rs. 1200",
        location: "Karachi, Pakistan",
        rating: "⭐ 4.8",
        image: "images/dr5.png"
    },

    ayesha: {
        name: "Dr. Ayesha Malik",
        speciality: "Dermatologist",
        fee: "Rs. 1800",
        location: "Lahore, Pakistan",
        rating: "⭐ 4.9",
        image: "images/dr.jpg"
    },

    hamza: {
        name: "Dr. Hamza Ahmed",
        speciality: "Pediatrician",
        fee: "Rs. 1300",
        location: "Islamabad, Pakistan",
        rating: "⭐ 4.7",
        image: "images/dr3.jpg"
    },

    hina: {
        name: "Dr. Hina Shah",
        speciality: "Gynecologist",
        fee: "Rs. 2000",
        location: "Karachi, Pakistan",
        rating: "⭐ 4.8",
        image: "images/dr2.png"
    },

    usman: {
        name: "Dr. Usman Raza",
        speciality: "General Physician",
        fee: "Rs. 1000",
        location: "Lahore, Pakistan",
        rating: "⭐ 4.6",
        image: "images/dr4.webp"
    }

};


// ========================================
// Selected doctor
// ========================================

const doctor =
    doctors[doctorName];


// ========================================
// Doctor ki information page par show karna
// ========================================

if (doctor) {

    document.getElementById("doctorName").textContent =
        doctor.name;

    document.getElementById("doctorSpeciality").textContent =
        doctor.speciality;

    document.getElementById("doctorRating").textContent =
        doctor.rating;

    document.getElementById("doctorFee").textContent =
        doctor.fee;

    document.getElementById("doctorLocation").textContent =
        "📍 " + doctor.location;

    document.getElementById("doctorImage").src =
        doctor.image;

}


// ========================================
// Form select karna
// ========================================

const bookingForm =
    document.getElementById("bookingForm");


// ========================================
// Form submit
// ========================================

bookingForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        // ========================================
        // Form se values lena
        // ========================================

        const service =
            document.getElementById("service").value;

        const date =
            document.getElementById("date").value;

        const time =
            document.getElementById("time").value;

        const location =
            document.getElementById("location").value;

        const description =
            document.getElementById("description").value;


        // ========================================
        // Booking ID
        // ========================================

        const bookingId =
            "BK" + Date.now();


        // ========================================
        // Booking object
        // ========================================

        const booking = {

            id: bookingId,

            doctor: doctor.name,

            speciality: doctor.speciality,

            service: service,

            date: date,

            time: time,

            location: location,

            description: description,

            status: "Pending",

            rating: null,

            review: ""

        };


        // ========================================
        // Old bookings lena
        // ========================================

        let bookings =
            JSON.parse(
                localStorage.getItem("bookings")
            ) || [];


        // ========================================
        // New booking add karna
        // ========================================

        bookings.push(booking);


        // ========================================
        // localStorage mein save
        // ========================================

        localStorage.setItem(
            "bookings",
            JSON.stringify(bookings)
        );


        // ========================================
        // Success message
        // ========================================

        alert(
            "Appointment booked successfully!\n\n" +
            "Booking ID: " + bookingId +
            "\nStatus: Pending"
        );


        // ========================================
        // Dashboard par jana
        // ========================================

        window.location.href =
            "customer-dashboard.html";

    }
);
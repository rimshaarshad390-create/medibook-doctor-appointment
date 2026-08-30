// Container select

const bookingContainer =
    document.getElementById("bookingContainer");


// Saved bookings nikalna

const bookings =
    JSON.parse(localStorage.getItem("bookings")) || [];


// Agar booking nahi hai

if (bookings.length === 0) {

    bookingContainer.innerHTML = `

        <div class="booking-card">

            <h2>
                No Appointments Yet
            </h2>

            <p>
                You have not booked an appointment.
            </p>

        </div>

    `;

}


// Har booking ko screen par show karna

bookings.forEach(function(booking) {


    const card = document.createElement("div");

    card.className = "booking-card";


    card.innerHTML = `

        <div class="booking-top">

            <div>

                <h2>
                    ${booking.doctor}
                </h2>

                <p class="booking-id">
                    Booking ID: ${booking.id}
                </p>

            </div>


            <span class="status">
                ${booking.status}
            </span>

        </div>


        <div class="booking-details">


            <div class="detail">

                <small>
                    Service
                </small>

                <strong>
                    ${booking.service}
                </strong>

            </div>


            <div class="detail">

                <small>
                    Date
                </small>

                <strong>
                    ${booking.date}
                </strong>

            </div>


            <div class="detail">

                <small>
                    Time
                </small>

                <strong>
                    ${booking.time}
                </strong>

            </div>


            <div class="detail">

                <small>
                    Location
                </small>

                <strong>
                    ${booking.location}
                </strong>

            </div>


        </div>


        <p class="description">

            <strong>
                Problem:
            </strong>

            ${booking.description}

        </p>

    `;


    bookingContainer.appendChild(card);

});
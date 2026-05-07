const TICKET_PRICE = 100;

const MOVIE_CATALOG = [
    {
        name: "JUMBO",
        genre: "Animasi, Petualangan",
        duration: "102 min",
        rating: "SU",
        poster: "linear-gradient(145deg, #1e6f8c, #123744)"
    },
    {
        name: "PABRIK GULA",
        genre: "Horor, Thriller",
        duration: "118 min",
        rating: "D17+",
        poster: "linear-gradient(145deg, #5b2920, #1f1210)"
    },
    {
        name: "THUNDERBOLTS*",
        genre: "Action, Sci-Fi",
        duration: "126 min",
        rating: "R13+",
        poster: "linear-gradient(145deg, #5c6274, #2d3141)"
    },
    {
        name: "KOMANG",
        genre: "Drama, Romance",
        duration: "109 min",
        rating: "R13+",
        poster: "linear-gradient(145deg, #9b6332, #503721)"
    }
];

const XXI_THEATERS = [
    {
        name: "Plaza Indonesia XXI",
        city: "Jakarta Pusat",
        format: "Premiere",
        price: 75000,
        times: ["12:15", "15:00", "18:00", "20:45"]
    },
    {
        name: "Summarecon Mall Kelapa Gading XXI",
        city: "Jakarta Utara",
        format: "Deluxe",
        price: 55000,
        times: ["11:30", "14:20", "17:10", "20:00"]
    },
    {
        name: "Ciputra World XXI",
        city: "Surabaya",
        format: "IMAX",
        price: 85000,
        times: ["10:45", "13:40", "16:30", "19:25"]
    },
    {
        name: "Paris Van Java XXI",
        city: "Bandung",
        format: "Deluxe",
        price: 50000,
        times: ["11:10", "14:00", "16:50", "19:40"]
    }
];

const stepMap = {
    loginSection: 1,
    registerSection: 1,
    movieSelectionSection: 2,
    bookingConfirmSection: 3,
    paymentSection: 4,
    cardDetailsSection: 4,
    receiptSection: 5,
    cancelSection: 5
};

let bookingData = {
    username: "",
    movie: "",
    theatre: "",
    date: "",
    time: "",
    tickets: 1,
    fare: 0,
    paymentType: "Debit Card",
    bookingId: ""
};

document.addEventListener("DOMContentLoaded", function () {
    initializeSelectionUI();
    setupFormHandlers();
    setDateLimit();
    updateProgress("loginSection");
});

function initializeSelectionUI() {
    renderMovieCards();
    renderTheatreCards();
    renderShowtimeChips([]);
}

function renderMovieCards() {
    const container = document.getElementById("movieCards");
    if (!container) {
        return;
    }

    container.innerHTML = MOVIE_CATALOG.map((movie) => `
        <button type="button" class="movie-card" data-movie="${movie.name}">
            <div class="movie-poster" style="background: ${movie.poster};">
                <span class="movie-title">${movie.name}</span>
                <span class="movie-meta">${movie.genre}</span>
            </div>
            <div class="movie-info">
                <span>${movie.duration}</span>
                <span>${movie.rating}</span>
            </div>
        </button>
    `).join("");

    container.querySelectorAll(".movie-card").forEach((card) => {
        card.addEventListener("click", function () {
            container.querySelectorAll(".movie-card").forEach((node) => node.classList.remove("selected"));
            this.classList.add("selected");
            document.getElementById("selectMovie").value = this.dataset.movie;
        });
    });
}

function renderTheatreCards() {
    const container = document.getElementById("theatreCards");
    if (!container) {
        return;
    }

    container.innerHTML = XXI_THEATERS.map((theatre) => `
        <button type="button" class="theatre-card" data-theatre="${theatre.name}">
            <div class="theatre-top">
                <span class="theatre-name">${theatre.name}</span>
                <span class="theatre-badge">${theatre.format}</span>
            </div>
            <div class="theatre-sub">${theatre.city} • Mulai dari ${formatCurrency(theatre.price)}</div>
        </button>
    `).join("");

    container.querySelectorAll(".theatre-card").forEach((card) => {
        card.addEventListener("click", function () {
            container.querySelectorAll(".theatre-card").forEach((node) => node.classList.remove("selected"));
            this.classList.add("selected");

            const selectedTheatre = XXI_THEATERS.find((item) => item.name === this.dataset.theatre);
            if (selectedTheatre) {
                document.getElementById("selectTheatre").value = selectedTheatre.name;
                document.getElementById("selectTime").value = "";
                renderShowtimeChips(selectedTheatre.times);
            }
        });
    });
}

function renderShowtimeChips(times) {
    const container = document.getElementById("showtimeChips");
    if (!container) {
        return;
    }

    if (!times.length) {
        container.innerHTML = "<span class=\"theatre-sub\">Pilih bioskop dulu untuk melihat jam tayang.</span>";
        return;
    }

    container.innerHTML = times.map((time) => `<button type="button" class="showtime-chip" data-time="${time}">${time}</button>`).join("");

    container.querySelectorAll(".showtime-chip").forEach((chip) => {
        chip.addEventListener("click", function () {
            container.querySelectorAll(".showtime-chip").forEach((node) => node.classList.remove("selected"));
            this.classList.add("selected");
            document.getElementById("selectTime").value = this.dataset.time;
        });
    });
}

function setupFormHandlers() {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const movieForm = document.getElementById("movieSelectionForm");
    const paymentForm = document.getElementById("paymentForm");
    const cardForm = document.getElementById("cardForm");
    const clearMovieForm = document.getElementById("clearMovieForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const username = document.getElementById("username").value.trim();
            const password = document.getElementById("password").value.trim();

            if (!username || !password) {
                alert("Isi username dan password terlebih dahulu.");
                return;
            }

            bookingData.username = username;
            showSection("movieSelectionSection");
        });
    }

    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Registrasi berhasil. Silakan login.");
            this.reset();
            showSection("loginSection");
        });
    }

    if (movieForm) {
        movieForm.addEventListener("submit", function (e) {
            e.preventDefault();

            bookingData.movie = document.getElementById("selectMovie").value;
            bookingData.theatre = document.getElementById("selectTheatre").value;
            bookingData.date = document.getElementById("selectDate").value;
            bookingData.time = document.getElementById("selectTime").value;
            bookingData.tickets = parseInt(document.getElementById("noOfTickets").value, 10) || 1;
            const selectedTheatre = XXI_THEATERS.find((item) => item.name === bookingData.theatre);
            const ticketPrice = selectedTheatre ? selectedTheatre.price : TICKET_PRICE;
            bookingData.fare = bookingData.tickets * ticketPrice;

            if (!bookingData.movie || !bookingData.theatre || !bookingData.date || !bookingData.time) {
                alert("Lengkapi detail film terlebih dahulu.");
                return;
            }

            updateBookingDisplay();
            showSection("bookingConfirmSection");
        });
    }

    if (clearMovieForm && movieForm) {
        clearMovieForm.addEventListener("click", function () {
            movieForm.reset();
            document.getElementById("noOfTickets").value = "1";
            document.getElementById("selectMovie").value = "";
            document.getElementById("selectTheatre").value = "";
            document.getElementById("selectTime").value = "";
            document.querySelectorAll(".movie-card").forEach((node) => node.classList.remove("selected"));
            document.querySelectorAll(".theatre-card").forEach((node) => node.classList.remove("selected"));
            renderShowtimeChips([]);
        });
    }

    if (paymentForm) {
        paymentForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const selectedType = document.querySelector("input[name='paymentType']:checked");
            bookingData.paymentType = selectedType ? selectedType.value : "Debit Card";
            updateBookingDisplay();
            showSection("cardDetailsSection");
        });
    }

    if (cardForm) {
        cardForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const cardNumberRaw = document.getElementById("cardNumber").value.replace(/\s/g, "");
            const cardHolder = document.getElementById("cardHolder").value.trim();
            const cvv = document.getElementById("cvv").value.trim();
            const expMonth = document.getElementById("expMonth").value;
            const expYear = document.getElementById("expYear").value;

            if (cardNumberRaw.length < 12 || !cardHolder || cvv.length !== 3 || !expMonth || !expYear) {
                alert("Detail kartu belum lengkap atau tidak valid.");
                return;
            }

            bookingData.bookingId = generateBookingId();
            updateBookingDisplay();
            showSection("receiptSection");
        });
    }
}

function updateBookingDisplay() {
    setText("confirmTickets", bookingData.tickets);
    setText("confirmTheatre", bookingData.theatre);
    setText("confirmMovie", bookingData.movie);
    setText("confirmDate", formatDate(bookingData.date));
    setText("confirmShow", bookingData.time);
    setText("confirmFare", formatCurrency(bookingData.fare));

    setText("paymentTickets", bookingData.tickets);
    setText("paymentTheatre", bookingData.theatre);
    setText("paymentMovie", bookingData.movie);
    setText("paymentDate", formatDate(bookingData.date));
    setText("paymentTime", bookingData.time);
    setText("paymentFare", formatCurrency(bookingData.fare));

    setText("cardMovie", bookingData.movie);
    setText("cardFare", formatCurrency(bookingData.fare));
    setText("cardPaymentType", bookingData.paymentType);

    setText("receiptBookingId", bookingData.bookingId || "CT-000000");
    setText("receiptUser", bookingData.username || "- -");
    setText("receiptMovie", bookingData.movie);
    setText("receiptTheatre", bookingData.theatre);
    setText("receiptDate", formatDate(bookingData.date));
    setText("receiptShow", bookingData.time);
    setText("receiptTickets", bookingData.tickets);
    setText("receiptPaymentType", bookingData.paymentType);
    setText("receiptFare", formatCurrency(bookingData.fare));

    try {
        updateTicketDisplay();
    } catch (error) {
        console.error("Error updating ticket display:", error);
    }
}

function setText(id, value) {
    const target = document.getElementById(id);
    if (target) {
        target.textContent = value || "--";
    }
}

function showSection(sectionId) {
    document.querySelectorAll(".section").forEach((section) => {
        section.classList.remove("active");
    });

    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.add("active");
    }

    updateProgress(sectionId);
}

function updateProgress(sectionId) {
    const currentStep = stepMap[sectionId] || 1;
    document.querySelectorAll(".progress-step").forEach((step) => {
        const stepNumber = parseInt(step.dataset.step, 10);
        step.classList.toggle("active", stepNumber <= currentStep);
    });
}

function setDateLimit() {
    const dateInput = document.getElementById("selectDate");
    if (!dateInput) {
        return;
    }
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
}

function generateBookingId() {
    const randomPart = Math.floor(100000 + Math.random() * 900000);
    return `CT-${randomPart}`;
}

function formatDate(dateString) {
    if (!dateString) {
        return "--";
    }
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
}

function formatCurrency(value) {
    return `Rp ${Number(value || 0).toLocaleString("id-ID")}`;
}

function resetFlow() {
    bookingData = {
        username: "",
        movie: "",
        theatre: "",
        date: "",
        time: "",
        tickets: 1,
        fare: 0,
        paymentType: "Debit Card",
        bookingId: ""
    };

    const forms = ["movieSelectionForm", "paymentForm", "cardForm"];
    forms.forEach((id) => {
        const form = document.getElementById(id);
        if (form) {
            form.reset();
        }
    });

    const ticketInput = document.getElementById("noOfTickets");
    if (ticketInput) {
        ticketInput.value = "1";
    }

    document.querySelectorAll(".movie-card").forEach((node) => node.classList.remove("selected"));
    document.querySelectorAll(".theatre-card").forEach((node) => node.classList.remove("selected"));
    renderShowtimeChips([]);

    updateBookingDisplay();
    updateProgress("loginSection");
}

document.addEventListener("input", function (e) {
    if (e.target.id === "cardNumber") {
        const value = e.target.value.replace(/\D/g, "").substring(0, 16);
        e.target.value = value.replace(/(\d{4})(?=\d)/g, "$1 ");
    }

    if (e.target.id === "cvv") {
        e.target.value = e.target.value.replace(/\D/g, "").substring(0, 3);
    }

    if (e.target.id === "phone") {
        e.target.value = e.target.value.replace(/\D/g, "").substring(0, 13);
    }
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        showSection("loginSection");
    }
});

function updateTicketDisplay() {
    const selectedTheatre = XXI_THEATERS.find((item) => item.name === bookingData.theatre);
    const theatreCity = selectedTheatre ? selectedTheatre.city : "Kota";
    const ticketPrice = selectedTheatre ? selectedTheatre.price : 0;

    setText("ticketMovieTitle", bookingData.movie);
    setText("ticketMovieGenre", "");

    setText("ticketCinemaName", bookingData.theatre);
    setText("ticketCinemaCity", theatreCity);

    const dateObj = new Date(bookingData.date);
    const dayName = dateObj.toLocaleDateString("id-ID", { weekday: "short" });
    const dateFormatted = dateObj.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
    setText("ticketDate", `${dayName} ${dateFormatted}`.toUpperCase());

    setText("ticketTime", bookingData.time);
    setText("ticketQty", bookingData.tickets);

    setText("ticketCodeValue", bookingData.bookingId || "CT-000000");
    setText("ticketPriceQty", bookingData.tickets);
    setText("ticketUnitPrice", formatCurrency(ticketPrice));
    setText("ticketTotalPrice", formatCurrency(bookingData.fare));
    setText("ticketPayMethod", bookingData.paymentType);
    setText("ticketVisitorName", bookingData.username || "PENGUNJUNG");

    generateBarcode(bookingData.bookingId);
}

function generateBarcode(code) {
    try {
        const barcodeElement = document.getElementById("ticketBarcode");
        if (!barcodeElement || !window.JsBarcode) {
            console.log("Barcode element or JsBarcode not found");
            return;
        }

        // Generate Code128 barcode - a standard barcode format
        JsBarcode("#ticketBarcode", code, {
            format: "CODE128",
            width: 2,
            height: 50,
            margin: 5,
            lineColor: "#000"
        });
    } catch (error) {
        console.error("Error generating barcode:", error);
        // If barcode fails, don't break the flow
    }
}

async function downloadTicket() {
    const ticketCard = document.querySelector(".ticket-card");
    if (!ticketCard) {
        alert("Tiket tidak ditemukan");
        return;
    }

    try {
        // Show loading state
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = "Membuat PDF...";
        btn.disabled = true;

        // Wait a moment for barcode to render
        await new Promise(resolve => setTimeout(resolve, 100));

        // Capture the ticket card as image
        const canvas = await html2canvas(ticketCard, {
            scale: 2,
            backgroundColor: "#fff",
            logging: false
        });

        // Create PDF with proper dimensions
        const jsPDFLib = window.jspdf.jsPDF;
        const imgWidth = 210; // A4 width in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        const pdf = new jsPDFLib({
            orientation: imgHeight > imgWidth ? "portrait" : "portrait",
            unit: "mm",
            format: "a4"
        });

        const imgData = canvas.toDataURL("image/png");
        const pdfHeight = Math.min(imgHeight, 280); // Keep within A4 bounds
        const xOffset = (imgWidth - 170) / 2; // Center the ticket

        pdf.addImage(imgData, "PNG", xOffset, 10, 170, pdfHeight);
        pdf.save(`CineTix_${bookingData.bookingId}.pdf`);

        // Reset button
        btn.textContent = originalText;
        btn.disabled = false;

        // Show success message
        alert(`E-Ticket ${bookingData.bookingId} berhasil diunduh!\n\nTunjukkan PDF ini atau kode booking di loket XXI untuk mendapatkan tiket fisik.`);
    } catch (error) {
        console.error("Error generating PDF:", error);
        alert("Gagal membuat PDF. Silakan coba lagi.");
        const btn = event.target;
        btn.textContent = "Simpan/Download Tiket";
        btn.disabled = false;
    }
}

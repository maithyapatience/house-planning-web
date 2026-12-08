
/* =====================================
   1. SAMPLE PROPERTY DATABASE
===================================== */

const properties = [

    {
        id: 1,
        name: "Modern One Bedroom Apartment",
        location: "Juja",
        purpose: "rent",
        type: "apartment",
        bedrooms: 1,
        price: 15000,
        water: true,
        parking: false,
        security: true
    },

    {
        id: 2,
        name: "Spacious Family House",
        location: "Nairobi",
        purpose: "buy",
        type: "bungalow",
        bedrooms: 3,
        price: 8500000,
        water: true,
        parking: true,
        security: true
    },

    {
        id: 3,
        name: "Affordable Bedsitter",
        location: "Juja",
        purpose: "rent",
        type: "bedsitter",
        bedrooms: 1,
        price: 7000,
        water: true,
        parking: false,
        security: false
    },

    {
        id: 4,
        name: "Modern Two Bedroom Apartment",
        location: "Thika",
        purpose: "rent",
        type: "apartment",
        bedrooms: 2,
        price: 22000,
        water: true,
        parking: true,
        security: true
    },

    {
        id: 5,
        name: "Luxury Maisonette",
        location: "Kiambu",
        purpose: "buy",
        type: "maisonette",
        bedrooms: 4,
        price: 12000000,
        water: true,
        parking: true,
        security: true
    },

    {
        id: 6,
        name: "Three Bedroom Townhouse",
        location: "Nairobi",
        purpose: "rent",
        type: "townhouse",
        bedrooms: 3,
        price: 45000,
        water: false,
        parking: true,
        security: true
    }

];


/* =====================================
   2. SELECT HTML ELEMENTS
===================================== */

const searchForm = document.getElementById(
    "property-search-form"
);

const resultsContainer = document.getElementById(
    "results-container"
);

const resultsMessage = document.getElementById(
    "results-message"
);


/* =====================================
   3. FORMAT PROPERTY PRICES
===================================== */

function formatPrice(price) {

    return "KSh " + price.toLocaleString("en-KE");

}


/* =====================================
   4. SEARCH FORM EVENT
===================================== */

searchForm.addEventListener("submit",event) => {

        // Stop the page from refreshing
        event.preventDefault();


        // Get values entered by the user
        const purpose = document.getElementById(
            "property-purpose"
        ).value;

        const location = document.getElementById(
            "location"
        ).value.trim().toLowerCase();

        const propertyType = document.getElementById(
            "property-type"
        ).value;

        const bedrooms = document.getElementById(
            "bedrooms"
        ).value;

        const budget = Number(
            document.getElementById("budget").value
        );

        const water = document.getElementById(
            "water"
        ).value;

        const parking = document.getElementById(
            "parking"
        ).value;

        const security = document.getElementById(
            "security"
        ).value;


        /* =====================================
           5. FILTER PROPERTIES
        ===================================== */
        const matchingProperties = properties.filter(
            function (property) {

                // Check property purpose
                const matchesPurpose = !purpose || property.purpose === purpose;


                // Check location
                const matchesLocation = !location ||
                    property.location.toLowerCase().includes(location);


                // Check property type
                const matchesType = !propertyType || property.type === propertyType;


                // Check bedrooms
                const matchesBedrooms = !bedrooms ||
                    (bedrooms === "5"
                        ? property.bedrooms >= 5
                        : property.bedrooms === Number(bedrooms));


                // Check maximum budget
                const matchesBudget = !budget || property.price <= budget;


                // Check water availability
                const matchesWater = !water ||
                    property.water === (water === "yes");


                // Check parking availability
                const matchesParking = !parking ||
                    property.parking === (parking === "yes");


                // Check security availability
                const matchesSecurity = !security ||
                    property.security === (security === "yes");


                // Return properties matching all filters
                return (
                    matchesPurpose &&
                    matchesLocation &&
                    matchesType &&
                    matchesBedrooms &&
                    matchesBudget &&
                    matchesWater &&
                    matchesParking &&
                    matchesSecurity
                );

            }
        );


        /* =====================================
           6. DISPLAY SEARCH RESULTS
        ===================================== */
        displayProperties(matchingProperties);

    });


/* =====================================
   7. DISPLAY PROPERTY CARDS
===================================== */

function displayProperties(propertyList) {

    // Clear previous search results
    resultsContainer.innerHTML = "";


    // Check whether any properties were found
    if (propertyList.length === 0) {

        resultsMessage.textContent =
            "No properties match your search. Try changing your filters.";

        return;

    }


    // Display number of matching properties
    resultsMessage.textContent =
        propertyList.length + " properties found.";


    // Loop through matching properties
    propertyList.forEach(function(property) {

        // Create a property card
        const propertyCard = document.createElement("article");

        propertyCard.className = "property-card";


        // Determine property price description
        const priceDescription =
            property.purpose === "rent"
                ? "per month"
                : "purchase price";


        // Display property information
        propertyCard.innerHTML = `

            <div class="property-details">

                <h3>${property.name}</h3>

                <p>Location: ${property.location}</p>

                <p>Property Type: ${property.type}</p>

                <p>Bedrooms: ${property.bedrooms}</p>

                <p>Purpose: ${property.purpose}</p>

                <p>Price: ${formatPrice(property.price)}
                (${priceDescription})</p>

                <p>Water: ${property.water ? "Available" : "Not Available"}</p>

                <p>Parking: ${property.parking ? "Available" : "Not Available"}</p>

                <p>Security: ${property.security ? "Available" : "Not Available"}</p>

            </div>

        `;


        // Add card to the results container
        resultsContainer.appendChild(propertyCard);

    });

}


/* =====================================
   8. INITIAL MESSAGE
===================================== */

resultsMessage.textContent =
    "Enter your preferences and search for properties.";


/* =====================================
   END OF MODULE ONE SEARCH FUNCTIONALITY
===================================== */

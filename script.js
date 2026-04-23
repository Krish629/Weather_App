let weather = {
    API_key: "839e2b397d2a21a164f029ab5316f529",
    fetchweather: function (city) {
        fetch("https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=" + this.API_key + "&units=metric")
            .then((response) => {
                if (!response.ok) {
                    alert("No Weather Found!");
                }
                return response.json();
            })
            .then((data) => this.displayweather(data));
    },

    displayweather: function (data) {
        // console.log(data);
        const { name } = data;
        const { temp, humidity } = data.main;
        const { icon, description } = data.weather[0];
        const { speed } = data.wind;

        document.querySelector(".city").innerText = "Weather in " + name;


        document.querySelector(".temp").innerText = temp + " °C";
        document.querySelector(".weather_icon").src =
            "https://openweathermap.org/img/wn/" + icon + "@2x.png";
        document.querySelector(".description").innerText = description;
        document.querySelector(".humidity").innerText = "humidity : " + humidity + "%";
        document.querySelector(".wind").innerText = "Wind Speed : " + speed + " Km/h";

        //-----------------------------------------------------------------display-----above----------------

        var apiUrl = "https://pixabay.com/api/?key=55560953-531877f497d9737a3b615636f&q=" + name + "&image_type=photo"+"&category=places";

        fetch(apiUrl)
            .then(response => {
                if (!response.ok) {
                    alert("No response!");
                }
                return response.json();
            })
            .then((data) => {
                // console.log(data);

                const imageURL = data.hits[0].largeImageURL;
                document.body.style.backgroundImage = "url(" + imageURL + ")";
            });
    },

    search: function () {
        this.fetchweather(document.querySelector(".search-bar").value);
    },
};

document.querySelector(".search-bar").addEventListener("keyup", function (event) {
    if (event.key == "Enter") {
        weather.search();
    }
});

// weather.fetchweather("delhi");
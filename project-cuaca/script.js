const weatherData = {
  jakarta: { city: "Jakarta", temperature: "32°C", condition: "Cerah" },
  bandung: { city: "Bandung", temperature: "25°C", condition: "Hujan Ringan" },
  surabaya: { city: "Surabaya", temperature: "34°C", condition: "Panas Terik" },
  medan: { city: "Medan", temperature: "30°C", condition: "Berawan" },
  makassar: { city: "Makassar", temperature: "31°C", condition: "Cerah Berawan" },
  denpasar: { city: "Denpasar", temperature: "29°C", condition: "Hujan Sedang" },
  yogyakarta: { city: "Yogyakarta", temperature: "28°C", condition: "Cerah" },
  palembang: { city: "Palembang", temperature: "33°C", condition: "Panas Terik" },
  samarinda: { city: "Samarinda", temperature: "30°C", condition: "Cerah Berawan" },
  manado: { city: "Manado", temperature: "27°C", condition: "Hujan Lebat" },
};

const input = document.getElementById("city-input");
const btn = document.getElementById("search-btn");
const cityName = document.getElementById("city-name");
const temp = document.getElementById("temperature");
const condition = document.getElementById("condition");
const message = document.getElementById("message");

function updateWeather(cityKey) {
  const data = weatherData[cityKey];
  cityName.textContent = data.city;
  temp.textContent = data.temperature;
  condition.textContent = data.condition;
  message.classList.add("hidden");
}

btn.addEventListener("click", () => {
  const cityInput = input.value.trim().toLowerCase();

  if (weatherData[cityInput]) {
    updateWeather(cityInput);
  } else {
    message.classList.remove("hidden");
    cityName.textContent = "Masukkan Nama Kota";
    temp.textContent = "--°C";
    condition.textContent = "-";
  }
});
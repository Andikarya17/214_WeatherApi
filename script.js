document.querySelector("#searchBtn").onclick = async () => {
  const city = document.querySelector("#query").value.trim();
  const key = "7cfaa610cdc44ee091d03631250810"; // ganti dengan API key kamu dari WeatherAPI

  if (!city) return alert("Masukkan nama lokasi dulu!");

  try {
    const res = await fetch(`https://api.weatherapi.com/v1/current.json?key=${key}&q=${city}&aqi=no`);
    const data = await res.json();
    if (data.error) return alert("Lokasi tidak ditemukan!");

    const { country, region, name, lat, lon } = data.location;
    const temp = data.current.temp_c;

    document.querySelector("#country").textContent = country;
    document.querySelector("#region").textContent = region;
    document.querySelector("#district").textContent = name;
    document.querySelector("#temp").textContent = temp + " °C";
    document.querySelector("#lon").textContent = lon;
    document.querySelector("#lat").textContent = lat;
  } catch {
    alert("Gagal mengambil data cuaca!");
  }
};

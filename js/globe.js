import {LeafletMap, TileLayer, CircleMarker} from 'leaflet';

/* =========================
   The map template I sourced sourced from Leaflet.js Quick Start Guide. I included my own customized coordinates for the places I've traveled, and also included external buttons in this js file to also work with the buttons on the map.
========================= */

const map = new LeafletMap("world-map").setView([25, 5], 2);

new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 10
}).addTo(map);

const locations = [

    {
        name: "Uppsala, Sweden",
        coords: [59.8586, 17.6389],
        mix: "Uppsala: JebidieahhhPhreeman.mp3 ",
        description: "A mix inspired by Swedish culture, European sounds, and my time in Uppsala.",
        player: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2270246981&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
    },

    {
        name: "Ghana",
        coords: [7.9465, -1.0232],
        mix: "Ghana",
        player: "",
        description: `
            <div class="ghana-section">
                <h4>Accra: MareeoBalotelly.mp3</h4>
                <p>Exploring Ghana's capital through Afrobeats, Highlife, and contemporary African music.</p>
                <iframe width="100%" height="166" title="Accra mix" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2155521531&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"></iframe>
            </div>

            <div class="ghana-section">
                <h4>Kpeve: DahDahKristeen.mp3</h4>
                <p>A mix inspired by the culture, traditions, and musical influences of Kpeve.</p>
                <iframe width="100%" height="166" title="Kpeve mix" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2444401308&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"></iframe>
            </div>

            <div class="ghana-section">
                <h4>Apam: WaaaakeeenFeeeknicks.mp3</h4>
                <p>Celebrating the coastal sounds, culture, and musical influences of Apam.</p>
                <iframe width="100%" height="166" title="Apam mix" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2273384642&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"></iframe>
            </div>
        `
    },

    {
        name: "Ibiza, Spain",
        coords: [38.9067, 1.4206],
        mix: "Ibiza: FreedahKaloww.mp3",
        description: "Exploring electronic music, dance culture, and the sounds of Ibiza.",
        player: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2396989866&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
    },

    {
        name: "London, UK",
        coords: [51.5072, -0.1276],
        mix: "London: WillyumNigh.mp3",
        description: "A blend of UK sounds, garage, grime, electronic music, and global influences.",
        player: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2427273810&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
    },

    {
        name: "Vienna, Austria",
        coords: [48.2082, 16.3738],
        mix: "Vienna: ToemoakeyNagoww.mp3 ",
        description: "A mix inspired by Vienna's musical history and contemporary European sounds.",
        player: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2161254687&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
    },

    {
        name: "Ann Arbor, Michigan",
        coords: [42.2808, -83.7430],
        mix: "Ann Arbor: RaychillRae.mp3",
        description: "Sounds inspired by my creative environment, experiences, and musical influences in Ann Arbor.",
        player: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2319044036&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
    }

];

function showMix(location) {
    document.getElementById("mix-title").textContent = location.mix;
    document.getElementById("mix-description").innerHTML = location.description;

    const player = document.getElementById("mix-player");
    player.src = location.player || "";
    player.style.display = location.player ? "block" : "none";

    const popup = document.getElementById("mix-popup");
    popup.hidden = false;


    popup.scrollIntoView({ behavior: "smooth", block: "nearest" });
}


locations.forEach(location => {

    const marker = new CircleMarker(location.coords, {
        radius: 10,
        color: "#171717",
        fillColor: "#5aa9ff",
        fillOpacity: 1,
        weight: 2
    }).addTo(map);

    marker.bindTooltip(location.name);

    marker.on("click", function () {
        showMix(location);
    });

});

const locationList = document.getElementById("location-list");

locations.forEach(location => {

    const listItem = document.createElement("li");
    const button = document.createElement("button");

    button.textContent = location.name;
    button.type = "button";

    button.addEventListener("click", function () {

        map.setView(location.coords, 10);

        showMix(location);

    });

    listItem.appendChild(button);
    locationList.appendChild(listItem);

});


document.getElementById("close-popup").addEventListener("click", function () {

    document.getElementById("mix-popup").hidden = true;
    document.getElementById("mix-player").src = "";
    document.getElementById("mix-description").innerHTML = "";

});
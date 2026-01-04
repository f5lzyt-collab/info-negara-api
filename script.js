// --- 1. KONFIGURASI API ---
const apiKey = 'Sfl44SrcdelQ58YZ+4/aWA==rxdScSCePWg9PhqI'; // API Key Kamu

const inputNegara = document.getElementById('input-negara');
const saranBox = document.getElementById('saran-pencarian');
const resultContainer = document.getElementById('result-container');
const globeIcon = document.getElementById('globe-icon');
const statusMsg = document.getElementById('status-msg');

// --- 2. KAMUS LENGKAP 197 NEGARA (Indonesia -> Nama Resmi API) ---
const kamusNegara = {
    // A
    "afghanistan": "Afghanistan",
    "afrika selatan": "South Africa",
    "afrika tengah": "Central African Republic",
    "albania": "Albania",
    "aljazair": "Algeria",
    "amerika serikat": "United States",
    "amerika": "United States",
    "usa": "United States",
    "andorra": "Andorra",
    "angola": "Angola",
    "antigua dan barbuda": "Antigua and Barbuda",
    "arab saudi": "Saudi Arabia",
    "argentina": "Argentina",
    "armenia": "Armenia",
    "australia": "Australia",
    "austria": "Austria",
    "azerbaijan": "Azerbaijan",
    // B
    "bahama": "Bahamas",
    "bahrain": "Bahrain",
    "bangladesh": "Bangladesh",
    "barbados": "Barbados",
    "belanda": "Netherlands",
    "belarus": "Belarus",
    "belgia": "Belgium",
    "belize": "Belize",
    "benin": "Benin",
    "bhutan": "Bhutan",
    "bolivia": "Bolivia",
    "bosnia": "Bosnia and Herzegovina",
    "botswana": "Botswana",
    "brasil": "Brazil",
    "brazil": "Brazil",
    "brunei": "Brunei",
    "bulgaria": "Bulgaria",
    "burkina faso": "Burkina Faso",
    "burundi": "Burundi",
    // C
    "chad": "Chad",
    "chile": "Chile",
    "china": "China",
    "tiongkok": "China",
    "ceko": "Czech Republic",
    // D
    "denmark": "Denmark",
    "djibouti": "Djibouti",
    "dominika": "Dominica",
    "republik dominika": "Dominican Republic",
    // E
    "ekuador": "Ecuador",
    "el salvador": "El Salvador",
    "eritrea": "Eritrea",
    "estonia": "Estonia",
    "ethiopia": "Ethiopia",
    // F
    "fiji": "Fiji",
    "filipina": "Philippines",
    "finlandia": "Finland",
    // G
    "gabon": "Gabon",
    "gambia": "Gambia",
    "georgia": "Georgia",
    "ghana": "Ghana",
    "grenada": "Grenada",
    "guatemala": "Guatemala",
    "guinea": "Guinea",
    "guinea bissau": "Guinea-Bissau",
    "guinea khatulistiwa": "Equatorial Guinea",
    "guyana": "Guyana",
    // H
    "haiti": "Haiti",
    "honduras": "Honduras",
    "hungaria": "Hungary",
    // I
    "india": "India",
    "indonesia": "Indonesia",
    "inggris": "United Kingdom",
    "irak": "Iraq",
    "iran": "Iran",
    "irlandia": "Ireland",
    "islandia": "Iceland",
    "israel": "Israel",
    "italia": "Italy",
    // J
    "jamaika": "Jamaica",
    "jepang": "Japan",
    "jerman": "Germany",
    "yordania": "Jordan",
    // K
    "kamboja": "Cambodia",
    "kamerun": "Cameroon",
    "kanada": "Canada",
    "kazakhstan": "Kazakhstan",
    "kenya": "Kenya",
    "kirgistan": "Kyrgyzstan",
    "kiribati": "Kiribati",
    "kolombia": "Colombia",
    "komoro": "Comoros",
    "kongo": "Republic of the Congo",
    // PERBAIKAN KOREA DI SINI
    "korea selatan": "Republic of Korea",
    "korsel": "Republic of Korea",
    "korea utara": "Democratic People's Republic of Korea",
    "korut": "Democratic People's Republic of Korea",
    "kosta rika": "Costa Rica",
    "kroasia": "Croatia",
    "kuba": "Cuba",
    "kuwait": "Kuwait",
    // L
    "laos": "Laos",
    "latvia": "Latvia",
    "lebanon": "Lebanon",
    "lesotho": "Lesotho",
    "liberia": "Liberia",
    "libya": "Libya",
    "liechtenstein": "Liechtenstein",
    "lithuania": "Lithuania",
    "luksemburg": "Luxembourg",
    // M
    "madagaskar": "Madagascar",
    "maladewa": "Maldives",
    "malawi": "Malawi",
    "malaysia": "Malaysia",
    "mali": "Mali",
    "malta": "Malta",
    "maroko": "Morocco",
    "mauritania": "Mauritania",
    "mauritius": "Mauritius",
    "meksiko": "Mexico",
    "mesir": "Egypt",
    "mikronesia": "Micronesia",
    "moldova": "Moldova",
    "monako": "Monaco",
    "mongolia": "Mongolia",
    "montenegro": "Montenegro",
    "mozambik": "Mozambique",
    "myanmar": "Burma",
    // N
    "namibia": "Namibia",
    "nauru": "Nauru",
    "nepal": "Nepal",
    "niger": "Niger",
    "nigeria": "Nigeria",
    "nikaragua": "Nicaragua",
    "norwegia": "Norway",
    // O
    "oman": "Oman",
    // P
    "pakistan": "Pakistan",
    "palau": "Palau",
    "panama": "Panama",
    "pantai gading": "Cote d'Ivoire",
    "papua nugini": "Papua New Guinea",
    "paraguay": "Paraguay",
    "palestina": "Palestinian Territory",
    "perancis": "France",
    "prancis": "France",
    "peru": "Peru",
    "polandia": "Poland",
    "portugal": "Portugal",
    // Q
    "qatar": "Qatar",
    // R
    "rumania": "Romania",
    "rusia": "Russian Federation",
    "rwanda": "Rwanda",
    // S
    "saint kitts": "Saint Kitts and Nevis",
    "saint lucia": "Saint Lucia",
    "samoa": "Samoa",
    "san marino": "San Marino",
    "sao tome": "Sao Tome and Principe",
    "selandia baru": "New Zealand",
    "senegal": "Senegal",
    "serbia": "Serbia",
    "seychelles": "Seychelles",
    "sierra leone": "Sierra Leone",
    "singapura": "Singapore",
    "siprus": "Cyprus",
    "slovenia": "Slovenia",
    "slowakia": "Slovakia",
    "solomon": "Solomon Islands",
    "somalia": "Somalia",
    "spanyol": "Spain",
    "sri lanka": "Sri Lanka",
    "sudan": "Sudan",
    "sudan selatan": "South Sudan",
    "suriah": "Syria",
    "suriname": "Suriname",
    "swaziland": "Eswatini",
    "swedia": "Sweden",
    "swiss": "Switzerland",
    // T
    "tajikistan": "Tajikistan",
    "tanjung verde": "Cabo Verde",
    "tanzania": "Tanzania",
    "thailand": "Thailand",
    "timor leste": "Timor-Leste",
    "togo": "Togo",
    "tonga": "Tonga",
    "trinidad dan tobago": "Trinidad and Tobago",
    "tunisia": "Tunisia",
    "turki": "Turkey",
    "turkmenistan": "Turkmenistan",
    "tuvalu": "Tuvalu",
    // U
    "uganda": "Uganda",
    "ukraina": "Ukraine",
    "uea": "United Arab Emirates",
    "uni emirat arab": "United Arab Emirates",
    "uruguay": "Uruguay",
    "uzbekistan": "Uzbekistan",
    // V
    "vanuatu": "Vanuatu",
    "vatikan": "Holy See",
    "venezuela": "Venezuela",
    "vietnam": "Vietnam",
    // Y
    "yaman": "Yemen",
    "yunani": "Greece",
    // Z
    "zambia": "Zambia",
    "zimbabwe": "Zimbabwe"
};

// --- 3. FITUR SARAN (AUTOCOMPLETE) ---
inputNegara.addEventListener('keyup', function() {
    const ketikan = inputNegara.value.toLowerCase();
    saranBox.innerHTML = ''; 

    if (ketikan.length === 0) {
        saranBox.style.display = 'none';
        return;
    }

    const daftarNegaraIndo = Object.keys(kamusNegara);
    // Tambahkan Easter Egg ke saran
    if ('berau'.startsWith(ketikan)) daftarNegaraIndo.push('Berau (Kaltim)');

    const hasilFilter = daftarNegaraIndo.filter(negara => 
        negara.toLowerCase().startsWith(ketikan)
    );

    if (hasilFilter.length > 0) {
        saranBox.style.display = 'block';
        hasilFilter.forEach(negaraIndo => {
            const li = document.createElement('li');
            li.textContent = negaraIndo.replace(/\b\w/g, l => l.toUpperCase());
            li.onclick = function() {
                inputNegara.value = li.textContent;
                saranBox.style.display = 'none';
                cariNegara();
            };
            saranBox.appendChild(li);
        });
    } else {
        saranBox.style.display = 'none';
    }
});

document.addEventListener('click', function(e) {
    if (!inputNegara.contains(e.target)) {
        saranBox.style.display = 'none';
    }
});

// --- 4. FUNGSI PENCARIAN UTAMA ---
function cariNegara() {
    let namaInput = inputNegara.value.toLowerCase().trim();
    if (namaInput === '') return alert("Ketik nama negara dulu!");

    // ===================================
    // 🥚 EASTER EGG: BERAU 😅😅😅😅😅 🥚
    // ===================================
    if (namaInput.includes('berau')) {
        globeIcon.style.display = 'none';
        resultContainer.style.display = 'block';
        statusMsg.innerHTML = '🎉 EASTER EGG DITEMUKAN! 🎉';

        document.getElementById('val-capital').innerText = "Tanjung Redeb (rumah umar, rumah zayn)";
        document.getElementById('val-region').innerText = "Kalimantan Timur, Indonesia";
        document.getElementById('val-currency').innerText = "Rupiah (IDR)";
        document.getElementById('val-code').innerText = "IDR";
        document.getElementById('val-pop').innerText = "276.000 Jiwa (Estimasi)";
        document.getElementById('val-gdp').innerText = "7,28 %";

        document.getElementById('img-bendera').src = "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Lambang_Kabupaten_Berau.png/477px-Lambang_Kabupaten_Berau.png";
        document.getElementById('img-scenery').src = "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Derawan_Island_Pier.jpg/1200px-Derawan_Island_Pier.jpg";
        document.getElementById('val-desc').innerHTML = `
            <strong>Kabupaten Berau</strong> adalah salah satu kabupaten di Provinsi Kalimantan Timur, Indonesia. 
            Ibu kotanya adalah <strong>Tanjung Redeb</strong>. Terkenal dengan wisata <strong>Kepulauan Derawan</strong> dan Maratua. dan ada rumah umar dan mahdi coi
        `;
        return;
    }

    // ===================================
    // LOGIKA PENERJEMAHAN & PERBAIKAN
    // ===================================
    let namaInggris = namaInput; // Default

    // 1. Cek Kamus
    if (kamusNegara[namaInput]) {
        namaInggris = kamusNegara[namaInput];
    }

    // 2. FORCE LOGIC (Untuk memastikan Korea Selatan/Utara benar)
    if (namaInput.includes('selatan') || namaInput.includes('south') || namaInput.includes('korsel')) {
        namaInggris = 'South Korea';
    } 
    else if (namaInput.includes('utara') || namaInput.includes('north') || namaInput.includes('korut')) {
        namaInggris = 'North Korea';
    }

    // --- MULAI REQUEST API ---
    statusMsg.innerHTML = 'Sedang mencari data...';
    resultContainer.style.display = 'none';
    globeIcon.style.display = 'block'; 

    fetch('https://api.api-ninjas.com/v1/country?name=' + namaInggris, {
        method: 'GET',
        headers: { 'X-Api-Key': apiKey }
    })
    .then(response => response.json())
    .then(result => {
        // Jika data tidak ditemukan
        if (result.length === 0) {
            statusMsg.innerHTML = `Negara "${namaInput}" tidak ditemukan.<br>Coba cek ejaan kembali.`;
            globeIcon.style.display = 'block';
            return;
        }

        let data = result[0];

        // Filter Ganda untuk Korea (Biar gak ketuker)
        if (namaInggris === 'South Korea' && data.name.includes('Democratic')) {
            if (result.length > 1) data = result[1];
        }

        // --- TAMPILKAN HASIL ---
        globeIcon.style.display = 'none';
        resultContainer.style.display = 'block';
        statusMsg.innerHTML = '';

        // Isi Data Teks
        document.getElementById('val-capital').innerText = data.capital;
        document.getElementById('val-region').innerText = data.region;
        document.getElementById('val-currency').innerText = data.currency.name;
        document.getElementById('val-code').innerText = data.currency.code;
        document.getElementById('val-pop').innerText = parseInt(data.population).toLocaleString('id-ID');
        document.getElementById('val-gdp').innerText = data.gdp_growth + "%";

        // Gambar Bendera
        document.getElementById('img-bendera').src = `https://flagsapi.com/${data.iso2}/flat/64.png`;

        // Gambar Pemandangan & Deskripsi (Wikipedia)
        const wikiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(data.name)}`;
        
        fetch(wikiUrl)
        .then(res => res.json())
        .then(wikiData => {
            const imgScenery = document.getElementById('img-scenery');
            const desc = document.getElementById('val-desc');

            if (wikiData.thumbnail && wikiData.thumbnail.source) {
                imgScenery.src = wikiData.thumbnail.source;
            } else {
                // Gambar Default jika Wikipedia tidak punya gambar
                imgScenery.src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/640px-World_map_blank_without_borders.svg.png';
            }

            if (wikiData.extract) {
                desc.innerText = wikiData.extract;
            } else {
                desc.innerText = `Informasi detail mengenai ${data.name} belum tersedia.`;
            }
        })
        .catch(() => {
            document.getElementById('img-scenery').src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/640px-World_map_blank_without_borders.svg.png';
        });

    })
    .catch(error => {
        console.error("Error:", error);
        statusMsg.innerHTML = 'Gagal mengambil data. Cek koneksi internet.';
    });
}
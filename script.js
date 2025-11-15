// ===============================
// DAFTAR GEJALA (Versi Ringkas / Gejala Utama per Penyakit)
// ===============================
const questions = [
    "Demam",
    "Batuk",
    "Pilek",
    "Sesak Napas",
    "Nyeri Dada",
    "Aritmia",
    "Nyeri Otot",
    "Nyeri Belakang Mata",
    "Mual",
    "Bintik Merah",
    "Bengkak",
    "Sering Haus",
    "Sering Buang Air Kecil",
    "Kulit Pucat",
    "Pusing",
    "Bersin"
];

// ===============================
// RULES (Penyakit & Gejala Utama)
// Gejala pertama = GEJALA UTAMA
// ===============================
const rules = [
  {
    penyakit: "Leukemia",
    gejala: ["Demam", "Nyeri Otot", "Bintik Merah"],
    penjelasan: "Leukemia adalah kanker darah yang mempengaruhi produksi sel darah putih.",
    penanganan: ["Segera konsultasi dokter", "Tes darah lengkap", "Terapi medis sesuai dokter"]
  },
  {
    penyakit: "Jantung Koroner",
    gejala: ["Nyeri Dada", "Aritmia", "Sesak Napas"],
    penjelasan: "Penyakit jantung koroner disebabkan penyempitan pembuluh darah jantung.",
    penanganan: ["Hindari aktivitas berat", "Obat nitro / resep dokter", "Cek jantung rutin"]
  },
  {
    penyakit: "Demam Berdarah (DBD)",
    gejala: ["Demam", "Nyeri Belakang Mata", "Bintik Merah", "Mual"],
    penjelasan: "DBD adalah penyakit akibat virus dengue, ditularkan melalui nyamuk Aedes aegypti.",
    penanganan: ["Periksa dokter", "Cek trombosit", "Minum banyak cairan"]
  },
  {
    penyakit: "Hipertensi",
    gejala: ["Pusing", "Nyeri Dada"],
    penjelasan: "Hipertensi adalah kondisi tekanan darah tinggi dalam pembuluh darah.",
    penanganan: ["Kurangi garam", "Minum obat hipertensi", "Istirahat cukup"]
  },
  {
    penyakit: "Gagal Ginjal Ringan",
    gejala: ["Bengkak", "Mual"],
    penjelasan: "Gagal ginjal menyebabkan penumpukan cairan dan limbah dalam tubuh.",
    penanganan: ["Konsultasi dokter", "Kurangi garam", "Pantau urine"]
  },
  {
    penyakit: "Asma",
    gejala: ["Sesak Napas", "Batuk"],
    penjelasan: "Asma adalah peradangan kronis pada saluran napas.",
    penanganan: ["Gunakan inhaler", "Hindari debu/asap", "Kontrol rutin"]
  },
  {
    penyakit: "ISPA",
    gejala: ["Batuk", "Pilek", "Demam"],
    penjelasan: "Infeksi saluran pernapasan akut disebabkan virus atau bakteri.",
    penanganan: ["Istirahat", "Minum hangat", "Obat sesuai anjuran dokter"]
  },
  {
    penyakit: "Diabetes Mellitus",
    gejala: ["Sering Haus", "Sering Buang Air Kecil"],
    penjelasan: "Diabetes terjadi akibat tingginya kadar gula darah.",
    penanganan: ["Diet karbo rendah", "Kontrol gula rutin", "Obat atau insulin sesuai resep"]
  },
  {
    penyakit: "Anemia",
    gejala: ["Kulit Pucat", "Pusing"],
    penjelasan: "Anemia akibat rendahnya kadar hemoglobin atau sel darah merah.",
    penanganan: ["Konsumsi zat besi", "Vitamin B12", "Cek darah"]
  },
  {
    penyakit: "Common Cold",
    gejala: ["Pilek", "Batuk", "Bersin"],
    penjelasan: "Common cold adalah flu ringan yang biasanya sembuh sendiri.",
    penanganan: ["Istirahat", "Minum air hangat", "Obat flu ringan"]
  }
];

// ===============================
// ELEMENT HTML
// ===============================
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const questionText = document.getElementById("questionText");
const analysisText = document.getElementById("analysisText");
const currentQuestion = document.getElementById("currentQuestion");
const totalQuestions = document.getElementById("totalQuestions");
const progressFill = document.getElementById("progressFill");

const reportedSymptoms = document.getElementById("reportedSymptoms");
const finalDiagnosis = document.getElementById("finalDiagnosis");
const confidenceText = document.getElementById("confidenceText");
const confidenceFill = document.getElementById("confidenceFill");
const diagnosisExplanation = document.getElementById("diagnosisExplanation");
const treatmentList = document.getElementById("treatmentList");

// ===============================
// STATE
// ===============================
let index = 0;
let selected = [];

// ===============================
// START
// ===============================
totalQuestions.textContent = questions.length;

startBtn.onclick = () => {
    step1.classList.remove("active");
    step2.classList.add("active");
    loadQuestion();
};

// ===============================
// TAMPILKAN PERTANYAAN
// ===============================
function loadQuestion() {
    questionText.textContent = `Apakah Anda mengalami ${questions[index]}?`;
    analysisText.textContent = `Memeriksa gejala ${questions[index]}...`;

    currentQuestion.textContent = index + 1;
    progressFill.style.width = ((index + 1) / questions.length) * 100 + "%";
}

// ===============================
// KETIKA USER MENJAWAB YA/TIDAK
// ===============================
document.querySelectorAll(".option-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const answer = btn.dataset.answer;

        if(answer === "yes") selected.push(questions[index]);

        index++;

        if(index >= questions.length) showResult();
        else loadQuestion();
    });
});

// ===============================
// DIAGNOSA AKHIR (ALGORITMA PAKAR FINAL)
// ===============================
function diagnose() {
    let best = null;
    let bestScore = 0;

    rules.forEach(rule => {

        // GEJALA UTAMA = gejala pertama
        const gejalaUtama = rule.gejala[0];

        // Jika gejala utama tidak dipilih → penyakit ini TIDAK diperhitungkan
        if(!selected.includes(gejalaUtama)) return;

        // Hitung kecocokan
        const cocok = rule.gejala.filter(g => selected.includes(g)).length;
        const total = rule.gejala.length;

        // Minimal harus cocok 2 gejala
        if(cocok < 2) return;

        // Hitung score
        let score = Math.round((cocok / total) * 100);

        // Penalti untuk gejala yang tidak relevan
        const tidakSesuai = selected.filter(g => !rule.gejala.includes(g)).length;
        score -= tidakSesuai * 5;
        if(score < 0) score = 0;

        // Score minimal harus 40%
        if(score < 40) return;

        // Simpan penyakit terbaik
        if(score > bestScore) {
            bestScore = score;
            best = { rule, score };
        }
    });

    return best;
}

// ===============================
// TAMPILKAN HASIL
// ===============================
function showResult() {
    step2.classList.remove("active");
    step3.classList.add("active");

    // gejala user
    reportedSymptoms.innerHTML = selected
        .map(s => `<span class="symptom-tag">${s}</span>`)
        .join("");

    // diagnosis
    const res = diagnose();

    if(!res) {
        finalDiagnosis.textContent = "Tidak ditemukan penyakit yang cocok";
        diagnosisExplanation.textContent = "Gejala yang Anda pilih tidak memenuhi kriteria penyakit mana pun.";
        confidenceFill.style.width = "0%";
        confidenceText.textContent = "0%";
        treatmentList.innerHTML = "";
        return;
    }

    finalDiagnosis.textContent = res.rule.penyakit;
    confidenceText.textContent = res.score + "%";
    confidenceFill.style.width = res.score + "%";

    diagnosisExplanation.textContent = res.rule.penjelasan;

    treatmentList.innerHTML = res.rule.penanganan
        .map(t => `<div class="treatment-item">${t}</div>`)
        .join("");
}

// ===============================
// RESTART
// ===============================
restartBtn.onclick = () => location.reload();

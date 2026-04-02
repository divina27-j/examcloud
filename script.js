// Simulation de données provenant d'une base de données Cloud
const examens = [
    {
        titre: "Mathématiques",
        annee: 2023,
        niveau: "Bac",
        lien: "https://www.sujetdebac.fr/annales-generales/terminale-generale/mathematiques/"
    },
    {
        titre: "Physique-Chimie",
        annee: 2022,
        niveau: "Licence 1",
        lien: "https://uel.unisciel.fr/physique/"
    },
    {
        titre: "Informatique",
        annee: 2024,
        niveau: "BTS",
        lien: "https://www.aidexam.com/annales-bts/informatique/"
    },
    {
        titre: "Anglais",
        annee: 2021,
        niveau: "Bac",
        lien: "https://www.sujetdebac.fr/annales-generales/terminale-generale/anglais-lv1/"
    }
];

function displayExams(data) {
    const grid = document.getElementById('examGrid');
    grid.innerHTML = '';

    data.forEach(exam => {
        const card = `
            <div class="card">
                <h3>${exam.titre}</h3>
                <p>Année : ${exam.annee}</p>
                <p>Niveau : <strong>${exam.niveau}</strong></p>
                <a href="${exam.lien}" style="color: #00b894; text-decoration: none; font-weight: bold;">Télécharger (SaaS)</a>
            </div>
        `;
        grid.innerHTML += card;
    });
}

function searchExams() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = examens.filter(e =>
        e.titre.toLowerCase().includes(query) ||
        e.niveau.toLowerCase().includes(query)
    );
    displayExams(filtered);
}

// Affichage initial
displayExams(examens);
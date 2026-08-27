/* ==========================================
   CVBOOST AI
   MOTEUR LOCAL — 100% JAVASCRIPT
   ========================================== */

let selectedDocument = "cv";
let selectedMode = "correction";


/* ==========================================
   MENU MOBILE
   ========================================== */

function toggleMenu() {
    document
        .getElementById("mobileMenu")
        .classList.toggle("open");
}

function closeMenu() {
    document
        .getElementById("mobileMenu")
        .classList.remove("open");
}


/* ==========================================
   CHOIX DU DOCUMENT
   ========================================== */

function selectDocument(type) {

    selectedDocument = type;

    document
        .querySelectorAll(".document-card")
        .forEach(card => {

            card.classList.toggle(
                "active",
                card.dataset.type === type
            );

        });
}


/* ==========================================
   CHOIX DU MODE
   ========================================== */

function selectMode(mode) {

    selectedMode = mode;

    document
        .querySelectorAll(".improvement-option")
        .forEach(option => {

            option.classList.toggle(
                "active",
                option.dataset.mode === mode
            );

        });
}


/* ==========================================
   COMPTEUR
   ========================================== */

function updateCharacterCount() {

    const text =
        document.getElementById("userText");

    const counter =
        document.getElementById("characterCount");

    counter.textContent =
        `${text.value.length.toLocaleString("fr-FR")} caractères`;
}


/* ==========================================
   OUVRIR L'OUTIL
   ========================================== */

function openTool(type) {

    selectDocument(type);

    document
        .getElementById("outil")
        .scrollIntoView({
            behavior: "smooth"
        });
}


/* ==========================================
   MOTEUR D'AMÉLIORATION
   ========================================== */

function improveText() {

    const textarea =
        document.getElementById("userText");

    const original =
        textarea.value.trim();


    if (!original) {

        alert(
            "Collez d'abord votre texte."
        );

        textarea.focus();

        return;
    }


    const button =
        document.getElementById("improveButton");


    button.disabled = true;

    button.innerHTML =
        "✨ Analyse en cours…";


    /*
     * Petite animation pour donner
     * une sensation de traitement.
     */

    setTimeout(() => {

        let result =
            processText(original);


        displayResult(result);


        button.disabled = false;

        button.innerHTML =
            "<span>✨</span> Améliorer mon texte <span>→</span>";

    }, 700);

}


/* ==========================================
   TRAITEMENT DU TEXTE
   ========================================== */

function processText(text) {

    let result = text;


    /*
     * NETTOYAGE
     */

    result = result
        .replace(/\r\n/g, "\n")
        .replace(/[ \t]+/g, " ")
        .replace(/\n{3,}/g, "\n\n")
        .trim();


    /*
     * CORRECTIONS COURANTES
     */

    const corrections = {

        "jsuis": "je suis",
        "j'ai": "J’ai",
        "j ai": "J’ai",
        "c est": "c’est",
        "ca": "cela",
        "sa fais": "ça fait",
        "je travaille": "Je travaille",
        "jai": "J’ai",
        "dans le domaine de": "dans le secteur de",
        "beaucoup de": "de nombreuses",
        "plein de": "de nombreuses",
        "truc": "élément",
        "trucs": "éléments",
        "faire": "réaliser",
        "fait": "réalisé",
        "aider": "accompagner",
        "utiliser": "maîtriser"
    };


    Object.keys(corrections)
        .forEach(word => {

            const regex =
                new RegExp(
                    "\\b" +
                    word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
                    "\\b",
                    "gi"
                );

            result =
                result.replace(
                    regex,
                    corrections[word]
                );

        });


    /*
     * PREMIÈRE LETTRE EN MAJUSCULE
     */

    result =
        result.charAt(0).toUpperCase()
        + result.slice(1);


    /*
     * MODE PROFESSIONNEL
     */

    if (selectedMode === "professionnel") {

        result =
            professionalize(result);

    }


    /*
     * MODE IMPACTANT
     */

    if (selectedMode === "impactant") {

        result =
            makeImpactful(result);

    }


    /*
     * MODE CV
     */

    if (selectedDocument === "cv") {

        result =
            formatCV(result);

    }


    /*
     * MODE LETTRE
     */

    if (selectedDocument === "lettre") {

        result =
            formatLetter(result);

    }


    return result.trim();
}


/* ==========================================
   PROFESSIONNALISATION
   ========================================== */

function professionalize(text) {

    return text

        .replace(
            /\bje fais\b/gi,
            "Je réalise"
        )

        .replace(
            /\bje travaille\b/gi,
            "J’exerce mon activité"
        )

        .replace(
            /\bj'aide\b/gi,
            "J’accompagne"
        )

        .replace(
            /\bje connais\b/gi,
            "Je possède des connaissances en"
        )

        .replace(
            /\bje sais\b/gi,
            "Je maîtrise"
        )

        .replace(
            /\bje veux\b/gi,
            "Je souhaite"
        );
}


/* ==========================================
   MODE IMPACTANT
   ========================================== */

function makeImpactful(text) {

    const paragraphs =
        text.split(/\n+/)
            .filter(Boolean);


    const improved =
        paragraphs.map(paragraph => {

            if (
                paragraph.length < 10
            ) {
                return paragraph;
            }


            return improveSentence(
                paragraph
            );

        });


    return improved.join("\n\n");
}


function improveSentence(sentence) {

    let result =
        sentence.trim();


    /*
     * Remplacements permettant
     * de rendre certaines phrases
     * plus dynamiques.
     */

    result =
        result.replace(
            /^je suis /i,
            "Professionnel(le) "
        );


    result =
        result.replace(
            /^j'ai travaillé /i,
            "J’ai développé mon expérience en "
        );


    result =
        result.replace(
            /^j'ai appris /i,
            "J’ai développé mes compétences en "
        );


    return result;
}


/* ==========================================
   FORMAT CV
   ========================================== */

function formatCV(text) {

    const lines =
        text.split("\n")
            .map(line => line.trim())
            .filter(Boolean);


    if (lines.length <= 1) {
        return text;
    }


    return lines.join("\n\n");
}


/* ==========================================
   FORMAT LETTRE
   ========================================== */

function formatLetter(text) {

    const paragraphs =
        text.split(/\n+/)
            .map(p => p.trim())
            .filter(Boolean);


    return paragraphs.join("\n\n");
}


/* ==========================================
   AFFICHAGE DU RÉSULTAT
   ========================================== */

function displayResult(text) {

    const section =
        document.getElementById("result");

    const result =
        document.getElementById("resultText");


    result.textContent =
        text;


    section.classList.remove(
        "hidden"
    );


    setTimeout(() => {

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 100);
}


/* ==========================================
   COPIER
   ========================================== */

async function copyResult() {

    const result =
        document.getElementById("resultText");

    const text =
        result.textContent;


    if (!text) {
        return;
    }


    try {

        await navigator.clipboard.writeText(
            text
        );

    } catch {

        const temporary =
            document.createElement("textarea");

        temporary.value =
            text;

        document.body.appendChild(
            temporary
        );

        temporary.select();

        document.execCommand(
            "copy"
        );

        temporary.remove();
    }


    showCopyMessage();
}


/* ==========================================
   MESSAGE COPIÉ
   ========================================== */

function showCopyMessage() {

    document
        .querySelectorAll(".copy-button")
        .forEach(button => {

            const oldText =
                button.innerHTML;

            button.innerHTML =
                "✓ Copié !";


            setTimeout(() => {

                button.innerHTML =
                    oldText;

            }, 1800);

        });
}


/* ==========================================
   RECOMMENCER
   ========================================== */

function newImprovement() {

    document
        .getElementById("result")
        .classList.add("hidden");


    document
        .getElementById("outil")
        .scrollIntoView({
            behavior: "smooth"
        });
}


/* ==========================================
   INITIALISATION
   ========================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        updateCharacterCount();

    }
);


/* ==========================================
   FONCTIONS POUR index.html
   ========================================== */

window.toggleMenu =
    toggleMenu;

window.closeMenu =
    closeMenu;

window.selectDocument =
    selectDocument;

window.selectMode =
    selectMode;

window.updateCharacterCount =
    updateCharacterCount;

window.openTool =
    openTool;

window.improveText =
    improveText;

window.copyResult =
    copyResult;

window.newImprovement =
    newImprovement;
// personas.js
export class Persona {
    constructor(nombre, adjetivoCalificativo, verbo, sustantivo, parteCuerpo) {
        this._nombre = nombre;
        this._adjetivoCalificativo = adjetivoCalificativo;
        this._verbo = verbo;
        this._sustantivo = sustantivo;
        this._parteCuerpo = parteCuerpo;
    }

    // Getters
    get nombre() { return this._nombre; }
    get adjetivoCalificativo() { return this._adjetivoCalificativo; }
    get verbo() { return this._verbo; }
    get sustantivo() { return this._sustantivo; }
    get parteCuerpo() { return this._parteCuerpo; }

    // Setters
    set nombre(valor) { this._nombre = valor; }
    set adjetivoCalificativo(valor) { this._adjetivoCalificativo = valor; }
    set verbo(valor) { this._verbo = valor; }
    set sustantivo(valor) { this._sustantivo = valor; }
    set parteCuerpo(valor) { this._parteCuerpo = valor; }

    describir() {
        let comentario = "";

        if (["excelente", "muy bueno"].includes(this.adjetivoCalificativo)) {
            comentario = "¡Está destacando en su actividad!";
        } else if (["malo", "muy malo"].includes(this.adjetivoCalificativo)) {
            comentario = "Necesita mejorar su técnica.";
        } else {
            comentario = "Está en proceso de aprendizaje.";
        }

        return `${this.nombre}, está ${this.verbo} una ${this.sustantivo} con su ${this.parteCuerpo}. Su desempeño es ${this.adjetivoCalificativo}. ${comentario}`;
    }
}